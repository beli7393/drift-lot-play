#!/usr/bin/env node
/* SLIDE CITY v126 adaptive quality frame-time check.
   Runs the built game in headless Chromium (SwiftShader software GL) on a
   390x844 phone viewport, with the device pixel ratio set by --dpr (default 1,
   the low cap), a CPU throttle and the chosen quality mode. It drives the real
   free race on the city track with touch gas and measures rAF frame times.
   Usage:
     node tools/adaptive-perf.js [--label before] [--quality auto] [--dpr 1]
       [--throttle 4] [--seconds 12] [--viewport 390x844] [--out FILE.json]
   Exit code 1 on a page error or a failed measurement. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./static-server.js";
import { MOBILE_UA, argValue, loadPlaywright, watchPage } from "./ui-check-helpers.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(argValue("--root", path.resolve(HERE, "..")));
const LABEL = argValue("--label", "run");
const OUT = argValue("--out", null);
const DPR = Math.max(0.5, Number(argValue("--dpr", "1")) || 1);
const THROTTLE = Math.max(1, Number(argValue("--throttle", "4")) || 4);
const QUALITY = ["low", "auto", "high"].includes(argValue("--quality", "auto")) ? argValue("--quality", "auto") : "auto";
const SECONDS = Math.max(3, Number(argValue("--seconds", "12")) || 12);
const VIEW = /^(\d+)x(\d+)$/.exec(argValue("--viewport", "390x844")) || [null, "390", "844"];
const VIEWPORT = { width: Number(VIEW[1]), height: Number(VIEW[2]) };
const TRACKS_ALL = ["city", "coast", "mountain", "dock", "desert", "harbor", "snow", "motorway", "oldtown", "valley", "canyon", "quarry", "greenhell", "midnightbay", "firegorge"];

function round(n, d = 2) {
  const k = Math.pow(10, d);
  return Math.round(n * k) / k;
}

function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[idx];
}

function statsFrom(deltas) {
  const clean = deltas.filter((d) => Number.isFinite(d) && d > 0);
  if (clean.length < 10) return null;
  const sorted = clean.slice().sort((a, b) => a - b);
  const sum = clean.reduce((a, b) => a + b, 0);
  const fps = clean.length * 1000 / sum;
  return {
    frames: clean.length,
    meanMs: round(sum / clean.length),
    medianMs: round(percentile(sorted, 50)),
    p95Ms: round(percentile(sorted, 95)),
    p99Ms: round(percentile(sorted, 99)),
    worstMs: round(sorted[sorted.length - 1]),
    fps: round(fps, 1)
  };
}

async function main() {
  const server = await startStaticServer(ROOT);
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--use-gl=swiftshader", "--enable-unsafe-swiftshader", "--mute-audio"]
  });
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: DPR,
    isMobile: true,
    hasTouch: true,
    userAgent: MOBILE_UA
  });
  const page = await context.newPage();
  page.setDefaultTimeout(60000);
  const errors = [];
  watchPage(page, errors);
  const client = await context.newCDPSession(page);
  await client.send("Emulation.setCPUThrottlingRate", { rate: THROTTLE });
  let report = null;
  try {
    await page.goto(server.url + "?fxqa=1", { waitUntil: "load", timeout: 60000 });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 }).catch(() => {});
    await page.evaluate(({ tracks, quality }) => {
      let s = {};
      try { s = JSON.parse(localStorage.getItem("driftlot.save") || "{}"); } catch (err) { s = {}; }
      Object.assign(s, {
        guideDone: true, tutorialDone: true, difficultyPicked: true, difficulty: "normal",
        unlocked: tracks.slice(), selectedTrackId: "city", selected: "kei_flatbed", selectedMode: "free",
        controls: "touch", quality, soundOn: false, ghostOn: true, drivingLine: true
      });
      localStorage.setItem("driftlot.save", JSON.stringify(s));
      localStorage.setItem("driftlot.coach", "0");
      localStorage.setItem("driftlot.firstLaunchIntro", "1");
      localStorage.setItem("driftlot.qualityProbe", JSON.stringify({ pick: "medium", fps: 30 }));
      localStorage.removeItem("driftlot.installHint");
      localStorage.removeItem("driftlot.qualityProbe");
    }, { tracks: TRACKS_ALL, quality: QUALITY });
    await page.reload({ waitUntil: "load", timeout: 60000 });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
    await page.waitForTimeout(500);
    for (const sel of ["#guideSkip", "#difficultyNormal"]) {
      if (await page.locator(sel).isVisible().catch(() => false)) { await page.click(sel).catch(() => {}); await page.waitForTimeout(400); }
    }
    await page.locator('#titleModes .title-mode-card[data-mode="free"]').click();
    await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 15000 });
    await page.waitForTimeout(500);
    await page.locator('#trackList .track-card[data-id="city"]').click();
    await page.locator("#garageAction").waitFor({ state: "visible", timeout: 15000 });
    await page.locator("#garageAction").click();
    await page.waitForFunction(() => window.__driftRaceReadyAt > 0, null, { timeout: 60000 });
    await page.waitForFunction(() => {
      const cd = document.getElementById("countdown");
      const body = document.body;
      return cd && cd.classList.contains("hidden") && !body.classList.contains("sweeping") && body.classList.contains("racing");
    }, null, { timeout: 30000 });
    await page.waitForTimeout(300);
    await page.evaluate(() => {
      const press = (name, on) => {
        const btn = document.querySelector('.tbtn[data-input="' + name + '"]');
        if (btn) btn.dispatchEvent(new PointerEvent(on ? "pointerdown" : "pointerup", { bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch", isPrimary: true }));
      };
      press("gas", true);
    });
    await page.waitForTimeout(700);
    const raw = await page.evaluate((sec) => new Promise((resolve) => {
      const deltas = [];
      const levels = [];
      let start = 0;
      let prev = 0;
      let lastSample = 0;
      function tick(ts) {
        if (!start) { start = ts; prev = ts; }
        const dt = ts - prev;
        prev = ts;
        if (dt > 0) deltas.push({ t: ts - start, dt });
        if (ts - lastSample > 250) {
          lastSample = ts;
          const qa = typeof window.__driftFxQa === "function" ? window.__driftFxQa() : null;
          if (qa) levels.push({ t: Math.round(ts - start), level: qa.adaptiveLevel == null ? qa.effectsLevel : qa.adaptiveLevel, effects: qa.effectsLevel, locked: qa.adaptiveLocked });
        }
        if (ts - start < sec * 1000) requestAnimationFrame(tick);
        else {
          const canvas = document.getElementById("scene");
          const qa = typeof window.__driftFxQa === "function" ? window.__driftFxQa() : null;
          resolve({
            deltas,
            levels,
            qa,
            canvas: canvas ? canvas.width + "x" + canvas.height : "?",
            viewport: { width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio },
            speed: (document.getElementById("speed") || {}).textContent
          });
        }
      }
      requestAnimationFrame(tick);
    }), SECONDS);
    const stats = statsFrom(raw.deltas.map((d) => d.dt));
    if (!stats) throw new Error("not enough frames measured");
    const tail = statsFrom(raw.deltas.filter((d) => d.t >= SECONDS * 500).map((d) => d.dt));
    const levelChanges = [];
    let last = null;
    for (const s of raw.levels) {
      if (s.level !== last) { levelChanges.push({ t: s.t, level: s.level, effects: s.effects, locked: s.locked }); last = s.level; }
    }
    report = {
      label: LABEL,
      date: new Date().toISOString(),
      viewport: VIEWPORT.width + "x" + VIEWPORT.height,
      dpr: DPR,
      quality: QUALITY,
      throttle: THROTTLE,
      seconds: SECONDS,
      canvas: raw.canvas,
      cssViewport: raw.viewport,
      endSpeed: Number(raw.speed || 0),
      ...stats,
      secondHalf: tail,
      levelChanges,
      endQa: raw.qa,
      errors: errors.slice(),
      ok: errors.length === 0
    };
  } finally {
    await browser.close();
    await server.close();
  }
  console.log(JSON.stringify(report, null, 1));
  if (OUT) fs.writeFileSync(path.resolve(OUT), JSON.stringify(report, null, 2) + "\n");
  if (!report.ok) process.exit(1);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
