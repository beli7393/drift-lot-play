#!/usr/bin/env node
/* SLIDE CITY — phone sound lifecycle check.
   Runs the built game in mobile Chromium at 390x844 and checks:
     1. no AudioContext before the first tap; the first tap builds it once
     2. engine pitch/volume and wind follow speed; update cost stays under 1 ms
     3. silent switch category is ambient when the browser exposes it
     4. the mute button updates the save and survives a reload
     5. Retry and Quit reuse the same context and keep one music timer
     6. lock/unlock (page hidden then visible) and blur/focus resume without a glitch
        or a second AudioContext
   Usage: node tools/sound-check.js [--local] [--out FILE.json] [--live] */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { startStaticServer } from "./static-server.js";
import { loadPlaywright, MOBILE_UA, watchPage, argValue } from "./ui-check-helpers.js";

const LIVE = process.argv.includes("--live");
const OUT = argValue("--out", null);

function round(n, d) { const k = 10 ** d; return Math.round(n * k) / k; }

async function main() {
  const server = LIVE ? null : await startStaticServer(new URL("..", import.meta.url).pathname);
  const url = LIVE ? "https://beli7393.github.io/drift-lot-play/" : server.url;
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--enable-unsafe-swiftshader",
      "--use-angle=swiftshader", "--mute-audio", "--enable-precise-memory-info"]
  });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: MOBILE_UA
  });
  await context.addInitScript(() => {
    try {
      Object.defineProperty(navigator, "audioSession", { value: { type: "playback" }, configurable: true });
    } catch (err) { /* browser without audioSession */ }
  });
  const page = await context.newPage();
  const errors = [];
  watchPage(page, errors);
  const checks = [];
  function check(name, ok, detail) {
    checks.push({ name, ok: !!ok, detail: detail === undefined ? "" : String(detail) });
    console.log((ok ? "PASS " : "FAIL ") + name + (detail !== undefined ? ": " + detail : ""));
    if (!ok) throw new Error("sound check failed: " + name + " (" + detail + ")");
  }
  const qa = () => page.evaluate(() => (window.__driftAudioQa ? window.__driftAudioQa() : null));
  const save = () => page.evaluate(() => { try { return JSON.parse(localStorage.getItem("driftlot.save") || "null"); } catch (err) { return null; } });
  const waitPlay = () => page.waitForFunction(() => window.__driftRq && window.__driftRq().m === "play", null, { timeout: 45000 });
  const waitTitle = () => page.waitForFunction(() => {
    const el = document.getElementById("screen-start");
    return el && !el.classList.contains("hidden") && document.getElementById("pause").classList.contains("hidden");
  }, null, { timeout: 30000 });
  async function startFree() {
    await waitTitle();
    await page.locator("#startBtn").tap();
    await page.locator("#screen-modes").waitFor({ state: "visible", timeout: 15000 });
    await page.locator('#modeList .mode-card[data-mode="free"]').tap();
    await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 15000 });
    await page.locator('#trackList .track-card[data-id="city"]').tap();
    await waitPlay();
  }
  async function press(name, on) {
    await page.evaluate(({ name, on }) => {
      const b = document.querySelector('.tbtn[data-input="' + name + '"]');
      if (b) b.dispatchEvent(new PointerEvent(on ? "pointerdown" : "pointerup", {
        bubbles: true, cancelable: true, pointerId: 9, pointerType: "touch", isPrimary: true
      }));
    }, { name, on });
  }
  try {
    await page.goto(url + "?recoverqa=1", { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
    let a = await qa();
    check("sound waits for the first tap", a && a.state === "none" && a.builds === 0, "state " + (a && a.state) + " builds " + (a && a.builds));

    await page.locator("#startBtn").tap();
    await waitPlay();
    a = await qa();
    check("first tap builds one AudioContext", a.builds === 1 && a.state === "running", "builds " + a.builds + " state " + a.state);
    check("silent switch category is ambient", a.audioSession === "ambient", "audioSession " + a.audioSession);
    check("first race hint is visible on the first race", await page.locator("#hudFirstHint").evaluate((el) => el.classList.contains("show")));

    // Drive for a moment: gas + steer should lift engine pitch and wind.
    const beforeDrive = a;
    await press("gas", true);
    await press("right", true);
    await page.waitForTimeout(2400);
    await page.evaluate(() => {
      const b = document.querySelector('.tbtn[data-input="gas"]');
      if (b) b.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, cancelable: true, pointerId: 9, pointerType: "touch", isPrimary: true }));
      const r = document.querySelector('.tbtn[data-input="right"]');
      if (r) r.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, cancelable: true, pointerId: 9, pointerType: "touch", isPrimary: true }));
    });
    a = await qa();
    check("engine pitch follows speed and gear", a.enginePitch > beforeDrive.enginePitch && a.engineGain > 0.0002,
      "pitch " + round(beforeDrive.enginePitch, 1) + " -> " + round(a.enginePitch, 1) + " Hz, gain " + round(a.engineGain, 4));
    check("wind rises at speed", a.windGain > beforeDrive.windGain, "wind " + round(beforeDrive.windGain, 5) + " -> " + round(a.windGain, 5));
    check("audio update cost stays under 1 ms per frame",
      a.perf && a.perf.frames > 30 && a.perf.avgMs < 1,
      "avg " + round(a.perf.avgMs, 4) + " ms, max " + round(a.perf.maxMs, 4) + " ms over " + a.perf.frames + " frames");

    // Mute button and saved choice.
    check("mute button is visible in the race HUD", await page.locator("#muteBtn").isVisible());
    await page.locator("#muteBtn").tap();
    await page.waitForTimeout(250);
    a = await qa();
    check("mute stops sound and saves the choice",
      a.soundOn === false && a.state === "suspended" && (await save()).soundOn === false,
      "soundOn " + a.soundOn + " state " + a.state + " save " + (await save()).soundOn);
    await page.locator("#muteBtn").tap();
    await page.waitForTimeout(350);
    a = await qa();
    check("unmute restores the same context and saves", a.soundOn === true && a.state === "running" && a.builds === 1 && (await save()).soundOn === true,
      "soundOn " + a.soundOn + " state " + a.state + " builds " + a.builds);

    // Retry: one context, one timer, running.
    await page.locator("#pauseBtn").tap();
    await page.locator("#pause").waitFor({ state: "visible", timeout: 8000 });
    await page.locator("#pauseRestart").tap();
    await page.locator("#pauseConfirmYes").tap();
    await waitPlay();
    await page.waitForTimeout(400);
    a = await qa();
    check("retry reuses the graph without a glitch", a.builds === 1 && a.state === "running" && a.musicTimer === true,
      "builds " + a.builds + " state " + a.state + " timer " + a.musicTimer);

    // Quit to title: same graph, menu music running.
    await page.locator("#pauseBtn").tap();
    await page.locator("#pause").waitFor({ state: "visible", timeout: 8000 });
    await page.locator("#pauseQuit").tap();
    await page.locator("#pauseConfirmYes").tap();
    await waitTitle();
    await page.waitForTimeout(450);
    a = await qa();
    check("quit reuses the graph without a glitch", a.builds === 1 && a.state === "running" && a.musicTimer === true,
      "builds " + a.builds + " state " + a.state + " timer " + a.musicTimer);

    // Lock screen: hide the page and fire visibilitychange, then come back.
    // Headless Chromium keeps tabs visible, so the document state is set the
    // same way a phone lock screen reports it to the page.
    await startFree();
    await page.waitForTimeout(300);
    await page.evaluate(() => {
      Object.defineProperty(document, "visibilityState", { configurable: true, get: () => "hidden" });
      Object.defineProperty(document, "hidden", { configurable: true, get: () => true });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await page.waitForTimeout(700);
    const hiddenState = await page.evaluate(() => ({ hidden: document.hidden, paused: document.body.classList.contains("paused") }));
    const hiddenAudio = await qa();
    check("locking the screen suspends the same context", hiddenState.hidden && hiddenState.paused && hiddenAudio.state === "suspended" && hiddenAudio.builds === 1,
      "hidden " + hiddenState.hidden + " paused " + hiddenState.paused + " state " + hiddenAudio.state + " builds " + hiddenAudio.builds);
    await page.evaluate(() => {
      Object.defineProperty(document, "visibilityState", { configurable: true, get: () => "visible" });
      Object.defineProperty(document, "hidden", { configurable: true, get: () => false });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await page.waitForTimeout(800);
    a = await qa();
    const pausedShown = await page.locator("#pause").isVisible().catch(() => false);
    check("returning from the lock screen resumes the same context", a.state === "running" && a.builds === 1 && a.musicTimer === true,
      "state " + a.state + " builds " + a.builds + " paused menu " + pausedShown + " timer " + a.musicTimer);
    await page.locator("#pauseResume").tap();
    await waitPlay();
    await page.waitForTimeout(400);
    a = await qa();
    check("resume after lock brings the engine back on the same graph", a.state === "running" && a.builds === 1 && a.engineGain > 0.0002,
      "state " + a.state + " builds " + a.builds + " engine gain " + round(a.engineGain, 4));

    // Focus loss: blur suspends, focus restores, no new context and no error.
    await page.evaluate(() => window.dispatchEvent(new Event("blur")));
    await page.waitForTimeout(350);
    const blurred = await qa();
    check("blur suspends the sound", blurred.state === "suspended" && blurred.builds === 1, "state " + blurred.state + " builds " + blurred.builds);
    await page.evaluate(() => window.dispatchEvent(new Event("focus")));
    await page.waitForTimeout(450);
    a = await qa();
    check("focus resumes the sound on the same graph", a.state === "running" && a.builds === 1 && a.musicTimer === true,
      "state " + a.state + " builds " + a.builds + " timer " + a.musicTimer);

    // Reload: the muted choice persists and sound still waits for a tap.
    await page.locator("#muteBtn").tap();
    await page.waitForTimeout(250);
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
    const reloaded = await save();
    const preTap = await qa();
    check("muted choice survives a reload and still waits for a tap",
      reloaded && reloaded.soundOn === false && preTap.state === "none" && preTap.builds === 0,
      "save soundOn " + (reloaded && reloaded.soundOn) + " state " + preTap.state);

    check("no page errors", errors.length === 0, errors.join("; "));
    const report = {
      ok: true,
      date: new Date().toISOString(),
      viewport: "390x844",
      checks,
      audioCostMs: { avg: round(a.perf.avgMs, 4), max: round(a.perf.maxMs, 4), frames: a.perf.frames },
      errors
    };
    if (OUT) {
      mkdirSync(dirname(resolve(OUT)), { recursive: true });
      writeFileSync(resolve(OUT), JSON.stringify(report, null, 2) + "\n");
      console.log("written " + resolve(OUT));
    }
    console.log("sound-check PASS: " + checks.length + " checks, audio update " + round(a.perf.avgMs, 4) + " ms/frame avg, " + round(a.perf.maxMs, 4) + " ms max");
  } finally {
    await context.close().catch(() => {});
    await browser.close().catch(() => {});
    if (server) await server.close().catch(() => {});
  }
}

main().catch((err) => {
  console.error("sound-check FAIL: " + (err && err.stack ? err.stack : err));
  process.exit(1);
});
