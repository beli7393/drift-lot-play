import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./static-server.js";
import { loadPlaywright, watchPage, MOBILE_UA } from "./ui-check-helpers.js";

const { chromium } = loadPlaywright();
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "docs/first-run-2026-12-24");
fs.mkdirSync(OUT, { recursive: true });
const server = await startStaticServer(ROOT);
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--mute-audio"]
});
const SIZES = [
  { name: "390x844", width: 390, height: 844 },
  { name: "844x390", width: 844, height: 390 }
];
const results = {};

async function seed(ctx, save) {
  await ctx.addInitScript((s) => {
    try {
      if (!localStorage.getItem("driftlot.save")) localStorage.setItem("driftlot.save", JSON.stringify(s));
      localStorage.removeItem("driftlot.installHint");
    } catch (e) {}
  }, save);
}

async function startFirstRace(page) {
  await page.goto(server.url, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
  await page.locator("#startBtn").click();
  await page.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 60000 });
  await page.waitForFunction(() => document.getElementById("countdown").classList.contains("hidden"), null, { timeout: 30000 });
}

async function touch(page, input, type) {
  await page.evaluate(({ input, type }) => {
    const el = document.querySelector('.tbtn[data-input="' + input + '"]');
    if (el) el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch", isPrimary: true }));
  }, { input, type });
}

async function waitGuideVisible(page) {
  await page.waitForFunction(() => {
    const el = document.getElementById("tutorialCard");
    if (!el || el.classList.contains("hidden")) return false;
    const cs = getComputedStyle(el);
    return cs.display !== "none" && cs.visibility !== "hidden";
  }, null, { timeout: 30000 });
  await page.waitForTimeout(200);
}

function snapshotGuide() {
  const el = document.getElementById("tutorialCard");
  const r = el.getBoundingClientRect();
  const btn = document.getElementById("tutorialSkip");
  const br = btn.getBoundingClientRect();
  const controls = Array.from(document.querySelectorAll("#touch .tbtn")).filter((c) => {
    const cs = getComputedStyle(c);
    return cs.display !== "none" && cs.visibility !== "hidden";
  }).map((c) => { const b = c.getBoundingClientRect(); return { input: c.dataset.input, l: b.left, t: b.top, r: b.right, b: b.bottom, w: b.width, h: b.height }; });
  const overlap = (a, b) => a.l < b.r - 0.5 && a.r > b.l + 0.5 && a.t < b.b - 0.5 && a.b > b.t + 0.5;
  const card = { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height };
  return {
    step: document.getElementById("tutorialStep").textContent,
    title: document.getElementById("tutorialTitle").textContent,
    body: document.getElementById("tutorialBody").textContent,
    keys: document.getElementById("tutorialKeys").textContent,
    cue: document.getElementById("tutorialCue").textContent,
    skip: btn.textContent,
    skipLabel: btn.getAttribute("aria-label"),
    skipSize: { w: br.width, h: br.height },
    card,
    inView: r.left >= -0.5 && r.top >= -0.5 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5,
    overflow: el.scrollHeight > el.clientHeight + 1,
    overflowX: document.documentElement.scrollWidth > innerWidth,
    controlsClear: controls.every((c) => !overlap(card, c)),
    save: (() => { try { return JSON.parse(localStorage.getItem("driftlot.save") || "{}"); } catch (e) { return {}; } })()
  };
}

for (const size of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: MOBILE_UA });
  await seed(ctx, { guideDone: true, tutorialDone: false, difficultyPicked: true, difficulty: "normal", quality: "low", unlocked: ["city"], selectedTrackId: "city", selectedMode: "free" });
  const page = await ctx.newPage();
  const errors = [];
  const failed = [];
  watchPage(page, errors);
  page.on("requestfailed", (r) => failed.push(r.url()));
  const info = { errors, failed };
  await startFirstRace(page);
  /* Hold GAS in real play to cross the start line and clear the gantry. */
  await touch(page, "gas", "pointerdown");
  await waitGuideVisible(page);
  await touch(page, "gas", "pointerup");
  info.step1 = await page.evaluate(snapshotGuide);
  await page.screenshot({ path: path.join(OUT, "guide-step1-" + size.name + ".png") });
  /* It waits for the player: no steering or drift keeps step 1. */
  await page.waitForTimeout(1000);
  info.waits = await page.evaluate(() => document.getElementById("tutorialStep").textContent);
  /* Coast to a gentle speed, then steer for step 1. */
  for (let i = 0; i < 16; i += 1) {
    const speed = await page.evaluate(() => parseFloat(document.getElementById("speed").textContent));
    if (speed < 32) break;
    await page.waitForTimeout(500);
  }
  await touch(page, "left", "pointerdown");
  await page.waitForFunction(() => document.getElementById("tutorialTitle").textContent === "Drift", null, { timeout: 15000 });
  await touch(page, "left", "pointerup");
  await page.waitForTimeout(500);
  info.step2Waits = await page.evaluate(() => ({ step: document.getElementById("tutorialStep").textContent, title: document.getElementById("tutorialTitle").textContent }));
  info.step2 = await page.evaluate(snapshotGuide);
  await page.screenshot({ path: path.join(OUT, "guide-step2-" + size.name + ".png") });
  /* Step 2: hold BRAKE and steer to drift. */
  await touch(page, "left", "pointerdown");
  await touch(page, "brake", "pointerdown");
  await page.waitForFunction(() => document.getElementById("tutorialTitle").textContent === "Let go to score", null, { timeout: 25000 });
  await page.waitForTimeout(150);
  info.step3 = await page.evaluate(snapshotGuide);
  await page.screenshot({ path: path.join(OUT, "guide-step3-" + size.name + ".png") });
  /* Step 3: let go and let the drift bank. */
  await touch(page, "brake", "pointerup");
  await touch(page, "left", "pointerup");
  await page.waitForFunction(() => document.getElementById("tutorialCard").classList.contains("hidden"), null, { timeout: 20000 });
  await page.waitForTimeout(300);
  info.done = await page.evaluate(() => {
    const el = document.getElementById("tutorialCard");
    let s = {}; try { s = JSON.parse(localStorage.getItem("driftlot.save") || "{}"); } catch (e) {}
    return { hidden: el.classList.contains("hidden"), tutorialDone: s.tutorialDone, raceStep: document.getElementById("tutorialStep").textContent };
  });
  /* Second run never shows the guide again. */
  await page.goto(server.url, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
  await page.locator("#startBtn").click();
  await page.waitForFunction(() => { const m = document.getElementById("screen-modes"); return m && !m.classList.contains("hidden"); }, null, { timeout: 15000 });
  await page.locator('#modeList [data-mode="free"]').click();
  await page.waitForFunction(() => { const s = document.getElementById("screen-tracks"); return s && !s.classList.contains("hidden"); }, null, { timeout: 15000 });
  await page.locator('#trackList .track-card[data-id="city"]').click();
  await page.waitForFunction(() => { const g = document.getElementById("screen-garage"); return g && !g.classList.contains("hidden"); }, null, { timeout: 15000 });
  await page.locator("#garageAction").click();
  await page.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 60000 });
  await page.waitForTimeout(2500);
  info.secondRun = await page.evaluate(() => {
    const el = document.getElementById("tutorialCard");
    return { hidden: !el || el.classList.contains("hidden"), display: el ? getComputedStyle(el).display : "none", title: document.getElementById("tutorialTitle").textContent };
  });
  results[size.name] = info;
  await ctx.close();
}

/* Skip path at 390x844 with a fresh save. */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: MOBILE_UA });
  await seed(ctx, { guideDone: true, tutorialDone: false, difficultyPicked: true, difficulty: "normal", quality: "low", unlocked: ["city"], selectedTrackId: "city", selectedMode: "free" });
  const page = await ctx.newPage();
  const errors = [];
  watchPage(page, errors);
  await startFirstRace(page);
  await touch(page, "gas", "pointerdown");
  await waitGuideVisible(page);
  await touch(page, "gas", "pointerup");
  const before = await page.evaluate(snapshotGuide);
  await page.locator("#tutorialSkip").click();
  await page.waitForTimeout(400);
  const after = await page.evaluate(() => {
    const el = document.getElementById("tutorialCard");
    let s = {}; try { s = JSON.parse(localStorage.getItem("driftlot.save") || "{}"); } catch (e) {}
    return { hidden: el.classList.contains("hidden"), tutorialDone: s.tutorialDone };
  });
  await page.goto(server.url, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
  await page.locator("#startBtn").click();
  await page.waitForFunction(() => { const m = document.getElementById("screen-modes"); return m && !m.classList.contains("hidden"); }, null, { timeout: 15000 });
  await page.locator('#modeList [data-mode="free"]').click();
  await page.waitForFunction(() => { const s = document.getElementById("screen-tracks"); return s && !s.classList.contains("hidden"); }, null, { timeout: 15000 });
  await page.locator('#trackList .track-card[data-id="city"]').click();
  await page.waitForFunction(() => { const g = document.getElementById("screen-garage"); return g && !g.classList.contains("hidden"); }, null, { timeout: 15000 });
  await page.locator("#garageAction").click();
  await page.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 60000 });
  await page.waitForTimeout(2500);
  const second = await page.evaluate(() => {
    const el = document.getElementById("tutorialCard");
    return { hidden: !el || el.classList.contains("hidden") };
  });
  results.skip390 = { skipText: before.skip, skipLabel: before.skipLabel, skipSize: before.skipSize, beforeInView: before.inView, after, second, errors };
  await ctx.close();
}

/* Rush next gate arrow at both sizes. */
for (const size of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: size.width, height: size.height }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: MOBILE_UA });
  await seed(ctx, { guideDone: true, tutorialDone: true, difficultyPicked: true, difficulty: "normal", quality: "low", unlocked: ["city"], selectedTrackId: "city", selectedMode: "free" });
  const page = await ctx.newPage();
  const errors = [];
  watchPage(page, errors);
  await page.goto(server.url, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
  await page.locator("#startBtn").click();
  await page.waitForFunction(() => { const m = document.getElementById("screen-modes"); return m && !m.classList.contains("hidden"); }, null, { timeout: 15000 });
  await page.locator('#modeList [data-mode="checkpointRush"]').click();
  await page.waitForFunction(() => { const s = document.getElementById("screen-tracks"); return s && !s.classList.contains("hidden"); }, null, { timeout: 15000 });
  await page.locator('#trackList .track-card[data-id="city"]').click();
  await page.waitForFunction(() => { const g = document.getElementById("screen-garage"); return g && !g.classList.contains("hidden"); }, null, { timeout: 15000 });
  await page.locator("#garageAction").click();
  await page.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 60000 });
  await page.waitForFunction(() => document.getElementById("countdown").classList.contains("hidden"), null, { timeout: 30000 });
  await touch(page, "gas", "pointerdown");
  await page.waitForFunction(() => !document.body.classList.contains("gatezone"), null, { timeout: 30000 });
  await touch(page, "gas", "pointerup");
  await page.waitForFunction(() => {
    const el = document.getElementById("rushGateHint");
    return el && !el.classList.contains("hidden") && getComputedStyle(el).display !== "none";
  }, null, { timeout: 15000 });
  await page.waitForTimeout(200);
  const arrow = await page.evaluate(() => {
    const el = document.getElementById("rushGateHint");
    const r = el.getBoundingClientRect();
    const arrow = document.getElementById("rushGateArrow");
    const controls = Array.from(document.querySelectorAll("#touch .tbtn")).filter((c) => getComputedStyle(c).display !== "none").map((c) => { const b = c.getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom }; });
    const overlap = (a, b) => a.l < b.r - 0.5 && a.r > b.l + 0.5 && a.t < b.b - 0.5 && a.b > b.t + 0.5;
    const rect = { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height };
    return {
      text: document.getElementById("rushGateText").textContent,
      label: el.getAttribute("aria-label"),
      role: el.getAttribute("role"),
      dir: el.dataset.dir,
      rotate: arrow.style.transform,
      rect,
      inView: r.left >= -0.5 && r.top >= -0.5 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5,
      controlsClear: controls.every((c) => !overlap(rect, c)),
      overflowX: document.documentElement.scrollWidth > innerWidth,
      modeClass: document.getElementById("screen-tracks").className
    };
  });
  await page.screenshot({ path: path.join(OUT, "rush-arrow-" + size.name + ".png") });
  results["rush" + size.name] = { ...arrow, errors };
  await ctx.close();
}

fs.writeFileSync(path.join(OUT, "result.json"), JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
await browser.close();
process.exit(0);
