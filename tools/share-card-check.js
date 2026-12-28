#!/usr/bin/env node
/* SLIDE CITY v83 share card local browser check. Opens the real page CSS,
   fonts and DOM in Chromium at the five release sizes:
     390x844, 375x667, 844x390, 667x375 and 1280x720.
   For each size it checks:
     - the win result shows Retry, Next race, Share and More without overlap;
       on phones and landscape every action stays in the first view
     - Share is clear of Retry and More on small phones
     - the career result shows Share clear of Retry and Career, with all
       actions in view on phones and landscape
     - the share panel is hidden until opened, and the 720x900 run card fits
       inside the panel and the viewport
     - the card image keeps its 4:5 aspect ratio, the Close button is 44 px
       and the page has no sideways scroll
     - a daily run card draws the yellow DAILY GOAL badge and caption
     - GREEN HELL starts a real race at every size without a page error
     - MIDNIGHT BAY and FIRE GORGE cards show a drawn preview at every size
   It draws the real share card from src/share-card.js and saves screenshots.
   Usage: node tools/share-card-check.js [--out DIR] [--report FILE]
   Exit code 1 on any failed check, page error or console error. */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MOBILE_UA, argValue, loadPlaywright, watchPage } from "./ui-check-helpers.js";
import { SHARE_WIDTH, SHARE_HEIGHT } from "../src/share-card.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const OUT = argValue("--out", null);
const REPORT = argValue("--report", null);
if (OUT) fs.mkdirSync(path.resolve(OUT), { recursive: true });
if (REPORT) fs.mkdirSync(path.dirname(path.resolve(REPORT)), { recursive: true });

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};
const srcServer = http.createServer((req, res) => {
  const clean = decodeURIComponent((req.url || "/").split("?")[0]);
  const rel = clean === "/" ? "index.html" : clean.replace(/^\/+/, "");
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404);
    res.end("not found");
    return;
  }
  res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((resolve) => srcServer.listen(0, "127.0.0.1", resolve));
const srcUrl = `http://127.0.0.1:${srcServer.address().port}/index.html`;

const SIZES = [
  { name: "390x844", width: 390, height: 844, mobile: true },
  { name: "375x667", width: 375, height: 667, mobile: true },
  { name: "844x390", width: 844, height: 390, mobile: true },
  { name: "667x375", width: 667, height: 375, mobile: true },
  { name: "1280x720", width: 1280, height: 720, mobile: false }
];

function overlaps(a, b) {
  return !!(a && b && a.w > 0 && a.h > 0 && b.w > 0 && b.h > 0 &&
    a.l < b.r - 0.5 && a.r > b.l + 0.5 && a.t < b.b - 0.5 && a.b > b.t + 0.5);
}

function inViewport(r, width, height, minSize) {
  return !!r && r.shown !== false && r.w >= (minSize || 0) - 0.5 && r.h >= (minSize || 0) - 0.5 &&
    r.l >= -0.5 && r.t >= -0.5 && r.r <= width + 0.5 && r.b <= height + 0.5;
}

const { chromium } = loadPlaywright();
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--mute-audio"]
});
const report = { url: srcUrl, sizes: {}, ok: false };
try {
  for (const size of SIZES) {
    const ctx = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      deviceScaleFactor: size.mobile ? 2 : 1,
      isMobile: size.mobile,
      hasTouch: size.mobile,
      userAgent: size.mobile ? MOBILE_UA : undefined,
      reducedMotion: "reduce"
    });
    const page = await ctx.newPage();
    page.setDefaultTimeout(20000);
    const errors = [];
    watchPage(page, errors);
    await page.goto(srcUrl, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);

    const cardUrl = await page.evaluate(async () => {
      const m = await import("./src/share-card.js");
      const canvas = document.createElement("canvas");
      canvas.width = m.SHARE_WIDTH;
      canvas.height = m.SHARE_HEIGHT;
      const ctx = canvas.getContext("2d");
      m.drawShareCard(ctx, {
        trackId: "city", trackName: "NEON DISTRICT", modeName: "Free run", carName: "Lot Hatch",
        score: 12346, topSpeed: 118, stars: 2, awardsStars: true, thresholds: [9800, 11500, 13300],
        bestLap: 22.5, totalTime: 90
      });
      return canvas.toDataURL("image/png");
    });

    const dailyCard = await page.evaluate(async () => {
      const m = await import("./src/share-card.js");
      const canvas = document.createElement("canvas");
      canvas.width = m.SHARE_WIDTH;
      canvas.height = m.SHARE_HEIGHT;
      const ctx = canvas.getContext("2d");
      const input = {
        trackId: "greenhell", trackName: "GREEN HELL", modeName: "Daily event", carName: "Lot Hatch",
        score: 2310, topSpeed: 152, stars: 0, awardsStars: false, daily: true, dailyTarget: 2780,
        dailyStreak: 3, bestLap: 34.82, totalTime: 60
      };
      m.drawShareCard(ctx, input);
      let yellow = 0;
      let total = 0;
      const px = ctx.getImageData(0, 0, m.SHARE_WIDTH, m.SHARE_HEIGHT).data;
      for (let y = 500; y < 545; y += 2) {
        for (let x = 360; x < 670; x += 2) {
          const i = (y * m.SHARE_WIDTH + x) * 4;
          total += 1;
          if (px[i] > 230 && px[i + 1] > 180 && px[i + 2] < 90) yellow += 1;
        }
      }
      return {
        png: canvas.toDataURL("image/png"),
        yellow,
        total,
        summary: m.shareSummary(input),
        caption: m.shareCaption(input)
      };
    });
    if (OUT) {
      fs.writeFileSync(path.join(path.resolve(OUT), size.name + "-daily-card.png"),
        Buffer.from(dailyCard.png.split(",")[1], "base64"));
    }

    const win = await page.evaluate(() => {
      for (const el of document.querySelectorAll(".screen")) el.classList.add("hidden");
      for (const id of ["guideModal", "difficultyModal", "pause", "sharePanel"]) {
        const el = document.getElementById(id);
        if (el) el.classList.add("hidden");
      }
      const scr = document.getElementById("screen-over");
      scr.classList.remove("hidden");
      document.getElementById("overFirstPlace").classList.remove("hidden");
      document.getElementById("finalTitle").textContent = "NEON DISTRICT";
      document.getElementById("modeResult").textContent = "Free run · 90 seconds · Best score 12,346";
      document.getElementById("newBest").hidden = false;
      document.getElementById("stars").hidden = false;
      [...document.querySelectorAll("#stars span")].forEach((s, i) => s.classList.toggle("on", i < 2));
      const note = document.getElementById("ratingNote");
      note.hidden = false;
      document.getElementById("overNextGoal").hidden = false;
      document.getElementById("finalPlace").textContent = "1st";
      document.getElementById("finalScore").textContent = "12,346";
      document.getElementById("finalCreditsEarned").textContent = "+123";
      document.getElementById("finalTime").textContent = "1:30.00";
      document.getElementById("finalLap").textContent = "Free run";
      document.getElementById("finalDriftScore").textContent = "12,346";
      document.getElementById("finalDistance").textContent = "1,200 m";
      document.getElementById("finalTopSpeed").textContent = "118 km/h";
      document.getElementById("finalDrift").textContent = "2.1 s";
      document.getElementById("finalCarBest").textContent = "Car best 12,346";
      document.getElementById("finalBanks").textContent = "2 banks";
      document.getElementById("overHint").textContent = "Tap a button to go again.";
      document.getElementById("overMore").hidden = true;
      const R = (id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        const shown = !el.hidden && !el.classList.contains("hidden") && cs.display !== "none" &&
          cs.visibility !== "hidden" && r.width > 0 && r.height > 0;
        return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height, shown };
      };
      return {
        again: R("againBtn"), next: R("nextRaceBtn"), share: R("shareBtn"), more: R("overMoreBtn"),
        actions: R("screen-over") ? R("screen-over") : null,
        panelHidden: document.getElementById("sharePanel").classList.contains("hidden"),
        scrollW: document.documentElement.scrollWidth, innerW: innerWidth,
        screenH: scr.scrollHeight, clientH: scr.clientHeight
      };
    });
    if (OUT) await page.screenshot({ path: path.join(path.resolve(OUT), size.name + "-win.png"), timeout: 30000 });

    const career = await page.evaluate(() => {
      for (const el of document.querySelectorAll(".screen")) el.classList.add("hidden");
      const scr = document.getElementById("screen-result");
      scr.classList.remove("hidden");
      document.getElementById("resultTitle").textContent = "OLD TOWN BRUTE";
      document.getElementById("resultKicker").textContent = "Event won";
      document.getElementById("resultScore").textContent = "12,346";
      document.getElementById("resultTarget").textContent = "9,000";
      document.getElementById("resultStarsText").textContent = "3 / 3";
      document.getElementById("resultBestTime").textContent = "18.40s";
      document.getElementById("resultNextGoal").hidden = false;
      document.getElementById("resultPlace").textContent = "1st";
      document.getElementById("resultTime").textContent = "35.00";
      document.getElementById("resultLap").textContent = "18.40s";
      document.getElementById("resultDriftScore").textContent = "12,346";
      document.getElementById("resultCredits").textContent = "+1,200 credits";
      document.getElementById("resultFirstPlace").classList.remove("hidden");
      const R = (id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        const shown = !el.hidden && !el.classList.contains("hidden") && cs.display !== "none" &&
          cs.visibility !== "hidden" && r.width > 0 && r.height > 0;
        return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height, shown };
      };
      const ids = ["retryBtn", "resultNextBtn", "resultShareBtn", "resultPhotoBtn", "raceReplayResultBtn", "resultCareerBtn"];
      return {
        buttons: ids.map((id) => ({ id, ...R(id) })),
        scrollW: document.documentElement.scrollWidth, innerW: innerWidth
      };
    });
    if (OUT) await page.screenshot({ path: path.join(path.resolve(OUT), size.name + "-career.png"), timeout: 30000 });

    const panel = await page.evaluate(async (url) => {
      const img = document.getElementById("shareImage");
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error("share image did not load"));
        img.src = url;
      });
      document.getElementById("sharePanel").classList.remove("hidden");
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const box = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height };
      };
      return {
        panel: box("#sharePanel"), card: box(".share-card"), image: box("#shareImage"),
        close: box("#shareClose"), naturalW: img.naturalWidth, naturalH: img.naturalHeight,
        scrollW: document.documentElement.scrollWidth, innerW: innerWidth,
        panelVisible: !document.getElementById("sharePanel").classList.contains("hidden")
      };
    }, cardUrl);
    if (OUT) await page.screenshot({ path: path.join(path.resolve(OUT), size.name + "-share-panel.png"), timeout: 30000 });

    const smallPhone = size.mobile && size.width < 480;
    const landscape = size.mobile && size.width > size.height;
    const mobileView = smallPhone || landscape;
    const winClear = [win.again, win.next, win.more].every((b) => b && b.shown && !overlaps(win.share, b)) &&
      !overlaps(win.again, win.next) && !overlaps(win.again, win.more) &&
      !overlaps(win.next, win.share) && !overlaps(win.next, win.more);
    const winInView = [win.again, win.next, win.share, win.more].every((b) => inViewport(b, size.width, size.height, 44));
    const careerMap = Object.fromEntries(career.buttons.map((b) => [b.id, b]));
    const careerShare = careerMap.resultShareBtn;
    const careerClear = !overlaps(careerShare, careerMap.retryBtn) &&
      !overlaps(careerShare, careerMap.resultCareerBtn);
    const careerAllClear = career.buttons.every((a, i) => career.buttons.slice(i + 1).every((b) => !overlaps(a, b)));
    const careerInView = mobileView
      ? career.buttons.every((b) => inViewport(b, size.width, size.height, 44))
      : inViewport(careerShare, size.width, size.height, 44);
    const panelFits = panel.panel && panel.card &&
      panel.card.l >= -1 && panel.card.t >= -1 && panel.card.r <= size.width + 1 && panel.card.b <= size.height + 1;
    const imageFits = panel.image && panel.image.w > 0 && panel.image.h > 0 &&
      panel.image.l >= -1 && panel.image.t >= -1 && panel.image.r <= size.width + 1 && panel.image.b <= size.height + 1;
    const ratio = panel.image ? panel.image.w / panel.image.h : 0;
    const dailyOk = dailyCard.summary.daily === true && dailyCard.summary.dailyTarget === 2780 &&
      dailyCard.summary.dailyStreak === 3 &&
      /Daily goal 2,780/.test(dailyCard.caption) && /Streak 3 days/.test(dailyCard.caption) &&
      dailyCard.total > 0 && dailyCard.yellow / dailyCard.total > 0.3;
    await page.evaluate(() => {
      const s = JSON.parse(localStorage.getItem("driftlot.save") || "{}");
      s.guideDone = true;
      s.tutorialDone = true;
      s.difficultyPicked = true;
      s.difficulty = "normal";
      s.unlocked = ["city", "coast", "mountain", "dock", "desert", "harbor", "snow", "motorway", "oldtown", "valley", "canyon", "quarry", "greenhell", "midnightbay", "firegorge"];
      s.selectedTrackId = "greenhell";
      s.selected = "lot-hatch";
      s.selectedMode = "free";
      s.controls = "touch";
      s.quality = "high";
      s.soundOn = false;
      localStorage.setItem("driftlot.save", JSON.stringify(s));
      localStorage.setItem("driftlot.coach", "0");
      localStorage.removeItem("driftlot.installHint");
    });
    await page.reload({ waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
    await page.evaluate(() => document.querySelector('#titleModes .title-mode-card[data-mode="free"]').click());
    await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 8000 });
    const greenhellCard = await page.evaluate(() => {
      const readCard = (id) => {
        const card = document.querySelector('#trackList .track-card[data-id="' + id + '"]');
        const cv = card ? card.querySelector("canvas.track-preview") : null;
        return { found: !!card, disabled: !!(card && card.disabled), preview: !!cv && cv.width > 0 && cv.height > 0 };
      };
      const greenhell = readCard("greenhell");
      const midnightbay = readCard("midnightbay");
      const firegorge = readCard("firegorge");
      return { ...greenhell, midnightbay, firegorge };
    });
    await page.evaluate(() => {
      const card = document.querySelector('#trackList .track-card[data-id="greenhell"]');
      if (card) card.click();
    });
    let greenhellRacing = false;
    let greenhellSelected = "";
    try {
      await page.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 45000 });
      greenhellRacing = true;
      greenhellSelected = await page.evaluate(() => {
        try {
          return JSON.parse(localStorage.getItem("driftlot.save") || "{}").selectedTrackId || "";
        } catch (err) { return ""; }
      });
    } catch (err) { /* check below reports the failure */ }
    if (OUT) await page.screenshot({ path: path.join(path.resolve(OUT), size.name + "-greenhell-race.png"), timeout: 30000 });
    const greenhellOk = greenhellCard.found && !greenhellCard.disabled && greenhellCard.preview &&
      greenhellRacing && greenhellSelected === "greenhell";
    const newTracksOk = ["midnightbay", "firegorge"].every((id) => {
      const c = greenhellCard[id];
      return c && c.found && !c.disabled && c.preview;
    });
    const checks = {
      noErrors: errors.length === 0,
      winShareVisible: !!win.share && win.share.shown && win.share.w >= 44 && win.share.h >= 44 && win.panelHidden,
      winClear,
      winInView,
      winNoSideScroll: win.scrollW <= win.innerW + 1,
      careerShareVisible: !!careerShare && careerShare.shown && careerShare.w >= 44 && careerShare.h >= 44,
      careerClear,
      careerAllClear,
      careerInView,
      careerNoSideScroll: career.scrollW <= career.innerW + 1,
      panelVisible: panel.panelVisible,
      panelFits,
      imageFits,
      imageSize: panel.naturalW === SHARE_WIDTH && panel.naturalH === SHARE_HEIGHT,
      imageRatio: Math.abs(ratio - SHARE_WIDTH / SHARE_HEIGHT) < 0.03,
      closeTouch: panel.close && panel.close.w >= 44 && panel.close.h >= 44,
      panelNoSideScroll: panel.scrollW <= panel.innerW + 1,
      dailyCardBadge: dailyOk,
      greenhellPlayable: greenhellOk,
      newTrackCards: newTracksOk
    };
    const passed = Object.values(checks).filter(Boolean).length;
    report.sizes[size.name] = {
      checks, ok: Object.values(checks).every(Boolean), errors,
      win: { share: win.share, again: win.again, more: win.more, next: win.next },
      career: { share: careerShare },
      daily: { caption: dailyCard.caption, target: dailyCard.summary.dailyTarget, streak: dailyCard.summary.dailyStreak, yellowRatio: dailyCard.total ? +(dailyCard.yellow / dailyCard.total).toFixed(2) : 0 },
      greenhell: { ...greenhellCard, racing: greenhellRacing, selected: greenhellSelected },
      panel: {
        card: panel.card && { l: Math.round(panel.card.l), t: Math.round(panel.card.t), r: Math.round(panel.card.r), b: Math.round(panel.card.b), w: Math.round(panel.card.w), h: Math.round(panel.card.h) },
        image: panel.image && { l: Math.round(panel.image.l), t: Math.round(panel.image.t), r: Math.round(panel.image.r), b: Math.round(panel.image.b), w: Math.round(panel.image.w), h: Math.round(panel.image.h) }
      }
    };
    console.log(`${size.name}: ${report.sizes[size.name].ok ? "PASS" : "FAIL"} (${passed}/${Object.keys(checks).length} checks)`);
    if (!report.sizes[size.name].ok) {
      console.log("  failed:", Object.entries(checks).filter(([, v]) => !v).map(([k]) => k).join(", "));
      if (errors.length) console.log("  errors:", errors.join(" | "));
    }
    await ctx.close();
  }
  report.ok = Object.values(report.sizes).every((s) => s.ok);
} catch (err) {
  report.error = String(err && err.stack ? err.stack : err);
  report.ok = false;
} finally {
  await browser.close().catch(() => {});
  srcServer.close();
}
if (REPORT) fs.writeFileSync(path.resolve(REPORT), JSON.stringify(report, null, 2) + "\n");
console.log("SLIDE CITY share card check: " + (report.ok ? "PASS" : "FAIL"));
if (report.error) console.error(report.error);
process.exit(report.ok ? 0 : 1);
