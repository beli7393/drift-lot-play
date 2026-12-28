#!/usr/bin/env node
/* SLIDE CITY v98 Share button flow check. Drives the real built game in Chromium:
     1. Friend link on a phone: opens ?track=coast&score=4750, checks the one-time
        title card, exact line, 44 px buttons, cleaned address and Play starts a race.
     2. Phone share sheet on a result: checks share code loads only on tap, then
        checks the native share title, short line and track link.
     3. Copy fallback on a short phone: with no share sheet, checks the copied line
        and link plus the toast, and that the old card panel stays hidden.
   Run `bash build.sh` first so the bundles match src/ (CI does).
   Usage:
     node tools/share-flow-check.js [--out DIR]
   Exit code 1 on any failed check or page error. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./static-server.js";
import { MOBILE_UA, argValue, loadPlaywright, watchPage } from "./ui-check-helpers.js";
import { TRACKS } from "../src/tracksCore.js";
import { CARS } from "../src/cars.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const OUT = argValue("--out", null);
if (OUT) fs.mkdirSync(path.resolve(OUT), { recursive: true });

const LINE_RE = /^I scored ([\d,]+) on the (.+) track in SLIDE CITY\. Can you beat it\?$/;
const BAD_WORDS = /prize|money|payout|rating|credits|reward/i;
const SHARE_PREFIX = "https://beli7393.github.io/drift-lot-play/";

async function seedSave(context) {
  await context.addInitScript(({ carIds }) => {
    try {
      if (!localStorage.getItem("driftlot.save")) {
        const s = {
          guideDone: true,
          difficultyPicked: true,
          difficulty: "normal",
          quality: "low",
          credits: 120000,
          owned: carIds.slice(),
          selected: "iron-bull",
          unlocked: ["city"],
          selectedTrackId: "city",
          selectedMode: "free"
        };
        localStorage.setItem("driftlot.save", JSON.stringify(s));
      }
      localStorage.removeItem("driftlot.installHint");
    } catch (err) { /* storage can be blocked */ }
  }, { carIds: CARS.map((c) => c.id) });
}

async function boot(page, url) {
  await page.goto(url, { waitUntil: "load", timeout: 30000 });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
  await page.waitForTimeout(400);
}

function checkPayload(title, line, url, scoreText) {
  const m = LINE_RE.exec(line || "");
  const u = (() => { try { return new URL(url); } catch (err) { return null; } })();
  const trackId = u ? u.searchParams.get("track") : "";
  const track = TRACKS.find((t) => t.id === trackId);
  const scoreParam = u ? u.searchParams.get("score") : "";
  const lineScore = m ? m[1].replace(/,/g, "") : "";
  const scoreOk = !!scoreText && lineScore === String(scoreText).replace(/,/g, "");
  const lineOk = !!m && !BAD_WORDS.test(line) && lineScore === scoreParam &&
    (trackId === "coast" ? m[2] === "Coast" : m[2].length > 0);
  const urlOk = !!u && url.startsWith(SHARE_PREFIX) && !!track && /^\d+$/.test(scoreParam || "");
  return {
    title,
    line,
    url,
    lineMatch: m ? m.slice(1) : null,
    lineScore,
    scoreParam,
    trackId,
    trackName: track ? track.name : null,
    titleOk: title === "SLIDE CITY",
    lineOk,
    urlOk,
    scoreOk,
    ok: title === "SLIDE CITY" && lineOk && urlOk && scoreOk && !BAD_WORDS.test(title + " " + line + " " + url)
  };
}

const { chromium } = loadPlaywright();
const server = await startStaticServer(ROOT);
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--mute-audio"]
});
const report = { url: server.url, checks: {}, ok: false };
try {
  /* 1. Friend link on a phone: one-time title card, clean address, Play starts coast. */
  {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: MOBILE_UA
    });
    await seedSave(ctx);
    const page = await ctx.newPage();
    page.setDefaultTimeout(20000);
    const errors = [];
    const requests = [];
    watchPage(page, errors);
    page.on("request", (req) => requests.push(req.url()));
    await boot(page, server.url + "?track=coast&score=4750&utm=test");
    await page.waitForFunction(() => {
      const c = document.getElementById("friendCard");
      return c && !c.classList.contains("hidden");
    }, null, { timeout: 10000 });
    const friend = await page.evaluate(() => {
      const card = document.getElementById("friendCard");
      const line = document.getElementById("friendLine");
      const play = document.getElementById("friendPlayBtn");
      const close = document.getElementById("friendCloseBtn");
      const box = (el) => {
        const r = el ? el.getBoundingClientRect() : null;
        return r ? { w: Math.round(r.width), h: Math.round(r.height), left: Math.round(r.left), right: Math.round(r.right) } : null;
      };
      return {
        search: location.search,
        cardVisible: !!card && !card.classList.contains("hidden"),
        line: line ? line.textContent : "",
        playLabel: play ? play.getAttribute("aria-label") : "",
        playBox: box(play),
        closeBox: box(close),
        cardBox: box(card),
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        installHintVisible: !document.getElementById("installHint").classList.contains("hidden"),
        shareLoaded: false
      };
    });
    friend.shareLoaded = requests.some((u) => u.includes("game-v177-share.js"));
    if (OUT) await page.screenshot({ path: path.join(path.resolve(OUT), "friend-title-390x844.png") });
    await page.locator("#friendPlayBtn").tap();
    await page.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 30000 });
    await page.waitForTimeout(300);
    const afterPlay = await page.evaluate(() => ({
      racing: document.body.classList.contains("racing"),
      cardHidden: document.getElementById("friendCard").classList.contains("hidden"),
      line: document.getElementById("friendLine").textContent,
      sharePanelHidden: document.getElementById("sharePanel").classList.contains("hidden")
    }));
    afterPlay.shareLoaded = requests.some((u) => u.includes("game-v177-share.js"));
    const friendOk = friend.search === "?utm=test" && friend.cardVisible &&
      friend.line === "Your friend scored 4,750 on Coast. Try to beat it." &&
      friend.playLabel === "Play Coast track" &&
      friend.playBox && friend.playBox.w >= 44 && friend.playBox.h >= 44 &&
      friend.closeBox && friend.closeBox.w >= 44 && friend.closeBox.h >= 44 &&
      friend.cardBox && friend.cardBox.left >= 0 && friend.cardBox.right <= friend.innerWidth &&
      friend.scrollWidth <= friend.innerWidth + 1 && !friend.shareLoaded &&
      afterPlay.racing && afterPlay.cardHidden && afterPlay.line === "" && !afterPlay.shareLoaded &&
      afterPlay.sharePanelHidden && errors.length === 0;
    report.checks.friendLink = { friend, afterPlay, friendOk, errors, ok: friendOk };
    await ctx.close();
  }

  /* 2. Phone share sheet on a result at 390x844. */
  {
    const ctx = await browser.newContext({
      viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: MOBILE_UA
    });
    await seedSave(ctx);
    const page = await ctx.newPage();
    page.setDefaultTimeout(20000);
    const errors = [];
    const requests = [];
    const downloads = [];
    watchPage(page, errors);
    page.on("request", (req) => requests.push(req.url()));
    page.on("download", (d) => downloads.push(d.suggestedFilename()));
    await boot(page, server.url + "?qa=win");
    await page.waitForFunction(() => {
      const r = document.getElementById("screen-result");
      return r && !r.classList.contains("hidden");
    }, null, { timeout: 120000 });
    await page.waitForTimeout(500);
    const before = await page.evaluate(() => {
      const btn = document.getElementById("resultShareBtn");
      const r = btn ? btn.getBoundingClientRect() : null;
      return {
        score: document.getElementById("resultScore").textContent,
        title: document.getElementById("resultTitle").textContent,
        buttonBox: r ? { w: Math.round(r.width), h: Math.round(r.height) } : null,
        buttonVisible: !!btn && !!(r.width > 0 && r.height > 0),
        panelHidden: document.getElementById("sharePanel").classList.contains("hidden"),
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth
      };
    });
    before.shareLoaded = requests.some((u) => u.includes("game-v177-share.js"));
    if (OUT) await page.screenshot({ path: path.join(path.resolve(OUT), "result-share-390x844.png") });
    await page.evaluate(() => {
      window.__shareCalls = [];
      window.__copied = null;
      Object.defineProperty(navigator, "share", {
        configurable: true,
        value: async (data) => { window.__shareCalls.push({ title: data.title, text: data.text, url: data.url, files: !!data.files }); }
      });
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: async (text) => { window.__copied = text; } }
      });
    });
    await page.locator("#resultShareBtn").tap();
    await page.waitForFunction(() => window.__shareCalls && window.__shareCalls.length === 1, null, { timeout: 15000 });
    await page.waitForTimeout(250);
    const shared = await page.evaluate(() => ({
      call: window.__shareCalls[0],
      calls: window.__shareCalls.length,
      copied: window.__copied,
      panelHidden: document.getElementById("sharePanel").classList.contains("hidden"),
      toastMain: document.getElementById("toastMain").textContent
    }));
    const payload = checkPayload(shared.call.title, shared.call.text, shared.call.url, before.score);
    const after = {
      shareLoaded: requests.some((u) => u.includes("game-v177-share.js")),
      downloads,
      panelHidden: shared.panelHidden,
      copied: shared.copied,
      calls: shared.calls,
      toastMain: shared.toastMain
    };
    const resultOk = before.buttonVisible && before.buttonBox.w >= 44 && before.buttonBox.h >= 44 &&
      before.scrollWidth <= before.innerWidth + 1 && before.panelHidden && !before.shareLoaded;
    const ok = payload.ok && !shared.call.files && shared.copied === null && after.shareLoaded &&
      after.downloads.length === 0 && after.panelHidden && shared.calls === 1 && resultOk && errors.length === 0;
    report.checks.phoneShareSheet = { before, payload, after, resultOk, errors, ok };
    await ctx.close();
  }

  /* 3. Copy fallback on a short phone at 360x640 with no share sheet. */
  {
    const ctx = await browser.newContext({
      viewport: { width: 360, height: 640 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: MOBILE_UA
    });
    await seedSave(ctx);
    const page = await ctx.newPage();
    page.setDefaultTimeout(20000);
    const errors = [];
    const downloads = [];
    watchPage(page, errors);
    page.on("download", (d) => downloads.push(d.suggestedFilename()));
    await boot(page, server.url + "?qa=win");
    await page.waitForFunction(() => {
      const r = document.getElementById("screen-result");
      return r && !r.classList.contains("hidden");
    }, null, { timeout: 120000 });
    await page.waitForTimeout(500);
    const before = await page.evaluate(() => {
      const btn = document.getElementById("resultShareBtn");
      const r = btn ? btn.getBoundingClientRect() : null;
      return {
        score: document.getElementById("resultScore").textContent,
        buttonBox: r ? { w: Math.round(r.width), h: Math.round(r.height) } : null,
        buttonVisible: !!btn && !!(r.width > 0 && r.height > 0),
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        panelHidden: document.getElementById("sharePanel").classList.contains("hidden")
      };
    });
    await page.evaluate(() => {
      window.__copied = null;
      Object.defineProperty(navigator, "share", { configurable: true, value: undefined });
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: { writeText: async (text) => { window.__copied = text; } }
      });
    });
    await page.locator("#resultShareBtn").tap();
    await page.waitForFunction(() => typeof window.__copied === "string", null, { timeout: 15000 });
    await page.waitForTimeout(250);
    const after = await page.evaluate(() => ({
      copied: window.__copied,
      toastMain: document.getElementById("toastMain").textContent,
      toastSub: document.getElementById("toastSub").textContent,
      panelHidden: document.getElementById("sharePanel").classList.contains("hidden")
    }));
    const copied = String(after.copied || "");
    const nl = copied.indexOf("\n");
    const line = nl >= 0 ? copied.slice(0, nl) : copied;
    const url = nl >= 0 ? copied.slice(nl + 1) : "";
    const payload = checkPayload("SLIDE CITY", line, url, before.score);
    const resultOk = before.buttonVisible && before.buttonBox.w >= 44 && before.buttonBox.h >= 44 &&
      before.scrollWidth <= before.innerWidth + 1 && before.panelHidden;
    const ok = payload.ok && after.toastMain === "Copied. Paste it to a friend." &&
      after.panelHidden && downloads.length === 0 && resultOk && errors.length === 0;
    report.checks.copyFallback = { before, copied, payload, after, downloads, resultOk, errors, ok };
    await ctx.close();
  }
  report.ok = Object.values(report.checks).every((c) => c.ok);
} catch (err) {
  report.error = String(err && err.stack ? err.stack : err);
  report.ok = false;
} finally {
  await browser.close().catch(() => {});
  await server.close();
}
const outText = OUT ? path.join(path.resolve(OUT), "report.json") : null;
if (outText) fs.writeFileSync(outText, JSON.stringify(report, null, 2) + "\n");
for (const [name, c] of Object.entries(report.checks)) {
  console.log("share flow " + name + ": " + (c.ok ? "PASS" : "FAIL"));
  if (!c.ok) console.log(JSON.stringify(c, null, 2));
}
if (report.error) console.error(report.error);
console.log("SLIDE CITY share flow check: " + (report.ok ? "PASS" : "FAIL"));
if (outText) console.log("Report: " + outText);
process.exit(report.ok ? 0 : 1);
