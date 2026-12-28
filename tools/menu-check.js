#!/usr/bin/env node
/* SLIDE CITY v83 menu and garage check. Runs the built game in real Chromium:
     - the title has a six-card mode rack, clear buttons and no sideways scroll
     - a title mode card opens track select and Back returns to the title
     - the existing title buttons still open their screens and close again
     - the garage price tag and stat bars render, locked cars show a credit price
     - desktop and 390 px phone screenshots are saved when --out is given
   Usage: node tools/menu-check.js [--out DIR]
   Exit code 1 on any failed check or page error. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./static-server.js";
import { MOBILE_UA, argValue, loadPlaywright, watchPage } from "./ui-check-helpers.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const OUT = argValue("--out", null);
if (OUT) fs.mkdirSync(path.resolve(OUT), { recursive: true });

const MODE_LABELS = ["Free run", "Time attack", "Rush", "Elimination", "Knockout", "Traffic rush"];

export function titleVerdict(title, phone) {
  const problems = [];
  if (!title) return { ok: false, problems: ["The title check returned no data."] };
  if (title.count !== 6) problems.push(`The title mode rack has ${title.count} cards, not 6.`);
  if (title.labels.join("|") !== MODE_LABELS.join("|")) problems.push("The title mode labels do not match the six game modes.");
  if (title.selectedCount !== 1) problems.push(`The title mode rack has ${title.selectedCount} selected cards, not 1.`);
  if (title.documentScrollW > title.innerW + 1) problems.push("The title screen scrolls sideways.");
  for (const card of title.cards) {
    if (!card.visible || card.w < 44 || card.h < 44) problems.push(`Title mode card ${card.id} is not a visible 44 px target.`);
  }
  if (phone) {
    if (title.rowOverflowX !== "auto" && title.rowOverflowX !== "scroll") problems.push("The phone mode rack is not a horizontal strip.");
    if (title.rowScrollW <= title.rowClientW) problems.push("The phone mode rack does not scroll to show all six cards.");
    if (!title.install || !title.install.visible || title.install.bottom > title.innerH + 1) problems.push("The phone install hint is not fully visible on the title screen.");
  } else {
    const ys = new Set(title.cards.map((c) => c.y));
    if (ys.size !== 1) problems.push("The desktop mode cards are not in one clear top row.");
    if (title.install && title.install.visible) problems.push("The desktop install hint should stay hidden.");
  }
  for (const btn of title.buttons) {
    if (!btn.visible || btn.w < 44 || btn.h < 44) problems.push(`Title button ${btn.id} is not a visible 44 px target.`);
    if (btn.bottom > title.innerH + 1) problems.push(`Title button ${btn.id} sits below the first view.`);
  }
  if (title.daily !== undefined) {
    if (!title.daily || !title.daily.streak || !title.daily.streak.visible || !title.daily.streak.inside ||
        !/^Streak \d+ days?$|^No streak yet$/.test(title.daily.streak.text)) {
      problems.push("The daily challenge card does not show the daily streak.");
    } else if (title.daily.streak.bottom > title.innerH + 1) {
      problems.push("The daily streak sits below the first view.");
    }
  }
  return { ok: problems.length === 0, problems };
}

export function garageVerdict(garage, phone) {
  const problems = [];
  if (!garage) return { ok: false, problems: ["The garage check returned no data."] };
  if (garage.scrollW > garage.innerW + 1) problems.push("The garage scrolls sideways.");
  if (garage.price.text !== "Owned" || garage.price.state !== "owned") problems.push("The starter car is not marked as owned.");
  if (!/Bungee/i.test(garage.price.fontFamily) || garage.price.fontSize < 12) problems.push("The garage price tag is not set in the display font.");
  if (!garage.price.visible) problems.push("The garage price tag is hidden.");
  if (garage.rows.length !== 5) problems.push(`The garage shows ${garage.rows.length} stat rows, not 5.`);
  for (const row of garage.rows) {
    if (!row.label || !row.value || row.trackHeight < 10 || row.barWidth <= 0) problems.push(`Stat row ${row.label || "?"} does not show a readable bar and value.`);
    if (!row.visible) problems.push(`Stat row ${row.label || "?"} is not visible on the first garage view.`);
  }
  for (const key of ["action", "upBtn", "paintBtn"]) {
    const box = garage[key];
    if (!box || !box.visible || box.h < 44) problems.push(`Garage control ${key} is not a visible 44 px target.`);
    if (box && box.bottom > garage.innerH + 1) problems.push(`Garage control ${key} sits below the first view.`);
  }
  if (!garage.note || !garage.note.visible || garage.note.bottom > garage.innerH + 1) problems.push("The garage note sits below the first view.");
  if (phone) {
    if (!garage.quick.visible || !garage.tracks.visible) problems.push("The phone garage flow buttons are hidden.");
  } else if (garage.price.bottom > garage.innerH + 1) problems.push("The desktop price tag sits below the first view.");
  return { ok: problems.length === 0, problems };
}

async function skipFirstRun(page) {
  await page.locator("#guideModal").waitFor({ state: "visible", timeout: 6500 }).catch(() => {});
  if (await page.locator("#guideModal").isVisible().catch(() => false)) {
    await page.locator("#guideSkip").click();
    await page.locator("#guideModal").waitFor({ state: "hidden", timeout: 5000 }).catch(() => {});
  }
  await page.locator("#difficultyModal").waitFor({ state: "visible", timeout: 4000 }).catch(() => {});
  if (await page.locator("#difficultyModal").isVisible().catch(() => false)) {
    await page.locator("#difficultyNormal").click();
    await page.locator("#difficultyModal").waitFor({ state: "hidden", timeout: 5000 }).catch(() => {});
  }
}

async function boxOf(page, sel) {
  return page.evaluate((s) => {
    const el = document.querySelector(s);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return {
      visible: r.width > 0 && r.height > 0 && cs.display !== "none" && cs.visibility !== "hidden",
      x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), bottom: Math.round(r.bottom)
    };
  }, sel);
}

async function tapOrClick(page, sel, phone) {
  if (phone) await page.locator(sel).tap();
  else await page.locator(sel).click();
}

async function runViewport(browser, url, cfg) {
  const { name, phone, width, height, dpr, quick } = cfg;
  const ctx = await browser.newContext(phone
    ? { viewport: { width, height }, deviceScaleFactor: dpr, isMobile: true, hasTouch: true, userAgent: MOBILE_UA, reducedMotion: "reduce" }
    : { viewport: { width, height }, deviceScaleFactor: dpr, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const errors = [];
  let ghostCheck = null;
  watchPage(page, errors);
  try {
    await page.goto(url, { waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
    await page.waitForTimeout(400);
    await skipFirstRun(page);
    await page.waitForTimeout(250);

    const title = await page.evaluate(() => {
      const row = document.getElementById("titleModes");
      const rc = getComputedStyle(row);
      const cardBox = (card) => {
        const r = card.getBoundingClientRect();
        return { id: card.dataset.mode, w: Math.round(r.width), h: Math.round(r.height), x: Math.round(r.x), y: Math.round(r.y), visible: r.width > 0 && r.height > 0 };
      };
      const cards = [...row.querySelectorAll(".title-mode-card")];
      const btnIds = ["titleDaily", "startBtn", "garageBtn", "careerBtn", "statsBtn", "helpBtn", "settingsBtn"];
      const buttons = btnIds.map((id) => {
        const el = document.getElementById(id);
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return { id, w: Math.round(r.width), h: Math.round(r.height), bottom: Math.round(r.bottom), visible: r.width > 0 && r.height > 0 && cs.display !== "none" && cs.visibility !== "hidden" };
      });
      const hint = document.getElementById("installHint");
      const hr = hint.getBoundingClientRect();
      const hc = getComputedStyle(hint);
      const install = { visible: !hint.classList.contains("hidden") && hc.display !== "none" && hr.width > 0 && hr.height > 0, x: Math.round(hr.x), y: Math.round(hr.y), w: Math.round(hr.width), h: Math.round(hr.height), bottom: Math.round(hr.bottom) };
      const dailyEl = document.getElementById("titleDaily");
      const dr = dailyEl ? dailyEl.getBoundingClientRect() : null;
      const streakEl = document.getElementById("titleDailyStreak");
      const sr = streakEl ? streakEl.getBoundingClientRect() : null;
      const sc = streakEl ? getComputedStyle(streakEl) : null;
      const daily = dailyEl && dr ? {
        visible: dr.width > 0 && dr.height > 0,
        bottom: Math.round(dr.bottom),
        streak: {
          text: streakEl ? streakEl.textContent : "",
          visible: !!streakEl && sr.width > 0 && sr.height > 0 && sc.display !== "none" && sc.visibility !== "hidden",
          inside: !!streakEl && sr.top >= dr.top - 1 && sr.bottom <= dr.bottom + 1 && sr.left >= dr.left - 1 && sr.right <= dr.right + 1,
          bottom: sr ? Math.round(sr.bottom) : 0
        }
      } : null;
      return {
        daily,
        count: cards.length,
        labels: cards.map((c) => (c.querySelector(".title-mode-label") || {}).textContent || ""),
        selectedCount: cards.filter((c) => c.classList.contains("selected") && c.getAttribute("aria-pressed") === "true").length,
        cards: cards.map(cardBox),
        rowOverflowX: rc.overflowX,
        rowScrollW: row.scrollWidth,
        rowClientW: row.clientWidth,
        buttons,
        install,
        innerW: innerWidth,
        innerH: innerHeight,
        documentScrollW: Math.max(document.documentElement.scrollWidth, document.getElementById("screen-start").scrollWidth)
      };
    });
    const titleCheck = titleVerdict(title, phone);
    if (OUT) await page.screenshot({ path: path.join(OUT, name + "-title.png"), timeout: 60000 });

    let picked = null;
    let restored = null;
    let selectedVisible = true;
    let trackProgress = null;
    const flow = [];
    if (!quick) {
      if (phone) {
        // Pick Rush through the mode screen, return to the title, and check the selected card is in view.
        await tapOrClick(page, "#startBtn", phone);
        await page.locator("#screen-modes").waitFor({ state: "visible", timeout: 8000 });
        await tapOrClick(page, '#modeList .mode-card[data-mode="rush"]', phone);
        await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 8000 });
        await page.locator("#tracksBack").click();
        await page.locator("#screen-modes").waitFor({ state: "visible", timeout: 8000 });
        await page.locator("#modesBack").click();
        await page.locator("#screen-start").waitFor({ state: "visible", timeout: 8000 });
        selectedVisible = await page.evaluate(() => {
          const rack = document.getElementById("titleModes");
          const sel = rack.querySelector(".title-mode-card.selected");
          if (!sel) return false;
          const rr = rack.getBoundingClientRect();
          const sr = sel.getBoundingClientRect();
          return sr.left >= rr.left - 1 && sr.right <= rr.right + 1;
        });
        await tapOrClick(page, '#titleModes .title-mode-card[data-mode="free"]', phone);
        await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 8000 });
        await page.locator("#tracksBack").click();
        await page.locator("#screen-start").waitFor({ state: "visible", timeout: 8000 });
      }

      // A title mode card opens track select; Back returns to the title.
      await tapOrClick(page, '#titleModes .title-mode-card[data-mode="timeAttack"]', phone);
      await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 8000 });
      await page.locator("#tracksBack").click();
      await page.locator("#screen-start").waitFor({ state: "visible", timeout: 8000 });
      picked = await page.evaluate(() => {
        const sel = document.querySelector("#titleModes .title-mode-card.selected");
        return sel ? sel.dataset.mode : null;
      });
      await tapOrClick(page, '#titleModes .title-mode-card[data-mode="free"]', phone);
      await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 8000 });
      trackProgress = await page.evaluate(() => {
        const card = document.querySelector("#trackList .track-card:not([disabled])");
        const row = card ? card.querySelector(".track-progress") : null;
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
          found: !!row,
          glyphs: stars ? stars.querySelectorAll("span").length : 0,
          starsText: stars ? stars.textContent.trim() : "",
          label: stars ? stars.getAttribute("aria-label") || "" : "",
          time: time ? time.textContent.trim() : "",
          count: cards.length,
          greenhell: !!greenCard && !!greenCv && greenCv.width > 0 && greenCv.height > 0,
          midnightbay: previewOf("midnightbay"),
          firegorge: previewOf("firegorge"),
          daily: dailyEl ? {
            count: dailyEls.length,
            text: dailyEl.textContent.trim(),
            shown: !!dailyCs && dailyCs.display !== "none" && dailyCs.visibility !== "hidden" && dailyRect.width > 0,
            inCard: !!dailyRect && !!dailyCardRect && dailyRect.top >= dailyCardRect.top - 1 && dailyRect.bottom <= dailyCardRect.bottom + 1
          } : { count: dailyEls.length, text: "", shown: false, inCard: false }
        };
      });
      await page.locator("#tracksBack").click();
      await page.locator("#screen-start").waitFor({ state: "visible", timeout: 8000 });
      restored = await page.evaluate(() => {
        const sel = document.querySelector("#titleModes .title-mode-card.selected");
        return sel ? sel.dataset.mode : null;
      });

      // Existing title buttons still open their screens and close back to the title.
      async function roundTrip(buttonId, screenId, closeId) {
        await tapOrClick(page, "#" + buttonId, phone);
        await page.locator("#" + screenId).waitFor({ state: "visible", timeout: 8000 });
        await page.locator("#" + closeId).click();
        await page.locator("#screen-start").waitFor({ state: "visible", timeout: 8000 });
        flow.push(buttonId);
      }
      await roundTrip("startBtn", "screen-modes", "modesBack");
      await roundTrip("careerBtn", "screen-career", "careerBack");
      await tapOrClick(page, "#statsBtn", phone);
      await page.waitForFunction(() => document.getElementById("screen-start").classList.contains("hidden"), null, { timeout: 5000 });
      await page.keyboard.press("Escape");
      await page.locator("#screen-start").waitFor({ state: "visible", timeout: 5000 });
      flow.push("statsBtn");
      await roundTrip("helpBtn", "screen-help", "helpClose");
      await tapOrClick(page, "#settingsBtn", phone);
      await page.locator("#screen-settings").waitFor({ state: "visible", timeout: 8000 });
      ghostCheck = { on: null, off: null, back: null };
      const ghostState = (id, key) => page.evaluate(({ id, key }) => {
        const btn = document.getElementById(id);
        if (!btn) return null;
        const row = btn.closest(".set-row");
        const r = btn.getBoundingClientRect();
        const cs = getComputedStyle(btn);
        let saved = {};
        try { saved = JSON.parse(localStorage.getItem("driftlot.save") || "{}"); } catch (error) { saved = {}; }
        return {
          text: (btn.textContent || "").trim(),
          pressed: btn.getAttribute("aria-pressed"),
          on: btn.classList.contains("on"),
          visible: r.width > 0 && r.height > 0 && cs.display !== "none" && cs.visibility !== "hidden",
          label: row ? row.textContent.trim() : "",
          saved: saved[key]
        };
      }, { id, key });
      ghostCheck.on = await ghostState("ghostToggle", "ghostOn");
      await page.locator("#ghostToggle").click();
      await page.waitForTimeout(150);
      ghostCheck.off = await ghostState("ghostToggle", "ghostOn");
      await page.locator("#ghostToggle").click();
      await page.waitForTimeout(150);
      ghostCheck.back = await ghostState("ghostToggle", "ghostOn");
      await page.locator("#settingsClose").click();
      await page.locator("#screen-start").waitFor({ state: "visible", timeout: 8000 });
      flow.push("settingsBtn");
    }

    // Garage: showroom price tag and telemetry bars.
    await tapOrClick(page, "#garageBtn", phone);
    await page.locator("#screen-garage").waitFor({ state: "visible", timeout: 15000 });
    await page.waitForTimeout(700);
    const garage = await page.evaluate(() => {
      const box = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return { visible: r.width > 0 && r.height > 0 && cs.display !== "none" && cs.visibility !== "hidden", x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), bottom: Math.round(r.bottom) };
      };
      const priceEl = document.getElementById("garageCarPrice");
      const pcs = getComputedStyle(priceEl);
      const rows = [...document.querySelectorAll("#garageStats .stat-row")].map((row) => {
        const r = row.getBoundingClientRect();
        const track = row.querySelector(".stat-track");
        const bar = row.querySelector(".stat-track i");
        const tr = track ? track.getBoundingClientRect() : null;
        const br = bar ? bar.getBoundingClientRect() : null;
        return {
          label: (row.querySelector(".stat-label") || {}).textContent || "",
          value: (row.querySelector(".stat-val") || {}).textContent || "",
          trackHeight: tr ? Math.round(tr.height) : 0,
          barWidth: br ? Math.round(br.width) : 0,
          visible: r.top >= -1 && r.bottom <= innerHeight + 1 && r.width > 0 && r.height > 0
        };
      });
      const scr = document.getElementById("screen-garage");
      return {
        scrollW: Math.max(document.documentElement.scrollWidth, scr.scrollWidth),
        innerW: innerWidth,
        innerH: innerHeight,
        price: { text: priceEl.textContent, state: priceEl.dataset.state || "", fontFamily: pcs.fontFamily, fontSize: parseFloat(pcs.fontSize), ...box(priceEl) },
        rows,
        action: box(document.getElementById("garageAction")),
        note: box(document.getElementById("garageNote")),
        upBtn: box(document.getElementById("garageUpgradesBtn")),
        paintBtn: box(document.getElementById("garagePaintBtn")),
        quick: box(document.getElementById("quickRaceBtn")),
        tracks: box(document.getElementById("garageTracksBtn"))
      };
    });
    const garageCheck = garageVerdict(garage, phone);
    if (OUT) await page.screenshot({ path: path.join(OUT, name + "-garage.png"), timeout: 60000 });

    let lockedPrice = null;
    let lockedOk = true;
    if (!quick) {
      const locked = page.locator("#carRail .car-chip.locked").first();
      await (phone ? locked.tap() : locked.click());
      await page.waitForTimeout(250);
      lockedPrice = await page.evaluate(() => {
        const el = document.getElementById("garageCarPrice");
        return { text: el.textContent, state: el.dataset.state, action: document.getElementById("garageAction").textContent, disabled: document.getElementById("garageAction").disabled };
      });
      lockedOk = /credits$/.test(lockedPrice.text) && lockedPrice.state === "price" && /^Need /i.test(lockedPrice.action) && lockedPrice.disabled;
    }

    await page.locator("#garageClose").click();
    await page.locator("#screen-start").waitFor({ state: "visible", timeout: 8000 });

    const problems = [];
    for (const p of titleCheck.problems) problems.push(p);
    for (const p of garageCheck.problems) problems.push(p);
    if (!quick) {
      if (!selectedVisible) problems.push("The selected phone title mode card is offscreen after returning from mode select.");
      if (picked !== "timeAttack") problems.push(`Title mode card did not select timeAttack (got ${picked}).`);
      if (restored !== "free") problems.push(`Title mode card did not switch back to free (got ${restored}).`);
      if (!trackProgress || !trackProgress.found || trackProgress.glyphs !== 3 ||
          trackProgress.starsText !== "☆☆☆" || trackProgress.label !== "Best 0 of 3 stars" ||
          trackProgress.time !== "Best time --") {
        problems.push("The track picker does not show the best stars and best time row.");
      }
      if (!trackProgress || trackProgress.count !== 15 || !trackProgress.greenhell ||
          !trackProgress.midnightbay || !trackProgress.firegorge) {
        problems.push("The track picker does not show all 15 tracks including GREEN HELL, MIDNIGHT BAY and FIRE GORGE.");
      }
      if (!trackProgress || !trackProgress.daily || trackProgress.daily.count !== 1 ||
          !trackProgress.daily.shown || !trackProgress.daily.inCard ||
          !/^Daily goal · Best lap (--|\d+\.\d\ds)$/.test(trackProgress.daily.text)) {
        problems.push("The track picker does not show the daily goal best lap row.");
      }
      if (!flow.includes("startBtn") || !flow.includes("careerBtn") || !flow.includes("statsBtn") || !flow.includes("helpBtn") || !flow.includes("settingsBtn")) problems.push("A title button did not open and close its screen.");
      if (!lockedOk) problems.push("A locked car did not show its credit price tag and Need button.");
      const gOn = ghostCheck && ghostCheck.on;
      const gOff = ghostCheck && ghostCheck.off;
      const gBack = ghostCheck && ghostCheck.back;
      if (!gOn || !gOn.visible || gOn.text !== "On" || gOn.pressed !== "true" || !gOn.on || gOn.saved !== true || !/Ghost/.test(gOn.label)) {
        problems.push("Settings does not show the one ghost switch on by default.");
      }
      if (!gOff || gOff.text !== "Off" || gOff.pressed !== "false" || gOff.on || gOff.saved !== false) {
        problems.push("The ghost switch does not turn off and save.");
      }
      if (!gBack || gBack.text !== "On" || gBack.pressed !== "true" || !gBack.on || gBack.saved !== true) {
        problems.push("The ghost switch does not turn back on and save.");
      }
      for (const oldId of ["dailyGhostToggle", "allGhostsToggle", "bestGhostToggle"]) {
        if (await page.locator("#" + oldId).count()) problems.push("Old duplicate ghost switch is still in Settings: #" + oldId);
      }
    }
    if (errors.length) problems.push(...errors);
    return { viewport: name, ok: problems.length === 0, problems, title, garage, lockedPrice, flow, picked, restored, selectedVisible, trackProgress, ghost: ghostCheck };
  } finally {
    await ctx.close();
  }
}

async function main() {
  const server = await startStaticServer(ROOT);
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--enable-unsafe-swiftshader", "--use-angle=swiftshader", "--mute-audio"]
  });
  let ok = true;
  const report = { url: server.url, viewports: [] };
  try {
    const configs = [
      { name: "desktop", phone: false, width: 1440, height: 900, dpr: 1 },
      { name: "laptop", phone: false, width: 1280, height: 720, dpr: 1, quick: true },
      { name: "small", phone: false, width: 1024, height: 768, dpr: 1, quick: true },
      { name: "phone", phone: true, width: 390, height: 844, dpr: 2 }
    ];
    for (const cfg of configs) {
      const res = await runViewport(browser, server.url, cfg);
      report.viewports.push(res);
      console.log(`${res.viewport}: ${res.ok ? "PASS" : "FAIL"}`);
      for (const p of res.problems) console.log("  - " + p);
      if (!res.ok) ok = false;
    }
  } finally {
    await browser.close();
    await server.close();
  }
  if (OUT) fs.writeFileSync(path.join(OUT, "menu-check.json"), JSON.stringify(report, null, 2) + "\n");
  if (!ok) process.exit(1);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => { console.error(err); process.exit(1); });
}
