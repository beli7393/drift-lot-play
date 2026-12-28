#!/usr/bin/env node
/* SLIDE CITY launch screenshots.
   Captures six 390x844 (dsf 2) phone PNGs and one 1260x1000 cover PNG into
   docs/launch-shots/. Uses the built game and the QA pose/FX hooks only; no
   game file is changed.

   Use:
     node tools/capture-launch-shots.js
     node tools/capture-launch-shots.js --only 03-garage,04-modes
     node tools/capture-launch-shots.js --out /tmp/shots

   Needs the same local Playwright/Chromium setup as the other browser tools
   (set NODE_PATH, PLAYWRIGHT_BROWSERS_PATH, CHROME_BIN, LD_LIBRARY_PATH or
   FONTCONFIG_FILE when they are not in the usual places). */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./static-server.js";
import { argValue, loadPlaywright, pngInfo, watchPage } from "./ui-check-helpers.js";
import { saveChecksum } from "../src/save.js";
import { trackById } from "../src/tracks.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const OUT = resolve(argValue("--out", join(ROOT, "docs", "launch-shots")));
const ONLY = (() => {
  const raw = argValue("--only", "");
  return raw ? new Set(raw.split(",").map((s) => s.trim()).filter(Boolean)) : null;
})();

const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 };
const COVER = { viewport: { width: 1260, height: 1000 }, deviceScaleFactor: 1 };
const MOBILE_UA = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";
const TRACK = trackById("city");
const SAMPLES = TRACK.samples;
const N = SAMPLES.length;
const SPACING = TRACK.length / N;

const wrapAngle = (a) => {
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  return a;
};

function nearestSample(x, z) {
  let best = 0;
  let bestD = Infinity;
  for (let i = 0; i < N; i += 1) {
    const dx = SAMPLES[i].x - x;
    const dz = SAMPLES[i].z - z;
    const d = dx * dx + dz * dz;
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  return best;
}

function wanted(name) {
  return !ONLY || ONLY.has(name) || ONLY.has(name.replace(/\.png$/, ""));
}

function log(...args) {
  console.log(...args);
}

const browserArgs = [
  "--no-sandbox",
  "--disable-dev-shm-usage",
  "--enable-unsafe-swiftshader",
  "--use-angle=swiftshader",
  "--mute-audio"
];

/* Local calendar date plus an offset in days, so the seeded daily card shows
   today and yesterday whatever day the screenshots are taken. */
function dayKey(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const p = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}

function seedSave(raw) {
  const save = { ...(raw || {}) };
  const today = dayKey(0);
  const yesterday = dayKey(-1);
  save.credits = 24850;
  save.owned = ["kei_flatbed", "wedge_86", "whale_tail"];
  save.selected = "wedge_86";
  save.selectedTrackId = "city";
  save.selectedMode = "free";
  save.unlocked = ["city", "coast", "motorway", "midnightbay"];
  save.tutorialDone = true;
  save.guideDone = true;
  save.difficultyPicked = true;
  save.difficulty = "normal";
  save.upgrades = { ...(save.upgrades || {}), wedge_86: { engine: 2, tyres: 2, weight: 1 } };
  save.modeTips = { free: true, time: true, drift: true, elimination: true, knockout: true, rush: true };
  save.controls = "keyboard";
  save.quality = "high";
  save.soundOn = false;
  save.reduceMotion = false;
  save.assistSteer = true;
  save.assistBrake = false;
  save.career = {
    ...(save.career || {}),
    dailyBests: {
      [yesterday]: { score: 7210, chain: 980, won: true, bestLap: 15.3 },
      [today]: { score: 8450, chain: 1240, won: true, bestLap: 14.82 }
    },
    daily: { date: today, won: false, score: 0, chain: 0, credits: 0, bestLap: 14.82 },
    dailyStreak: { count: 2, last: today },
    dailyGoals: { date: today, finish: true, time: true, ghost: true },
    clockDay: today
  };
  delete save.integrity;
  save.integrity = saveChecksum(save);
  return save;
}

async function seedAndBoot(page, server, options = {}) {
  const captureHooks = options.captureHooks === true;
  await page.goto(server.url, { waitUntil: "load" });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
  const raw = await page.evaluate(() => JSON.parse(localStorage.getItem("driftlot.save")));
  const save = seedSave(raw);
  await page.evaluate((s) => {
    localStorage.setItem("driftlot.save", JSON.stringify(s));
    const keys = [
      "driftlot.firstLaunchIntro",
      "driftlot.firstRaceDone",
      "driftlot.firstHint.brake",
      "driftlot.firstHint.drift",
      "driftlot.firstHint.score",
      "driftlot.coach",
      "driftlot.installHint"
    ];
    for (const k of keys) localStorage.setItem(k, "1");
  }, save);
  await page.goto(server.url + "?recoverqa=1&fxqa=1", { waitUntil: "load" });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
  await page.waitForTimeout(500);
  if (captureHooks) {
    /* Capture-only display holds: keep the real drift popup at its visible
       peak and keep its class for the slow software-rendered screenshot. */
    await page.evaluate(() => {
      const orig = window.setTimeout;
      window.setTimeout = function (fn, ms, ...rest) {
        if (ms === 760) ms = 8000;
        return orig.call(window, fn, ms, ...rest);
      };
    });
    await page.addStyleTag({
      content: "#driftPop.show{animation:none!important;opacity:1!important;transform:translate(-50%)!important}"
    });
  }
}

async function dismissFirstRun(page) {
  if (await page.locator("#firstLaunchIntro").isVisible().catch(() => false)) {
    await page.locator("#firstLaunchSkip").click().catch(() => {});
    await page.waitForTimeout(250);
  }
  if (await page.locator("#guideModal").isVisible().catch(() => false)) {
    await page.locator("#guideSkip").click().catch(() => {});
    await page.waitForTimeout(250);
  }
  if (await page.locator("#difficultyModal").isVisible().catch(() => false)) {
    await page.locator("#difficultyNormal").click().catch(() => {});
    await page.waitForTimeout(250);
  }
  await page.locator("#screen-start").waitFor({ state: "visible", timeout: 15000 });
}

async function startCityFreeRace(page) {
  await page.locator("#startBtn").click();
  await page.locator("#screen-modes").waitFor({ state: "visible", timeout: 20000 });
  await page.locator('#modeList .mode-card[data-mode="free"]').click();
  await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 20000 });
  await page.locator('#trackList .track-card[data-id="city"]').click();
  await page.waitForTimeout(450);
  if (await page.locator("#screen-garage").isVisible().catch(() => false)) {
    await page.locator("#quickRaceBtn").click();
  }
  await page.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 45000 });
  await page.waitForFunction(() => {
    const r = window.__driftRq && window.__driftRq();
    return r && r.m === "play";
  }, null, { timeout: 45000 });
}

async function raceState(page) {
  return page.evaluate(() => {
    const text = (id) => (document.getElementById(id) || {}).textContent || "";
    const shown = (id) => {
      const el = document.getElementById(id);
      if (!el) return false;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity) > 0.05;
    };
    return {
      speed: Number(text("speed")),
      score: Number(text("score").replace(/,/g, "")),
      chain: Number(text("chain").replace(/,/g, "")),
      combo: text("comboTag"),
      popClass: (document.getElementById("driftPop") || {}).className || "",
      popText: text("driftPop"),
      toast: text("toast").replace(/\s+/g, " ").trim(),
      toastShown: shown("toast"),
      achToastShown: shown("achToast"),
      crashClass: (document.getElementById("crash") || {}).className || "",
      crashShown: shown("crash"),
      brakeHintShown: shown("brakeHint"),
      hudFirstHintShown: shown("hudFirstHint"),
      coachShown: shown("coach"),
      rushHintShown: shown("rushGateHint"),
      rq: window.__driftRq ? window.__driftRq() : null,
      fx: window.__driftFxQa ? window.__driftFxQa() : null
    };
  });
}

function raceIsClean(st) {
  return !st.crashShown &&
    /hidden/.test(st.crashClass) &&
    !st.brakeHintShown &&
    !st.hudFirstHintShown &&
    !st.coachShown &&
    !st.rushHintShown &&
    !st.toastShown &&
    !st.achToastShown &&
    !/Crash|Chain lost|Hit the/i.test(st.toast);
}

async function saveScreenshot(page, name) {
  const path = join(OUT, name);
  const buf = await page.screenshot({ path, type: "png" });
  const info = pngInfo(buf);
  log(`saved ${name}: ${info.width}x${info.height}, ${info.bytes} bytes`);
  return { info, path };
}

function makePhoneContext(browser, errors) {
  return browser.newContext({
    viewport: PHONE.viewport,
    deviceScaleFactor: PHONE.deviceScaleFactor,
    isMobile: true,
    hasTouch: true,
    userAgent: MOBILE_UA
  }).then(async (ctx) => {
    const page = await ctx.newPage();
    page.setDefaultTimeout(45000);
    watchPage(page, errors);
    return { ctx, page };
  });
}

/* ---------- static UI shots ---------- */

async function shotGarage(browser, server, errors) {
  const { ctx, page } = await makePhoneContext(browser, errors);
  try {
    await seedAndBoot(page, server);
    await dismissFirstRun(page);
    await page.locator("#garageBtn").click();
    await page.locator("#screen-garage").waitFor({ state: "visible", timeout: 20000 });
    await page.waitForFunction(() => /WEDGE 86/i.test((document.getElementById("garageCarName") || {}).textContent || ""), null, { timeout: 15000 });
    await page.waitForFunction(() => {
      const img = document.querySelector("#carRail .car-chip.selected .car-photo");
      const preview = document.getElementById("garagePreview");
      return !!preview && (preview.classList.contains("showroom-on") || !!document.querySelector("#garagePreview .car-svg"));
    }, null, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(1600);
    await page.evaluate(() => { const s = document.getElementById("screen-garage"); if (s) s.scrollTop = 0; });
    await page.waitForTimeout(500);
    const info = await page.evaluate(() => ({
      credits: (document.getElementById("garageCredits") || {}).textContent,
      name: (document.getElementById("garageCarName") || {}).textContent,
      selected: [...document.querySelectorAll("#carRail .car-chip.selected")].map((n) => n.getAttribute("data-car") + ":" + (n.querySelector(".chip-name") || {}).textContent),
      chips: [...document.querySelectorAll("#carRail .car-chip")].map((n) => n.getAttribute("data-car")),
      preview: !!document.querySelector("#garagePreview .car-svg, #garagePreview canvas")
    }));
    log("garage", JSON.stringify(info));
    await saveScreenshot(page, "03-garage.png");
  } finally {
    await ctx.close();
  }
}

async function shotModes(browser, server, errors) {
  const { ctx, page } = await makePhoneContext(browser, errors);
  try {
    await seedAndBoot(page, server);
    await dismissFirstRun(page);
    await page.locator("#startBtn").click();
    await page.locator("#screen-modes").waitFor({ state: "visible", timeout: 20000 });
    await page.waitForFunction(() => document.querySelectorAll("#modeList .mode-card").length >= 6, null, { timeout: 15000 });
    await page.waitForTimeout(800);
    const info = await page.evaluate(() => {
      const cards = [...document.querySelectorAll("#modeList .mode-card")];
      return {
        count: cards.length,
        labels: cards.map((c) => (c.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80)),
        boxes: cards.map((c) => {
          const r = c.getBoundingClientRect();
          return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height) };
        }),
        vh: innerHeight,
        vw: innerWidth
      };
    });
    log("modes", JSON.stringify(info));
    await saveScreenshot(page, "04-modes.png");
  } finally {
    await ctx.close();
  }
}

async function shotDaily(browser, server, errors) {
  const { ctx, page } = await makePhoneContext(browser, errors);
  try {
    await seedAndBoot(page, server);
    await dismissFirstRun(page);
    const todaySeed = "Daily seed " + dayKey(0);
    await page.waitForFunction((todaySeed) => {
      const el = document.getElementById("titleDaily");
      const date = document.getElementById("titleDailyDate");
      const next = document.getElementById("titleDailyNext");
      return el && !el.hidden && date && (date.textContent || "").includes(todaySeed) &&
        next && /^Next in \d\d:\d\d:\d\d$/.test((next.textContent || "").trim());
    }, todaySeed, { timeout: 15000 });
    await page.evaluate(() => {
      const el = document.getElementById("titleDaily");
      const start = document.getElementById("screen-start");
      if (el && start) {
        /* Keep the title header above the card; put the card top at about 420 px. */
        const top = el.offsetTop - 420;
        start.scrollTop = Math.max(0, top);
      }
    });
    await page.waitForTimeout(600);
    const info = await page.evaluate(() => {
      const grab = (id) => ((document.getElementById(id) || {}).textContent || "").replace(/\s+/g, " ").trim();
      const el = document.getElementById("titleDaily");
      const r = el ? el.getBoundingClientRect() : null;
      return {
        date: grab("titleDailyDate"),
        main: grab("titleDailyMain"),
        bests: grab("titleDailyBests"),
        yesterday: grab("titleDailyYesterday"),
        next: grab("titleDailyNext"),
        state: grab("titleDailyState"),
        goals: grab("titleDailyGoals"),
        box: r ? { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right) } : null,
        vh: innerHeight
      };
    });
    log("daily", JSON.stringify(info));
    await saveScreenshot(page, "05-daily.png");
  } finally {
    await ctx.close();
  }
}

async function shotUpgrades(browser, server, errors) {
  const { ctx, page } = await makePhoneContext(browser, errors);
  try {
    await seedAndBoot(page, server);
    await dismissFirstRun(page);
    await page.locator("#garageBtn").click();
    await page.locator("#screen-garage").waitFor({ state: "visible", timeout: 20000 });
    await page.waitForFunction(() => /WEDGE 86/i.test((document.getElementById("garageCarName") || {}).textContent || ""), null, { timeout: 15000 });
    await page.waitForTimeout(900);
    await page.locator("#garageUpgradesBtn").click();
    await page.waitForTimeout(1100);
    const target = page.locator("#upgradeList .up-buy:not([disabled])").first();
    await target.scrollIntoViewIfNeeded();
    await target.hover();
    await page.waitForTimeout(450);
    const info = await page.evaluate(() => {
      const title = (document.getElementById("upgradesTitle") || {}).textContent || "";
      const rows = [...document.querySelectorAll("#upgradeList .upgrade-row")];
      const hovered = [...document.querySelectorAll("#upgradeList .up-buy:hover")];
      return {
        title: title.replace(/\s+/g, " ").trim(),
        rows: rows.length,
        rowTexts: rows.map((r) => (r.textContent || "").replace(/\s+/g, " ").trim().slice(0, 100)),
        hovered: hovered.map((b) => b.getAttribute("data-buy")),
        hoveredBg: hovered[0] ? getComputedStyle(hovered[0]).backgroundColor : null,
        scrollTop: Math.round((document.getElementById("screen-garage") || {}).scrollTop || 0)
      };
    });
    log("upgrades", JSON.stringify(info));
    await saveScreenshot(page, "06-upgrades.png");
  } finally {
    await ctx.close();
  }
}

/* ---------- autopilot ---------- */

function makeSteer(page) {
  let held = null;
  return {
    async steer(r, { lookBias = 0 } = {}) {
      const idx = nearestSample(r.x, r.z);
      const look = Math.max(5, Math.round((9 + lookBias + r.v * 0.35) / SPACING));
      const tgt = SAMPLES[(idx + look) % N];
      const err = wrapAngle(Math.atan2(tgt.x - r.x, tgt.z - r.z) - r.h);
      let want = null;
      if (err > 0.045) want = "a";
      else if (err < -0.045) want = "d";
      if (want !== held) {
        if (held) await page.keyboard.up(held);
        if (want) await page.keyboard.down(want);
        held = want;
      }
      return { idx, err };
    },
    async release() {
      if (held) {
        await page.keyboard.up(held);
        held = null;
      }
    }
  };
}

/* ---------- 01-race.png ---------- */

async function shotRace(browser, server, errors) {
  const { ctx, page } = await makePhoneContext(browser, errors);
  try {
    await seedAndBoot(page, server);
    await dismissFirstRun(page);
    await startCityFreeRace(page);
    const steer = makeSteer(page);
    await page.keyboard.down("w");
    const t0 = Date.now();
    let driftMode = false;
    let driftDone = false;
    let driftStart = 0;
    let shot = false;
    let lastLog = 0;
    while (Date.now() - t0 < 70000 && !shot) {
      const st = await raceState(page);
      if (Date.now() - lastLog > 1200) {
        lastLog = Date.now();
        log("race: state", Math.round((Date.now() - t0) / 100) / 10 + "s", JSON.stringify({
          speed: st.speed, score: st.score, chain: st.chain, combo: st.combo, pop: st.popClass,
          toast: st.toast, toastShown: st.toastShown, ach: st.achToastShown, crash: st.crashShown,
          brake: st.brakeHintShown, hudHint: st.hudFirstHintShown, coach: st.coachShown, rush: st.rushHintShown,
          idx: st.rq ? nearestSample(st.rq.x, st.rq.z) : -1, m: st.rq && st.rq.m
        }));
      }
      if (!st.rq || st.rq.m !== "play") {
        log("race: left play", st.rq && st.rq.m);
        break;
      }
      if (st.crashShown || st.toastShown && /Crash|Chain lost|Hit the/i.test(st.toast)) {
        throw new Error("race ended dirty: " + JSON.stringify({ toast: st.toast, crash: st.crashClass }));
      }
      const idx = nearestSample(st.rq.x, st.rq.z);
      if (!driftDone && !driftMode && st.speed >= 68) {
        driftMode = true;
        driftStart = Date.now();
        await steer.release();
        await page.keyboard.down("Shift");
        log("race: drift start", st.speed, "idx", idx);
      }
      if (driftMode) {
        await steer.steer(st.rq);
        if (/show/.test(st.popClass) && /DRIFT/.test(st.popText) && st.chain >= 48) {
          await page.keyboard.up("Shift");
          driftMode = false;
          driftDone = true;
          log("race: release drift", JSON.stringify({ speed: st.speed, chain: st.chain, pop: st.popText, smoke: st.fx && st.fx.smoke && st.fx.smoke.active }));
        } else if (Date.now() - driftStart > 16000) {
          await page.keyboard.up("Shift");
          driftMode = false;
          driftDone = true;
        }
      } else if (driftDone) {
        await steer.steer(st.rq);
        if (st.speed >= 102 && st.score > 0 && !/show/.test(st.popClass) && raceIsClean(st) && !/show/.test(st.popClass)) {
          await page.waitForTimeout(120);
          const st2 = await raceState(page);
          if (st2.speed >= 101 && st2.score > 0 && !/show/.test(st2.popClass) && raceIsClean(st2)) {
            log("race: shot", JSON.stringify({ t: Math.round((Date.now() - t0) / 1000), speed: st2.speed, score: st2.score, chain: st2.chain, combo: st2.combo, pop: st2.popClass, toast: st2.toast, toastShown: st2.toastShown, brakeHint: st2.brakeHintShown, hudHint: st2.hudFirstHintShown, coach: st2.coachShown, crash: st2.crashClass, idx: nearestSample(st2.rq.x, st2.rq.z) }));
            await saveScreenshot(page, "01-race.png");
            shot = true;
          }
        }
      }
      await page.waitForTimeout(60);
    }
    await steer.release();
    if (driftMode) await page.keyboard.up("Shift");
    await page.keyboard.up("w");
    if (!shot) throw new Error("race shot was not captured");
  } finally {
    await ctx.close();
  }
}

/* ---------- 02-drift.png and 00-cover.png drift capture ---------- */

async function captureDriftFrame(page, { landscape }) {
  const steer = makeSteer(page);
  await page.keyboard.down("w");
  const t0 = Date.now();
  let driftMode = false;
  let driftStart = 0;
  let captured = null;
  let lastLog = 0;
  while (Date.now() - t0 < 80000 && !captured) {
    const st = await raceState(page);
    if (!st.rq || st.rq.m !== "play") break;
    if (st.crashShown) throw new Error("crash before drift shot: " + JSON.stringify({ toast: st.toast, crash: st.crashClass }));
    const idx = nearestSample(st.rq.x, st.rq.z);
    if (!driftMode && st.speed >= (landscape ? 66 : 68)) {
      driftMode = true;
      driftStart = Date.now();
      await steer.release();
      await page.keyboard.down("Shift");
      log("drift: start", st.speed, "idx", idx);
    }
    if (driftMode) {
      await steer.steer(st.rq);
      if (Date.now() - lastLog > 1200) {
        lastLog = Date.now();
        log("drift: state", JSON.stringify({ speed: st.speed, chain: st.chain, combo: st.combo, pop: st.popClass, popText: st.popText, smoke: st.fx && st.fx.smoke && st.fx.smoke.active, idx, elapsed: Date.now() - driftStart }));
      }
      if (/show/.test(st.popClass) && /DRIFT/.test(st.popText) && st.chain >= 42) {
        await steer.release();
        await page.keyboard.down("d");
        let ready = st;
        const hardStart = Date.now();
        while (Date.now() - hardStart < 520) {
          await page.waitForTimeout(90);
          ready = await raceState(page);
          if (ready.crashShown) throw new Error("crash during drift slide");
          if (!/show/.test(ready.popClass) || !/DRIFT/.test(ready.popText)) break;
          if (ready.fx && ready.fx.smoke && ready.fx.smoke.active >= 1 && Date.now() - hardStart >= 240) break;
        }
        captured = ready;
        log("drift: frame", JSON.stringify({
          elapsed: Date.now() - driftStart,
          speed: ready.speed,
          chain: ready.chain,
          combo: ready.combo,
          popClass: ready.popClass,
          popText: ready.popText,
          smoke: ready.fx && ready.fx.smoke && ready.fx.smoke.active,
          puffed: ready.fx && ready.fx.smoke && ready.fx.smoke.puffed,
          skids: ready.fx && ready.fx.skids && ready.fx.skids.active,
          score: ready.score,
          idx: nearestSample(ready.rq.x, ready.rq.z),
          toast: ready.toast,
          toastShown: ready.toastShown,
          brakeHint: ready.brakeHintShown,
          hudHint: ready.hudFirstHintShown,
          coach: ready.coachShown,
          crash: ready.crashShown
        }));
        return { captured, steer, t0, driftMode };
      }
      if (Date.now() - driftStart > 22000) break;
    }
    await page.waitForTimeout(60);
  }
  await steer.release();
  if (driftMode) await page.keyboard.up("Shift");
  await page.keyboard.up("w");
  throw new Error("drift popup frame was not reached");
}

async function shotDrift(browser, server, errors) {
  const { ctx, page } = await makePhoneContext(browser, errors);
  try {
    await seedAndBoot(page, server, { captureHooks: true });
    await dismissFirstRun(page);
    await startCityFreeRace(page);
    const frame = await captureDriftFrame(page, { landscape: false });
    const clean = raceIsClean(frame.captured) && /show/.test(frame.captured.popClass) && /DRIFT/.test(frame.captured.popText);
    log("drift: clean check", clean);
    await saveScreenshot(page, "02-drift.png");
    await frame.steer.release();
    await page.keyboard.up("d").catch(() => {});
    await page.keyboard.up("Shift").catch(() => {});
    await page.keyboard.up("w").catch(() => {});
    if (!clean) throw new Error("drift frame failed clean checks");
  } finally {
    await ctx.close();
  }
}

/* ---------- 00-cover.png ---------- */

async function captureTitleStyle(page) {
  return page.evaluate(() => {
    const h1 = document.querySelector("#screen-start h1");
    const accent = document.querySelector("#screen-start h1 .accent-word");
    if (!h1) return null;
    const props = [
      "fontFamily", "fontSize", "fontWeight", "fontStyle", "lineHeight", "letterSpacing",
      "textTransform", "color", "textShadow", "webkitTextStroke", "webkitTextStrokeColor",
      "webkitTextStrokeWidth", "transform", "transformOrigin", "fontVariant", "padding", "margin", "textAlign"
    ];
    const read = (el) => {
      const cs = getComputedStyle(el);
      const out = {};
      for (const p of props) out[p] = cs[p];
      return out;
    };
    return { h1: read(h1), accent: accent ? read(accent) : null };
  });
}

async function overlayLogo(page, style, { left, top, scale }) {
  await page.evaluate(({ style, left, top, scale }) => {
    const old = document.getElementById("launchCoverLogo");
    if (old) old.remove();
    const el = document.createElement("div");
    el.id = "launchCoverLogo";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = 'SLIDE<br><span class="launch-cover-accent">CITY</span>';
    const apply = (node, src) => {
      for (const [k, v] of Object.entries(src)) {
        if (v == null || v === "") continue;
        node.style[k] = v;
      }
    };
    apply(el, style.h1);
    el.style.position = "fixed";
    el.style.left = left + "px";
    el.style.top = top + "px";
    el.style.right = "auto";
    el.style.bottom = "auto";
    el.style.zIndex = "60";
    el.style.display = "block";
    el.style.pointerEvents = "none";
    el.style.whiteSpace = "nowrap";
    el.style.margin = "0";
    el.style.padding = "0";
    el.style.fontSize = "calc(" + style.h1.fontSize + " * " + scale + ")";
    el.style.lineHeight = style.h1.lineHeight === "normal" ? "0.86" : style.h1.lineHeight;
    const accent = el.querySelector(".launch-cover-accent");
    if (accent && style.accent) apply(accent, style.accent);
    document.body.appendChild(el);
  }, { style, left, top, scale });
}

async function shotCover(browser, server, errors) {
  const ctx = await browser.newContext({
    viewport: COVER.viewport,
    deviceScaleFactor: COVER.deviceScaleFactor,
    isMobile: false,
    hasTouch: false
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(60000);
  watchPage(page, errors);
  try {
    await seedAndBoot(page, server, { captureHooks: true });
    await dismissFirstRun(page);
    const titleStyle = await captureTitleStyle(page);
    log("cover: title style", JSON.stringify({
      fontFamily: titleStyle && titleStyle.h1.fontFamily,
      fontSize: titleStyle && titleStyle.h1.fontSize,
      color: titleStyle && titleStyle.h1.color,
      accentColor: titleStyle && titleStyle.accent && titleStyle.accent.color,
      transform: titleStyle && titleStyle.h1.transform
    }));
    await startCityFreeRace(page);
    const frame = await captureDriftFrame(page, { landscape: true });
    await overlayLogo(page, titleStyle, { left: 44, top: 150, scale: 1 });
    await page.waitForTimeout(180);
    const box = await page.evaluate(() => {
      const el = document.getElementById("launchCoverLogo");
      const r = el ? el.getBoundingClientRect() : null;
      return r ? { left: Math.round(r.left), top: Math.round(r.top), right: Math.round(r.right), bottom: Math.round(r.bottom), w: Math.round(r.width), h: Math.round(r.height), text: el.innerText } : null;
    });
    log("cover: logo box", JSON.stringify(box));
    await saveScreenshot(page, "00-cover.png");
    const clean = raceIsClean(frame.captured) && /show/.test(frame.captured.popClass);
    await frame.steer.release();
    await page.keyboard.up("d").catch(() => {});
    await page.keyboard.up("Shift").catch(() => {});
    await page.keyboard.up("w").catch(() => {});
    if (!clean) throw new Error("cover drift frame failed clean checks");
  } finally {
    await ctx.close();
  }
}

/* ---------- main ---------- */

const server = await startStaticServer(ROOT);
const { chromium } = loadPlaywright();
const browser = await chromium.launch({ headless: true, args: browserArgs });
mkdirSync(OUT, { recursive: true });
const errors = [];
const shots = [
  ["03-garage", shotGarage],
  ["04-modes", shotModes],
  ["05-daily", shotDaily],
  ["06-upgrades", shotUpgrades],
  ["01-race", shotRace],
  ["02-drift", shotDrift],
  ["00-cover", shotCover]
];
const failed = [];
for (const [name, fn] of shots) {
  if (!wanted(name)) continue;
  log("=== " + name);
  try {
    await fn(browser, server, errors);
  } catch (err) {
    failed.push(name + ": " + (err && err.stack ? err.stack : String(err)));
    log("FAILED " + name + ": " + (err && err.message ? err.message : String(err)));
  }
}
log("page errors:", JSON.stringify(errors));
await browser.close();
await server.close();
if (errors.length || failed.length) {
  if (failed.length) console.error(failed.join("\n"));
  process.exitCode = 1;
}
