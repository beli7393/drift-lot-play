/* SLIDE CITY v283 — fixed-session frame rate run.
   Reports the average FPS and the 1% low FPS on the title screen and in a
   fixed free-ride race, on desktop and on an emulated mid-range phone with CPU
   throttling. The race holds gas for the whole sample and uses a fixed touch
   steer pattern, so every run measures the same play session.

   Usage (from the repo root, after bash build.sh):
     node tools/fps-session.mjs
     node tools/fps-session.mjs --throttle 4 --seconds 6 --out fps-v283.json
     node tools/fps-session.mjs --url https://beli7393.github.io/drift-lot-play/
     node tools/fps-session.mjs --gpu swiftshader

   Options: --url, --root, --out, --throttle (phone CPU throttle, default 4),
   --seconds (race sample, default 6), --title-seconds (default 3),
   --warmup (default 1), --gpu (default | swiftshader | angle), --json.
   The page loads with ?fps=1 so the on-screen debug counter is on and its
   readout is checked at the end of each session. */
import fs from "node:fs";
import path from "node:path";
import { startStaticServer } from "./static-server.js";
import { MOBILE_UA, argValue, loadPlaywright, watchPage } from "./ui-check-helpers.js";
import { fpsSummary } from "../src/debugFps.js";

const TRACKS = ["city", "coast", "mountain", "dock", "desert", "harbor", "snow", "motorway", "oldtown", "valley", "canyon", "quarry", "greenhell", "midnightbay", "firegorge", "neondistrict", "backstreet", "seaboard"];
const EXPLICIT_URL = argValue("--url", "");
const ROOT = path.resolve(argValue("--root", fs.existsSync("drift-lot/sw.js") ? "drift-lot" : "."));
const OUT = argValue("--out", "");
const THROTTLE = Math.max(1, Number(argValue("--throttle", "4")) || 4);
const SECONDS = Math.max(1, Number(argValue("--seconds", "6")) || 6);
const TITLE_SECONDS = Math.max(1, Number(argValue("--title-seconds", "3")) || 3);
const WARMUP = Math.max(0, Number(argValue("--warmup", "1")) || 0);
const GPU = argValue("--gpu", "default");
const JSON_ONLY = argValue("--json", "0") === "1";

const SESSIONS = [
  { id: "desktop", label: "Desktop 1280x720", viewport: { width: 1280, height: 720 }, dpr: 1, mobile: false, throttle: 1 },
  { id: "phone", label: "Phone 390x844 @2x, CPU " + THROTTLE + "x", viewport: { width: 390, height: 844 }, dpr: 2, mobile: true, throttle: THROTTLE }
];

const SAVE_BASE = {
  guideDone: true,
  tutorialDone: true,
  difficultyPicked: true,
  difficulty: "normal",
  unlocked: TRACKS.slice(),
  selectedTrackId: "city",
  selected: "kei_flatbed",
  selectedMode: "free",
  controls: "touch",
  quality: "auto",
  soundOn: false,
  ghostOn: false,
  drivingLine: false
};

function round(v, digits = 1) {
  const k = Math.pow(10, digits);
  return Math.round(v * k) / k;
}

function launchArgs() {
  const base = ["--no-sandbox", "--disable-dev-shm-usage", "--mute-audio"];
  if (GPU === "swiftshader") {
    return base.concat(["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]);
  }
  if (GPU === "angle") {
    return base.concat(["--use-gl=angle", "--use-angle=gl", "--ignore-gpu-blocklist", "--enable-gpu"]);
  }
  return base;
}

async function loadSeeded(page, url, quality) {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(({ seed, tracks, quality }) => {
    const save = Object.assign({}, seed, { unlocked: tracks, quality: quality });
    localStorage.setItem("driftlot.save", JSON.stringify(save));
    localStorage.setItem("driftlot.coach", "0");
    localStorage.setItem("driftlot.firstLaunchIntro", "1");
    localStorage.removeItem("driftlot.installHint");
  }, { seed: SAVE_BASE, tracks: TRACKS, quality });
  await page.reload({ waitUntil: "load", timeout: 90000 });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 90000 });
  await page.waitForTimeout(600);
}

/* Fixed play input: hold gas; steer left 0.4 s, right 0.4 s, straight 0.2 s
   in a 1 s loop. The same loop runs on every session. */
async function drive(page, action) {
  await page.evaluate((act) => {
    const press = (name, on) => {
      const btn = document.querySelector('.tbtn[data-input="' + name + '"]');
      if (!btn) return;
      btn.dispatchEvent(new PointerEvent(on ? "pointerdown" : "pointerup", {
        bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch", isPrimary: true
      }));
    };
    if (window.__fpsDrive && window.__fpsDrive.timer) window.clearInterval(window.__fpsDrive.timer);
    window.__fpsDrive = { press, timer: 0, started: performance.now() };
    ["left", "right", "brake", "gas", "nitro"].forEach((n) => press(n, false));
    if (act !== "start") return;
    press("gas", true);
    window.__fpsDrive.timer = window.setInterval(() => {
      const t = (performance.now() - window.__fpsDrive.started) % 1000;
      press("left", t < 400);
      press("right", t >= 400 && t < 800);
    }, 50);
  }, action);
}

async function stopDrive(page) {
  await page.evaluate(() => {
    if (window.__fpsDrive) {
      if (window.__fpsDrive.timer) window.clearInterval(window.__fpsDrive.timer);
      ["left", "right", "brake", "gas", "nitro"].forEach((n) => window.__fpsDrive.press(n, false));
      window.__fpsDrive = null;
    }
  }).catch(() => {});
}

async function waitRaceLive(page) {
  await page.waitForFunction(() => {
    const start = document.getElementById("screen-start");
    const cd = document.getElementById("countdown");
    const result = document.getElementById("screen-result");
    return start && start.classList.contains("hidden") &&
      result && result.classList.contains("hidden") &&
      cd && cd.classList.contains("hidden") &&
      document.body.classList.contains("racing");
  }, null, { timeout: 60000 });
}

async function measureWindow(page, seconds) {
  return page.evaluate((sec) => new Promise((resolve) => {
    const deltas = [];
    let start = 0;
    let prev = 0;
    function tick(ts) {
      if (!start) { start = ts; prev = ts; }
      const dt = ts - prev;
      prev = ts;
      if (dt > 0) deltas.push(dt);
      if (ts - start < sec * 1000) requestAnimationFrame(tick);
      else {
        const badge = document.getElementById("debugFps");
        const canvas = document.getElementById("scene");
        const qa = window.__driftFxQa ? window.__driftFxQa() : null;
        resolve({
          deltas,
          debugBadge: badge ? badge.textContent : null,
          canvas: canvas ? { width: canvas.width, height: canvas.height } : null,
          viewport: { width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio },
          level: qa ? qa.frameGuardLevel : null,
          effects: qa ? qa.effectsLevel : null
        });
      }
    }
    requestAnimationFrame(tick);
  }), seconds);
}

async function runSession(browser, baseUrl, session) {
  const context = await browser.newContext({
    viewport: session.viewport,
    deviceScaleFactor: session.dpr,
    isMobile: session.mobile,
    hasTouch: session.mobile,
    userAgent: session.mobile ? MOBILE_UA : undefined,
    serviceWorkers: "block"
  });
  const page = await context.newPage();
  page.setDefaultTimeout(90000);
  const errors = [];
  watchPage(page, errors);
  await page.addInitScript(({ mobile }) => {
    if (!mobile) return;
    try { Object.defineProperty(Navigator.prototype, "deviceMemory", { get: () => 4, configurable: true }); } catch (err) {}
    try { Object.defineProperty(Navigator.prototype, "hardwareConcurrency", { get: () => 8, configurable: true }); } catch (err) {}
  }, { mobile: session.mobile });
  const client = await context.newCDPSession(page);
  if (session.throttle > 1) await client.send("Emulation.setCPUThrottlingRate", { rate: session.throttle });
  const url = baseUrl + (baseUrl.indexOf("?") >= 0 ? "&" : "?") + "fps=1";
  const result = { id: session.id, label: session.label, throttle: session.throttle, viewport: session.viewport, dpr: session.dpr, errors: [] };
  try {
    await loadSeeded(page, url, "auto");
    result.title = Object.assign({ debugBadge: null }, await measureWindow(page, TITLE_SECONDS).then((raw) => {
      const stats = fpsSummary(raw.deltas);
      return Object.assign(stats, { debugBadge: raw.debugBadge, canvas: raw.canvas });
    }));
    /* The card can sit below the fold on a 1280x720 title, so click the
       button directly instead of failing a viewport hit test. */
    await page.evaluate(() => {
      const card = document.getElementById("freeRideCard");
      if (!card) throw new Error("free ride card not found");
      card.click();
    });
    await waitRaceLive(page);
    if (WARMUP > 0) await page.waitForTimeout(WARMUP * 1000);
    await drive(page, "start");
    await page.waitForTimeout(700);
    const rawRace = await measureWindow(page, SECONDS);
    await stopDrive(page);
    result.race = Object.assign(fpsSummary(rawRace.deltas), {
      debugBadge: rawRace.debugBadge,
      canvas: rawRace.canvas,
      level: rawRace.level,
      effects: rawRace.effects,
      viewport: rawRace.viewport
    });
    result.title.avgFps = round(result.title.avgFps, 1);
    result.title.low1Fps = round(result.title.low1Fps, 1);
    result.errors = errors.slice();
    if (!rawRace.deltas.length) throw new Error("no race frames measured");
  } catch (err) {
    result.errors.push("session failed: " + (err && err.message ? err.message : String(err)));
  } finally {
    await stopDrive(page).catch(() => {});
    await context.close();
  }
  return result;
}

function table(report) {
  const lines = [];
  lines.push("SLIDE CITY fps session — fixed play session, debug flag ?fps=1");
  lines.push("Race: city free ride, gas held, fixed steer loop, " + SECONDS + " s sample after " + WARMUP + " s warmup. Title: " + TITLE_SECONDS + " s idle sample. Phone: 390x844 @2x, 4 GB / 8 core profile, CPU throttle " + THROTTLE + "x.");
  lines.push("");
  lines.push("| Device | Screen | Avg FPS | 1% low FPS | Mean ms | p99 ms | Worst ms | Frames | Canvas | Debug badge |");
  lines.push("|---|---|---:|---:|---:|---:|---:|---:|---|---|");
  for (const r of report.results) {
    for (const screen of ["title", "race"]) {
      const s = r[screen] || { avgFps: 0, low1Fps: 0, meanMs: 0, p99Ms: 0, worstMs: 0, frames: 0 };
      lines.push("| " + r.label + " | " + screen + " | " + s.avgFps + " | " + s.low1Fps + " | " + s.meanMs + " | " + s.p99Ms + " | " + s.worstMs + " | " + s.frames + " | " + (s.canvas ? s.canvas.width + "x" + s.canvas.height : "?") + " | " + (s.debugBadge || "-") + " |");
    }
  }
  lines.push("");
  return lines.join("\n") + "\n";
}

async function main() {
  let server = null;
  let baseUrl = EXPLICIT_URL;
  if (!baseUrl) {
    server = await startStaticServer(ROOT);
    baseUrl = server.url;
  }
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({ headless: true, args: launchArgs() });
  const report = {
    date: new Date().toISOString(),
    seconds: SECONDS,
    titleSeconds: TITLE_SECONDS,
    warmup: WARMUP,
    throttle: THROTTLE,
    gpu: GPU,
    url: baseUrl,
    results: []
  };
  let failed = false;
  try {
    for (const session of SESSIONS) {
      const res = await runSession(browser, baseUrl, session);
      report.results.push(res);
      if (res.errors.length) {
        failed = true;
        for (const e of res.errors) console.log(session.id + " error: " + e);
      }
    }
  } finally {
    await browser.close();
    if (server) await server.close();
  }
  report.ok = !failed && report.results.length === SESSIONS.length && report.results.every((r) => r.title && r.race && r.title.frames > 0 && r.race.frames > 0);
  if (OUT) fs.writeFileSync(path.resolve(OUT), JSON.stringify(report, null, 2) + "\n");
  if (JSON_ONLY) console.log(JSON.stringify(report, null, 2));
  else {
    console.log(table(report));
    for (const r of report.results) {
      if (r.title) console.log(r.id + " title: " + r.title.avgFps + " fps avg, " + r.title.low1Fps + " fps 1% low (" + r.title.frames + " frames)");
      if (r.race) console.log(r.id + " race:  " + r.race.avgFps + " fps avg, " + r.race.low1Fps + " fps 1% low (" + r.race.frames + " frames, level " + r.race.level + ", effects " + r.race.effects + ")");
    }
  }
  if (!report.ok) process.exit(1);
}

main().catch((err) => {
  console.error("fps-session failed: " + (err && err.stack ? err.stack : String(err)));
  process.exit(1);
});
