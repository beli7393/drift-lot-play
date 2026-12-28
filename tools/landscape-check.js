#!/usr/bin/env node
/* SLIDE CITY v83 landscape phone check.
   Serves the built game on 127.0.0.1 and opens it in headless Chromium at
   short landscape phone sizes (844x390, 640x360 and 667x375). Set
   DRIFTLOT_GPU=1 to check on the real GPU instead of software WebGL.
   It checks:
     - title: Play and every title button are above the fold, the hero stays
       inside the viewport, the mode strip is usable and the install hint fits
     - menus: Garage, Career, Stats, Help and Settings open with a 44px+ Back
       button and no sideways page scroll
     - modes: all six mode cards are visible in one short screen
     - tracks: the selected track is visible and the screen does not scroll
       sideways
     - race: pause, mute, NOS, GAS, BRAKE and steer targets are 44px or larger,
       inside the viewport, clear of the full HUD and clear of each other
     - tutorial: the first-run card is inside the viewport and clear of every
       control, the toast stays hidden while the card shows, and doing the
       first move advances the card, fills one pip and plays the pulse
     - mode goal: after the tutorial is skipped, the first-run checkpoint rush
       goal card takes the slot, clears every control and the HUD, hides the
       toast and coach, saves as seen, and stays gone after Retry
     - toast and coach: after the card is dismissed, a long two-line toast clears
       the full HUD, pause, mute, coach, every control and the viewport edge
     - results: Retry, Next race, Share and More are above the fold, More
       expands without overlap, no results children overlap, the next-run goal
       card shows a real gate goal and tip, and Retry starts a fresh race
     - win results: the first-place banner, new-best ribbon, stars, rating note,
       next-run goal and place card show without overlapping any results content;
       the NEXT RUN card, Retry and Next race stay fully in view
     - career results: the first-place banner, next-run goal and all six actions
       fit without overlap or sideways scroll
     - zero page errors, console errors, failed requests or 4xx/5xx requests
   Runs the real built game. The tutorial card reveal clears the launch classes
   instead of holding GAS so the layout check stays fast on software rendering;
   real phone play crossing the line is covered by the v72 live QA captures.
   Usage: node tools/landscape-check.js [--out DIR] [--report FILE] [--channel chrome] [--only 844x390]
   Exit code 1 on any failed check or page error. Run `bash build.sh` first. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./static-server.js";
import { TRACK_STARS } from "../src/tracksCore.js";
import { MOBILE_UA, argValue, loadPlaywright, watchPage } from "./ui-check-helpers.js";
import { dailyPick } from "../src/careerCore.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = argValue("--out", null);
const REPORT = argValue("--report", null);
const CHANNEL = argValue("--channel", process.env.PLAYWRIGHT_CHANNEL || null);
const ONLY = argValue("--only", null);
if (OUT) fs.mkdirSync(path.resolve(OUT), { recursive: true });

const { chromium } = loadPlaywright();
const server = await startStaticServer(ROOT);
const launchOptions = {
  headless: true,
  args: [
    "--no-sandbox", "--disable-dev-shm-usage",
    ...(process.env.DRIFTLOT_GPU === "1"
      ? ["--ignore-gpu-blocklist", "--enable-gpu", "--disable-gpu-sandbox", "--use-gl=angle", "--use-angle=gl"]
      : ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]),
    "--mute-audio"
  ]
};
async function launch() {
  if (CHANNEL) return chromium.launch({ ...launchOptions, channel: CHANNEL });
  let lastErr = null;
  for (const candidate of ["chromium", "chrome"]) {
    try {
      return await chromium.launch({ ...launchOptions, channel: candidate });
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}
const browser = await launch();
const DAILY_TODAY = dailyPick(new Date());
const BEST_SCORE = TRACK_STARS.motorway[0];
const BEST_SCORE_TEXT = BEST_SCORE.toLocaleString("en-US");
const SIZES = [
  { name: "844x390", width: 844, height: 390 },
  { name: "640x360", width: 640, height: 360 },
  { name: "667x375", width: 667, height: 375 }
];
const report = { url: server.url, sizes: {}, ok: false };

function overlaps(a, b) {
  return !!(a && b && a.w > 0 && a.h > 0 && b.w > 0 && b.h > 0 &&
    a.l < b.r - 0.5 && a.r > b.l + 0.5 && a.t < b.b - 0.5 && a.b > b.t + 0.5);
}

function overlapPairs(items) {
  const pairs = [];
  for (let i = 0; i < items.length; i += 1) {
    for (let j = i + 1; j < items.length; j += 1) {
      if (overlaps(items[i], items[j])) pairs.push(items[i].key + " x " + items[j].key);
    }
  }
  return pairs;
}

async function shot(page, size, name) {
  if (!OUT) return;
  await page.screenshot({ path: path.join(path.resolve(OUT), size.name + "-" + name + ".png"), timeout: 30000 });
}

/* Software WebGL screenshots can take seconds on CI. Slow only the timestamp
   the page requestAnimationFrame receives while the scripted tutorial and mode
   goal checks run, so the 15 second checkpoint run cannot end under the script.
   Rebasing keeps the timestamps continuous when the real clock is restored. */
async function setGameClockScale(page, scale) {
  await page.evaluate((nextScale) => {
    let s = window.__lcGameClock;
    if (!s) {
      const orig = window.requestAnimationFrame.bind(window);
      s = { orig, scale: 1, anchorReal: performance.now(), anchorVirt: performance.now() };
      window.__lcGameClock = s;
      window.requestAnimationFrame = function (cb) {
        return s.orig(function (ts) {
          const virt = s.anchorVirt + (ts - s.anchorReal) * s.scale;
          return cb(virt);
        });
      };
    }
    if (s.scale !== nextScale) {
      const nowReal = performance.now();
      const virtNow = s.anchorVirt + (nowReal - s.anchorReal) * s.scale;
      s.anchorReal = nowReal;
      s.anchorVirt = virtNow;
      s.scale = nextScale;
    }
  }, scale);
}

function inViewport(r, width, height, minSize) {
  return !!r && r.shown !== false && r.w >= (minSize || 0) - 0.5 && r.h >= (minSize || 0) - 0.5 &&
    r.l >= -0.5 && r.t >= -0.5 && r.r <= width + 0.5 && r.b <= height + 0.5;
}

const rectExpr = `
  const R = (sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height,
      shown: cs.display !== "none" && cs.visibility !== "hidden" && !el.hidden && !el.classList.contains("hidden") };
  };
  const childRects = (scr) => Array.from(scr.children).map((el, i) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const shown = cs.display !== "none" && cs.visibility !== "hidden" && !el.hidden && !el.classList.contains("hidden") && r.width > 0 && r.height > 0;
    const key = el.id || (typeof el.className === "string" && el.className ? el.className.split(/\\s+/)[0] : "child" + i);
    return { key, l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height, shown };
  }).filter((x) => x.shown);
`;

async function runSize(size) {
  const context = await browser.newContext({
    viewport: { width: size.width, height: size.height },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent: MOBILE_UA
  });
  const page = await context.newPage();
  page.setDefaultTimeout(60000);
  const errors = [];
  watchPage(page, errors);
  const checks = {};
  const info = {};
  try {
    await page.goto(server.url, { waitUntil: "load", timeout: 60000 });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
    await page.evaluate(({ dailyPickToday, oneStar }) => {
      const s = JSON.parse(localStorage.getItem("driftlot.save") || "{}");
      s.guideDone = true;
      s.tutorialDone = false;
      s.difficultyPicked = true;
      s.difficulty = "normal";
      s.unlocked = ["city", "motorway", "greenhell", "midnightbay", "firegorge"];
      s.selectedTrackId = "motorway";
      s.tracks = { motorway: { bestScore: oneStar, bestTime: 28.5, finished: true } };
      s.selectedMode = "free";
      s.controls = "touch";
      s.quality = "high";
      s.soundOn = false;
      // Seed a saved best lap for today's UTC daily so the title card and the
      // daily track row are checked in their filled state.
      s.career = {
        version: 3, credits: 0, done: {},
        daily: { date: dailyPickToday.date, won: false, score: 0, credits: 0, bestLap: 34.82 },
        dailyStreak: { count: 3, last: dailyPickToday.date },
        weekly: null
      };
      localStorage.setItem("driftlot.save", JSON.stringify(s));
      localStorage.setItem("driftlot.coach", "0");
      localStorage.removeItem("driftlot.installHint");
    }, { dailyPickToday: DAILY_TODAY, oneStar: BEST_SCORE });
    await page.reload({ waitUntil: "load", timeout: 60000 });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
    await page.evaluate(() => (document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true) : true));
    await page.waitForTimeout(600);

    /* Title */
    const title = await page.evaluate(`(() => {
      ${rectExpr}
      const cards = Array.from(document.querySelectorAll("#titleModes .title-mode-card")).map((el) => {
        const r = el.getBoundingClientRect();
        return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height };
      });
      const scr = document.querySelector("#screen-start");
      return {
        scrollW: document.documentElement.scrollWidth, innerW: innerWidth,
        scrollH: scr.scrollHeight, clientH: scr.clientHeight,
        start: R("#startBtn"), garage: R("#garageBtn"), career: R("#careerBtn"), stats: R("#statsBtn"), help: R("#helpBtn"),
        settings: R("#settingsBtn"), install: R("#installHint"), installBtn: R("#installDismiss"),
        best: R("#startBest"), bestText: (document.getElementById("startBest") || {}).textContent || "",
        daily: R("#titleDaily"), dailyText: (document.getElementById("titleDaily") || {}).innerText || "",
        dailyStreak: R("#titleDailyStreak"), dailyStreakText: (document.getElementById("titleDailyStreak") || {}).textContent || "",
        dailyStreakFont: (function () { const el = document.getElementById("titleDailyStreak"); return el ? parseFloat(getComputedStyle(el).fontSize) : 0; })(),
        dailyStreakLine: (function () { const el = document.getElementById("titleDailyStreak"); return el ? parseFloat(getComputedStyle(el).lineHeight) : 0; })(),
        actions: R("#screen-start .title-actions"), hero: R(".title-hero"), rack: R("#titleModes"), cards
      };
    })()`);
    info.title = {
      scrollH: title.scrollH, clientH: title.clientH,
      start: title.start && { t: Math.round(title.start.t), b: Math.round(title.start.b), h: Math.round(title.start.h) },
      hero: title.hero && { l: Math.round(title.hero.l), r: Math.round(title.hero.r), w: Math.round(title.hero.w) },
      install: title.install && { t: Math.round(title.install.t), b: Math.round(title.install.b), h: Math.round(title.install.h) },
      best: title.best && { t: Math.round(title.best.t), b: Math.round(title.best.b), h: Math.round(title.best.h) },
      bestText: title.bestText,
      dayStreak: title.dailyStreak && { text: title.dailyStreakText, shown: title.dailyStreak.shown, l: Math.round(title.dailyStreak.l), r: Math.round(title.dailyStreak.r), b: Math.round(title.dailyStreak.b), font: title.dailyStreakFont, line: +title.dailyStreakLine.toFixed(2) }
    };
    checks.titleNoSideways = title.scrollW <= title.innerW;
    checks.titleFitsHeight = title.scrollH <= title.clientH + 1;
    checks.titleBestInView = !!title.best && inViewport(title.best, size.width, size.height, 0) &&
      title.bestText.indexOf(BEST_SCORE_TEXT) !== -1;
    checks.titleActionsInView = [title.start, title.garage, title.career, title.stats, title.help, title.settings]
      .every((r) => inViewport(r, size.width, size.height, 44));
    checks.titleHeroInView = !!title.hero && title.hero.l >= 0 && title.hero.r <= size.width + 0.5 &&
      title.hero.t >= -0.5 && title.hero.b <= size.height + 0.5 && title.hero.w >= size.width * 0.3;
    checks.titleModeCards = title.cards.length >= 6 && title.cards.every((c) => c.w > 0 && c.h >= 44 && c.t >= 0 && c.b <= size.height);
    checks.installHintFits = inViewport(title.install, size.width, size.height, 0) && !!title.installBtn && title.installBtn.w >= 44 && title.installBtn.h >= 44;
    checks.titleNoOverlap = !overlaps(title.actions, title.settings) && !overlaps(title.settings, title.install) && !overlaps(title.actions, title.install);
    checks.titleDailyInView = inViewport(title.daily, size.width, size.height, 44) &&
      title.dailyText.toUpperCase().indexOf("DAILY CHALLENGE") !== -1 &&
      !overlaps(title.daily, title.actions) && !overlaps(title.daily, title.settings) && !overlaps(title.daily, title.install);
    checks.titleDailyStreak = !!title.dailyStreak && title.dailyStreak.shown &&
      title.dailyStreakFont === 8 && title.dailyStreakLine > 7.5 && title.dailyStreakLine <= 8.6 &&
      title.dailyStreakText === "Streak 3 days" &&
      title.dailyStreak.l >= title.daily.l - 1 && title.dailyStreak.r <= title.daily.r + 1 &&
      title.dailyStreak.t >= title.daily.t - 1 && title.dailyStreak.b <= title.daily.b + 1 &&
      inViewport(title.dailyStreak, size.width, size.height, 0) &&
      !overlaps(title.dailyStreak, title.actions) && !overlaps(title.dailyStreak, title.settings) && !overlaps(title.dailyStreak, title.install);
    await shot(page, size, "title");

    /* Menus: open and close each title screen and keep Back reachable. */
    const menus = [
      ["#garageBtn", "#screen-garage", "#garageClose"],
      ["#careerBtn", "#screen-career", "#careerBack"],
      ["#statsBtn", "#screen-stats", "#statsClose"],
      ["#helpBtn", "#screen-help", "#helpClose"],
      ["#settingsBtn", "#screen-settings", "#settingsClose"]
    ];
    const menuRows = {};
    for (const [openSel, screenSel, closeSel] of menus) {
      await page.locator(openSel).tap();
      await page.locator(screenSel).waitFor({ state: "visible", timeout: 15000 });
      await page.waitForTimeout(350);
      const m = await page.evaluate(([sel, close]) => {
        const el = document.querySelector(close);
        const r = el ? el.getBoundingClientRect() : null;
        return {
          scrollW: document.documentElement.scrollWidth, innerW: innerWidth,
          close: r ? { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height } : null
        };
      }, [screenSel, closeSel]);
      menuRows[screenSel] = { close: m.close && { t: Math.round(m.close.t), b: Math.round(m.close.b), w: Math.round(m.close.w), h: Math.round(m.close.h) }, sideways: m.scrollW > m.innerW };
      await page.locator(closeSel).tap();
      await page.locator("#startBtn").waitFor({ state: "visible", timeout: 15000 });
      await page.waitForTimeout(200);
    }
    info.menus = menuRows;
    checks.menusBackInView = Object.values(menuRows).every((m) => m.close && m.close.t >= 0 && m.close.b <= size.height && m.close.w >= 44 && m.close.h >= 44);
    checks.menusNoSideways = Object.values(menuRows).every((m) => !m.sideways);

    /* Modes */
    await page.locator("#startBtn").tap();
    await page.locator("#screen-modes").waitFor({ state: "visible", timeout: 15000 });
    await page.waitForTimeout(250);
    const modes = await page.evaluate(() => {
      const scr = document.querySelector("#screen-modes");
      const cards = Array.from(document.querySelectorAll("#modeList .mode-card")).map((el) => {
        const r = el.getBoundingClientRect();
        return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height };
      });
      return { scrollW: document.documentElement.scrollWidth, innerW: innerWidth, scrollH: scr.scrollHeight, clientH: scr.clientHeight, cards };
    });
    info.modes = { cards: modes.cards.length, scrollH: modes.scrollH, clientH: modes.clientH };
    checks.modesNoSideways = modes.scrollW <= modes.innerW;
    checks.modesAllCardsInView = modes.cards.length === 6 && modes.cards.every((c) => c.w > 0 && c.h >= 44 && c.t >= 0 && c.b <= size.height + 0.5 && c.l >= 0 && c.r <= size.width + 0.5);
    checks.modesNoScroll = modes.scrollH <= modes.clientH + 1;
    await shot(page, size, "modes");

    /* Tracks: open checkpoint rush so the run ends in 15 real seconds. */
    await page.locator('#modeList .mode-card[data-mode="checkpointRush"]').tap();
    await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 15000 });
    await page.waitForTimeout(250);
    const tracks = await page.evaluate(() => {
      const card = document.querySelector('#trackList .track-card[data-id="motorway"]');
      const r = card ? card.getBoundingClientRect() : null;
      const row = card ? card.querySelector(".track-progress") : null;
      const rr = row ? row.getBoundingClientRect() : null;
      const rcs = row ? getComputedStyle(row) : null;
      const stars = row ? row.querySelector(".track-stars") : null;
      const time = row ? row.querySelector(".track-time") : null;
      const cards = document.querySelectorAll("#trackList .track-card");
      const greenCard = document.querySelector('#trackList .track-card[data-id="greenhell"]');
      const greenCv = greenCard ? greenCard.querySelector("canvas.track-preview") : null;
      const previewOf = (id) => {
        const el = document.querySelector('#trackList .track-card[data-id="' + id + '"]');
        const cv = el ? el.querySelector("canvas.track-preview") : null;
        return !!el && !!cv && cv.width > 0 && cv.height > 0;
      };
      const dailyEls = [...document.querySelectorAll("#trackList .track-daily")];
      const dailyEl = dailyEls[0] || null;
      const dailyCard = dailyEl ? dailyEl.closest(".track-card") : null;
      const dailyRect = dailyEl ? dailyEl.getBoundingClientRect() : null;
      const dailyCardRect = dailyCard ? dailyCard.getBoundingClientRect() : null;
      const dailyCs = dailyEl ? getComputedStyle(dailyEl) : null;
      return {
        scrollW: document.documentElement.scrollWidth, innerW: innerWidth,
        card: r ? { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height } : null,
        selected: !!(card && card.classList.contains("selected")),
        count: cards.length,
        greenhell: !!greenCard && !!greenCv && greenCv.width > 0 && greenCv.height > 0,
        midnightbay: previewOf("midnightbay"),
        firegorge: previewOf("firegorge"),
        daily: dailyEl ? {
          count: dailyEls.length,
          text: dailyEl.textContent.trim(),
          shown: !!dailyCs && dailyCs.display !== "none" && dailyCs.visibility !== "hidden" && dailyRect.width > 0,
          inCard: !!dailyRect && !!dailyCardRect && dailyRect.top >= dailyCardRect.top - 1 && dailyRect.bottom <= dailyCardRect.bottom + 1
        } : { count: dailyEls.length, text: "", shown: false, inCard: false },
        progress: rr ? {
          l: rr.left, t: rr.top, r: rr.right, b: rr.bottom, w: rr.width, h: rr.height,
          shown: !!rcs && rcs.display !== "none" && rcs.visibility !== "hidden",
          stars: row.dataset.stars || "",
          glyphs: stars ? stars.textContent.trim() : "",
          label: stars ? stars.getAttribute("aria-label") || "" : "",
          time: time ? time.textContent.trim() : ""
        } : null
      };
    });
    info.tracks = { selected: tracks.selected, card: tracks.card && { t: Math.round(tracks.card.t), b: Math.round(tracks.card.b) }, count: tracks.count, greenhell: tracks.greenhell, midnightbay: tracks.midnightbay, firegorge: tracks.firegorge, daily: tracks.daily };
    checks.tracksNoSideways = tracks.scrollW <= tracks.innerW;
    checks.tracksAllPresent = tracks.count === 15 && tracks.greenhell && tracks.midnightbay && tracks.firegorge;
    checks.trackDailyGoal = tracks.daily.count === 1 && tracks.daily.shown && tracks.daily.inCard &&
      tracks.daily.text === "Daily goal · Best lap 34.82s";
    checks.tracksSelectedInView = tracks.selected && inViewport(tracks.card, size.width, size.height, 44);
    checks.trackProgressInView = !!tracks.progress && inViewport(tracks.progress, size.width, size.height, 0) &&
      tracks.progress.stars === "1" && tracks.progress.glyphs === "★☆☆" &&
      tracks.progress.label === "Best 1 of 3 stars" && tracks.progress.time === "Best time 28.50s" &&
      !!tracks.card && tracks.progress.t >= tracks.card.t - 1 && tracks.progress.b <= tracks.card.b + 1;
    await shot(page, size, "tracks");

    /* Race and tutorial on the new track at this landscape phone size. */
    await page.locator('#trackList .track-card[data-id="greenhell"]').tap();
    await page.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 60000 });
    await page.waitForFunction(() => {
      const c = document.querySelector("#countdown");
      return !!c && !c.classList.contains("hidden");
    }, null, { timeout: 30000 });
    await page.waitForFunction(() => document.querySelector("#countdown").classList.contains("hidden"), null, { timeout: 15000 });
    await setGameClockScale(page, 0.5);
    await page.waitForFunction(() => document.querySelector("#modeIntro").classList.contains("hidden"), null, { timeout: 30000 });
    await page.waitForTimeout(150);
    /* Reveal the first-run card at the same point real play does: after the
       start line and gantry zone classes clear. */
    const tutorialShown = await page.evaluate(() => {
      document.body.classList.remove("startline", "gatezone");
      const el = document.querySelector("#tutorialCard");
      return !!el && !el.classList.contains("hidden");
    });
    await page.waitForFunction(() => {
      const el = document.querySelector("#tutorialCard");
      if (!el) return false;
      const cs = getComputedStyle(el);
      return !el.classList.contains("hidden") && cs.display !== "none" && cs.visibility !== "hidden";
    }, null, { timeout: 10000 });
    await page.waitForTimeout(250);
    const race = await page.evaluate(`(() => {
      ${rectExpr}
      const t = document.querySelector("#toast");
      const tMain = document.querySelector("#toastMain");
      const oldToClass = t ? t.className : "";
      const oldMain = tMain ? tMain.textContent : "";
      if (tMain) tMain.textContent = "Clean exit";
      if (t) { t.classList.remove("hidden"); t.classList.add("show"); }
      const toast = R("#toast");
      if (tMain) tMain.textContent = oldMain;
      if (t) t.className = oldToClass;
      const scr = document.querySelector("#tutorialCard");
      return {
        scrollW: document.documentElement.scrollWidth, innerW: innerWidth,
        hud: R("#hud"), score: R(".score-block"), chain: R(".chain-block"), speed: R(".speed-block"),
        pause: R("#pauseBtn"), mute: R("#muteBtn"), nitro: R('.tbtn[data-input="nitro"]'),
        gas: R('.tbtn[data-input="gas"]'), brake: R('.tbtn[data-input="brake"]'),
        left: R('.tbtn[data-input="left"]'), right: R('.tbtn[data-input="right"]'),
        minimap: R("#minimap"), tutorial: R("#tutorialCard"), toast,
        tutorialText: scr ? scr.innerText.replace(/\\s+/g, " ").trim().slice(0, 80) : "",
        tutorialOverflow: scr ? scr.scrollHeight > scr.clientHeight + 1 : true
      };
    })()`);
    const controls = ["pause", "mute", "nitro", "gas", "brake", "left", "right"];
    info.race = {
      hud: race.hud && { b: Math.round(race.hud.b) },
      pause: race.pause && { t: Math.round(race.pause.t), b: Math.round(race.pause.b), w: Math.round(race.pause.w), h: Math.round(race.pause.h) },
      mute: race.mute && { t: Math.round(race.mute.t), b: Math.round(race.mute.b), w: Math.round(race.mute.w), h: Math.round(race.mute.h) },
      nitro: race.nitro && { t: Math.round(race.nitro.t), b: Math.round(race.nitro.b), w: Math.round(race.nitro.w), h: Math.round(race.nitro.h) },
      gas: race.gas && { t: Math.round(race.gas.t), b: Math.round(race.gas.b), w: Math.round(race.gas.w), h: Math.round(race.gas.h) },
      tutorial: race.tutorial && { l: Math.round(race.tutorial.l), t: Math.round(race.tutorial.t), r: Math.round(race.tutorial.r), b: Math.round(race.tutorial.b) }
    };
    checks.tutorialRevealed = tutorialShown && race.tutorial && race.tutorial.shown && race.tutorialText.indexOf("Steer") >= 0 && !race.tutorialOverflow;
    checks.raceNoSideways = race.scrollW <= race.innerW;
    checks.raceControlsInView = controls.every((k) => inViewport(race[k], size.width, size.height, 44));
    checks.raceNoMinimap = !!race.minimap && !race.minimap.shown;
    checks.raceControlsClearHud = controls.every((k) => race[k] && race.hud && race[k].t >= race.hud.b - 1);
    const pairs = [
      ["pause", "mute"], ["pause", "nitro"], ["mute", "nitro"], ["nitro", "gas"], ["gas", "brake"], ["left", "right"],
      ["pause", "gas"], ["mute", "gas"], ["pause", "brake"], ["mute", "brake"]
    ];
    checks.raceNoOverlap = pairs.every(([a, b]) => !overlaps(race[a], race[b]));
    checks.tutorialClearOfControls = inViewport(race.tutorial, size.width, size.height, 44) &&
      controls.every((k) => !overlaps(race.tutorial, race[k]));
    checks.tutorialClearOfHud = race.tutorial && race.hud && race.tutorial.t >= race.hud.b - 1;
    checks.tutorialHidesToast = !race.toast || !race.toast.shown;
    await shot(page, size, "race-tutorial");

    /* Do the first move with the real touch controls: the card advances to
       Drift, fills pip one, updates the step count and plays the pulse. */
    await page.evaluate(() => {
      const send = (input, type) => {
        const el = document.querySelector('.tbtn[data-input="' + input + '"]');
        if (el) el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch", isPrimary: true }));
      };
      send("gas", "pointerdown");
      send("left", "pointerdown");
    });
    await page.waitForFunction(() => document.querySelector("#tutorialTitle").textContent === "Drift", null, { timeout: 10000 });
    const beat = await page.evaluate(() => {
      const card = document.querySelector("#tutorialCard");
      return {
        step: document.querySelector("#tutorialStep").textContent,
        title: document.querySelector("#tutorialTitle").textContent,
        pips: Array.from(document.querySelectorAll("#tutorialPips .tutorial-pip")).map((el) => el.className),
        cue: document.querySelector("#tutorialCue").textContent,
        cueHidden: document.querySelector("#tutorialCue").hidden,
        beat: card.classList.contains("tutorial-beat"),
        overflow: card.scrollHeight > card.clientHeight + 1
      };
    });
    await page.evaluate(() => {
      const send = (input, type) => {
        const el = document.querySelector('.tbtn[data-input="' + input + '"]');
        if (el) el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 7, pointerType: "touch", isPrimary: true }));
      };
      send("gas", "pointerup");
      send("left", "pointerup");
    });
    info.tutorialBeat = { step: beat.step, title: beat.title, pips: beat.pips, cueHidden: beat.cueHidden, beat: beat.beat };
    checks.tutorialBeatAdvances = beat.step === "2 / 3" && beat.title === "Drift" &&
      beat.pips.join(" ") === "tutorial-pip done tutorial-pip current tutorial-pip todo" &&
      beat.cue === "Do the move to continue" && beat.cueHidden === false && beat.beat === true && !beat.overflow;

    /* Skip the tutorial: the unseen checkpoint rush mode goal takes the slot.
       Use the DOM click so animation stability cannot delay the scripted run. */
    await page.evaluate(() => {
      const btn = document.querySelector("#tutorialSkip");
      if (btn) btn.click();
    });
    await page.waitForFunction(() => {
      const el = document.querySelector("#tutorialCard");
      const step = document.querySelector("#tutorialStep");
      return !!el && !el.classList.contains("hidden") && !!step && step.textContent === "MODE GOAL";
    }, null, { timeout: 10000 });
    await page.waitForTimeout(200);
    const tip = await page.evaluate(`(() => {
      ${rectExpr}
      const scr = document.querySelector("#tutorialCard");
      const btn = document.querySelector("#tutorialSkip");
      const t = document.querySelector("#toast");
      const tMain = document.querySelector("#toastMain");
      const oldToClass = t ? t.className : "";
      const oldMain = tMain ? tMain.textContent : "";
      if (tMain) tMain.textContent = "Clean exit";
      if (t) { t.classList.remove("hidden"); t.classList.add("show"); }
      const toast = R("#toast");
      if (tMain) tMain.textContent = oldMain;
      if (t) t.className = oldToClass;
      let seen = false;
      try {
        const s = JSON.parse(localStorage.getItem("driftlot.save") || "{}");
        seen = !!(s.modeTips && s.modeTips.checkpointRush === true);
      } catch (err) { seen = false; }
      return {
        scrollW: document.documentElement.scrollWidth, innerW: innerWidth,
        hud: R("#hud"), pause: R("#pauseBtn"), mute: R("#muteBtn"), nitro: R('.tbtn[data-input="nitro"]'),
        gas: R('.tbtn[data-input="gas"]'), brake: R('.tbtn[data-input="brake"]'),
        left: R('.tbtn[data-input="left"]'), right: R('.tbtn[data-input="right"]'),
        tip: R("#tutorialCard"), toast, coach: R("#coach"), btn: R("#tutorialSkip"),
        text: scr ? scr.innerText.replace(/\\s+/g, " ").trim() : "",
        overflow: scr ? scr.scrollHeight > scr.clientHeight + 1 : true,
        buttonText: btn ? btn.textContent.trim() : "",
        seen
      };
    })()`);
    info.modeTip = {
      tip: tip.tip && { l: Math.round(tip.tip.l), t: Math.round(tip.tip.t), r: Math.round(tip.tip.r), b: Math.round(tip.tip.b) },
      buttonText: tip.buttonText,
      text: tip.text.slice(0, 120)
    };
    checks.modeTipRevealed = !!tip.tip && tip.tip.shown && tip.text.indexOf("MODE GOAL") >= 0 &&
      tip.text.indexOf("Reach 6 gates") >= 0 && tip.text.indexOf("15 seconds") >= 0 &&
      tip.text.indexOf("13 seconds") >= 0 && tip.buttonText === "Got it" && !tip.overflow;
    checks.modeTipInView = inViewport(tip.tip, size.width, size.height, 44) &&
      controls.every((k) => !overlaps(tip.tip, tip[k]));
    checks.modeTipClearOfHud = !!tip.hud && tip.tip && tip.tip.t >= tip.hud.b - 1;
    checks.modeTipHidesCoach = !tip.coach || !tip.coach.shown;
    checks.modeTipHidesToast = !tip.toast || !tip.toast.shown;
    checks.modeTipSeenSaved = tip.seen === true;
    checks.modeTipButtonInView = inViewport(tip.btn, size.width, size.height, 44);
    await shot(page, size, "race-mode-tip");

    /* Dismiss the mode goal so the real toast and coach slots can be measured. */
    await page.evaluate(() => {
      const btn = document.querySelector("#tutorialSkip");
      if (btn) btn.click();
    });
    await page.waitForFunction(() => {
      const el = document.querySelector("#tutorialCard");
      return !el || el.classList.contains("hidden");
    }, null, { timeout: 10000 });
    await page.waitForTimeout(200);
    await page.evaluate(() => {
      const t = document.querySelector("#toast");
      const main = document.querySelector("#toastMain");
      const sub = document.querySelector("#toastSub");
      window.__lcToast = { cls: t ? t.className : "", main: main ? main.textContent : "", sub: sub ? sub.textContent : "" };
      if (main) main.textContent = "Crash \u00b7 Chain lost \u00b7 12,345";
      if (sub) sub.textContent = "Next star at 30,000";
      if (t) { t.classList.remove("hidden"); t.classList.add("show"); }
    });
    await page.waitForTimeout(350);
    const toast = await page.evaluate(`(() => {
      ${rectExpr}
      return {
        hud: R("#hud"), score: R(".score-block"), chain: R(".chain-block"), speed: R(".speed-block"),
        pause: R("#pauseBtn"), mute: R("#muteBtn"), nitro: R('.tbtn[data-input="nitro"]'),
        gas: R('.tbtn[data-input="gas"]'), brake: R('.tbtn[data-input="brake"]'),
        left: R('.tbtn[data-input="left"]'), right: R('.tbtn[data-input="right"]'),
        tutorial: R("#tutorialCard"), toast: R("#toast"), coach: R("#coach"),
        tutorialHidden: !document.querySelector("#tutorialCard") || document.querySelector("#tutorialCard").classList.contains("hidden")
      };
    })()`);
    await shot(page, size, "race-toast");
    await page.evaluate(() => {
      const t = document.querySelector("#toast");
      const main = document.querySelector("#toastMain");
      const sub = document.querySelector("#toastSub");
      const old = window.__lcToast || {};
      if (t) t.className = old.cls || "";
      if (main) main.textContent = old.main || "";
      if (sub) sub.textContent = old.sub || "";
      delete window.__lcToast;
    });
    info.toast = {
      toast: toast.toast && { l: Math.round(toast.toast.l), r: Math.round(toast.toast.r), t: Math.round(toast.toast.t), b: Math.round(toast.toast.b), w: Math.round(toast.toast.w), h: Math.round(toast.toast.h) },
      coach: toast.coach && { t: Math.round(toast.coach.t), b: Math.round(toast.coach.b), shown: toast.coach.shown }
    };
    checks.toastInView = !!toast.toast && toast.toast.w > 100 && inViewport(toast.toast, size.width, size.height, 0);
    checks.toastClearOfHud = !!toast.toast && !!toast.hud && toast.toast.t >= toast.hud.b - 1 &&
      [toast.score, toast.chain, toast.speed].every((r) => !overlaps(toast.toast, r));
    checks.coachClearOfHud = !toast.coach || !toast.coach.shown ||
      (!!toast.hud && toast.coach.t >= toast.hud.b - 1 && ["pause", "mute", "nitro", "gas", "brake", "left", "right"].every((k) => !overlaps(toast.coach, toast[k])));
    checks.toastSlotClear = inViewport(toast.toast, size.width, size.height, 0) &&
      [toast.score, toast.chain, toast.speed, toast.pause, toast.mute, toast.nitro, toast.gas, toast.brake, toast.left, toast.right, toast.tutorial, toast.coach]
        .every((r) => !r || !r.shown || !overlaps(toast.toast, r));

    /* Results: the 15 second checkpoint run ends on its own. */
    await setGameClockScale(page, 1);
    await page.locator("#screen-over").waitFor({ state: "visible", timeout: 60000 });
    await page.waitForTimeout(600);
    const results = await page.evaluate(`(() => {
      ${rectExpr}
      const scr = document.querySelector("#screen-over");
      const textOf = (sel) => { const el = scr.querySelector(sel); return el ? el.textContent.trim() : ""; };
      return {
        scrollW: document.documentElement.scrollWidth, innerW: innerWidth,
        scrScrollW: scr.scrollWidth, scrClientW: scr.clientWidth,
        scrScrollH: scr.scrollHeight, scrClientH: scr.clientHeight,
        again: R("#againBtn"), next: R("#nextRaceBtn"), share: R("#shareBtn"), more: R("#overMoreBtn"),
        hero: R("#resultsHero"), head: R("#screen-over .flow-head"),
        nextGoal: R("#overNextGoal"),
        nextGoalKicker: textOf("#overNextGoal .next-goal-kicker"),
        nextGoalTitle: textOf("#overNextGoal .next-goal-title"),
        nextGoalDetail: textOf("#overNextGoal .next-goal-detail"),
        nextGoalTip: textOf("#overNextGoal .next-goal-tip"),
        children: childRects(scr)
      };
    })()`);
    const allResultsIds = ["#againBtn", "#nextRaceBtn", "#shareBtn", "#overMoreBtn", "#overPlayBtn", "#tracksBtn", "#replayBtn", "#raceReplayBtn", "#overPhotoBtn", "#overGarageBtn", "#overStatsBtn"];
    const overlapAll = (map, ids) => {
      const list = ids.map((id) => {
        const r = map[id];
        return r && r.shown ? { key: id, ...r } : null;
      }).filter(Boolean);
      return overlapPairs(list);
    };
    info.results = {
      scrollH: results.scrScrollH, clientH: results.scrClientH,
      again: results.again && { t: Math.round(results.again.t), b: Math.round(results.again.b), w: Math.round(results.again.w), h: Math.round(results.again.h) },
      next: results.next && { l: Math.round(results.next.l), r: Math.round(results.next.r), w: Math.round(results.next.w) },
      hero: results.hero && { t: Math.round(results.hero.t), b: Math.round(results.hero.b) },
      childOverlap: overlapPairs(results.children)
    };
    checks.resultsNoSideways = results.scrollW <= results.innerW && results.scrScrollW <= results.scrClientW + 1;
    checks.resultsActionsInView = [results.again, results.next, results.share, results.more]
      .every((r) => inViewport(r, size.width, size.height, 44));
    checks.resultsPrimaryNoOverlap = !overlaps(results.again, results.next) && !overlaps(results.again, results.share) &&
      !overlaps(results.next, results.more) && !overlaps(results.share, results.more);
    checks.resultsHeroInView = inViewport(results.hero, size.width, size.height, 0) && inViewport(results.head, size.width, size.height, 0);
    checks.resultsNoChildOverlap = overlapPairs(results.children).length === 0;
    checks.nextGoalInView = inViewport(results.nextGoal, size.width, size.height, 0);
    checks.nextGoalText = results.nextGoalKicker.toLowerCase() === "next run" &&
      /gate|rush cleared/i.test(results.nextGoalTitle) &&
      results.nextGoalDetail.length > 0 && /^tip:/i.test(results.nextGoalTip);
    await shot(page, size, "results");
    await page.locator("#overMoreBtn").tap();
    await page.waitForTimeout(300);
    const more = await page.evaluate(`(() => {
      ${rectExpr}
      const out = {};
      for (const id of ${JSON.stringify(allResultsIds)}) out[id] = R(id);
      const over = document.querySelector("#screen-over");
      out.children = childRects(over);
      return out;
    })()`);
    const moreIds = ["#overPlayBtn", "#tracksBtn", "#replayBtn", "#raceReplayBtn", "#overPhotoBtn", "#overGarageBtn", "#overStatsBtn"];
    const moreOverlap = overlapAll(more, moreIds);
    info.more = { overlap: moreOverlap, childOverlap: overlapPairs(more.children), play: more["#overPlayBtn"] && { t: Math.round(more["#overPlayBtn"].t), b: Math.round(more["#overPlayBtn"].b) } };
    checks.moreButtonsInView = moreIds.every((id) => inViewport(more[id], size.width, size.height, 44));
    checks.moreNoOverlap = moreOverlap.length === 0;
    checks.moreNoChildOverlap = overlapPairs(more.children).length === 0;
    checks.moreKeepsPrimary = ["#againBtn", "#nextRaceBtn", "#shareBtn", "#overMoreBtn"].every((id) => inViewport(more[id], size.width, size.height, 44));
    await shot(page, size, "results-more");
    await page.locator("#overMoreBtn").tap();
    await page.waitForTimeout(200);

    /* Staged win state on the real results screen: first place, new best,
       stars, rating note and place card all visible together. */
    await page.evaluate(() => {
      const $ = (s) => document.querySelector(s);
      const banner = $("#overFirstPlace");
      if (banner) banner.classList.remove("hidden");
      const set = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
      set("#finalTitle", "NIGHT RING");
      set("#modeResult", "Free run \u00b7 1st place \u00b7 12,345 run score");
      if ($("#newBest")) $("#newBest").hidden = false;
      const stars = $("#stars");
      if (stars) {
        stars.hidden = false;
        stars.setAttribute("aria-label", "2 of 3 stars");
        stars.querySelectorAll("span").forEach((el, i) => el.classList.toggle("on", i < 2));
      }
      if ($("#ratingNote")) $("#ratingNote").hidden = false;
      set("#ratingLabel", "Rating 2 of 3");
      set("#ratingNext", "Next star at 70,000");
      if ($("#ratingFill")) $("#ratingFill").style.width = "66%";
      if ($("#placeCard")) $("#placeCard").hidden = false;
      if ($("#resultsHero")) $("#resultsHero").classList.remove("no-place");
      set("#finalPlace", "1st");
      set("#finalScore", "12,345");
      set("#finalBest", "Best 11,900");
      set("#finalCredits", "Run +900 \u00b7 Balance 2,400");
      set("#unlockNote", "Unlocked: NIGHT RING \u00b7 Clean sweep");
      const nextGoal = $("#overNextGoal");
      if (nextGoal) {
        nextGoal.hidden = false;
        nextGoal.dataset.tone = "chase";
      }
      set("#overNextGoal .next-goal-title", "3,200 more for 2 stars");
      set("#overNextGoal .next-goal-detail", "Next star at 30,000");
      set("#overNextGoal .next-goal-tip", "Tip: Bank a clean chain, then straighten up to keep the points.");
      set("#overHint", "Tap Retry to race again.");
    });
    await page.waitForTimeout(200);
    const win = await page.evaluate(`(() => {
      ${rectExpr}
      const scr = document.querySelector("#screen-over");
      return {
        scr: { t: Math.round(scr.getBoundingClientRect().top), scrollH: scr.scrollHeight, clientH: scr.clientHeight },
        scrollW: document.documentElement.scrollWidth, innerW: innerWidth,
        again: R("#againBtn"), next: R("#nextRaceBtn"), share: R("#shareBtn"), more: R("#overMoreBtn"),
        banner: R("#overFirstPlace"), title: R("#finalTitle"), newBest: R("#newBest"), stars: R("#stars"),
        rating: R("#ratingNote"), hero: R("#resultsHero"), grid: R("#screen-over .results-grid"),
        nextGoal: R("#overNextGoal"),
        nextGoalTitle: (scr.querySelector("#overNextGoal .next-goal-title") || {}).textContent || "",
        children: childRects(scr)
      };
    })()`);
    const winOverlap = overlapPairs(win.children);
    info.win = {
      banner: win.banner && { l: Math.round(win.banner.l), t: Math.round(win.banner.t), r: Math.round(win.banner.r), b: Math.round(win.banner.b) },
      nextGoal: win.nextGoal && { t: Math.round(win.nextGoal.t), b: Math.round(win.nextGoal.b), h: Math.round(win.nextGoal.h) },
      bannerShown: !!(win.banner && win.banner.shown), newBestShown: !!(win.newBest && win.newBest.shown),
      title: win.title && { t: Math.round(win.title.t), b: Math.round(win.title.b) },
      overlap: winOverlap,
      scrollH: win.scr.scrollH, clientH: win.scr.clientH
    };
    checks.winBannerInView = inViewport(win.banner, size.width, size.height, 0) &&
      inViewport(win.title, size.width, size.height, 0) && inViewport(win.newBest, size.width, size.height, 0);
    checks.winStarsAndHeroInView = inViewport(win.stars, size.width, size.height, 0) &&
      inViewport(win.rating, size.width, size.height, 0) && inViewport(win.hero, size.width, size.height, 0);
    checks.winNextGoalInView = inViewport(win.nextGoal, size.width, size.height, 44) &&
      win.nextGoal.w > 100 && win.nextGoalTitle.trim() === "3,200 more for 2 stars" &&
      win.banner && win.banner.shown === true && win.newBest && win.newBest.shown === true;
    checks.winActionsInView = [win.again, win.next, win.share, win.more].every((r) => inViewport(r, size.width, size.height, 44));
    checks.winNoChildOverlap = winOverlap.length === 0;
    checks.winNoSideways = win.scrollW <= win.innerW;
    await shot(page, size, "results-win");

    /* Staged career win result: first-place banner and all six actions. */
    await page.evaluate(() => {
      const $ = (s) => document.querySelector(s);
      if ($("#screen-over")) $("#screen-over").classList.add("hidden");
      if ($("#screen-result")) $("#screen-result").classList.remove("hidden");
      const set = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
      const banner = $("#resultFirstPlace");
      if (banner) banner.classList.remove("hidden");
      set("#resultKicker", "Event won");
      set("#resultTitle", "NIGHT SHIFT");
      set("#resultScore", "12,345");
      set("#resultTarget", "10,000");
      set("#resultRivalName", "RIVAL");
      set("#resultRivalScore", "9,500");
      set("#resultStarsText", "2 / 3");
      set("#resultBestTime", "0:41.20");
      set("#resultCarBest", "LOT HATCH best \u00b7 0:41.20");
      set("#resultPlace", "1st");
      set("#resultTime", "0:41.20");
      set("#resultLap", "0:19.80");
      set("#resultDriftScore", "12,345");
      set("#resultCredits", "Run +900 \u00b7 Balance 2,400");
      set("#resultUnlockNote", "Clean sweep \u00b7 No wall taps");
      const careerGoal = $("#resultNextGoal");
      if (careerGoal) {
        careerGoal.hidden = false;
        careerGoal.dataset.tone = "chase";
      }
      set("#resultNextGoal .next-goal-title", "1,180 more for Gold");
      set("#resultNextGoal .next-goal-detail", "Gold at 9,640");
      set("#resultNextGoal .next-goal-tip", "Tip: Clean exits and a longer chain push your score toward Gold.");
      set("#resultHint", "Tap Retry to race again.");
    });
    await page.waitForTimeout(250);
    const career = await page.evaluate(`(() => {
      ${rectExpr}
      const scr = document.querySelector("#screen-result");
      return {
        scrollW: document.documentElement.scrollWidth, innerW: innerWidth,
        scrScrollW: scr.scrollWidth, scrClientW: scr.clientWidth,
        scrScrollH: scr.scrollHeight, scrClientH: scr.clientHeight,
        actions: Array.from(scr.querySelectorAll(".result-actions button")).map((el) => {
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          return { key: el.id, l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height,
            shown: cs.display !== "none" && cs.visibility !== "hidden" && !el.hidden };
        }),
        actionBox: R("#screen-result .result-actions"),
        banner: R("#resultFirstPlace"), title: R("#screen-result .flow-title"), score: R("#resultScore"),
        nextGoal: R("#resultNextGoal"),
        children: childRects(scr)
      };
    })()`);
    const careerActions = career.actions.filter((r) => r.shown);
    const careerOverlap = overlapPairs(career.children);
    const careerActionOverlap = overlapPairs(careerActions);
    info.career = {
      scrollH: career.scrScrollH, clientH: career.scrClientH,
      banner: career.banner && { l: Math.round(career.banner.l), t: Math.round(career.banner.t), r: Math.round(career.banner.r), b: Math.round(career.banner.b) },
      actions: careerActions.length,
      actionOverlap: careerActionOverlap,
      overlap: careerOverlap
    };
    checks.careerNoSideways = career.scrollW <= career.innerW && career.scrScrollW <= career.scrClientW + 1;
    checks.careerActionsInView = careerActions.length === 6 &&
      careerActions.every((r) => inViewport(r, size.width, size.height, 44));
    checks.careerActionNoOverlap = careerActionOverlap.length === 0;
    checks.careerBannerInView = inViewport(career.banner, size.width, size.height, 0) && inViewport(career.title, size.width, size.height, 0);
    checks.careerNextGoalInView = inViewport(career.nextGoal, size.width, size.height, 0);
    checks.careerNoChildOverlap = careerOverlap.length === 0;
    await shot(page, size, "results-career");

    /* Retry from the real results screen restarts a race. */
    await page.evaluate(() => {
      const $ = (s) => document.querySelector(s);
      if ($("#screen-result")) $("#screen-result").classList.add("hidden");
      if ($("#screen-over")) $("#screen-over").classList.remove("hidden");
    });
    await page.locator("#againBtn").tap();
    await page.waitForFunction(() => {
      const over = document.querySelector("#screen-over");
      return document.body.classList.contains("racing") && over && over.classList.contains("hidden");
    }, null, { timeout: 30000 });
    checks.retryRestartsRace = true;
    await page.waitForTimeout(400);
    /* Reveal the retry slot the same way as the first run: clear both launch
       classes. A seen checkpoint rush goal must not come back. */
    await page.evaluate(() => document.body.classList.remove("startline", "gatezone"));
    await page.waitForTimeout(350);
    const retryTip = await page.evaluate(() => {
      const el = document.querySelector("#tutorialCard");
      const cs = el ? getComputedStyle(el) : null;
      const r = el ? el.getBoundingClientRect() : null;
      const shown = !!el && !!cs && !el.classList.contains("hidden") &&
        cs.display !== "none" && cs.visibility !== "hidden" && !!r && r.width > 0 && r.height > 0;
      let seen = false;
      try {
        const s = JSON.parse(localStorage.getItem("driftlot.save") || "{}");
        seen = !!(s.modeTips && s.modeTips.checkpointRush === true);
      } catch (err) { seen = false; }
      return {
        racing: document.body.classList.contains("racing"),
        shown,
        seen
      };
    });
    checks.retrySkipsSeenModeTip = retryTip.racing && !retryTip.shown && retryTip.seen;
    checks.noErrors = errors.length === 0;
  } catch (err) {
    checks.runCompleted = false;
    checks.noErrors = errors.length === 0;
    info.error = String(err && err.stack ? err.stack : err);
  }
  await context.close();
  const ok = Object.values(checks).length > 0 && Object.values(checks).every(Boolean);
  return { ok, checks, info, errors };
}

for (const size of SIZES) {
  if (ONLY && size.name !== ONLY) continue;
  report.sizes[size.name] = await runSize(size);
}
report.ok = Object.values(report.sizes).every((s) => s.ok);
if (REPORT) {
  const target = path.resolve(REPORT);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, JSON.stringify(report, null, 2) + "\n");
}
console.log(JSON.stringify(report, null, 2));
await browser.close();
await server.close();
process.exit(report.ok ? 0 : 1);
