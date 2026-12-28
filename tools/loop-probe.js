#!/usr/bin/env node
/* SLIDE CITY v112 race loop probe. Serves the built game on 127.0.0.1 and
   opens it in headless Chromium at 390x844 on Low quality with touch controls.
   Walks the loop: mode pick, track pick, countdown, race, finish, results,
   restart, next race, back to menu and quit mid-race.
   Usage: node tools/loop-probe.js [--out report.json]
   Run `bash build.sh` first. */
import { writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./static-server.js";
import { loadPlaywright, MOBILE_UA, watchPage } from "./ui-check-helpers.js";
import { TRACKS } from "../src/tracks.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function argOut(argv) {
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--out" && argv[i + 1]) return argv[i + 1];
    if (argv[i].startsWith("--out=")) return argv[i].slice(6);
  }
  return null;
}

async function newPage(browser, errors) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent: MOBILE_UA
  });
  const page = await context.newPage();
  page.setDefaultTimeout(60000);
  watchPage(page, errors);
  await page.goto("about:blank");
  const url = globalThis.__probeUrl;
  await page.goto(url + "?recoverqa=1", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
  await page.evaluate((ids) => {
    localStorage.setItem("driftlot.save", JSON.stringify({
      guideDone: true,
      tutorialDone: true,
      difficultyPicked: true,
      difficulty: "normal",
      unlocked: ids.slice(),
      selectedTrackId: "city",
      selectedMode: "free",
      controls: "touch",
      quality: "low",
      soundOn: false,
      ghostOn: false,
      drivingLine: false
    }));
    localStorage.removeItem("driftlot.coach");
    localStorage.removeItem("driftlot.installHint");
    localStorage.removeItem("driftlot.installHintSeen");
    for (let i = localStorage.length - 1; i >= 0; i -= 1) {
      const key = localStorage.key(i);
      if (key && key.indexOf("driftlot.bestrun.") === 0) localStorage.removeItem(key);
    }
  }, TRACKS.map((t) => t.id));
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
  return { context, page };
}

async function pickModeTrack(page, mode, trackId) {
  await page.locator("#startBtn").click();
  await page.locator("#screen-modes").waitFor({ state: "visible", timeout: 10000 });
  await page.locator('#modeList .mode-card[data-mode="' + mode + '"]').click();
  await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 10000 });
  await page.waitForFunction((id) => !!document.querySelector('#trackList .track-card[data-id="' + id + '"]'), trackId, { timeout: 15000 });
  await page.locator('#trackList .track-card[data-id="' + trackId + '"]').click();
}

async function waitPlay(page) {
  await page.waitForFunction(() => window.__driftRq && window.__driftRq().m === "play", null, { timeout: 60000 });
}

function autopilot(page, trackId) {
  const track = TRACKS.find((t) => t.id === trackId);
  const samples = track.samples.map((s) => ({ x: s.x, z: s.z }));
  return page.evaluate((samples) => {
    const press = (name, on) => {
      const btn = document.querySelector('.tbtn[data-input="' + name + '"]');
      if (btn) {
        btn.dispatchEvent(new PointerEvent(on ? "pointerdown" : "pointerup", {
          bubbles: true, cancelable: true, pointerId: 11, pointerType: "touch", isPrimary: true
        }));
      }
    };
    const held = { left: false, right: false, gas: false };
    const set = (name, on) => {
      if (held[name] !== on) {
        held[name] = on;
        press(name, on);
      }
    };
    window.__auto = { stop: false };
    window.__autoStop = function () {
      window.__auto.stop = true;
      set("left", false);
      set("right", false);
      set("gas", false);
    };
    const wrap = (a) => {
      while (a > Math.PI) a -= Math.PI * 2;
      while (a < -Math.PI) a += Math.PI * 2;
      return a;
    };
    set("gas", true);
    function tick() {
      if (window.__auto.stop) return;
      const s = window.__driftRq();
      if (s.m === "play") {
        let best = 0;
        let bestDist = Infinity;
        for (let i = 0; i < samples.length; i += 1) {
          const dx = samples[i].x - s.x;
          const dz = samples[i].z - s.z;
          const d = dx * dx + dz * dz;
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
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

function makeCheck(checks) {
  return function check(name, ok, detail) {
    checks.push({ name, ok: !!ok, detail: detail === undefined ? "" : String(detail) });
    if (!ok) throw new Error(name + (detail !== undefined ? " (" + detail + ")" : ""));
  };
}

async function runResultsLoop(browser, url) {
  const errors = [];
  const { context, page } = await newPage(browser, errors);
  const checks = [];
  const check = makeCheck(checks);
  try {
    await pickModeTrack(page, "timeAttack", "city");
    await page.waitForFunction(() => {
      const s = window.__driftRq && window.__driftRq();
      return s && (s.m === "sweep" || s.m === "countdown");
    }, null, { timeout: 30000 });
    await page.waitForFunction(() => {
      const s = window.__driftRq && window.__driftRq();
      return s && s.m === "countdown";
    }, null, { timeout: 15000 });
    const countdownAt = await page.evaluate(() => performance.now());
    const before = await page.evaluate(() => window.__driftRq());
    await page.evaluate(() => {
      const btn = document.querySelector('.tbtn[data-input="left"]');
      btn.dispatchEvent(new PointerEvent("pointerdown", {
        bubbles: true, cancelable: true, pointerId: 9, pointerType: "touch", isPrimary: true
      }));
    });
    await page.waitForTimeout(400);
    const during = await page.evaluate(() => {
      const s = window.__driftRq();
      return { m: s.m, x: s.x, z: s.z, cd: document.getElementById("countdown").textContent };
    });
    await page.evaluate(() => {
      const btn = document.querySelector('.tbtn[data-input="left"]');
      btn.dispatchEvent(new PointerEvent("pointerup", {
        bubbles: true, cancelable: true, pointerId: 9, pointerType: "touch", isPrimary: true
      }));
    });
    check("steer tap does not skip the countdown", during.m === "countdown", during.m);
    check("car stays still before GO", during.x === before.x && during.z === before.z,
      before.x + "," + before.z + " -> " + during.x + "," + during.z);
    check("countdown label is visible", /^[123]$/.test(during.cd), during.cd);

    await waitPlay(page);
    const timing = await page.evaluate(() => ({
      ready: window.__driftRaceReadyAt,
      frame: window.__driftFirstRaceFrameAt,
      now: performance.now(),
      lap: window.__driftRq().bestLap
    }));
    check("the road is drawn before the race starts", timing.frame > 0 && timing.frame >= timing.ready,
      "ready " + Math.round(timing.ready) + " frame " + Math.round(timing.frame));
    const countdownMs = timing.now - countdownAt;
    check("countdown plays its full 3 s before play", countdownMs >= 2400, Math.round(countdownMs) + " ms");

    await autopilot(page, "city");
    await page.waitForFunction(() => {
      const s = window.__driftRq();
      return s && s.m === "over";
    }, null, { timeout: 60000 });
    await page.locator("#screen-over").waitFor({ state: "visible", timeout: 10000 });
    const result = await page.evaluate(() => {
      const save = JSON.parse(localStorage.getItem("driftlot.save") || "{}");
      const ghostRaw = localStorage.getItem("driftlot.bestrun.v1.city");
      const s = window.__driftRq();
      return {
        lap: document.getElementById("finalLap").textContent,
        lapLabel: document.getElementById("finalLapLabel").textContent,
        time: document.getElementById("finalTime").textContent,
        runBestLap: s.bestLap,
        modeBest: save.modeBests && save.modeBests.city && save.modeBests.city.timeAttack
          ? save.modeBests.city.timeAttack.bestTime : 0,
        ghost: ghostRaw ? JSON.parse(ghostRaw) : null,
        buttons: Array.from(document.querySelectorAll("#screen-over > .result-actions button"))
          .filter((b) => !b.hidden).map((b) => b.id),
        focus: document.activeElement && document.activeElement.id
      };
    });
    const fmt = (n) => n.toFixed(2) + "s";
    check("results show the best lap label and time", result.lapLabel === "Best lap" &&
      result.lap === fmt(result.runBestLap), result.lap + " vs " + fmt(result.runBestLap));
    check("saved mode best lap matches the result", Math.abs(result.modeBest - result.runBestLap) < 0.02,
      result.modeBest + " vs " + result.runBestLap);
    check("saved ghost lap matches the result", result.ghost && Math.abs(result.ghost.lapTime - result.runBestLap) < 0.02,
      result.ghost ? result.ghost.lapTime : "none");
    check("results offer clear next steps",
      ["againBtn", "raceAgainBtn", "nextRaceBtn", "shareBtn", "overMoreBtn"].every((id) => result.buttons.indexOf(id) !== -1),
      result.buttons.join(","));
    check("Retry has focus on results", result.focus === "againBtn", result.focus);

    await page.locator("#againBtn").click();
    await waitPlay(page);
    const restart = await page.evaluate(() => ({
      over: !document.getElementById("screen-over").classList.contains("hidden"),
      score: window.__driftRq().score,
      lap: window.__driftRq().lap,
      bestLap: window.__driftRq().bestLap,
      hudScore: document.getElementById("score").textContent,
      hudBest: document.getElementById("hudBest").textContent,
      timeLeft: window.__driftRq().timeLeft
    }));
    check("restart hides the old results", !restart.over);
    check("restart clears the old run", restart.score === 0 && restart.lap === 0 && restart.bestLap === 0 &&
      restart.hudScore === "0" && restart.timeLeft > 80,
      "score " + restart.score + " lap " + restart.lap + " hud " + restart.hudScore + " time " + restart.timeLeft);
  } finally {
    await context.close();
  }
  return { scenario: "time attack results and restart", ok: checks.every((c) => c.ok), checks, errors };
}

async function runNextRace(browser, url) {
  const errors = [];
  const { context, page } = await newPage(browser, errors);
  const checks = [];
  const check = makeCheck(checks);
  try {
    await pickModeTrack(page, "checkpointRush", "city");
    await page.locator("#screen-over").waitFor({ state: "visible", timeout: 60000 });
    await page.locator("#nextRaceBtn").click();
    await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 10000 });
    const state = await page.evaluate(() => {
      const save = JSON.parse(localStorage.getItem("driftlot.save") || "{}");
      const card = document.querySelector('#trackList .track-card.selected');
      return {
        mode: window.__driftRq().m,
        tracksShown: !document.getElementById("screen-tracks").classList.contains("hidden"),
        overShown: !document.getElementById("screen-over").classList.contains("hidden"),
        selected: save.selectedTrackId,
        card: card ? card.dataset.id : "",
        focus: document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.id : ""
      };
    });
    check("Next race opens the track picker", state.tracksShown && !state.overShown && state.mode === "select",
      state.mode);
    check("picker highlights the next unlocked track", state.selected === "coast" && state.card === "coast" &&
      state.focus === "coast", state.selected + " card " + state.card + " focus " + state.focus);
  } finally {
    await context.close();
  }
  return { scenario: "next race to picker", ok: checks.every((c) => c.ok), checks, errors };
}

async function runBackButton(browser, url) {
  const errors = [];
  const { context, page } = await newPage(browser, errors);
  const checks = [];
  const check = makeCheck(checks);
  try {
    await pickModeTrack(page, "checkpointRush", "city");
    await page.locator("#screen-over").waitFor({ state: "visible", timeout: 60000 });
    await page.goBack({ waitUntil: "domcontentloaded", timeout: 5000 });
    await page.waitForTimeout(250);
    const state = await page.evaluate(() => ({
      alive: !!window.__driftBooted && typeof window.__driftRq === "function",
      mode: window.__driftRq().m,
      modesShown: !document.getElementById("screen-modes").classList.contains("hidden"),
      overShown: !document.getElementById("screen-over").classList.contains("hidden"),
      startShown: !document.getElementById("screen-start").classList.contains("hidden")
    }));
    check("browser Back on results stays in the game on the mode menu", state.alive && state.mode === "modes" &&
      state.modesShown && !state.overShown, state.mode);
    await page.locator("#modesBack").click();
    await page.waitForTimeout(250);
    const title = await page.evaluate(() => ({
      mode: window.__driftRq().m,
      startShown: !document.getElementById("screen-start").classList.contains("hidden")
    }));
    check("Back from the mode menu returns to the title", title.mode === "title" && title.startShown, title.mode);
  } finally {
    await context.close();
  }
  return { scenario: "result back button", ok: checks.every((c) => c.ok), checks, errors };
}

async function runQuit(browser, url) {
  const errors = [];
  const { context, page } = await newPage(browser, errors);
  const checks = [];
  const check = makeCheck(checks);
  try {
    await pickModeTrack(page, "free", "city");
    await waitPlay(page);
    await autopilot(page, "city");
    await page.waitForFunction(() => {
      const s = window.__driftRq();
      return s && s.m === "play" && s.lap >= 1 && s.bestLap > 0;
    }, null, { timeout: 60000 });
    await page.evaluate(() => window.__autoStop());
    const earned = await page.evaluate(() => window.__driftRq());
    await page.locator("#pauseBtn").click();
    await page.locator("#pause").waitFor({ state: "visible", timeout: 5000 });
    await page.locator("#pauseQuit").click();
    await page.locator("#pauseConfirmYes").waitFor({ state: "visible", timeout: 5000 });
    await page.locator("#pauseConfirmYes").click();
    await page.waitForTimeout(300);
    const state = await page.evaluate(() => {
      const save = JSON.parse(localStorage.getItem("driftlot.save") || "{}");
      const ghostRaw = localStorage.getItem("driftlot.bestrun.v1.city");
      return {
        mode: window.__driftRq().m,
        startShown: !document.getElementById("screen-start").classList.contains("hidden"),
        city: save.tracks && save.tracks.city ? save.tracks.city : null,
        credits: save.credits,
        ghost: ghostRaw ? JSON.parse(ghostRaw) : null,
        best: localStorage.getItem("driftlot.best")
      };
    });
    check("quit returns to the title", state.mode === "title" && state.startShown, state.mode);
    check("quit keeps the best score", state.city && state.city.bestScore >= Math.round(earned.score) && state.city.bestScore > 0,
      state.city ? state.city.bestScore + " vs " + earned.score : "none");
    check("quit keeps the best lap", state.city && Math.abs(state.city.bestTime - earned.bestLap) < 0.02,
      state.city ? state.city.bestTime + " vs " + earned.bestLap : "none");
    check("quit keeps the earned credits", state.credits > 0, state.credits);
    check("quit keeps the saved lap ghost", state.ghost && Math.abs(state.ghost.lapTime - earned.bestLap) < 0.02,
      state.ghost ? state.ghost.lapTime : "none");
  } finally {
    await context.close();
  }
  return { scenario: "quit mid-race", ok: checks.every((c) => c.ok), checks, errors };
}

async function main() {
  const out = argOut(process.argv.slice(2));
  const { chromium } = loadPlaywright();
  const server = await startStaticServer(ROOT);
  globalThis.__probeUrl = server.url;
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--use-gl=angle", "--use-angle=gl",
      "--ignore-gpu-blocklist", "--enable-gpu", "--mute-audio"]
  });
  const results = [];
  let failed = false;
  const runs = [runResultsLoop, runNextRace, runBackButton, runQuit];
  try {
    for (const run of runs) {
      const res = await run(browser, server.url);
      results.push(res);
      console.log((res.ok ? "PASS " : "FAIL ") + res.scenario + " (" + res.checks.length + " checks, " +
        res.errors.length + " page errors)");
      if (!res.ok) failed = true;
    }
  } finally {
    await browser.close();
    await server.close();
  }
  const report = {
    ok: !failed && results.length === runs.length,
    viewport: "390x844",
    quality: "low",
    scenarios: results.length,
    pageErrors: results.reduce((n, r) => n + r.errors.length, 0),
    results
  };
  if (out) writeFileSync(resolve(out), JSON.stringify(report, null, 2) + "\n");
  console.log("loop-probe: " + (report.ok ? "PASS" : "FAIL") + ", scenarios " + report.scenarios +
    ", page errors " + report.pageErrors);
  if (!report.ok) process.exit(1);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
