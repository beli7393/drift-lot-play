#!/usr/bin/env node
/* SLIDE CITY v83 low-end phone performance check.
   Runs the built game in real Chromium (mobile viewport, touch, ANGLE OpenGL
   on the machine GPU) with LOW quality (canvas scaled to 1x) and a CPU
   throttle. It measures frame intervals while scripted touch input drives the
   real daily run, GREEN HELL, MIDNIGHT BAY and FIRE GORGE, with the driving
   line on. A pass is steady 30 when mean FPS is at least 30 with p95 at or
   under 50 ms and p99 at or under 67 ms, and it also holds the v83 phone
   floor of 50 FPS (target 56 FPS).
   Usage:
     node tools/lowend-perf.js [--label before] [--quality low] [--out FILE.json]
       [--md FILE.md] [--throttle 4] [--seconds 7]
       [--viewports 375x667,390x844]
   --quality takes low, auto or high (default low).
   Exit code 1 on a page error or a failed measurement. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./static-server.js";
import { MOBILE_UA, argValue, loadPlaywright, watchPage } from "./ui-check-helpers.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const LABEL = argValue("--label", "run");
const OUT = argValue("--out", null);
const MD = argValue("--md", null);
const THROTTLE = Math.max(1, Number(argValue("--throttle", "4")) || 4);
const QUALITY = ["low", "auto", "high"].includes(argValue("--quality", "low")) ? argValue("--quality", "low") : "low";
const SECONDS = Math.max(3, Number(argValue("--seconds", "7")) || 7);
const VIEWPORTS = String(argValue("--viewports", "375x667,390x844"))
  .split(",")
  .map((part) => {
    const m = /^(\d+)x(\d+)$/.exec(part.trim());
    return m ? { width: Number(m[1]), height: Number(m[2]) } : null;
  })
  .filter(Boolean);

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
  const mean = sum / clean.length;
  const median = percentile(sorted, 50);
  const p95 = percentile(sorted, 95);
  const p99 = percentile(sorted, 99);
  const worst = sorted[sorted.length - 1];
  const span = sum;
  const fps = clean.length * 1000 / span;
  return {
    frames: clean.length,
    windowMs: round(span, 1),
    meanMs: round(mean, 2),
    medianMs: round(median, 2),
    p95Ms: round(p95, 2),
    p99Ms: round(p99, 2),
    worstMs: round(worst, 2),
    fps: round(fps, 1),
    steady30: fps >= 30 && p95 <= 50 && p99 <= 67,
    holds50: fps >= 50,
    meets56: fps >= 56
  };
}

async function loadSeeded(page, url, quality) {
  await page.goto(url, { waitUntil: "load", timeout: 60000 });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 }).catch(() => {});
  await page.evaluate(({ tracks, quality }) => {
    let s = {};
    try { s = JSON.parse(localStorage.getItem("driftlot.save") || "{}"); } catch (err) { s = {}; }
    s.guideDone = true;
    s.tutorialDone = true;
    s.difficultyPicked = true;
    s.difficulty = "normal";
    s.unlocked = tracks.slice();
    s.selectedTrackId = "greenhell";
    s.selected = "lot-hatch";
    s.selectedMode = "free";
    s.controls = "touch";
    s.quality = quality;
    s.soundOn = false;
    s.ghostOn = true;
    s.drivingLine = true;
    localStorage.setItem("driftlot.save", JSON.stringify(s));
    localStorage.setItem("driftlot.coach", "0");
    localStorage.removeItem("driftlot.installHint");
  }, { tracks: TRACKS_ALL, quality });
  await page.reload({ waitUntil: "load", timeout: 60000 });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
  await page.waitForTimeout(500);
}

async function drive(page, action) {
  await page.evaluate((act) => {
    const press = (name, on) => {
      const btn = document.querySelector('.tbtn[data-input="' + name + '"]');
      if (!btn) return;
      btn.dispatchEvent(new PointerEvent(on ? "pointerdown" : "pointerup", {
        bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch", isPrimary: true
      }));
    };
    if (window.__lowendDrive && window.__lowendDrive.timer) window.clearInterval(window.__lowendDrive.timer);
    window.__lowendDrive = { press, timer: 0, step: 0 };
    ["left", "right", "brake", "gas", "nitro"].forEach((n) => press(n, false));
    if (act !== "start") return;
    press("gas", true);
  }, action);
}

async function stopDrive(page) {
  await page.evaluate(() => {
    if (window.__lowendDrive) {
      if (window.__lowendDrive.timer) window.clearInterval(window.__lowendDrive.timer);
      ["left", "right", "brake", "gas", "nitro"].forEach((n) => window.__lowendDrive.press(n, false));
      window.__lowendDrive = null;
    }
  });
}

async function measureWindow(page, seconds) {
  return page.evaluate((sec) => new Promise((resolve) => {
    const deltas = [];
    const speeds = [];
    let start = 0;
    let prev = 0;
    let lastSpeedAt = 0;
    function tick(ts) {
      if (!start) { start = ts; prev = ts; }
      const dt = ts - prev;
      prev = ts;
      if (dt > 0) deltas.push(dt);
      if (ts - lastSpeedAt > 400) {
        lastSpeedAt = ts;
        const el = document.getElementById("speed");
        const n = Number(el ? el.textContent : 0);
        if (Number.isFinite(n)) speeds.push(n);
      }
      if (ts - start < sec * 1000) requestAnimationFrame(tick);
      else {
        const speedEl = document.getElementById("speed");
        const canvas = document.getElementById("scene");
        resolve({
          deltas,
          speeds,
          endSpeed: Number(speedEl ? speedEl.textContent : 0),
          canvas: canvas ? { width: canvas.width, height: canvas.height } : null,
          viewport: { width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio }
        });
      }
    }
    requestAnimationFrame(tick);
  }), seconds);
}

async function waitRaceLive(page) {
  await page.waitForFunction(() => {
    const start = document.getElementById("screen-start");
    const cd = document.getElementById("countdown");
    const result = document.getElementById("screen-result");
    return start && start.classList.contains("hidden") &&
      result && result.classList.contains("hidden") &&
      cd && cd.classList.contains("hidden");
  }, null, { timeout: 45000 });
  await page.waitForTimeout(900);
}

async function runScenario(browser, url, viewport, scenario, index) {
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 2,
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
  try {
    await loadSeeded(page, url, QUALITY);
    if (scenario === "daily") {
      await page.locator("#titleDaily").click();
    } else {
      await page.locator('#titleModes .title-mode-card[data-mode="free"]').click();
      await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 15000 });
      await page.locator('#trackList .track-card[data-id="' + scenario + '"]').click();
    }
    await waitRaceLive(page);
    await drive(page, "start");
    await page.waitForTimeout(1200);
    const raw = await measureWindow(page, SECONDS);
    await stopDrive(page);
    const stats = statsFrom(raw.deltas);
    if (!stats) throw new Error("not enough frames measured");
    const speeds = raw.speeds.filter((n) => Number.isFinite(n));
    return {
      viewport: viewport.width + "x" + viewport.height,
      scenario,
      throttle: THROTTLE,
      quality: QUALITY,
      cssViewport: raw.viewport,
      canvas: raw.canvas,
      meanSpeedKmh: speeds.length ? round(speeds.reduce((a, b) => a + b, 0) / speeds.length, 1) : 0,
      maxSpeedKmh: speeds.length ? Math.max(...speeds) : 0,
      ...stats,
      errors: errors.slice()
    };
  } finally {
    await stopDrive(page).catch(() => {});
    await context.close();
  }
}

function markdown(report) {
  const lines = [];
  lines.push("# SLIDE CITY v83 low-end phone performance (" + report.label + ")");
  lines.push("");
  lines.push("Headless Chromium with ANGLE OpenGL, mobile emulation with touch. Quality " + report.quality.toUpperCase() + ", CPU throttle " + report.throttle + "x, driving line on. Each row is a steady " + report.seconds + " s rAF window while scripted touch input drives the real race; frame time is the gap between frames.");
  lines.push("");
  lines.push("| Viewport | Scenario | Canvas | Mean ms | Median ms | p95 ms | p99 ms | Worst ms | FPS | Steady 30 fps | 50 fps floor | 56 fps target | Mean speed |");
  lines.push("|---|---|---|---:|---:|---:|---:|---:|---:|---|---|---|---:|");
  for (const r of report.results) {
    lines.push("| " + r.viewport + " | " + r.scenario + " | " + (r.canvas ? r.canvas.width + "x" + r.canvas.height : "?") +
      " | " + r.meanMs + " | " + r.medianMs + " | " + r.p95Ms + " | " + r.p99Ms + " | " + r.worstMs + " | " + r.fps +
      " | " + (r.steady30 ? "yes" : "NO") + " | " + (r.holds50 ? "yes" : "NO") + " | " + (r.meets56 ? "yes" : "NO") +
      " | " + r.meanSpeedKmh + " km/h |");
  }
  lines.push("");
  return lines.join("\n") + "\n";
}

async function main() {
  if (!VIEWPORTS.length) {
    console.error("No valid viewports given.");
    process.exit(1);
  }
  const server = await startStaticServer(ROOT);
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--use-gl=angle", "--use-angle=gl", "--ignore-gpu-blocklist", "--enable-gpu", "--mute-audio"]
  });
  const report = {
    label: LABEL,
    date: new Date().toISOString(),
    throttle: THROTTLE,
    seconds: SECONDS,
    quality: QUALITY,
    browser: "chromium headless ANGLE OpenGL",
    results: []
  };
  let failed = false;
  try {
    for (let i = 0; i < VIEWPORTS.length; i += 1) {
      for (const scenario of ["daily", "greenhell", "midnightbay", "firegorge"]) {
        const res = await runScenario(browser, server.url, VIEWPORTS[i], scenario, i);
        report.results.push(res);
        console.log(res.viewport + " " + scenario + ": " + res.fps + " fps, mean " + res.meanMs +
          " ms, median " + res.medianMs + " ms, p95 " + res.p95Ms + " ms, canvas " +
          (res.canvas ? res.canvas.width + "x" + res.canvas.height : "?") +
          ", speed " + res.meanSpeedKmh + " km/h" + (res.steady30 ? "" : " [NOT STEADY 30]") +
          (res.holds50 ? "" : " [UNDER 50 FPS]") + (res.meets56 ? "" : " [UNDER 56 FPS]"));
        if (res.errors.length) {
          failed = true;
          for (const e of res.errors) console.log("  error: " + e);
        }
      }
    }
  } finally {
    await browser.close();
    await server.close();
  }
  report.ok = !failed && report.results.every((r) => r.steady30 && r.holds50) && report.results.length === VIEWPORTS.length * 4;
  if (OUT) fs.writeFileSync(path.resolve(OUT), JSON.stringify(report, null, 2) + "\n");
  if (MD) fs.writeFileSync(path.resolve(MD), markdown(report));
  if (!report.ok) process.exit(1);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err && err.stack ? err.stack : err);
    process.exit(1);
  });
}
