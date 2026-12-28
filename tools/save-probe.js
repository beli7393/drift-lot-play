#!/usr/bin/env node
/* SLIDE CITY v112: browser save probe.
   Serves the built game on 127.0.0.1 and opens it in headless Chromium at
   390x844 with a phone profile:
     1. seed an old v1 save with paint, best lap, progress, audio and quality
        settings plus legacy driftlot.settings and driftlot.mute keys, reload,
        check the state survives and the old keys moved into the save
     2. reload again and check the saved state still loads
     3. seed broken fields and a future version, reload, check good fields stay
     4. block localStorage, reload, check the game boots and Play opens modes
     5. make localStorage full (setItem throws), reload, check defaults and boot
     6. open Settings, tap Reset save, confirm, check every driftlot key is gone
        and the game still loads after a reload
   Every step must add zero page errors, console errors or failed requests.
   Usage: node tools/save-probe.js [--out report.json] [--channel chrome]
   Run `bash build.sh` first. */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { startStaticServer } from "./static-server.js";
import { loadPlaywright, MOBILE_UA, watchPage } from "./ui-check-helpers.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SAVE_KEY = "driftlot.save";

function parseArgs(argv) {
  const opts = { out: null, channel: process.env.PLAYWRIGHT_CHANNEL || null };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--out") { opts.out = argv[++i]; }
    else if (a.startsWith("--out=")) opts.out = a.slice(6);
    else if (a === "--channel") { opts.channel = argv[++i]; }
    else if (a.startsWith("--channel=")) opts.channel = a.slice(10);
    else if (a === "--help" || a === "-h") {
      console.log("Usage: node tools/save-probe.js [--out report.json] [--channel chrome]");
      process.exit(0);
    } else throw new Error("Unknown option: " + a);
  }
  return opts;
}

async function newPage(browser, errors, initScript) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent: MOBILE_UA
  });
  if (initScript) await context.addInitScript(initScript);
  const page = await context.newPage();
  watchPage(page, errors);
  return { context, page };
}

async function boot(page, url) {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
}

async function skipGuide(page) {
  try {
    await page.locator("#guideSkip").waitFor({ state: "visible", timeout: 5000 });
    await page.locator("#guideSkip").click();
  } catch (err) { /* no guide on this screen */ }
}

function seedOldSave(page) {
  return page.evaluate(() => {
    const save = {
      version: 1,
      credits: 4321,
      owned: ["kei_flatbed", "wedge_86"],
      selected: "wedge_86",
      upgrades: { kei_flatbed: { body: 2, engine: 3, tyres: 1 } },
      tracks: { city: { bestScore: 15000, bestTime: 21.4, finished: true } },
      looks: {
        kei_flatbed: {
          paint: "rally-red",
          ownedPaints: ["stock", "rally-red"],
          rims: "gold",
          spoiler: "lip",
          decal: "stripe",
          ownedDecals: ["none", "stripe"]
        }
      },
      allGhostsOn: true,
      bestGhostOn: false,
      dailyGhostOn: true
    };
    localStorage.setItem("driftlot.save", JSON.stringify(save));
    localStorage.setItem("driftlot.settings", JSON.stringify({
      quality: "low",
      musicVolume: 0.3,
      controls: "touch"
    }));
    localStorage.setItem("driftlot.mute", "1");
  });
}

async function readState(page) {
  return page.evaluate(() => {
    let save = null;
    try { save = JSON.parse(localStorage.getItem("driftlot.save") || "null"); } catch (err) { save = null; }
    return {
      save,
      legacySettings: localStorage.getItem("driftlot.settings"),
      legacyMute: localStorage.getItem("driftlot.mute"),
      best: localStorage.getItem("driftlot.best"),
      reminder: localStorage.getItem("driftlot.reminder"),
      bestRun: localStorage.getItem("driftlot.bestrun.v1.city"),
      other: localStorage.getItem("other.app")
    };
  });
}

function check(checks, name, ok, detail) {
  checks.push({ name, ok: !!ok, detail: detail === undefined ? "" : detail });
  if (!ok) throw new Error("check failed: " + name + (detail ? " (" + detail + ")" : ""));
}

async function runScenario(name, browser, url, initScript, body) {
  const errors = [];
  const { context, page } = await newPage(browser, errors, initScript);
  const checks = [];
  try {
    await body(page, checks);
    check(checks, name + ": zero page errors", errors.length === 0, errors.join(" | "));
  } finally {
    await context.close();
  }
  return { scenario: name, ok: checks.every((c) => c.ok), checks, errors };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const { chromium } = loadPlaywright();
  const server = await startStaticServer(ROOT);
  const browser = await chromium.launch({
    channel: opts.channel || undefined,
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"]
  });
  const results = [];
  try {
    results.push(await runScenario("old save and reload", browser, server.url, null, async (page, checks) => {
      await boot(page, server.url);
      await seedOldSave(page);
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
      let state = await readState(page);
      const save = state.save || {};
      check(checks, "v1 save migrates to version 4", save.version === 4, "version=" + save.version);
      check(checks, "credits stay", save.credits >= 4321, "credits=" + save.credits);
      check(checks, "paint per car stays", save.looks && save.looks.kei_flatbed.paint === "rally-red");
      check(checks, "best lap stays", save.tracks && save.tracks.city.bestTime === 21.4);
      check(checks, "legacy settings key loads", save.quality === "low" && save.musicVolume === 0.3 && save.controls === "touch");
      check(checks, "legacy mute key loads", save.soundOn === false);
      check(checks, "body upgrade becomes weight", save.upgrades && save.upgrades.kei_flatbed.weight === 2);
      check(checks, "old ghost switches fold", save.ghostOn === false);
      check(checks, "legacy keys are removed", state.legacySettings === null && state.legacyMute === null);

      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
      state = await readState(page);
      const again = state.save || {};
      check(checks, "saved state survives a second reload",
        again.credits >= 4321 && again.looks.kei_flatbed.paint === "rally-red" &&
        again.tracks.city.bestTime === 21.4 && again.quality === "low" && again.soundOn === false);
    }));

    results.push(await runScenario("broken fields and future version", browser, server.url, null, async (page, checks) => {
      await boot(page, server.url);
      await page.evaluate(() => {
        localStorage.setItem("driftlot.save", JSON.stringify({
          version: 42,
          credits: 777,
          owned: ["kei_flatbed", "wedge_86"],
          selected: "wedge_86",
          tracks: { city: { bestScore: 9000, bestTime: 30.5, finished: true } },
          looks: { kei_flatbed: { paint: "rally-red", ownedPaints: ["stock", "rally-red"] }, wedge_86: "broken" },
          quality: "banana",
          musicVolume: "loud",
          ghosts: "broken",
          keyMap: "broken",
          ladder: "broken",
          weeklyCup: "broken"
        }));
      });
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
      const state = await readState(page);
      const save = state.save || {};
      check(checks, "future version is cleaned", save.version === 4, "version=" + save.version);
      check(checks, "good fields stay", save.credits >= 777 && save.tracks.city.bestTime === 30.5 &&
        save.looks.kei_flatbed.paint === "rally-red");
      check(checks, "broken fields fall back", save.quality === "auto" && save.musicVolume === 0.6 &&
        save.looks.wedge_86.paint === "stock" && save.keyMap && save.keyMap.left === "a");
    }));

    results.push(await runScenario("blocked storage", browser, server.url, () => {
      Object.defineProperty(window, "localStorage", {
        configurable: true,
        get() { throw new DOMException("blocked", "SecurityError"); }
      });
    }, async (page, checks) => {
      await boot(page, server.url);
      await skipGuide(page);
      const title = await page.locator("#startBtn").isVisible();
      check(checks, "title shows with defaults", title);
      await page.locator("#startBtn").click();
      await page.locator("#screen-modes").waitFor({ state: "visible", timeout: 15000 });
      check(checks, "Play opens the mode screen", await page.locator("#screen-modes").isVisible());
    }));

    results.push(await runScenario("full storage", browser, server.url, () => {
      const original = Storage.prototype.setItem;
      window.__origSetItem = original;
      Storage.prototype.setItem = function () {
        throw new DOMException("The quota is full.", "QuotaExceededError");
      };
    }, async (page, checks) => {
      await boot(page, server.url);
      await skipGuide(page);
      check(checks, "title shows with defaults", await page.locator("#startBtn").isVisible());
      await page.locator("#startBtn").click();
      await page.locator("#screen-modes").waitFor({ state: "visible", timeout: 15000 });
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
      check(checks, "game reloads after a full quota error", await page.locator("#startBtn").isVisible());
    }));

    results.push(await runScenario("reset saved data", browser, server.url, null, async (page, checks) => {
      await boot(page, server.url);
      await seedOldSave(page);
      await page.evaluate(() => {
        localStorage.setItem("driftlot.best", "5000");
        localStorage.setItem("driftlot.reminder", JSON.stringify({ on: true }));
        localStorage.setItem("driftlot.bestrun.v1.city", JSON.stringify({ version: 1 }));
        localStorage.setItem("other.app", "keep me");
      });
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
      await page.locator("#settingsBtn").click();
      await page.locator("#screen-settings").waitFor({ state: "visible", timeout: 15000 });
      await page.locator("#resetBtn").click();
      await page.locator("#resetYes").waitFor({ state: "visible", timeout: 10000 });
      await page.locator("#resetYes").click();
      await page.waitForFunction(() => {
        const note = document.getElementById("resetNote");
        return note && note.textContent.indexOf("Save cleared") >= 0;
      }, null, { timeout: 15000 });
      const state = await readState(page);
      const save = state.save || {};
      check(checks, "reset clears progress and bests", save.credits === 0 &&
        save.tracks.city.bestScore === 0 && save.tracks.city.bestTime === 0 && state.best === null);
      check(checks, "reset clears paint and settings", save.looks.kei_flatbed.paint === "pearl" &&
        save.looks.kei_flatbed.ownedPaints.length === 1 &&
        save.quality === "auto" && save.soundOn === true);
      check(checks, "reset clears other saved keys", state.reminder === null && state.bestRun === null &&
        state.legacySettings === null && state.legacyMute === null);
      check(checks, "reset keeps other apps", state.other === "keep me");
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
      const after = await readState(page);
      check(checks, "fresh state loads after reset reload", after.save && after.save.credits === 0 &&
        after.save.quality === "auto");
    }));
  } finally {
    await browser.close();
    await server.close();
  }

  const ok = results.every((r) => r.ok);
  const report = {
    ok,
    viewport: "390x844",
    scenarios: results,
    pageErrors: results.reduce((sum, r) => sum + r.errors.length, 0)
  };
  if (opts.out) {
    mkdirSync(dirname(resolve(opts.out)), { recursive: true });
    writeFileSync(resolve(opts.out), JSON.stringify(report, null, 2));
  }
  for (const r of results) {
    console.log((r.ok ? "PASS " : "FAIL ") + r.scenario + " (" + r.checks.length + " checks, " + r.errors.length + " page errors)");
    for (const c of r.checks) if (!c.ok) console.log("  FAIL " + c.name + " " + c.detail);
    for (const e of r.errors) console.log("  error: " + e);
  }
  console.log("save-probe: " + (ok ? "PASS" : "FAIL") + ", page errors " + report.pageErrors);
  process.exit(ok ? 0 : 1);
}

main().catch((err) => {
  console.error("save-probe: FAIL " + (err && err.stack ? err.stack : err));
  process.exit(1);
});
