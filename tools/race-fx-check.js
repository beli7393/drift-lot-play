#!/usr/bin/env node
/* SLIDE CITY race effects check. Drives the real built game in headless Chromium
   with a small software-rendered canvas and checks the v66 race feel:
     - high speed draws speed lines on the overlay canvas
     - a drift shows the bright live drift score popup and builds the chain
     - a wall crash shows the impact ring
     - zero page errors
   Run `bash build.sh` first so the bundles match src/ (CI does).
   Usage: node tools/race-fx-check.js [--out DIR] [--report FILE]
   Exit code 1 on any failed check or page error. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./static-server.js";
import { argValue, loadPlaywright, watchPage } from "./ui-check-helpers.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = argValue("--out", null);
const REPORT = argValue("--report", null);
if (OUT) fs.mkdirSync(path.resolve(OUT), { recursive: true });

const { chromium } = loadPlaywright();
const server = await startStaticServer(ROOT);
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--mute-audio"]
});
const report = { url: server.url, checks: {}, ok: false };

/* Low quality and reduced motion must suppress the extra crash ring (and the
   reduced-motion CSS must hide the popup and ring even if shown). */
async function suppressionRun(kind) {
  const reduced = kind === "reduced";
  const ctx = await browser.newContext({
    viewport: { width: 420, height: 320 },
    deviceScaleFactor: 1,
    reducedMotion: reduced ? "reduce" : "no-preference"
  });
  await ctx.addInitScript(() => {
    try { Object.defineProperty(window, "devicePixelRatio", { get: () => 0.35 }); } catch (err) { /* keep dpr */ }
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(25000);
  const errors = [];
  watchPage(page, errors);
  try {
    await page.goto(server.url, { waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
    await page.evaluate((quality) => {
      const s = JSON.parse(localStorage.getItem("driftlot.save") || "{}");
      s.guideDone = true; s.tutorialDone = true; s.difficultyPicked = true; s.difficulty = "normal";
      s.unlocked = ["city", "motorway"]; s.selectedTrackId = "motorway"; s.selectedMode = "free";
      s.modeTips = { free: true };
      s.controls = "keyboard"; s.quality = quality; s.soundOn = false;
      localStorage.setItem("driftlot.save", JSON.stringify(s));
      localStorage.setItem("driftlot.coach", "1");
      localStorage.removeItem("driftlot.installHint");
    }, reduced ? "high" : "low");
    await page.reload({ waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
    await page.waitForTimeout(350);
    await page.locator("#startBtn").click();
    await page.locator("#screen-modes").waitFor({ state: "visible", timeout: 15000 });
    await page.locator('#modeList .mode-card[data-mode="free"]').click();
    await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 15000 });
    await page.locator('#trackList .track-card[data-id="motorway"]').click();
    await page.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 40000 });
    await page.locator("#countdown").waitFor({ state: "hidden", timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(300);
    let css = null;
    if (reduced) {
      css = await page.evaluate(() => {
        const pop = document.getElementById("driftPop");
        const ring = document.getElementById("impactRing");
        pop.classList.add("show"); ring.classList.add("hit");
        const out = { popOpacity: getComputedStyle(pop).opacity, ringOpacity: getComputedStyle(ring).opacity };
        pop.classList.remove("show"); ring.classList.remove("hit");
        return out;
      });
    }
    await page.keyboard.down("w");
    await page.keyboard.down("d");
    const toastShown = await page.waitForFunction(() => {
      const t = document.getElementById("toast");
      return t.classList.contains("show") && /Crash|Hit the edge|Hit the|Chain lost/i.test(t.textContent);
    }, null, { timeout: 12000 }).then(() => true).catch(() => false);
    const state = await page.evaluate(() => {
      const ring = document.getElementById("impactRing");
      const t = document.getElementById("toast");
      return { ringClass: ring ? ring.className : "", ringOpacity: ring ? getComputedStyle(ring).opacity : "0", toast: t.textContent };
    });
    await page.keyboard.up("w");
    await page.keyboard.up("d");
    const ringOff = !/hit/.test(state.ringClass);
    if (reduced) {
      return { kind, toastShown, ringOff, css, errors, ringClass: state.ringClass, toast: state.toast, ok: toastShown && ringOff && errors.length === 0 && !!css && css.popOpacity === "0" && css.ringOpacity === "0" };
    }
    return { kind, toastShown, ringOff, errors, ringClass: state.ringClass, toast: state.toast, ok: toastShown && ringOff && errors.length === 0 };
  } catch (err) {
    return { kind, ok: false, errors, error: String(err && err.message ? err.message : err) };
  } finally {
    await ctx.close().catch(() => {});
  }
}
try {
  /* Headless SwiftShader renders slowly. A small viewport and a reduced canvas
     scale keep the real race near real time while effects stay at High. */
  const ctx = await browser.newContext({ viewport: { width: 420, height: 320 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(() => {
    try { Object.defineProperty(window, "devicePixelRatio", { get: () => 0.35 }); } catch (err) { /* keep dpr */ }
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(25000);
  const errors = [];
  watchPage(page, errors);
  await page.goto(server.url, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("driftlot.save") || "{}");
    s.guideDone = true; s.tutorialDone = true; s.difficultyPicked = true; s.difficulty = "normal";
    s.unlocked = ["city", "motorway"]; s.selectedTrackId = "motorway"; s.selectedMode = "free";
    s.modeTips = { free: true };
    s.controls = "keyboard"; s.quality = "high"; s.soundOn = false;
    localStorage.setItem("driftlot.save", JSON.stringify(s));
    localStorage.setItem("driftlot.coach", "1");
    localStorage.removeItem("driftlot.installHint");
  });
  await page.reload({ waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
  await page.waitForTimeout(350);
  await page.locator("#startBtn").click();
  await page.locator("#screen-modes").waitFor({ state: "visible", timeout: 15000 });
  await page.locator('#modeList .mode-card[data-mode="free"]').click();
  await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 15000 });
  await page.locator('#trackList .track-card[data-id="motorway"]').click();
  await page.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 40000 });
  await page.locator("#countdown").waitFor({ state: "visible", timeout: 15000 }).catch(() => {});
  await page.locator("#countdown").waitFor({ state: "hidden", timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(300);

  // High speed: gas with small steering taps for the gentle bend.
  await page.keyboard.down("w");
  await page.keyboard.down("d");
  await page.waitForTimeout(35);
  await page.keyboard.up("d");
  const speedReached = await page.waitForFunction(() => Number(document.getElementById("speed").textContent) >= 48, null, { timeout: 15000 }).then(() => true).catch(() => false);
  if (speedReached) {
    await page.keyboard.down("d");
    await page.waitForTimeout(35);
    await page.keyboard.up("d");
  }
  const lines = await page.evaluate(() => {
    const c = document.getElementById("speedLines");
    if (!c) return { pixels: 0, width: 0, height: 0 };
    const g = c.getContext("2d");
    const data = g.getImageData(0, 0, c.width, c.height).data;
    let pixels = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 8) pixels += 1;
    return { pixels, width: c.width, height: c.height };
  });
  const speedNow = await page.locator("#speed").textContent();
  report.checks.speedLines = { speedReached, speed: Number(speedNow), pixels: lines.pixels, width: lines.width, height: lines.height, ok: speedReached && lines.pixels > 40 };
  if (OUT) await page.screenshot({ path: path.join(path.resolve(OUT), "race-speed.png"), timeout: 30000 });

  // Drift: hold gas, steer and hold the drift button until the live popup shows.
  await page.keyboard.down("d");
  await page.keyboard.down("Space");
  const popupShown = await page.waitForFunction(() => {
    const el = document.getElementById("driftPop");
    return !!el && el.classList.contains("show") && /DRIFT/.test(el.textContent);
  }, null, { timeout: 10000 }).then(() => true).catch(() => false);
  const drift = await page.evaluate(() => {
    const el = document.getElementById("driftPop");
    const r = el ? el.getBoundingClientRect() : null;
    return {
      popupClass: el ? el.className : "",
      popupText: el ? el.textContent : "",
      popupVisible: !!el && el.classList.contains("show") && !!r && r.width > 0 && r.height > 0,
      chain: Number(document.getElementById("chain").textContent),
      combo: document.getElementById("comboTag").textContent
    };
  });
  report.checks.driftPopup = { ...drift, shown: popupShown, ok: popupShown && drift.popupVisible && /^\+\d/.test(drift.popupText) && /DRIFT/.test(drift.popupText) && drift.chain > 0 };
  if (OUT) await page.screenshot({ path: path.join(path.resolve(OUT), "race-drift.png"), timeout: 30000 });
  await page.keyboard.up("Space");
  await page.keyboard.up("d");
  await page.keyboard.up("w");
  await page.waitForTimeout(150);

  // Crash: full throttle and steer into the wall until the impact ring fires.
  await page.keyboard.down("w");
  await page.keyboard.down("d");
  const ringShown = await page.waitForFunction(() => {
    const ring = document.getElementById("impactRing");
    return !!ring && ring.classList.contains("hit");
  }, null, { timeout: 12000 }).then(() => true).catch(() => false);
  const crash = await page.evaluate(() => {
    const ring = document.getElementById("impactRing");
    const t = document.getElementById("toast");
    return {
      ringClass: ring ? ring.className : "",
      ringOpacity: ring ? getComputedStyle(ring).opacity : "0",
      toast: t.textContent,
      toastClass: t.className
    };
  });
  report.checks.crashRing = { ...crash, shown: ringShown, ok: ringShown && /hit/.test(crash.ringClass) && /Hit|Crash|Chain lost/i.test(crash.toast) };
  if (OUT) await page.screenshot({ path: path.join(path.resolve(OUT), "race-crash.png"), timeout: 30000 });
  await page.keyboard.up("w");
  await page.keyboard.up("d");
  await page.waitForTimeout(200);
  await ctx.close();
  report.checks.lowQuality = await suppressionRun("low");
  report.checks.reducedMotion = await suppressionRun("reduced");
  report.errors = errors;
  report.ok = errors.length === 0 && Object.values(report.checks).every((c) => c.ok);
  for (const [name, c] of Object.entries(report.checks)) console.log("race fx " + name + ": " + (c.ok ? "PASS" : "FAIL") + " " + JSON.stringify(c));
  console.log("SLIDE CITY race fx check: " + (report.ok ? "PASS" : "FAIL") + " (errors " + errors.length + ")");
} catch (err) {
  report.error = String(err && err.message ? err.message : err);
  console.log("SLIDE CITY race fx check: FAIL " + report.error);
} finally {
  await browser.close().catch(() => {});
  await server.close();
}
if (REPORT) {
  fs.mkdirSync(path.dirname(path.resolve(REPORT)), { recursive: true });
  fs.writeFileSync(path.resolve(REPORT), JSON.stringify(report, null, 2) + "\n");
}
if (OUT || REPORT) console.log("Report: " + path.resolve(REPORT || path.join(OUT, "report.json")));
process.exit(report.ok ? 0 : 1);
