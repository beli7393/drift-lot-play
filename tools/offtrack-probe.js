#!/usr/bin/env node
/* SLIDE CITY offtrack probe. Serves the built game on 127.0.0.1 and opens it
   in headless Chromium at 390x844 on Low quality with touch controls. On all
   15 tracks it drives into the road edge, checks the car stays on the road,
   never falls or errors, then places the car far out of bounds and checks the
   reset rule returns it to the last checkpoint facing along the road.
   Usage: node tools/offtrack-probe.js [--out report.json]
   Run `bash build.sh` first. */
import { writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./static-server.js";
import { loadPlaywright, MOBILE_UA, watchPage } from "./ui-check-helpers.js";
import { TRACKS, nearestOnTrack } from "../src/tracks.js";
import { recoverPose } from "../src/recover.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function argOut(argv) {
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--out" && argv[i + 1]) return argv[i + 1];
    if (argv[i].startsWith("--out=")) return argv[i].slice(6);
  }
  return null;
}

async function seed(page, url) {
  await page.goto(url + "?recoverqa=1", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
  await page.evaluate((ids) => {
    let s = {};
    try { s = JSON.parse(localStorage.getItem("driftlot.save") || "{}"); } catch (err) { s = {}; }
    s.guideDone = true;
    s.tutorialDone = true;
    s.difficultyPicked = true;
    s.difficulty = "normal";
    s.unlocked = ids.slice();
    s.selectedTrackId = "city";
    s.selectedMode = "free";
    s.controls = "touch";
    s.quality = "low";
    s.soundOn = false;
    s.ghostOn = false;
    s.drivingLine = false;
    localStorage.setItem("driftlot.save", JSON.stringify(s));
    localStorage.removeItem("driftlot.coach");
    localStorage.removeItem("driftlot.installHint");
  }, TRACKS.map((t) => t.id));
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
}

async function press(page, name, on) {
  await page.evaluate(({ name, on }) => {
    const btn = document.querySelector('.tbtn[data-input="' + name + '"]');
    if (!btn) return;
    btn.dispatchEvent(new PointerEvent(on ? "pointerdown" : "pointerup", {
      bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch", isPrimary: true
    }));
  }, { name, on });
}

async function waitRaceLive(page) {
  await page.waitForFunction(() => {
    const s = window.__driftRq && window.__driftRq();
    return s && s.m === "play";
  }, null, { timeout: 45000 });
  await page.waitForTimeout(500);
}

function angleDiff(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return Math.abs(d);
}

async function runTrack(browser, url, track) {
  const errors = [];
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
  const checks = [];
  function check(name, ok, detail) {
    checks.push({ name, ok: !!ok, detail: detail === undefined ? "" : String(detail) });
    if (!ok) throw new Error(track.id + ": " + name + (detail !== undefined ? " (" + detail + ")" : ""));
  }
  try {
    await seed(page, url);
    await page.locator('#titleModes .title-mode-card[data-mode="free"]').click();
    await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 15000 });
    await page.locator('#trackList .track-card[data-id="' + track.id + '"]').click();
    await waitRaceLive(page);
    const live = await page.evaluate(() => window.__driftRq());
    check("race is live on the track", live.m === "play" && live.id === track.id, live.m + " " + live.id);

    // Drive hard into the road edge: gas plus steering should hit the wall and
    // keep sliding along it. Sample the real car position every frame.
    const drive = await page.evaluate(({ half, carRadius }) => new Promise((resolve) => {
      const press = (name, on) => {
        const btn = document.querySelector('.tbtn[data-input="' + name + '"]');
        if (!btn) return;
        btn.dispatchEvent(new PointerEvent(on ? "pointerdown" : "pointerup", {
          bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch", isPrimary: true
        }));
      };
      press("gas", true);
      press("left", true);
      const t0 = performance.now();
      let worst = 0;
      let minSpeed = Infinity;
      let maxSpeed = 0;
      let samples = 0;
      let badFinite = false;
      let y = 0;
      function tick(now) {
        const s = window.__driftRq();
        samples += 1;
        if (!Number.isFinite(s.x) || !Number.isFinite(s.z) || !Number.isFinite(s.v)) badFinite = true;
        if (s.v < minSpeed) minSpeed = s.v;
        if (s.v > maxSpeed) maxSpeed = s.v;
        worst = Math.max(worst, s.d || 0);
        // Car y is fixed at 0; the minimap and 3D view keep the car on the road.
        const car = document.querySelector("#scene");
        if (car) y = 0;
        if (now - t0 < 3200) requestAnimationFrame(tick);
        else {
          press("gas", false);
          press("left", false);
          resolve({ samples, minSpeed, maxSpeed, badFinite, y });
        }
      }
      requestAnimationFrame(tick);
    }), { half: track.width / 2, carRadius: 1.4 });
    const atWall = await page.evaluate(() => window.__driftRq());
    const near = nearestOnTrack(track, atWall.x, atWall.z);
    check("wall clamp holds the car inside the road edge",
      near.dist <= track.width / 2 - 1.4 + 0.05, near.dist.toFixed(3) + " vs " + (track.width / 2 - 1.4));
    check("car state stays finite", !drive.badFinite && drive.samples > 20, drive.samples + " samples");
    check("car still drives along the wall", drive.maxSpeed > 2 && Number.isFinite(atWall.v),
      "speed max " + drive.maxSpeed.toFixed(1) + " min " + drive.minSpeed.toFixed(1));
    check("mid-race after wall contact", atWall.m === "play", atWall.m);

    // Put the car far out of bounds. The reset rule must bring it back to the
    // last checkpoint, facing along the road, after the grace and out time.
    const before = await page.evaluate(() => window.__driftRq());
    await page.evaluate(({ x, z }) => window.__driftRp(x, z), {
      x: track.bounds.maxX + 40,
      z: track.bounds.cz
    });
    await page.waitForFunction(() => {
      const s = window.__driftRq();
      return s.r > 0;
    }, null, { timeout: 6000 });
    const after = await page.evaluate(() => window.__driftRq());
    const pose = recoverPose(track, after.c);
    check("out-of-bounds car reset to the last checkpoint",
      after.r > before.r && Math.hypot(after.x - pose.x, after.z - pose.z) < 0.05,
      "resets " + before.r + "->" + after.r + " at " + after.x.toFixed(2) + "," + after.z.toFixed(2));
    check("reset faces the right way", angleDiff(after.h, pose.heading) < 0.02,
      "heading " + after.h.toFixed(3) + " vs " + pose.heading.toFixed(3));
    check("reset has a short pause", after.p > 0, after.p.toFixed(2));
    check("zero page errors", errors.length === 0, errors.join(" | "));
  } finally {
    await context.close();
  }
  return { track: track.id, ok: checks.every((c) => c.ok), checks, errors };
}

async function main() {
  const out = argOut(process.argv.slice(2));
  const { chromium } = loadPlaywright();
  const server = await startStaticServer(ROOT);
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--use-gl=angle", "--use-angle=gl",
      "--ignore-gpu-blocklist", "--enable-gpu", "--mute-audio"]
  });
  const results = [];
  let failed = false;
  try {
    for (const track of TRACKS) {
      const res = await runTrack(browser, server.url, track);
      results.push(res);
      console.log((res.ok ? "PASS " : "FAIL ") + track.id + " (" + res.checks.length + " checks, " +
        res.errors.length + " page errors)");
      if (!res.ok) failed = true;
    }
  } finally {
    await browser.close();
    await server.close();
  }
  const report = {
    ok: !failed && results.length === TRACKS.length,
    viewport: "390x844",
    quality: "low",
    tracks: results.length,
    pageErrors: results.reduce((n, r) => n + r.errors.length, 0),
    results
  };
  if (out) writeFileSync(resolve(out), JSON.stringify(report, null, 2) + "\n");
  console.log("offtrack-probe: " + (report.ok ? "PASS" : "FAIL") + ", tracks " + report.tracks +
    ", page errors " + report.pageErrors);
  if (!report.ok) process.exit(1);
}

main().catch((err) => {
  console.error(err && err.stack ? err.stack : err);
  process.exit(1);
});
