#!/usr/bin/env node
/* SLIDE CITY — Playwright boot check.
   Serves only the built game files (the list sw.js precaches) on 127.0.0.1 —
   no tunnel, no external URL — opens the game in headless Chromium with
   Playwright at 390x844 and 428x926, and checks for each phone size:
     - the page boots with zero page errors (page errors, console errors,
       failed requests and HTTP status 400 or more all count)
     - the title screen shows (start screen and Play button visible)
     - the 3D canvas has a non-zero size (CSS box and backing store), and the
       backing store covers the viewport after a race starts the 3D engine
     - a tap on Play opens the mode menu, a tap on Garage opens the garage, and
       a tap on a mode and track starts a free run race
   Run `bash build.sh` first so the bundles match src/ (CI does).

   Usage:
     node tools/boot-check.js [--out report.json] [--channel chrome]
   Needs the `playwright` package (npm install --no-save playwright) and its
   Chromium (npx playwright install chromium). It launches the full Chromium
   build in new headless mode (channel "chromium"); the old headless shell is
   slow at the animated title canvas under software rendering. If the bundled
   Chromium is not installed, it falls back to the system Chrome channel.
   Exit code 1 if any check fails or any page error appears. */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { startStaticServer } from "./static-server.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MOBILE_UA = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";
const VIEWPORTS = [
  { name: "390x844", width: 390, height: 844, dpr: 2 },
  { name: "428x926", width: 428, height: 926, dpr: 2 }
];

export function usage() {
  return [
    "Usage: node tools/boot-check.js [--out report.json] [--channel chrome]",
    "",
    "Serves only the built game files on 127.0.0.1 and opens the game in headless",
    "Chromium with Playwright at 390x844 and 428x926. Fails on any page error, a",
    "missing title screen, a zero-size canvas, a tap that does not open the menu",
    "or garage, or a race that does not start the 3D engine. Run `bash build.sh` first."
  ].join("\n");
}

function optionValue(argv, i, name) {
  const value = argv[i];
  if (value === undefined || value === "" || value.startsWith("--")) {
    throw new Error(name + " needs a value");
  }
  return value;
}

export function parseArgs(argv) {
  const opts = { out: null, channel: process.env.PLAYWRIGHT_CHANNEL || null, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--help" || a === "-h") {
      opts.help = true;
    } else if (a === "--out") {
      opts.out = optionValue(argv, i + 1, "--out");
      i += 1;
    } else if (a.startsWith("--out=")) {
      opts.out = a.slice(6);
      if (!opts.out) throw new Error("--out needs a value");
    } else if (a === "--channel") {
      opts.channel = optionValue(argv, i + 1, "--channel");
      i += 1;
    } else if (a.startsWith("--channel=")) {
      opts.channel = a.slice(10);
      if (!opts.channel) throw new Error("--channel needs a value");
    } else {
      throw new Error("Unknown option: " + a);
    }
  }
  return opts;
}

async function launchBrowser(channel) {
  const { chromium } = await import("playwright");
  const options = {
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--enable-unsafe-swiftshader",
      "--use-angle=swiftshader",
      "--mute-audio"
    ]
  };
  if (channel) return { browser: await chromium.launch({ ...options, channel }), channel };
  // Full Chromium in new headless mode first: the old headless shell is slow at
  // the animated 2D title canvas under software rendering and can stall taps.
  // If the bundled browser is not installed (for example on a dev box), use system Chrome.
  let lastErr = null;
  for (const candidate of ["chromium", "chrome"]) {
    try {
      return { browser: await chromium.launch({ ...options, channel: candidate }), channel: candidate };
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}

async function isShown(page, selector) {
  const loc = page.locator(selector);
  if ((await loc.count()) === 0) return false;
  return loc.first().isVisible();
}

async function waitShown(page, selector, timeout) {
  await page.locator(selector).first().waitFor({ state: "visible", timeout });
}

async function checkViewport(browser, url, vp) {
  const row = {
    viewport: vp.name,
    width: vp.width,
    height: vp.height,
    dpr: vp.dpr,
    bootMs: 0,
    titleShown: false,
    canvas: null,
    canvasAfterEngine: null,
    menuOpened: false,
    garageOpened: false,
    engineStarted: false,
    errors: [],
    ok: false
  };
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: vp.dpr,
    isMobile: true,
    hasTouch: true,
    userAgent: MOBILE_UA
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const errors = row.errors;
  page.on("pageerror", (err) => errors.push("pageerror: " + (err && err.message ? err.message : String(err))));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push("console.error: " + msg.text());
  });
  page.on("requestfailed", (req) => {
    const f = req.failure();
    const text = f && f.errorText ? f.errorText : "failed";
    if (text !== "net::ERR_ABORTED") errors.push("requestfailed: " + req.url() + " (" + text + ")");
  });
  page.on("response", (res) => {
    if (res.status() >= 400) errors.push("HTTP " + res.status() + ": " + res.url());
  });
  let stepName = "start";
  const step = (name) => { stepName = name; };
  try {
    step("goto");
    const t0 = Date.now();
    await page.goto(url, { waitUntil: "load", timeout: 30000 });
    step("boot");
    await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 30000 });
    row.bootMs = Date.now() - t0;

    // Title screen shows.
    step("title screen");
    await waitShown(page, "#screen-start", 8000);
    row.titleShown = (await isShown(page, "#screen-start")) && (await isShown(page, "#startBtn"));

    // The 3D canvas has a non-zero size: CSS box and backing store.
    step("canvas size");
    row.canvas = await page.evaluate(() => {
      const c = document.getElementById("scene");
      if (!c) return null;
      const r = c.getBoundingClientRect();
      return { cssW: Math.round(r.width * 100) / 100, cssH: Math.round(r.height * 100) / 100, w: c.width, h: c.height };
    });

    // A fresh save shows the first-run guide (360 ms after boot), then the
    // difficulty picker (140 ms after the guide closes). Wait long enough that
    // a slow runner cannot leave a modal to cover the next tap.
    step("guide skip");
    await page.locator("#guideModal").waitFor({ state: "visible", timeout: 10000 }).catch(() => {});
    if (await isShown(page, "#guideModal")) {
      await page.locator("#guideSkip").tap();
      await page.locator("#guideModal").waitFor({ state: "hidden", timeout: 10000 });
    }
    step("difficulty pick");
    await page.locator("#difficultyModal").waitFor({ state: "visible", timeout: 10000 }).catch(() => {});
    if (await isShown(page, "#difficultyModal")) {
      await page.locator("#difficultyNormal").tap();
      await page.locator("#difficultyModal").waitFor({ state: "hidden", timeout: 10000 });
    }

    // Tap Play: the mode menu opens.
    step("play tap");
    await page.locator("#startBtn").tap();
    step("menu screen");
    await waitShown(page, "#screen-modes", 10000);
    row.menuOpened = await isShown(page, "#screen-modes");
    step("back tap");
    await page.locator("#modesBack").tap();
    await waitShown(page, "#screen-start", 8000);

    // Tap Garage: the garage opens (this also loads the 3D engine chunk).
    step("garage tap");
    await page.locator("#garageBtn").tap();
    step("garage screen");
    await waitShown(page, "#screen-garage", 25000);
    row.garageOpened = await isShown(page, "#screen-garage");
    step("garage close");
    await page.locator("#garageClose").tap();
    await page.locator("#screen-garage").waitFor({ state: "hidden", timeout: 10000 });

    // Start a free run: this builds the 3D world and renderer. After that the
    // main canvas backing store must cover the viewport.
    step("race start");
    await page.locator("#startBtn").tap();
    await waitShown(page, "#screen-modes", 10000);
    await page.locator('#modeList .mode-card[data-mode="free"]').tap();
    await waitShown(page, "#screen-tracks", 15000);
    await page.locator("#trackList .track-card:not([disabled])").first().tap();
    await page.waitForFunction(() => document.body.classList.contains("racing"), null, { timeout: 40000 });
    row.engineStarted = await page.evaluate(() => document.body.classList.contains("racing"));
    step("canvas after engine");
    await page.waitForFunction((vp) => {
      const c = document.getElementById("scene");
      return !!c && c.width >= vp.width && c.height >= vp.height;
    }, { width: vp.width, height: vp.height }, { timeout: 10000 }).catch(() => {});
    row.canvasAfterEngine = await page.evaluate(() => {
      const c = document.getElementById("scene");
      if (!c) return null;
      const r = c.getBoundingClientRect();
      return { cssW: Math.round(r.width * 100) / 100, cssH: Math.round(r.height * 100) / 100, w: c.width, h: c.height };
    });
  } catch (err) {
    const lines = String(err && err.message ? err.message : err).split("\n").map((l) => l.trim()).filter(Boolean);
    errors.push("step " + stepName + " failed: " + lines.slice(0, 4).join(" | "));
  } finally {
    await context.close().catch(() => {});
  }
  const c = row.canvas;
  const g = row.canvasAfterEngine;
  const canvasOk = !!c && c.cssW > 0 && c.cssH > 0 && c.w > 0 && c.h > 0;
  const engineCanvasOk = !!g && g.cssW > 0 && g.cssH > 0 && g.w >= vp.width && g.h >= vp.height;
  if (c && !canvasOk) errors.push("canvas has zero size at boot: " + JSON.stringify(c));
  if (g && !engineCanvasOk) errors.push("canvas backing store is smaller than the viewport after the engine starts: " + JSON.stringify(g));
  row.ok = row.titleShown && canvasOk && engineCanvasOk && row.menuOpened && row.garageOpened && row.engineStarted && errors.length === 0;
  return row;
}

export async function main(argv = process.argv.slice(2)) {
  const opts = parseArgs(argv);
  if (opts.help) {
    console.log(usage());
    return 0;
  }
  const report = {
    url: "",
    browser: "",
    channel: "",
    files: [],
    startedAt: new Date().toISOString(),
    viewports: [],
    ok: false
  };
  let local = null;
  let browser = null;
  try {
    local = await startStaticServer(ROOT);
  } catch (err) {
    console.error("FAIL server: " + String(err && err.message ? err.message : err));
    return 1;
  }
  report.url = local.url;
  report.files = local.files;
  try {
    const launched = await launchBrowser(opts.channel);
    browser = launched.browser;
    report.channel = launched.channel;
    report.browser = browser.version();
    for (const vp of VIEWPORTS) {
      const row = await checkViewport(browser, local.url, vp);
      report.viewports.push(row);
      const c = row.canvas;
      const g = row.canvasAfterEngine;
      const canvasText = c ? `${c.cssW}x${c.cssH} css / ${c.w}x${c.h} px` : "missing";
      const afterText = g ? `${g.w}x${g.h} px` : "missing";
      console.log(
        `boot ${vp.name}: ${row.ok ? "PASS" : "FAIL"} (boot ${row.bootMs} ms, title ${row.titleShown ? "yes" : "no"}, ` +
        `canvas ${canvasText}, after engine ${afterText}, menu ${row.menuOpened ? "yes" : "no"}, ` +
        `garage ${row.garageOpened ? "yes" : "no"}, race ${row.engineStarted ? "yes" : "no"}, errors ${row.errors.length})`
      );
      for (const e of row.errors) console.error("  FAIL " + e);
    }
  } catch (err) {
    report.viewports.push({ viewport: "browser", ok: false, errors: ["browser failed: " + String(err && err.message ? err.message : err)] });
    console.error("FAIL browser: " + String(err && err.message ? err.message : err));
  } finally {
    if (browser) await browser.close().catch(() => {});
    await local.close();
  }
  report.finishedAt = new Date().toISOString();
  report.ok = report.viewports.length === VIEWPORTS.length && report.viewports.every((v) => v.ok);
  if (opts.out) {
    const outPath = resolve(process.cwd(), opts.out);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n");
    console.log("wrote " + opts.out);
  }
  console.log(`boot check: ${report.ok ? "PASS" : "FAIL"} (${report.browser || "no browser"} via ${report.channel || "none"})`);
  return report.ok ? 0 : 1;
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isDirectRun) {
  main().then((code) => {
    if (code) process.exitCode = code;
  }).catch((err) => {
    console.error("boot check error: " + (err && err.message ? err.message : err));
    console.error("Run with --help for usage.");
    process.exit(1);
  });
}
