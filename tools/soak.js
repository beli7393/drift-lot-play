#!/usr/bin/env node
/* SLIDE CITY long-session soak test.
   Plays the live play site (or the local build with --local) in Chromium at
   390x844, touch, Low quality, with ONE page load and no reload. It mixes
   time attack and career races, Retry runs, quit mid-race, one garage car
   purchase, and it samples FPS, JS heap, DOM nodes, audio clock and page
   errors every few minutes. It checks the save after each run, then reloads
   once at the end and checks credits, unlocked cars and best laps survive.

   Usage:
     node tools/soak.js [--minutes 30] [--url URL] [--local]
       [--sample 120] [--sound on|off] [--out FILE] [--headed] [--help]
   --minutes 5 is the short version. Default URL is the live play site.
   --sound off seeds the save with sound off for the sound A/B check.
   Exit code 1 on a page error, save mismatch, memory/FPS fault or failed check.
   Run `bash build.sh` before --local. */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./static-server.js";
import { loadPlaywright, MOBILE_UA, watchPage, argValue } from "./ui-check-helpers.js";
import { TRACKS } from "../src/tracks.js";
import { CARS } from "../src/cars.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const LIVE_URL = "https://beli7393.github.io/drift-lot-play/";
const BUY_PLAN = ["wedge_86", "tube_kart", "tire_wagon"];
const SAVE_KEY = "driftlot.save";
const BEST_RUN_PREFIX = "driftlot.bestrun.v1.";

function parseArgs(argv) {
  const opts = {
    minutes: Number(argValue("--minutes", "30")),
    sample: Number(argValue("--sample", "120")),
    url: argValue("--url", LIVE_URL),
    local: argv.includes("--local"),
    sound: String(argValue("--sound", "on")).toLowerCase() === "off" ? "off" : "on",
    out: argValue("--out", null),
    headed: argv.includes("--headed")
  };
  if (argv.includes("--help") || argv.includes("-h")) {
    console.log("Usage: node tools/soak.js [--minutes 30] [--url URL] [--local] [--sample 120] [--sound on|off] [--out FILE] [--headed]");
    console.log("  --minutes N   session length in minutes (use 5 for the short version)");
    console.log("  --sample N    seconds between FPS, memory and audio samples (default 120)");
    console.log("  --sound on|off  seed the save with sound on (default) or off");
    console.log("  --local       serve the built repo on 127.0.0.1 instead of the live site");
    process.exit(0);
  }
  if (!Number.isFinite(opts.minutes) || opts.minutes <= 0) throw new Error("--minutes must be a positive number");
  if (!Number.isFinite(opts.sample) || opts.sample < 5) throw new Error("--sample must be at least 5 seconds");
  return opts;
}

function round(n, d = 2) { const k = 10 ** d; return Math.round(n * k) / k; }
function clock(sec) {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m + ":" + String(r).padStart(2, "0");
}
function parseClock(text) {
  const t = String(text || "").trim();
  let m = /^(\d+):(\d+(?:\.\d+)?)/.exec(t);
  if (m) return Number(m[1]) * 60 + Number(m[2]);
  m = /^(\d+(?:\.\d+)?)s?$/.exec(t);
  return m ? Number(m[1]) : 0;
}
function parseCredits(text) {
  const m = /\+([\d,]+)/.exec(String(text || ""));
  return m ? Number(m[1].replace(/,/g, "")) : NaN;
}
function achievementCredits(text) {
  const t = String(text || "");
  const at = t.indexOf("Achievement:");
  if (at < 0) return 0;
  let sum = 0;
  const re = /\+([\d,]+)\s*credits?/gi;
  let m;
  while ((m = re.exec(t.slice(at))) !== null) sum += Number(m[1].replace(/,/g, ""));
  return sum;
}
function trackName(id) { const t = TRACKS.find((x) => x.id === id); return t ? t.name : id; }

function makeSeed(soundOn) {
  return {
    guideDone: true,
    tutorialDone: true,
    difficultyPicked: true,
    difficulty: "normal",
    controls: "touch",
    quality: "low",
    soundOn: soundOn !== false,
    ghostOn: true,
    drivingLine: false
  };
}

/* Runs before the game scripts on the first page load only. Seeds a fresh
   save (no reload needed), records AudioContext instances, and starts a
   small rolling frame monitor that keeps only the last 30 two-second bins. */
function initScript(payload) {
  try {
    if (!localStorage.getItem("driftlot.save")) {
      localStorage.setItem("driftlot.save", JSON.stringify(payload.seed));
    }
    if (localStorage.getItem("driftlot.installHintSeen") == null) {
      localStorage.setItem("driftlot.installHintSeen", "1");
      localStorage.setItem("driftlot.coach", "1");
      localStorage.setItem("driftlot.modeTip", "1");
    }
  } catch (err) { /* storage can fail; the soak reports it below */ }
  try {
    const Orig = window.AudioContext || window.webkitAudioContext;
    if (Orig && !window.__soakAudioCtxs) {
      const list = [];
      function SoakAC(...args) {
        const ctx = Reflect.construct(Orig, args, new.target || Orig);
        list.push(ctx);
        return ctx;
      }
      SoakAC.prototype = Orig.prototype;
      Object.setPrototypeOf(SoakAC, Orig);
      window.AudioContext = SoakAC;
      window.webkitAudioContext = SoakAC;
      window.__soakAudioCtxs = list;
    }
  } catch (err) { /* audio instrument is optional */ }
  try {
    if (!window.__soakPerf) {
      const p = { bins: [], curStart: 0, curLast: 0, deltas: [], long: 0, totalFrames: 0 };
      window.__soakPerf = p;
      function frame(ts) {
        if (!p.curStart) { p.curStart = ts; p.curLast = ts; }
        else {
          const dt = ts - p.curLast;
          p.curLast = ts;
          if (dt > 0) { p.deltas.push(dt); p.totalFrames += 1; if (dt > 50) p.long += 1; }
        }
        if (ts - p.curStart >= 2000) {
          const arr = p.deltas;
          const span = ts - p.curStart;
          if (arr.length) {
            const sorted = arr.slice().sort((a, b) => a - b);
            const pct = (q) => sorted[Math.min(sorted.length - 1, Math.max(0, Math.ceil(q * sorted.length) - 1))];
            p.bins.push({
              at: Date.now(),
              windowMs: Math.round(span),
              frames: arr.length,
              fps: Math.round(arr.length * 1000 / span * 10) / 10,
              meanMs: Math.round(arr.reduce((a, b) => a + b, 0) / arr.length * 100) / 100,
              p95Ms: Math.round(pct(0.95) * 100) / 100,
              maxMs: Math.round(sorted[sorted.length - 1] * 100) / 100,
              longFrames: p.long
            });
            if (p.bins.length > 30) p.bins.shift();
          }
          p.curStart = ts;
          p.curLast = ts;
          p.deltas = [];
          p.long = 0;
        }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
  } catch (err) { /* frame monitor is optional */ }
}

/* Autopilot: drives with real touch pointer events on the on-screen buttons,
   following the track centerline. Uses the recoverqa state hook for x, z, h. */
function autopilot(page, trackId) {
  const track = TRACKS.find((t) => t.id === trackId);
  if (!track) return Promise.reject(new Error("unknown track for autopilot: " + trackId));
  const samples = track.samples.map((s) => ({ x: s.x, z: s.z }));
  return page.evaluate((samples) => {
    const press = (name, on) => {
      const btn = document.querySelector('.tbtn[data-input="' + name + '"]');
      if (btn) {
        btn.dispatchEvent(new PointerEvent(on ? "pointerdown" : "pointerup", {
          bubbles: true, cancelable: true, pointerId: 17, pointerType: "touch", isPrimary: true
        }));
      }
    };
    const held = { left: false, right: false, gas: false };
    const set = (name, on) => {
      if (held[name] !== on) { held[name] = on; press(name, on); }
    };
    window.__soakAuto = { stop: false, inputAt: 0, inputLag: 0 };
    window.__soakAutoStop = function () {
      window.__soakAuto.stop = true;
      set("left", false); set("right", false); set("gas", false);
    };
    const wrap = (a) => {
      while (a > Math.PI) a -= Math.PI * 2;
      while (a < -Math.PI) a += Math.PI * 2;
      return a;
    };
    window.__soakAuto.inputAt = performance.now();
    set("gas", true);
    function tick() {
      if (window.__soakAuto.stop) return;
      const s = window.__driftRq && window.__driftRq();
      if (s && s.m === "play") {
        if (!window.__soakAuto.inputLag && s.v > 0.2) {
          window.__soakAuto.inputLag = Math.round((performance.now() - window.__soakAuto.inputAt) * 10) / 10;
        }
        let best = 0;
        let bestDist = Infinity;
        for (let i = 0; i < samples.length; i += 1) {
          const dx = samples[i].x - s.x;
          const dz = samples[i].z - s.z;
          const d = dx * dx + dz * dz;
          if (d < bestDist) { bestDist = d; best = i; }
        }
        const j = (best + 8) % samples.length;
        const want = Math.atan2(samples[j].x - s.x, samples[j].z - s.z);
        const err = wrap(want - s.h);
        set("left", err > 0.05);
        set("right", err < -0.05);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, samples);
}

async function stopAutopilot(page) {
  await page.evaluate(() => {
    if (window.__soakAutoStop) window.__soakAutoStop();
    const btn = (name) => document.querySelector('.tbtn[data-input="' + name + '"]');
    ["left", "right", "gas"].forEach((n) => {
      const b = btn(n);
      if (b) b.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, cancelable: true, pointerId: 17, pointerType: "touch", isPrimary: true }));
    });
  }).catch(() => {});
}

async function readSave(page) {
  return page.evaluate((key) => {
    try { return JSON.parse(localStorage.getItem(key) || "null"); } catch (err) { return null; }
  }, SAVE_KEY);
}
async function readBestRun(page, trackId) {
  return page.evaluate(({ prefix, trackId }) => {
    try {
      const raw = localStorage.getItem(prefix + trackId);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      return { score: obj.score, time: obj.time, lapTime: obj.lapTime || 0 };
    } catch (err) { return null; }
  }, { prefix: BEST_RUN_PREFIX, trackId });
}
async function readRq(page) {
  return page.evaluate(() => (window.__driftRq ? window.__driftRq() : null));
}
async function readAudio(page) {
  return page.evaluate(() => {
    const list = window.__soakAudioCtxs || [];
    const c = list[0] || null;
    const qa = window.__driftAudioQa ? window.__driftAudioQa() : null;
    return {
      contexts: list.length,
      states: list.map((x) => x.state),
      sampleRate: c ? c.sampleRate : 0,
      baseLatency: c && Number.isFinite(c.baseLatency) ? Math.round(c.baseLatency * 10000) / 10000 : null,
      time: c && c.state === "running" ? c.currentTime : null,
      qa,
      at: performance.now()
    };
  });
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const { chromium } = loadPlaywright();
  let server = null;
  if (opts.local) server = await startStaticServer(ROOT);
  const baseUrl = opts.local ? server.url : opts.url;
  const target = new URL(baseUrl);
  target.searchParams.set("recoverqa", "1");
  target.searchParams.set("soak", "1");
  const url = target.toString();
  const sessionStart = Date.now();
  const durationMs = opts.minutes * 60 * 1000;
  const sampleSec = opts.sample;

  const browser = await chromium.launch({
    headless: !opts.headed,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--use-gl=angle", "--use-angle=gl",
      "--ignore-gpu-blocklist", "--enable-gpu", "--mute-audio", "--enable-precise-memory-info"]
  });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent: MOBILE_UA
  });
  await context.addInitScript(initScript, { seed: makeSeed(opts.sound !== "off") });
  const page = await context.newPage();
  page.setDefaultTimeout(45000);

  const rawErrors = [];
  const errorBucket = {
    push(message) {
      rawErrors.push({ at: new Date().toISOString(), elapsedSec: Math.round((Date.now() - sessionStart) / 1000), message });
    }
  };
  watchPage(page, errorBucket);

  const faults = [];
  function fault(kind, detail) {
    const f = { at: new Date().toISOString(), elapsedSec: Math.round((Date.now() - sessionStart) / 1000), kind, detail: String(detail) };
    faults.push(f);
    console.log("FAULT " + kind + ": " + f.detail);
  }
  function expect(ok, kind, detail) { if (!ok) fault(kind, detail); return !!ok; }

  const cdp = await context.newCDPSession(page);
  await cdp.send("Performance.enable").catch(() => {});
  await cdp.send("HeapProfiler.enable").catch(() => {});

  const samples = [];
  const runs = [];
  const purchases = [];
  const ledger = {
    credits: 0,
    owned: [],
    bestLaps: {},          // trackId -> expected min lap from completed results and quit laps
    timeAttackBest: {},    // trackId -> expected min time attack lap
    resultCredits: 0,
    quitCredits: 0,
    purchaseCost: 0
  };
  let audioPrev = null;
  let audioWorstDrift = 1;
  let audioWorstAt = 0;
  let nextSampleAt = sessionStart + sampleSec * 1000;
  let sampling = false;
  let initialSave = null;
  let lastRq = null;

  async function getMode(page) {
    return page.evaluate(() => {
      const rq = window.__driftRq && window.__driftRq();
      return rq ? rq.m : "none";
    }).catch(() => "none");
  }

  async function takeSample(label, force) {
    if (sampling) return null;
    sampling = true;
    try {
      const startedAt = Date.now();
      const modeBefore = await getMode(page);
      await page.waitForTimeout(2100);
      const modeAfter = await getMode(page);
      const fps = await page.evaluate(() => {
        const p = window.__soakPerf;
        if (!p || !p.bins || !p.bins.length) return null;
        const b = p.bins[p.bins.length - 1];
        const recent = p.bins.slice(-5);
        return {
          fps: b.fps,
          meanMs: b.meanMs,
          p95Ms: b.p95Ms,
          maxMs: b.maxMs,
          frames: b.frames,
          windowMs: b.windowMs,
          longFrames: b.longFrames,
          recentFps: Math.round(recent.reduce((a, x) => a + x.fps, 0) / recent.length * 10) / 10
        };
      });
      await cdp.send("HeapProfiler.collectGarbage").catch(() => {});
      const metricsRes = await cdp.send("Performance.getMetrics").catch(() => ({ metrics: [] }));
      const metrics = {};
      for (const m of metricsRes.metrics || []) metrics[m.name] = m.value;
      let dom = {};
      try { dom = await cdp.send("Memory.getDOMCounters"); } catch (err) { dom = {}; }
      const perfMem = await page.evaluate(() => (performance.memory ? {
        used: performance.memory.usedJSHeapSize,
        total: performance.memory.totalJSHeapSize,
        limit: performance.memory.jsHeapSizeLimit
      } : null));
      const audio = await readAudio(page);
      let audioDrift = null;
      if (audioPrev && audioPrev.time != null && audio.time != null && audio.at > audioPrev.at && audio.time >= audioPrev.time) {
        const dt = (audio.at - audioPrev.at) / 1000;
        const dct = audio.time - audioPrev.time;
        if (dt > 0.5) {
          audioDrift = round(dct / dt, 3);
          if (Math.abs(audioDrift - 1) > Math.abs(audioWorstDrift - 1)) { audioWorstDrift = audioDrift; audioWorstAt = Date.now(); }
        }
      }
      audioPrev = audio;
      const heapMB = round((metrics.JSHeapUsedSize || (perfMem ? perfMem.used : 0) || 0) / 1048576, 2);
      const sample = {
        label,
        at: new Date().toISOString(),
        elapsedSec: Math.round((Date.now() - sessionStart) / 1000),
        modeBefore,
        modeAfter,
        fps: fps ? fps.fps : null,
        recentFps: fps ? fps.recentFps : null,
        p95Ms: fps ? fps.p95Ms : null,
        maxMs: fps ? fps.maxMs : null,
        heapMB,
        heapTotalMB: round((metrics.JSHeapTotalSize || (perfMem ? perfMem.total : 0) || 0) / 1048576, 2),
        domNodes: dom.nodes != null ? dom.nodes : (metrics.Nodes || null),
        documents: dom.documents != null ? dom.documents : (metrics.Documents || null),
        listeners: dom.jsEventListeners != null ? dom.jsEventListeners : null,
        audioContexts: audio.contexts,
        audioStates: audio.states,
        audioSampleRate: audio.sampleRate,
        audioBaseLatency: audio.baseLatency,
        audioDrift,
        audioCpuAvgMs: audio.qa && audio.qa.perf ? round(audio.qa.perf.avgMs, 4) : null,
        audioCpuMaxMs: audio.qa && audio.qa.perf ? round(audio.qa.perf.maxMs, 4) : null,
        audioPerfFrames: audio.qa && audio.qa.perf ? audio.qa.perf.frames : null,
        audioBuilds: audio.qa ? audio.qa.builds : null,
        pageErrors: rawErrors.length
      };
      samples.push(sample);
      console.log("sample " + sample.elapsedSec + "s (" + label + "): " + (sample.fps == null ? "fps --" : "fps " + sample.fps + " p95 " + sample.p95Ms + "ms") +
        " heap " + sample.heapMB + " MB nodes " + sample.domNodes + " mode " + sample.modeBefore + "->" + sample.modeAfter +
        " audio " + sample.audioContexts + " drift " + sample.audioDrift + " errors " + sample.pageErrors);
      if (label !== "start") nextSampleAt = Date.now() + sampleSec * 1000;
      return sample;
    } finally {
      sampling = false;
    }
  }

  async function maybeSample() {
    if (sampling) return;
    const now = Date.now();
    if (now - sessionStart < 2000) return;
    if (now < nextSampleAt) return;
    const mode = await getMode(page);
    if (mode !== "play") return;
    await takeSample("every " + clock((now - sessionStart) / 1000), false);
  }

  async function poll(fn, label, timeoutMs, allowSamples = true) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const ok = await page.evaluate(fn).catch(() => false);
      if (ok) return ok;
      if (allowSamples) await maybeSample();
      await page.waitForTimeout(250);
    }
    throw new Error("timeout waiting for " + label);
  }

  async function waitTitle() {
    await poll(() => {
      const el = document.getElementById("screen-start");
      if (!el || el.classList.contains("hidden")) return false;
      const rq = window.__driftRq && window.__driftRq();
      return !rq || rq.m === "title";
    }, "title screen", 30000);
  }
  async function waitPlay() {
    await poll(() => !!(window.__driftRq && window.__driftRq().m === "play"), "race play state", 90000);
  }
  /* Wait for the result screen without Function tricks: inline per screen. */
  async function waitResultScreen(screenId) {
    const start = Date.now();
    while (Date.now() - start < 150000) {
      const ok = await page.evaluate((id) => {
        const el = document.getElementById(id);
        return !!(el && !el.classList.contains("hidden"));
      }, screenId).catch(() => false);
      if (ok) return;
      await maybeSample();
      await page.waitForTimeout(250);
    }
    throw new Error("timeout waiting for result screen " + screenId);
  }

  async function startTimeAttack() {
    await waitTitle();
    await page.locator("#startBtn").click();
    await page.locator("#screen-modes").waitFor({ state: "visible", timeout: 15000 });
    await page.locator('#modeList .mode-card[data-mode="timeAttack"]').click();
    await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 15000 });
    await page.locator('#trackList .track-card[data-id="city"]').click();
  }

  async function startCareer() {
    await waitTitle();
    await page.locator("#careerBtn").click();
    await page.locator("#screen-career").waitFor({ state: "visible", timeout: 15000 });
    let row = page.locator("#careerList .event-row.next-up:not(:disabled)").first();
    if (!(await row.count())) row = page.locator("#careerList .event-row.status-open:not(:disabled)").first();
    if (!(await row.count())) {
      await page.locator("#careerBack").click();
      await waitTitle();
      return null;
    }
    const eventId = await row.getAttribute("data-event-id");
    await row.click();
    return eventId;
  }

  async function driveShortThenQuit(mode, trackId) {
    // Drive the retry run for a few seconds, or one lap for a career event,
    // then pause and quit mid-race. Time attack ends at one lap, so it quits
    // before the lap closes; career events keep running so we can close a lap.
    await waitPlay();
    const before = await readSave(page);
    await autopilot(page, trackId);
    const startWait = Date.now();
    if (mode === "career") {
      while (Date.now() - startWait < 26000) {
        const rq = await readRq(page);
        if (rq && rq.bestLap > 0) break;
        const shown = await page.evaluate(() => {
          const el = document.getElementById("screen-result");
          return !!(el && !el.classList.contains("hidden"));
        }).catch(() => false);
        if (shown) break;
        await maybeSample();
        await page.waitForTimeout(300);
      }
    } else {
      while (Date.now() - startWait < 2500) {
        await maybeSample();
        await page.waitForTimeout(300);
      }
    }
    const rqBefore = await readRq(page);
    const resultShown = await page.evaluate(() => {
      return ["screen-result", "screen-over"].some((id) => {
        const el = document.getElementById(id);
        return !!(el && !el.classList.contains("hidden"));
      });
    });
    if (!resultShown) {
      await stopAutopilot(page);
      await page.locator("#pauseBtn").click();
      await page.locator("#pause").waitFor({ state: "visible", timeout: 10000 });
      await page.locator("#pauseQuit").click();
      await page.locator("#pauseConfirmYes").waitFor({ state: "visible", timeout: 10000 });
      await page.locator("#pauseConfirmYes").click();
      await waitTitle();
      const after = await readSave(page);
      const delta = after.credits - before.credits;
      ledger.credits += delta;
      ledger.quitCredits += delta;
      const run = {
        type: "quit",
        mode,
        trackId,
        eventId: null,
        elapsedSec: round((Date.now() - startWait) / 1000, 1),
        lapTime: rqBefore && rqBefore.bestLap > 0 ? round(rqBefore.bestLap, 2) : 0,
        score: rqBefore ? Math.round(rqBefore.score || 0) : 0,
        creditDelta: delta,
        inputLagMs: await page.evaluate(() => (window.__soakAuto && window.__soakAuto.inputLag) || null).catch(() => null)
      };
      runs.push(run);
      expect(delta === 0, "quit credits", "quit run paid " + delta + " credits; it must pay 0");
      expect(Math.abs(after.credits - ledger.credits) <= 0.001, "quit save credits",
        "save " + after.credits + " vs ledger " + ledger.credits);
      if (trackId) await checkBestRun(trackId, "after quit");
      console.log("run quit " + mode + " (" + (eventIdLabel || "retry") + ") " + run.elapsedSec + "s: delta 0 cr, lap " + run.lapTime + "s not counted, balance " + after.credits);
      return run;
    }
    await stopAutopilot(page);
    return null;
  }

  let eventIdLabel = "";
  function noteBestLap(trackId, lap, timeAttack) {
    if (!(lap > 0)) return;
    const old = ledger.bestLaps[trackId];
    if (!old || lap < old) ledger.bestLaps[trackId] = round(lap, 2);
    if (timeAttack) {
      const oldTa = ledger.timeAttackBest[trackId];
      if (!oldTa || lap < oldTa) ledger.timeAttackBest[trackId] = round(lap, 2);
    }
  }

  async function checkBestRun(trackId, when) {
    const expected = ledger.bestLaps[trackId];
    if (!expected) return;
    const ghost = await readBestRun(page, trackId);
    if (!ghost || !(ghost.lapTime > 0)) {
      fault("best lap ghost missing", trackId + " " + when + ": no best-run ghost lapTime, expected " + expected);
      return;
    }
    if (Math.abs(ghost.lapTime - expected) > 0.05) {
      fault("best lap mismatch", trackId + " " + when + ": ghost " + ghost.lapTime + "s vs earned best " + expected + "s");
    }
  }

  async function startRace(mode) {
    if (mode === "career") {
      const eventId = await startCareer();
      if (!eventId) return null;
      eventIdLabel = eventId;
    } else {
      eventIdLabel = "";
      await startTimeAttack();
    }
    await waitPlay();
    const rq = await readRq(page);
    const trackId = rq ? rq.id : "city";
    const before = await readSave(page);
    await autopilot(page, trackId);
    return { mode, trackId, before };
  }

  async function finishRace(ctx) {
    const screenId = ctx.mode === "timeAttack" ? "screen-over" : "screen-result";
    await waitResultScreen(screenId);
    await stopAutopilot(page);
    const rq = await readRq(page);
    const info = await page.evaluate(({ screenId, mode }) => {
      const txt = (id) => { const el = document.getElementById(id); return el ? el.textContent.trim() : ""; };
      if (mode === "timeAttack") {
        return {
          creditsText: txt("finalCreditsEarned"),
          lapText: txt("finalLap"),
          scoreText: txt("finalScore"),
          balanceText: txt("finalCredits"),
          unlockText: txt("unlockNote")
        };
      }
      return {
        creditsText: txt("resultCredits"),
        lapText: txt("resultLap"),
        scoreText: txt("resultScore"),
        balanceText: txt("resultCredits"),
        unlockText: txt("resultUnlockNote")
      };
    }, { screenId, mode: ctx.mode });
    const baseCredits = parseCredits(info.creditsText);
    const bonusCredits = achievementCredits(info.unlockText);
    const credits = baseCredits + bonusCredits;
    const lap = parseClock(info.lapText);
    const after = await readSave(page);
    const delta = after.credits - ctx.before.credits;
    const run = {
      type: "complete",
      mode: ctx.mode,
      trackId: ctx.trackId,
      eventId: eventIdLabel || null,
      credits,
      baseCredits,
      achievementCredits: bonusCredits,
      creditsText: info.creditsText,
      unlockText: info.unlockText,
      creditDelta: delta,
      lapTime: round(lap, 2),
      lapText: info.lapText,
      score: Number(String(info.scoreText).replace(/,/g, "")) || 0,
      inputLagMs: await page.evaluate(() => (window.__soakAuto && window.__soakAuto.inputLag) || null).catch(() => null),
      saveCredits: after.credits
    };
    runs.push(run);
    expect(Number.isFinite(baseCredits) && baseCredits > 0, "result credits parse", ctx.mode + " result credits text: " + info.creditsText);
    if (Number.isFinite(baseCredits)) {
      ledger.credits += credits;
      ledger.resultCredits += credits;
      expect(delta === credits, "result save credits", ctx.mode + " result showed +" + baseCredits + " plus achievements +" + bonusCredits + " but save changed by " + delta);
    }
    expect(Math.abs(after.credits - ledger.credits) <= 0.001, "ledger credits", "save " + after.credits + " vs ledger " + ledger.credits);
    if (ctx.mode === "timeAttack" && lap > 0) {
      noteBestLap(ctx.trackId, lap, true);
      const mb = after.modeBests && after.modeBests[ctx.trackId] && after.modeBests[ctx.trackId].timeAttack;
      const stored = mb ? mb.bestTime : 0;
      expect(stored > 0 && Math.abs(stored - ledger.timeAttackBest[ctx.trackId]) <= 0.06, "time attack best lap",
        ctx.trackId + " saved " + stored + "s vs earned TA best " + ledger.timeAttackBest[ctx.trackId] + "s");
      await checkBestRun(ctx.trackId, "after time attack race");
    } else if (lap > 0) {
      noteBestLap(ctx.trackId, lap, false);
      await checkBestRun(ctx.trackId, "after career race");
    }
    const summary = ctx.mode === "timeAttack"
      ? "TA " + trackName(ctx.trackId) + " lap " + run.lapTime + "s score " + run.score
      : "career " + eventIdLabel + " " + trackName(ctx.trackId) + " lap " + run.lapTime + "s score " + run.score;
    console.log("run complete " + summary + ": +" + credits + " cr (base " + baseCredits + " + ach " + bonusCredits + "), save delta " + delta + ", balance " + after.credits +
      (run.inputLagMs != null ? ", input " + run.inputLagMs + "ms" : ""));
    return run;
  }

  async function tryBuyCar() {
    for (const id of BUY_PLAN) {
      const save = await readSave(page);
      if (!save || save.owned.indexOf(id) >= 0) continue;
      const car = CARS.find((c) => c.id === id);
      if (!car) continue;
      if (save.credits < car.price) return false;
      await waitTitle();
      await page.locator("#garageBtn").click();
      await page.locator("#screen-garage").waitFor({ state: "visible", timeout: 15000 });
      await page.locator('#carRail [data-car="' + id + '"]').click();
      await page.waitForTimeout(250);
      const state = await page.locator("#garageAction").getAttribute("data-state");
      if (state !== "buy") {
        await page.locator("#garageClose").click();
        await waitTitle();
        return false;
      }
      const before = await readSave(page);
      await page.locator("#garageAction").click();
      await page.waitForFunction(({ key, id }) => {
        try {
          const s = JSON.parse(localStorage.getItem(key) || "{}");
          return Array.isArray(s.owned) && s.owned.indexOf(id) >= 0;
        } catch (err) { return false; }
      }, { key: SAVE_KEY, id }, { timeout: 8000 });
      await page.waitForTimeout(150);
      const after = await readSave(page);
      const paid = before.credits - after.credits;
      // Purchase achievements can pay credits back in the same save write;
      // the wallet must never lose more than the listed price.
      const achBack = car.price - paid;
      ledger.credits -= paid;
      ledger.purchaseCost += paid;
      ledger.owned.push(id);
      purchases.push({ id, name: car.name, price: car.price, paid, achievementCredits: achBack > 0 ? achBack : 0, balanceAfter: after.credits, atSec: Math.round((Date.now() - sessionStart) / 1000) });
      expect(paid <= car.price && paid >= 0, "car price", id + " paid " + paid + " vs price " + car.price);
      expect(Math.abs(after.credits - ledger.credits) <= 0.001, "purchase ledger", "save " + after.credits + " vs ledger " + ledger.credits);
      console.log("bought " + id + " for " + paid + " cr net (price " + car.price + ", achievement back " + (achBack > 0 ? achBack : 0) + "), balance " + after.credits);
      await page.locator("#garageClose").click();
      await waitTitle();
      return true;
    }
    return false;
  }

  async function sessionLoop() {
    let cycle = 0;
    let firstRace = true;
    while (Date.now() - sessionStart < durationMs - 5000) {
      const mode = cycle % 2 === 0 ? "timeAttack" : "career";
      let ctx = await startRace(mode);
      if (!ctx) {
        // No career event available (needs a car we do not own yet): time attack.
        ctx = await startRace("timeAttack");
        if (!ctx) throw new Error("could not start a race");
      }
      if (firstRace) {
        firstRace = false;
        await takeSample("start", true);
        nextSampleAt = Date.now() + sampleSec * 1000;
      }
      await finishRace(ctx);
      // Retry once, drive for a short time, then quit mid-race.
      const retryBtn = ctx.mode === "timeAttack" ? "#againBtn" : "#retryBtn";
      await page.locator(retryBtn).click();
      await driveShortThenQuit(ctx.mode, ctx.trackId);
      await tryBuyCar();
      cycle += 1;
      if (Date.now() - sessionStart >= durationMs - 5000) break;
    }
  }

  let failure = null;
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 90000 });
    await page.waitForTimeout(400);
    initialSave = await readSave(page);
    if (!initialSave) throw new Error("no save seeded");
    ledger.credits = initialSave.credits;
    ledger.owned = (initialSave.owned || []).slice();
    console.log("soak start: " + opts.minutes + " min, 390x844, quality " + (initialSave.quality || "auto") + ", URL " + url);
    console.log("initial save: credits " + initialSave.credits + ", owned " + ledger.owned.join(","));

    await sessionLoop();

    // Final sample: if the session ended on a result screen, start one quick
    // time attack so the end FPS is measured during real play.
    let modeNow = await getMode(page);
    if (modeNow !== "play") {
      const titleVisible = await page.evaluate(() => {
        const el = document.getElementById("screen-start");
        return !!(el && !el.classList.contains("hidden"));
      });
      if (titleVisible) {
        const ctx = await startRace("timeAttack");
        if (ctx) { await waitPlay(); await autopilot(page, ctx.trackId); }
      }
    }
    await takeSample("end", true);
    await stopAutopilot(page);

    // Save check before reload.
    const beforeReload = await readSave(page);
    const bestRunsBefore = {};
    for (const trackId of Object.keys(ledger.bestLaps)) bestRunsBefore[trackId] = await readBestRun(page, trackId);

    expect(Math.abs(beforeReload.credits - ledger.credits) <= 0.001, "final credits",
      "save credits " + beforeReload.credits + " vs earned " + ledger.credits +
      " (results +" + ledger.resultCredits + ", quits +" + ledger.quitCredits + ", purchases -" + ledger.purchaseCost + ")");
    for (const id of ledger.owned) {
      expect((beforeReload.owned || []).indexOf(id) >= 0, "owned car", "car " + id + " missing from save before reload");
    }
    for (const id of purchases.map((p) => p.id)) {
      expect((beforeReload.owned || []).indexOf(id) >= 0, "purchased car", "bought car " + id + " missing before reload");
    }
    for (const trackId of Object.keys(ledger.bestLaps)) {
      const ghost = bestRunsBefore[trackId];
      const expected = ledger.bestLaps[trackId];
      if (ghost && ghost.lapTime > 0) {
        expect(Math.abs(ghost.lapTime - expected) <= 0.05, "final best lap",
          trackId + ": ghost lapTime " + ghost.lapTime + "s vs earned best " + expected + "s");
      }
    }

    // Reload once at the very end and confirm the save survives.
    await page.reload({ waitUntil: "domcontentloaded", timeout: 90000 });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 90000 });
    await page.waitForTimeout(600);
    const afterReload = await readSave(page);
    const bestRunsAfter = {};
    for (const trackId of Object.keys(ledger.bestLaps)) bestRunsAfter[trackId] = await readBestRun(page, trackId);
    expect(afterReload && afterReload.credits === beforeReload.credits, "reload credits",
      "before " + (beforeReload ? beforeReload.credits : "none") + " after " + (afterReload ? afterReload.credits : "none"));
    expect(JSON.stringify(afterReload && afterReload.owned) === JSON.stringify(beforeReload && beforeReload.owned), "reload owned cars",
      "before " + JSON.stringify(beforeReload && beforeReload.owned) + " after " + JSON.stringify(afterReload && afterReload.owned));
    for (const trackId of Object.keys(ledger.bestLaps)) {
      const a = bestRunsAfter[trackId];
      const b = bestRunsBefore[trackId];
      expect(!!a && !!b && a.lapTime === b.lapTime && a.score === b.score, "reload best lap",
        trackId + ": before " + JSON.stringify(b) + " after " + JSON.stringify(a));
    }
    if (beforeReload.modeBests || afterReload.modeBests) {
      expect(JSON.stringify(beforeReload.modeBests) === JSON.stringify(afterReload.modeBests), "reload mode bests",
        "mode bests changed across reload");
    }

    // Fault checks: drift, memory, FPS, audio, input, page errors, reload.
    const playSamples = samples.filter((s) => s.fps != null && s.modeBefore === "play");
    const usable = playSamples.length >= 2 ? playSamples : samples.filter((s) => s.fps != null);
    if (usable.length >= 2) {
      const first = usable[0];
      const last = usable[usable.length - 1];
      if (last.fps < 30) fault("low end FPS", "end FPS " + last.fps + " is below 30");
      if (last.p95Ms != null && last.p95Ms > 50) fault("frame time", "end p95 " + last.p95Ms + "ms is above 50ms");
      if (first.fps > 0 && last.fps < first.fps * 0.75) {
        fault("FPS decay", "FPS fell from " + first.fps + " start to " + last.fps + " end (" + round(last.fps / first.fps * 100, 0) + "%)");
      }
      const recent = samples.filter((s) => s.modeBefore === "play").slice(-5);
      const recentAvg = recent.length ? recent.reduce((a, s) => a + s.fps, 0) / recent.length : last.fps;
      if (first.fps > 0 && recentAvg < first.fps * 0.8) {
        fault("FPS decay", "late average FPS " + round(recentAvg, 1) + " vs start " + first.fps);
      }
      // Memory: compare a settled baseline (first sample after ~1 minute if
      // present) with the end; allow GC noise, fault on unbounded growth.
      const baseline = samples.find((s) => s.elapsedSec >= 60) || first;
      const growth = last.heapMB - baseline.heapMB;
      if (growth > 25 && growth > baseline.heapMB * 0.5) {
        fault("memory growth", "JS heap grew from " + baseline.heapMB + " MB to " + last.heapMB + " MB (+" + round(growth, 2) + " MB)");
      }
      if (samples.length >= 4) {
        const mid = samples[Math.floor(samples.length / 2)];
        if (last.heapMB > mid.heapMB * 1.5 && last.heapMB > mid.heapMB + 20) {
          fault("memory growth", "JS heap kept rising: mid " + mid.heapMB + " MB, end " + last.heapMB + " MB");
        }
      }
      const firstNodes = baseline.domNodes || 0;
      const lastNodes = last.domNodes || 0;
      if (firstNodes > 0 && lastNodes > firstNodes * 2 && lastNodes - firstNodes > 200) {
        fault("DOM growth", "DOM nodes grew from " + firstNodes + " to " + lastNodes);
      }
      if (audioWorstDrift !== 1 && Math.abs(audioWorstDrift - 1) > 0.15) {
        fault("audio clock drift", "AudioContext clock ratio " + audioWorstDrift + " at sample " + Math.round((audioWorstAt - sessionStart) / 1000) + "s");
      }
      const maxContexts = Math.max(...samples.map((s) => s.audioContexts || 0));
      if (maxContexts > 4) fault("audio contexts", "AudioContext instances grew to " + maxContexts);
    } else {
      fault("no FPS samples", "no usable frame samples were recorded");
    }

    const legacyInputs = runs.map((r) => r.inputLagMs).filter((x) => typeof x === "number");
    if (legacyInputs.length >= 2) {
      const firstInput = legacyInputs[0];
      const lastInput = legacyInputs[legacyInputs.length - 1];
      if (firstInput > 0 && lastInput > Math.max(250, firstInput * 3)) {
        fault("input lag", "first gas response " + firstInput + "ms, late response " + lastInput + "ms");
      }
    }

    // Page errors: any error at all is a fault.
    for (const e of rawErrors) fault("page error", e.message);
    const reloadErrors = rawErrors.filter((e) => e.elapsedSec > Math.floor((durationMs + 15000) / 1000));
    if (reloadErrors.length) fault("reload errors", reloadErrors.length + " error(s) after reload");

    const startSample = samples[0] || null;
    const endSample = samples[samples.length - 1] || null;
    const report = {
      ok: faults.length === 0,
      url,
      viewport: "390x844",
      quality: initialSave.quality || "low",
      sound: opts.sound,
      minutesPlanned: opts.minutes,
      durationSec: Math.round((Date.now() - sessionStart) / 1000),
      start: startSample ? { fps: startSample.fps, p95Ms: startSample.p95Ms, heapMB: startSample.heapMB, domNodes: startSample.domNodes, audioContexts: startSample.audioContexts } : null,
      end: endSample ? { fps: endSample.fps, p95Ms: endSample.p95Ms, heapMB: endSample.heapMB, domNodes: endSample.domNodes, audioContexts: endSample.audioContexts } : null,
      audioWorstDrift,
      calendar: { start: new Date(sessionStart).toISOString(), end: new Date().toISOString() },
      runs: runs.length,
      completedRuns: runs.filter((r) => r.type === "complete").length,
      quitRuns: runs.filter((r) => r.type === "quit").length,
      purchases,
      save: {
        initial: { credits: initialSave.credits, owned: initialSave.owned },
        beforeReload: { credits: beforeReload.credits, owned: beforeReload.owned },
        afterReload: { credits: afterReload.credits, owned: afterReload.owned },
        expectedCredits: ledger.credits,
        resultCredits: ledger.resultCredits,
        quitCredits: ledger.quitCredits,
        purchaseCost: ledger.purchaseCost,
        bestLaps: ledger.bestLaps,
        modeBestsAfterReload: afterReload.modeBests || null,
        bestRunsAfterReload: bestRunsAfter
      },
      samples,
      runLog: runs,
      pageErrors: rawErrors,
      faults
    };
    if (opts.out) {
      mkdirSync(dirname(resolve(opts.out)), { recursive: true });
      writeFileSync(resolve(opts.out), JSON.stringify(report, null, 2) + "\n");
      console.log("report written: " + resolve(opts.out));
    }
    console.log("soak " + (report.ok ? "PASS" : "FAIL") + " sound " + report.sound + " after " + clock(report.durationSec) + ": " +
      "start " + (report.start ? report.start.fps + " fps / " + report.start.heapMB + " MB" : "--") +
      ", end " + (report.end ? report.end.fps + " fps / " + report.end.heapMB + " MB" : "--") +
      ", runs " + report.runs + ", faults " + faults.length);
  } catch (err) {
    failure = err;
    fault("run failed", err && err.stack ? err.stack : String(err));
  } finally {
    await context.close().catch(() => {});
    await browser.close().catch(() => {});
    if (server) await server.close().catch(() => {});
  }
  if (failure || faults.length) process.exit(1);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
