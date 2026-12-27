#!/usr/bin/env node
/* Check the live itch page and the game inside its Run game frame.

   Reads the live itch page, clicks Run game, then checks the page claims
   inside the real itch frame:
   - the frame loads the current game build (game-vNN.js matches sw.js CACHE)
   - Play today's daily button is on the title screen and starts a run
   - Challenge a friend is on the title screen and copies a daily link
   - Settings shows the Auto quality level line and the Lock level button,
     and Lock level saves and flips to Unlock level

   Usage:
     node tools/itch-live-check.js
     node tools/itch-live-check.js --out /tmp/itch-check.json --shot /tmp/itch-title.png

   Needs the same local Playwright/Chromium setup as the other browser tools
   (set NODE_PATH, PLAYWRIGHT_BROWSERS_PATH, CHROME_BIN, LD_LIBRARY_PATH or
   FONTCONFIG_FILE when they are not in the usual places). */

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { argValue, loadPlaywright, watchPage } from "./ui-check-helpers.js";
import { saveChecksum } from "../src/save.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const ITCH = argValue("--url", "https://mizeandmagic.itch.io/slide-city");
const OUT = argValue("--out", "");
const SHOT = argValue("--shot", "");

const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 };
const MOBILE_UA = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";

function expectedVersion() {
  const sw = readFileSync(resolve(ROOT, "sw.js"), "utf8");
  const m = sw.match(/const CACHE = "driftlot-([^"]+)";/);
  return m ? m[1] : "";
}

function dayKey(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const p = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}

function seedDailySave(raw) {
  const save = { ...(raw || {}) };
  const today = dayKey(0);
  save.credits = 4200;
  save.unlocked = ["city", "coast"];
  save.tutorialDone = true;
  save.guideDone = true;
  save.difficultyPicked = true;
  save.difficulty = "normal";
  save.controls = "keyboard";
  save.quality = "auto";
  save.soundOn = false;
  save.career = {
    ...(save.career || {}),
    dailyBests: { [today]: { score: 8450, chain: 1240, won: true, bestLap: 14.82 } },
    daily: { date: today, won: false, score: 0, chain: 0, credits: 0, bestLap: 14.82 }
  };
  delete save.integrity;
  save.integrity = saveChecksum(save);
  return save;
}

async function waitFrame(page, ms = 45000) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const f = page.frames().find((x) => /html-classic\.itch\.zone|itch\.zone\/html\//.test(x.url()));
    if (f) return f;
    await page.waitForTimeout(400);
  }
  return null;
}

async function dismissFirstRun(frame) {
  const modals = [
    ["#firstLaunchIntro", "#firstLaunchSkip"],
    ["#guideModal", "#guideSkip"],
    ["#difficultyModal", "#difficultyNormal"]
  ];
  /* The new-player intro script loads on demand, so its overlay can show up
     after the title screen is already visible. Wait until the title is up and
     no first-run overlay is left, not just one pass over the modals. */
  const end = Date.now() + 15000;
  while (Date.now() < end) {
    let open = false;
    for (const [modal, btn] of modals) {
      if (await frame.locator(modal).isVisible().catch(() => false)) {
        open = true;
        await frame.locator(btn).click().catch(() => {});
        await frame.waitForTimeout(250);
      }
    }
    if (open) continue;
    if (await frame.locator("#screen-start").isVisible().catch(() => false)) {
      await frame.waitForTimeout(700);
      let late = false;
      for (const [modal] of modals) {
        if (await frame.locator(modal).isVisible().catch(() => false)) late = true;
      }
      if (!late) return;
    } else {
      await frame.waitForTimeout(200);
    }
  }
  await frame.locator("#screen-start").waitFor({ state: "visible", timeout: 20000 });
}

async function shot(page) {
  if (!SHOT) return;
  await page.screenshot({ path: SHOT, type: "png" }).catch(() => {});
}

async function main() {
  const version = expectedVersion();
  const expectedFile = "game-" + version + ".js";
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--mute-audio"]
  });
  const errors = [];
  const result = { itchUrl: ITCH, expectedVersion: version, expectedFile, checks: {}, details: {}, errors };

  try {
    const ctx = await browser.newContext({
      viewport: PHONE.viewport,
      deviceScaleFactor: PHONE.deviceScaleFactor,
      isMobile: true,
      hasTouch: true,
      userAgent: MOBILE_UA
    });
    for (const origin of ["https://html-classic.itch.zone", "https://mizeandmagic.itch.io"]) {
      await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin }).catch(() => {});
    }
    const page = await ctx.newPage();
    page.setDefaultTimeout(45000);
    watchPage(page, errors);

    await page.goto(ITCH, { waitUntil: "load", timeout: 60000 });
    await page.waitForTimeout(1500);
    result.details.itchTitle = await page.title();

    const runBtn = page.locator(".load_iframe_btn").first();
    await runBtn.waitFor({ state: "visible", timeout: 20000 });
    await runBtn.scrollIntoViewIfNeeded().catch(() => {});
    await runBtn.click();
    const frame = await waitFrame(page);
    if (!frame) throw new Error("Run game frame did not appear");
    result.details.frameUrl = frame.url();
    result.checks.frameHost = /^https:\/\/html-classic\.itch\.zone\/html\/\d+\/index\.html/.test(frame.url());

    await frame.waitForFunction(() => window.__driftBooted === true, null, { timeout: 90000 });
    await dismissFirstRun(frame);
    await page.waitForTimeout(600);
    await shot(page);

    /* 1. Current build in the frame. */
    const resources = await frame.evaluate(() => performance.getEntriesByType("resource").map((r) => r.name));
    const gameFiles = resources.filter((n) => /\/game-v\d+(-[a-z]+)?\.js(\?|$)/.test(n)).map((n) => n.split("/").pop().split("?")[0]);
    result.details.gameFiles = Array.from(new Set(gameFiles)).sort();
    result.checks.currentBuild = gameFiles.includes(expectedFile);

    /* 2. Title screen buttons. */
    const daily = frame.locator("#dailyPlay");
    const chal = frame.locator("#titleDailyChallenge");
    await daily.waitFor({ state: "visible", timeout: 15000 });
    await chal.waitFor({ state: "visible", timeout: 15000 });
    result.details.dailyPlayText = (await daily.textContent() || "").trim();
    result.details.challengeText = (await chal.textContent() || "").trim();
    result.details.challengeDate = await chal.getAttribute("data-date");
    result.details.challengeScore = await chal.getAttribute("data-score");
    result.checks.playTodaysDailyBtn = /Play today's daily/i.test(result.details.dailyPlayText);
    result.checks.challengeFriendBtn = /Challenge a friend/i.test(result.details.challengeText);

    /* 3. Settings: quality level line and lock button. */
    await frame.locator("#settingsBtn").click();
    await frame.locator("#qualityLockBtn").waitFor({ state: "visible", timeout: 15000 });
    const levelLine = await frame.locator("#qualityLevel").textContent();
    const lockBtn = frame.locator("#qualityLockBtn");
    const lockText0 = (await lockBtn.textContent() || "").trim();
    const lockDisabled = await lockBtn.isDisabled();
    result.details.qualityLevelText = (levelLine || "").trim();
    result.details.lockBtnTextBefore = lockText0;
    result.details.lockBtnDisabled = lockDisabled;
    result.checks.autoQualityLine = /Level \d+|Current level/i.test(result.details.qualityLevelText);
    result.checks.lockLevelBtn = /Lock level|Unlock level/i.test(lockText0);
    if (!lockDisabled) {
      await lockBtn.click();
      await frame.waitForTimeout(500);
      const lockText1 = (await lockBtn.textContent() || "").trim();
      const pressed = await lockBtn.getAttribute("aria-pressed");
      const saved = await frame.evaluate(() => { try { return localStorage.getItem("driftlot.qualityLock"); } catch (e) { return "ERR"; } });
      /* The lock saves the level Auto quality sits on now; it can be 1, 2 or 3. */
      const levelOf = (text) => { const m = /\((\d) of 4\)/.exec(text || ""); return m ? m[1] : ""; };
      const levelBefore = levelOf(result.details.qualityLevelText);
      const levelAfter = levelOf(await frame.locator("#qualityLevel").textContent());
      result.details.lockLevelBefore = levelBefore;
      result.details.lockLevelAfter = levelAfter;
      result.details.lockBtnTextAfter = lockText1;
      result.details.lockPressedAfter = pressed;
      result.details.lockSaved = saved;
      result.checks.lockLevelWorks = /Unlock level/i.test(lockText1) && pressed === "true" && /^\d$/.test(String(saved)) &&
        (String(saved) === levelBefore || String(saved) === levelAfter);
      await lockBtn.click();
      await frame.waitForTimeout(500);
      const lockText2 = (await lockBtn.textContent() || "").trim();
      const saved2 = await frame.evaluate(() => { try { return localStorage.getItem("driftlot.qualityLock"); } catch (e) { return "ERR"; } });
      result.details.lockBtnTextUnlocked = lockText2;
      result.details.lockSavedUnlocked = saved2;
      result.checks.lockLevelUnlocks = /Lock level/i.test(lockText2) && saved2 == null;
    } else {
      result.checks.lockLevelWorks = false;
      result.checks.lockLevelUnlocks = false;
    }
    await frame.locator("#settingsClose").click();
    await frame.locator("#screen-start").waitFor({ state: "visible", timeout: 15000 });

    /* 4. Challenge a friend with no daily score: asks for the daily first. */
    const toast = frame.locator("#toast");
    const toastMain = frame.locator("#toastMain");
    await chal.click();
    await frame.waitForTimeout(1200);
    result.details.toastNoScore = (await toastMain.textContent() || "").trim();
    result.checks.challengeNeedsScore = /Play the daily/i.test(result.details.toastNoScore);

    /* 5. Seed a daily score, reload the frame, then Challenge a friend copies a link. */
    const raw = await frame.evaluate(() => { try { return JSON.parse(localStorage.getItem("driftlot.save")); } catch (e) { return null; } });
    const save = seedDailySave(raw);
    await frame.evaluate((s) => { localStorage.setItem("driftlot.save", JSON.stringify(s)); }, save);
    await frame.evaluate(() => location.reload());
    await frame.waitForFunction(() => window.__driftBooted === true, null, { timeout: 90000 });
    await dismissFirstRun(frame);
    await page.waitForTimeout(600);
    const scoreNow = await frame.locator("#titleDailyChallenge").getAttribute("data-score").catch(() => null);
    result.details.challengeScoreSeeded = scoreNow;
    await frame.locator("#titleDailyChallenge").click();
    await frame.waitForTimeout(1500);
    result.details.toastWithScore = (await toastMain.textContent() || "").trim();
    /* itch blocks the async clipboard API inside its frame. The game then
       uses the hidden-textarea copy fallback, so read the top page to see
       what the copy really put on the clipboard. */
    const clip = await frame.evaluate(async () => {
      try { return await navigator.clipboard.readText(); } catch (e) { return "ERR:" + (e && e.name ? e.name : e); }
    });
    const clipTop = await page.evaluate(async () => {
      try { return await navigator.clipboard.readText(); } catch (e) { return "ERR:" + (e && e.name ? e.name : e); }
    });
    const LINK_RE = /https:\/\/beli7393\.github\.io\/drift-lot-play\/\?daily=\d{4}-\d{2}-\d{2}&track=[a-z]+&car=[a-z0-9_]+&mode=[a-z]+&score=\d+/;
    const copiedText = LINK_RE.test(String(clip)) ? String(clip) : String(clipTop);
    result.details.clipboardFrame = String(clip).slice(0, 200);
    result.details.clipboardTop = String(clipTop).slice(0, 240);
    result.details.clipboard = copiedText.slice(0, 240);
    result.checks.challengeCopiesLink = LINK_RE.test(copiedText);
    result.checks.challengeToast = /copied|Could not copy/i.test(result.details.toastWithScore);

    /* 6. Play today's daily starts a run. */
    await frame.locator("#dailyPlay").click();
    let started = false;
    try {
      await frame.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 75000 });
      started = true;
    } catch (e) {
      result.details.raceStartError = String(e && e.message ? e.message : e).slice(0, 200);
    }
    result.details.dailyStartToast = (await toastMain.textContent().catch(() => "") || "").trim();
    result.checks.playTodaysDailyStarts = started;
    if (started) {
      result.details.rq = await frame.evaluate(() => (window.__driftRq ? window.__driftRq() : null)).catch(() => null);
    }

    /* 7. The copied challenge link opens on the live site and starts the daily. */
    const linkMatch = String(copiedText).match(LINK_RE);
    if (linkMatch) {
      const friendCtx = await browser.newContext({
        viewport: PHONE.viewport,
        deviceScaleFactor: PHONE.deviceScaleFactor,
        isMobile: true,
        hasTouch: true,
        userAgent: MOBILE_UA
      });
      const fpage = await friendCtx.newPage();
      fpage.setDefaultTimeout(45000);
      watchPage(fpage, errors);
      await fpage.goto(linkMatch[0], { waitUntil: "load", timeout: 60000 });
      await fpage.waitForFunction(() => window.__driftBooted === true, null, { timeout: 90000 });
      await dismissFirstRun(fpage);
      await fpage.waitForTimeout(600);
      const card = fpage.locator("#friendCard");
      const cardShown = await card.waitFor({ state: "visible", timeout: 15000 }).then(() => true).catch(() => false);
      result.details.friendCardShown = cardShown;
      result.details.friendLine = (await fpage.locator("#friendLine").textContent().catch(() => "") || "").trim();
      result.details.friendUrlAfter = fpage.url();
      result.checks.friendCardShows = cardShown && /8,450/.test(result.details.friendLine);
      if (cardShown) {
        await fpage.locator("#friendPlayBtn").click();
        let friendStarted = false;
        try {
          await fpage.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 75000 });
          friendStarted = true;
        } catch (e) { /* recorded below */ }
        result.details.friendStartToast = (await fpage.locator("#toastMain").textContent().catch(() => "") || "").trim();
        result.checks.friendPlayStartsDaily = friendStarted && /^DAILY · \d{4}-\d{2}-\d{2}/.test(result.details.friendStartToast);
      } else {
        result.checks.friendPlayStartsDaily = false;
      }
      await friendCtx.close();
    } else {
      result.checks.friendCardShows = false;
      result.checks.friendPlayStartsDaily = false;
    }

    await ctx.close();
  } catch (err) {
    result.details.failure = String(err && err.stack ? err.stack : err).slice(0, 1200);
  } finally {
    await browser.close().catch(() => {});
  }

  const failed = Object.entries(result.checks).filter(([, ok]) => !ok).map(([k]) => k);
  result.pass = failed.length === 0;
  result.failed = failed;
  const text = JSON.stringify(result, null, 2);
  if (OUT) writeFileSync(OUT, text + "\n");
  console.log(text);
  process.exit(result.pass ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
