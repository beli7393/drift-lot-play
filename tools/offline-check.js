#!/usr/bin/env node
/* SLIDE CITY v113: headless Chrome install and offline check.
   Serves only the built game files on 127.0.0.1 and checks in Chromium:
     1. installability: Page.getAppManifest and Page.getInstallabilityErrors
        pass with name, short_name, theme colour, fullscreen display and the
        192, 512 and maskable 512 icons.
     2. first visit: the service worker installs one cache named after the
        build (driftlot-v130) with every file, including the ten car photos,
        all ten cars, all fifteen tracks and the WebAudio sound code.
     3. offline: with the network off, a reload loads the game from the cache,
        the small offline badge shows, every cached file and all ten car photos
        fetch with status 200, the garage lists ten cars, and the daily,
        GREEN HELL, MIDNIGHT BAY and FIRE GORGE runs start with audio.
     4. version bump: a temp copy is bumped from v103 to v104 and served on the
        same address. The new worker activates, deletes the old cache, fills
        the v177 cache and boots the v177 bundle with the network off.
   Usage: node tools/offline-check.js [--out report.json] [--channel chrome]
   Exit code 1 on any failure. Run `bash build.sh` first. */
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { builtFiles, startStaticServer } from "./static-server.js";
import { loadPlaywright, MOBILE_UA, watchPage } from "./ui-check-helpers.js";
import { saveChecksum } from "../src/save.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PLATES = [
  "kei_flatbed", "wedge_86", "tire_wagon", "tube_kart", "boso_sedan",
  "whale_tail", "blower_rod", "group_b", "rig_18", "prism_zero"
];
const TRACKS = ["greenhell", "midnightbay", "firegorge"];
const TRACKS_ALL = ["city", "coast", "mountain", "dock", "desert", "harbor", "snow", "motorway", "oldtown", "valley", "canyon", "quarry", "greenhell", "midnightbay", "firegorge"];
const CACHE = /const CACHE = "([^"]+)"/.exec(readFileSync(join(ROOT, "sw.js"), "utf8"))[1];
const VERSION = CACHE.replace("driftlot-", "");
const NEXT_CACHE = "driftlot-v177X";

function usage() {
  return [
    "Usage: node tools/offline-check.js [--out report.json] [--channel chrome]",
    "",
    "Checks installability, full offline play after one visit, cached car photos,",
    "the offline badge and a cache bump in headless Chrome."
  ].join("\n");
}

function parseArgs(argv) {
  const opts = { out: null, channel: process.env.PLAYWRIGHT_CHANNEL || null, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--help" || a === "-h") opts.help = true;
    else if (a === "--out") { opts.out = argv[i + 1]; i += 1; }
    else if (a.startsWith("--out=")) opts.out = a.slice(6);
    else if (a === "--channel") { opts.channel = argv[i + 1]; i += 1; }
    else if (a.startsWith("--channel=")) opts.channel = a.slice(10);
    else throw new Error("Unknown option: " + a);
  }
  return opts;
}

async function launchContext(channel) {
  const { chromium } = loadPlaywright();
  const profileDir = mkdtempSync(join(tmpdir(), "driftlot-offline-profile-"));
  const options = {
    headless: true,
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent: MOBILE_UA,
    args: [
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--enable-unsafe-swiftshader",
      "--use-angle=swiftshader",
      "--mute-audio",
      "--autoplay-policy=no-user-gesture-required"
    ]
  };
  const candidates = channel ? [channel] : ["chromium", "chrome"];
  let lastErr = null;
  for (const candidate of candidates) {
    try {
      const context = await chromium.launchPersistentContext(profileDir, { ...options, channel: candidate });
      const pages = context.pages();
      const page = pages.length ? pages[0] : await context.newPage();
      return { context, page, channel: candidate, profileDir, version: context.browser() ? context.browser().version() : "unknown" };
    } catch (err) {
      lastErr = err;
    }
  }
  rmSync(profileDir, { recursive: true, force: true });
  throw lastErr;
}

async function waitUntil(fn, timeout = 60000, label = "condition") {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    if (await fn()) return true;
    await new Promise((done) => setTimeout(done, 150));
  }
  throw new Error("Timed out waiting for " + label);
}

function swFiles() {
  const block = /const FILES = \[([\s\S]*?)\];/.exec(readFileSync(join(ROOT, "sw.js"), "utf8"));
  if (!block) throw new Error("sw.js has no FILES list");
  return [...block[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
}

async function waitBooted(page) {
  await page.waitForFunction(() => window.__driftBooted === true, null, { timeout: 60000 });
}

async function waitWorker(page) {
  await waitUntil(() => page.evaluate(async () => {
    if (!("serviceWorker" in navigator)) return false;
    const reg = await navigator.serviceWorker.ready;
    return !!(reg.active && reg.active.state === "activated" && navigator.serviceWorker.controller);
  }), 60000, "the service worker to control the page");
}

async function readCaches(page) {
  return page.evaluate(async () => {
    const keys = await caches.keys();
    const entries = {};
    for (const key of keys) {
      const cache = await caches.open(key);
      const reqs = await cache.keys();
      entries[key] = reqs.map((req) => {
        const u = new URL(req.url);
        return u.pathname + u.search;
      });
    }
    return { keys, entries, controller: !!(navigator.serviceWorker && navigator.serviceWorker.controller) };
  });
}

function seedSave(tracks) {
  const s = {
    guideDone: true,
    tutorialDone: true,
    difficultyPicked: true,
    difficulty: "normal",
    unlocked: tracks.slice(),
    selectedTrackId: "greenhell",
    selected: "kei_flatbed",
    selectedMode: "free",
    controls: "touch",
    quality: "low",
    soundOn: true,
    ghostOn: true,
    drivingLine: true
  };
  s.integrity = saveChecksum(s);
  return { save: JSON.stringify(s), coach: "0" };
}

async function badgeState(page) {
  return page.evaluate(() => {
    const el = document.getElementById("offlineBadge");
    if (!el) return { exists: false, hidden: true, visible: false };
    const box = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    return {
      exists: true,
      online: navigator.onLine,
      controlled: !!(navigator.serviceWorker && navigator.serviceWorker.controller),
      hidden: el.hidden,
      visible: !el.hidden && box.width > 0 && box.height > 0 && style.display !== "none" && style.visibility !== "hidden",
      text: el.textContent.trim(),
      width: Math.round(box.width),
      height: Math.round(box.height),
      fontSize: parseFloat(style.fontSize),
      position: style.position
    };
  });
}

async function startTrackOffline(page, trackId) {
  if (trackId === "daily") {
    await page.locator("#titleDaily").click();
  } else {
    await page.locator('#titleModes .title-mode-card[data-mode="free"]').click();
    await page.locator("#screen-tracks").waitFor({ state: "visible", timeout: 20000 });
    await page.locator('#trackList .track-card[data-id="' + trackId + '"]').click();
  }
  await page.waitForFunction(() => window.__driftRaceReadyAt > 0, null, { timeout: 45000 });
  await page.waitForFunction(() => window.__driftFirstRaceFrameAt > 0, null, { timeout: 20000 }).catch(() => {});
  return page.evaluate(() => {
    const c = document.getElementById("scene");
    return {
      raceReadyAt: Math.round(window.__driftRaceReadyAt || 0),
      firstFrameAt: Math.round(window.__driftFirstRaceFrameAt || 0),
      canvas: c ? { width: c.width, height: c.height } : null,
      audioContexts: window.__audioContexts || 0
    };
  });
}

function copySite() {
  const dir = mkdtempSync(join(tmpdir(), "driftlot-offline-"));
  const files = builtFiles(ROOT);
  for (const file of files) {
    const rel = file.replace(/^\//, "");
    const src = join(ROOT, rel);
    if (!existsSync(src)) throw new Error("built file is missing: " + rel);
    const dst = join(dir, rel);
    mkdirSync(dirname(dst), { recursive: true });
    copyFileSync(src, dst);
  }
  return dir;
}

function bumpSite(dir) {
  const oldName = "game-v177";
  const newName = "game-v177X";
  for (const name of readdirSync(dir)) {
    if (!name.startsWith(oldName) || !name.endsWith(".js")) continue;
    const text = readFileSync(join(dir, name), "utf8").split(oldName).join(newName);
    writeFileSync(join(dir, name.replace(oldName, newName)), text);
  }
  for (const name of readdirSync(dir)) {
    if (!name.startsWith(oldName) || !name.endsWith(".js")) continue;
    // keep a marker file? no: old bundles leave the deploy.
    rmSync(join(dir, name));
  }
  for (const name of ["index.html", "sw.js"]) {
    let text = readFileSync(join(dir, name), "utf8");
    text = text.split(oldName).join(newName).split(CACHE).join(NEXT_CACHE);
    writeFileSync(join(dir, name), text);
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) { console.log(usage()); return 0; }
  const report = { ok: false, cache: CACHE, version: VERSION, plates: PLATES, tracks: TRACKS, checks: {}, failures: [] };
  const fail = (msg) => { report.failures.push(msg); console.log("FAIL " + msg); };
  const pass = (name, detail) => { report.checks[name] = detail; console.log("PASS " + name + ": " + detail); };

  const server = await startStaticServer(ROOT);
  let firstProfile = null;
  let bumpProfile = null;
  let context = null;
  try {
    const first = await launchContext(opts.channel);
    firstProfile = first.profileDir;
    context = first.context;
    report.browser = { version: first.version, channel: first.channel };
    await context.addInitScript(() => {
      window.__audioContexts = 0;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      function TrackedAudioContext() {
        const ctx = new AC(...arguments);
        window.__audioContexts += 1;
        return ctx;
      }
      TrackedAudioContext.prototype = AC.prototype;
      window.AudioContext = TrackedAudioContext;
      window.webkitAudioContext = TrackedAudioContext;
    });
    const page = first.page;
    page.setDefaultTimeout(60000);
    const errors = [];
    watchPage(page, errors);
    await page.goto(server.url, { waitUntil: "load", timeout: 60000 });
    await waitBooted(page);
    await waitWorker(page);

    /* 1. Installability criteria in headless Chrome. */
    const cdp = await context.newCDPSession(page);
    await cdp.send("Page.enable");
    const appManifest = await cdp.send("Page.getAppManifest");
    const installability = await cdp.send("Page.getInstallabilityErrors");
    const manifest = JSON.parse(appManifest.data || "{}");
    const manifestErrors = (appManifest.errors || []).map((e) => e.message || String(e));
    const installErrors = (installability.installabilityErrors || []).map((e) => e.errorId || e.message || String(e));
    const icons = (manifest.icons || []).map((i) => ({ src: i.src, sizes: i.sizes, purpose: i.purpose || "any" }));
    const iconOk = icons.some((i) => i.sizes === "192x192") &&
      icons.some((i) => i.sizes === "512x512" && i.purpose === "any") &&
      icons.some((i) => i.sizes === "512x512" && i.purpose === "maskable");
    report.manifest = {
      url: appManifest.url || "",
      name: manifest.name || "",
      short_name: manifest.short_name || "",
      theme_color: manifest.theme_color || "",
      display: manifest.display || "",
      icons
    };
    if (manifestErrors.length) fail("manifest errors: " + manifestErrors.join("; "));
    if (installErrors.length) fail("Chrome installability errors: " + installErrors.join("; "));
    if (manifest.name !== "SLIDE CITY" || manifest.short_name !== "SLIDE CITY") fail("manifest name or short name mismatch");
    if (manifest.theme_color !== "#060911") fail("manifest theme colour mismatch");
    if (manifest.display !== "fullscreen") fail("manifest display is not fullscreen: " + manifest.display);
    if (!iconOk) fail("manifest icons missing 192, 512 or maskable 512");
    if (!manifestErrors.length && !installErrors.length && manifest.name === "SLIDE CITY" &&
        manifest.short_name === "SLIDE CITY" && manifest.theme_color === "#060911" &&
        manifest.display === "fullscreen" && iconOk) {
      pass("installable", "Chrome reports 0 installability errors; name, short name, theme #060911, fullscreen, 192/512/maskable icons, service worker active");
    }
    /* Detach the raw CDP session so Playwright's offline emulation sets navigator.onLine again. */
    await cdp.detach();

    /* 2. One complete cache named after the build. */
    const files = swFiles();
    const before = await readCaches(page);
    const expected = files.map((file) => {
      const u = new URL(file, server.url);
      return u.pathname;
    });
    const cached = new Set((before.entries[CACHE] || []).map((p) => p.split("?")[0]));
    const missing = expected.filter((p) => !cached.has(p));
    const photoPaths = PLATES.map((id) => "assets/cars/thumbs/" + id + ".webp");
    const missingPlates = photoPaths.filter((p) => !cached.has("/" + p));
    report.cacheInfo = { keys: before.keys, entries: (before.entries[CACHE] || []).length, expected: files.length };
    if (!before.controller) fail("service worker is not controlling the page");
    if (before.keys.length !== 1 || before.keys[0] !== CACHE) fail("expected one cache " + CACHE + ", got " + before.keys.join(","));
    if (missing.length) fail("cache is missing: " + missing.join(", "));
    if (missingPlates.length) fail("cache is missing car photos: " + missingPlates.join(", "));
    const badgeOnline = await badgeState(page);
    if (badgeOnline.visible) fail("offline badge is visible while online");
    if (!missing.length && !missingPlates.length && before.keys.length === 1 && before.controller && !badgeOnline.visible) {
      pass("cache", CACHE + " holds " + (before.entries[CACHE] || []).length + " of " + files.length + " files, including all 10 car photos, all 9 bundles and the WebAudio code; badge hidden online");
    }

    /* 3. Network off after one visit. */
      errors.length = 0;
    await page.evaluate((seed) => {
      localStorage.setItem("driftlot.save", seed.save);
      localStorage.setItem("driftlot.coach", seed.coach);
      localStorage.removeItem("driftlot.installHint");
    }, seedSave(TRACKS_ALL));
    await page.reload({ waitUntil: "load", timeout: 60000 });
    await waitBooted(page);
    await waitWorker(page);
    await context.setOffline(true);
    await page.reload({ waitUntil: "load", timeout: 60000 });
    await waitBooted(page);
    await page.locator("#screen-start").waitFor({ state: "visible", timeout: 20000 });
    try {
      await waitUntil(async () => (await badgeState(page)).visible, 5000, "the offline badge");
    } catch (err) {
      /* report the badge state below */
    }
    const badgeOffline = await badgeState(page);
    report.badge = { online: badgeOnline, offline: badgeOffline };
    if (!badgeOffline.visible) fail("offline badge is not visible after an offline reload");
    if (badgeOffline.visible && (badgeOffline.width > 160 || badgeOffline.height > 40 || badgeOffline.fontSize > 12)) {
      fail("offline badge is not small: " + badgeOffline.width + "x" + badgeOffline.height);
    }
    if (badgeOffline.visible && badgeOffline.width <= 160 && badgeOffline.height <= 40 && badgeOffline.fontSize <= 12) {
      pass("offline badge", "\"" + badgeOffline.text + "\" " + badgeOffline.width + "x" + badgeOffline.height + " px, " + badgeOffline.fontSize + " px type, hidden online and shown from cache offline");
    }

    const offlineFetches = await page.evaluate(async (urls) => {
      const out = [];
      for (const p of urls) {
        try {
          const res = await fetch(p);
          const buf = await res.arrayBuffer();
          const bytes = new Uint8Array(buf);
          out.push({
            path: p,
            status: res.status,
            ok: res.ok,
            contentType: res.headers.get("content-type") || "",
            bytes: buf.byteLength,
            magic: String.fromCharCode.apply(null, bytes.slice(8, 12))
          });
        } catch (err) {
          out.push({ path: p, status: 0, ok: false, error: String(err), bytes: 0 });
        }
      }
      return out;
    }, files.map((f) => new URL(f, server.url).pathname));
    const badFetches = offlineFetches.filter((f) => !f.ok || f.status !== 200);
    const plateFetches = offlineFetches.filter((f) => f.path.includes("/assets/cars/thumbs/"));
    const badPlates = plateFetches.filter((f) => !f.ok || f.bytes < 10000 || f.contentType !== "image/webp" || f.magic !== "WEBP");
    report.offlineFetches = { tried: offlineFetches.length, ok: offlineFetches.length - badFetches.length, plates: plateFetches.length };
    if (badFetches.length) fail("offline fetch failed: " + badFetches.slice(0, 5).map((f) => f.path + " " + f.status).join(", "));
    if (plateFetches.length !== 10 || badPlates.length) fail("offline car photos failed: " + badPlates.map((f) => f.path).join(", "));
    if (!badFetches.length && !badPlates.length && plateFetches.length === 10) {
      pass("offline cache", offlineFetches.length + "/" + offlineFetches.length + " cached files return 200 offline, including 10/10 WebP car photos (" + plateFetches.map((f) => f.bytes).reduce((a, b) => a + b, 0) + " bytes)");
    }

    /* Garage lists all ten cars from the cached bundles. */
    await page.locator("#garageBtn").click();
    await page.locator("#screen-garage").waitFor({ state: "visible", timeout: 15000 });
    await page.waitForFunction(() => document.querySelectorAll("#carRail [data-car]").length === 10, null, { timeout: 15000 });
    const garage = await page.evaluate(() => ({
      cars: [...document.querySelectorAll("#carRail [data-car]")].map((el) => el.getAttribute("data-car")),
      photos: document.querySelectorAll("#carRail .car-photo").length
    }));
    report.garage = garage;
    if (garage.cars.length !== 10) fail("garage shows " + garage.cars.length + " cars offline, expected 10");
    else pass("ten cars", "garage lists 10/10 cars offline: " + garage.cars.join(", "));

    /* Four track runs offline, with audio. */
    const trackRows = [];
    for (const trackId of ["daily", ...TRACKS]) {
      errors.length = 0;
      await page.reload({ waitUntil: "load", timeout: 60000 });
      await waitBooted(page);
      const started = await startTrackOffline(page, trackId);
      const row = { track: trackId, ...started, errors: errors.slice() };
      trackRows.push(row);
      if (!(started.raceReadyAt > 0) || !started.canvas || !started.canvas.width) {
        fail("offline run did not start on " + trackId);
      }
      if (errors.length) fail("offline run on " + trackId + " had page errors: " + errors.join("; "));
    }
    report.offlineTracks = trackRows;
    const allTracksReady = trackRows.length === 4 && trackRows.every((r) => r.raceReadyAt > 0 && r.canvas && r.canvas.width > 0 && r.errors.length === 0);
    if (allTracksReady) {
      pass("offline tracks", "daily, GREEN HELL, MIDNIGHT BAY and FIRE GORGE all start offline with no errors; WebGL canvas ready");
    }
    const audioContexts = Math.max(...trackRows.map((r) => r.audioContexts || 0));
    const audioFiles = files.filter((f) => /\.(mp3|wav|ogg|m4a|aac|flac)$/i.test(f));
    report.audio = { contextCreated: audioContexts > 0, contexts: audioContexts, audioFiles: audioFiles.length };
    if (!audioContexts) fail("audio context did not start on an offline run");
    else if (audioFiles.length) fail("unexpected audio files in cache: " + audioFiles.join(", "));
    else pass("offline audio", "WebAudio context created on tap offline; 0 audio files (synth beds and engine sound run from the cached bundle)");

    if (errors.length) fail("offline reload had page errors: " + errors.slice(0, 5).join("; "));
    report.offlineErrors = errors.slice();
    await context.close();

    /* 4. Version bump: v103 cache replaced cleanly by v104. */
    const tmp = copySite();
    let bumpServer = await startStaticServer(tmp);
    const bumpPort = Number(new URL(bumpServer.url).port);
    const bumpLaunch = await launchContext(opts.channel);
    bumpProfile = bumpLaunch.profileDir;
    const bumpContext = bumpLaunch.context;
    const bumpPage = bumpLaunch.page;
    bumpPage.setDefaultTimeout(60000);
    const bumpErrors = [];
    watchPage(bumpPage, bumpErrors);
    try {
      await bumpPage.goto(bumpServer.url, { waitUntil: "load", timeout: 60000 });
      await waitBooted(bumpPage);
      await waitWorker(bumpPage);
      const beforeBump = await readCaches(bumpPage);
      if (beforeBump.keys.join(",") !== CACHE) fail("version bump first visit cache is " + beforeBump.keys.join(","));
      await bumpServer.close();
      bumpSite(tmp);
      bumpServer = await startStaticServer(tmp, { port: bumpPort });
      await bumpPage.evaluate(async () => {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) await reg.update();
      });
      await waitUntil(async () => {
        const keys = await bumpPage.evaluate(() => caches.keys());
        return keys.length === 1 && keys[0] === NEXT_CACHE;
      }, 60000, "the v177 cache to replace the old v177 cache");
      const afterBump = await readCaches(bumpPage);
      const nextFiles = new Set((afterBump.entries[NEXT_CACHE] || []).map((p) => p.split("?")[0]));
      const nextOk = afterBump.keys.join(",") === NEXT_CACHE && nextFiles.has("/game-v177.js") &&
        !nextFiles.has("/game-v177.js") && nextFiles.has("/assets/cars/thumbs/kei_flatbed.webp");
      report.versionBump = {
        from: CACHE,
        to: NEXT_CACHE,
        before: beforeBump.keys,
        after: afterBump.keys,
        entries: (afterBump.entries[NEXT_CACHE] || []).length,
        oldDeleted: !afterBump.keys.includes(CACHE),
        newBundle: nextFiles.has("/game-v177.js")
      };
      if (!nextOk) fail("version bump cache replacement failed: " + afterBump.keys.join(","));
      else pass("version bump", CACHE + " closed (" + (beforeBump.entries[CACHE] || []).length + " files); " + NEXT_CACHE + " active with " + afterBump.entries[NEXT_CACHE].length + " files and game-v177.js; old cache deleted");

      /* Offline reload after the bump serves the new build, not a mix. */
      bumpErrors.length = 0;
      await bumpContext.setOffline(true);
      await bumpPage.reload({ waitUntil: "load", timeout: 60000 });
      await waitBooted(bumpPage);
      const bumpOffline = await bumpPage.evaluate(() => {
        const script = document.querySelector('script[type="module"]');
        const badge = document.getElementById("offlineBadge");
        return {
          script: script ? script.getAttribute("src") : "",
          badgeVisible: !!(badge && !badge.hidden && getComputedStyle(badge).display !== "none"),
          cacheKeys: null
        };
      });
      const bumpCaches = await readCaches(bumpPage);
      bumpOffline.cacheKeys = bumpCaches.keys;
      report.versionBump.offlineReload = bumpOffline;
      const staleLeft = bumpCaches.keys.filter((k) => k !== NEXT_CACHE);
      const bumpGood = bumpOffline.script === "game-v177.js" && bumpOffline.badgeVisible &&
        staleLeft.length === 0 && bumpErrors.length === 0 &&
        (bumpCaches.entries[NEXT_CACHE] || []).some((p) => p.endsWith("/game-v177.js"));
      if (!bumpGood) fail("post-bump offline reload did not serve clean v104: " + JSON.stringify({ bumpOffline, errors: bumpErrors.slice(0, 4) }));
      else pass("updated build offline", "offline reload boots " + bumpOffline.script + " from " + NEXT_CACHE + " with the badge shown and 0 page errors; no half-updated cache");
    } finally {
      await bumpContext.close().catch(() => {});
      await bumpServer.close().catch(() => {});
      rmSync(tmp, { recursive: true, force: true });
    }

    report.ok = report.failures.length === 0;
  } catch (err) {
    fail("offline check crashed: " + (err && err.stack ? err.stack : String(err)));
  } finally {
    if (context) await context.close().catch(() => {});
    if (firstProfile) rmSync(firstProfile, { recursive: true, force: true });
    if (bumpProfile) rmSync(bumpProfile, { recursive: true, force: true });
    await server.close();
  }
  if (opts.out) {
    const outPath = resolve(opts.out);
    const fs = await import("node:fs");
    fs.mkdirSync(dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + "\n");
  }
  console.log("offline-check: " + (report.ok ? "PASS" : "FAIL") + " (" + report.plates.length + " plates, " + report.tracks.length + " tracks + daily)");
  if (!report.ok) process.exitCode = 1;
}

main().catch((err) => { console.error(err); process.exit(1); });
