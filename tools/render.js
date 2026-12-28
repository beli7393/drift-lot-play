#!/usr/bin/env node
/* SLIDE CITY — headless render batch for the track and car images.
   Runs the real built game in headless Chrome (software WebGL / SwiftShader)
   at a phone viewport and saves one PNG per track and one PNG per car:
     - track-<id>.png: Free run on that track, after the countdown, gas held until 3 s in
     - car-<id>.png:   Garage screen with that car selected in the showroom
   Run `bash build.sh` first so the bundles match src/ (CI does).
   Set DRIFTLOT_GPU=1 to render on the real GPU instead of software WebGL
   (on a dual-GPU box also set DRI_PRIME=1 and DISPLAY for the fast card).

   Usage:
     node tools/render.js [--out DIR] [--chrome PATH] [--dpr N] [--only LIST]
       --out   output folder (default: render-out)
       --dpr   device pixel ratio for the screenshots (default: 1)
       --only  comma list of tracks, cars or ids, e.g. "tracks", "cars", "city,coast"
   Needs google-chrome, google-chrome-stable, chromium or chromium-browser.
   No npm packages and no network. Writes render-report.json and report.md.
   Exit code 1 if the page logs an error or an image is missing. */
import { spawn, execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { freshSave } from "../src/save.js";
import { CARS } from "../src/cars.js";
import { TRACKS } from "../src/tracks.js";

const HERE = fileURLToPath(new URL(".", import.meta.url));
const ROOT = resolve(HERE, "..");
const VIEWPORT = { width: 390, height: 844 };
const MOBILE_UA = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";
const CHROME_CANDIDATES = [
  "google-chrome",
  "google-chrome-stable",
  "chromium",
  "chromium-browser"
];
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function sleep(ms) {
  return new Promise((done) => setTimeout(done, ms));
}

function usage() {
  return [
    "Usage: node tools/render.js [--out DIR] [--chrome PATH] [--dpr N] [--only LIST]",
    "",
    "Renders every track (Free run, after the countdown, gas held 3 s) and every car",
    "(Garage showroom card) to PNG in headless Chrome at 390x844.",
    "Writes track-<id>.png, car-<id>.png, render-report.json and report.md.",
    "Run `bash build.sh` first. Exit code 1 on a page error or a missing image."
  ].join("\n");
}

function parseArgs(argv) {
  const opts = { out: "render-out", chrome: process.env.CHROME_BIN || null, dpr: 1, only: null, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--help" || a === "-h") opts.help = true;
    else if (a === "--out") opts.out = argv[++i];
    else if (a.startsWith("--out=")) opts.out = a.slice(6);
    else if (a === "--chrome") opts.chrome = argv[++i];
    else if (a.startsWith("--chrome=")) opts.chrome = a.slice(9);
    else if (a === "--dpr") opts.dpr = Number(argv[++i]);
    else if (a.startsWith("--dpr=")) opts.dpr = Number(a.slice(6));
    else if (a === "--only") opts.only = argv[++i];
    else if (a.startsWith("--only=")) opts.only = a.slice(7);
    else throw new Error("Unknown option: " + a);
  }
  if (!opts.out) throw new Error("--out needs a folder");
  if (!(opts.dpr > 0) || !Number.isFinite(opts.dpr)) throw new Error("--dpr must be a positive number");
  return opts;
}

function findChrome(preferred) {
  const list = [
    preferred,
    process.env.CHROME_BIN,
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/snap/bin/chromium"
  ].filter(Boolean);
  for (const path of list) {
    if (existsSync(path)) return path;
  }
  try {
    const found = execFileSync("sh", ["-c", "command -v google-chrome || command -v google-chrome-stable || command -v chromium || command -v chromium-browser"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
    if (found) return found;
  } catch (err) {
    /* not in PATH */
  }
  throw new Error("No Chrome or Chromium found. Set CHROME_BIN or pass --chrome PATH.");
}

function startServer(root) {
  const fullRoot = resolve(root);
  return new Promise((done, fail) => {
    const server = createServer((req, res) => {
      try {
        if (req.method !== "GET" && req.method !== "HEAD") {
          res.writeHead(405, { "Content-Type": "text/plain" });
          res.end("method not allowed");
          return;
        }
        const url = new URL(req.url, "http://127.0.0.1");
        let rel = decodeURIComponent(url.pathname);
        if (rel === "/") rel = "/index.html";
        const full = resolve(fullRoot, "." + rel);
        if (full !== fullRoot && !full.startsWith(fullRoot + sep)) {
          res.writeHead(403, { "Content-Type": "text/plain" });
          res.end("forbidden");
          return;
        }
        const data = readFileSync(full);
        res.writeHead(200, {
          "Content-Type": MIME[extname(full).toLowerCase()] || "application/octet-stream",
          "Content-Length": data.length,
          "Cache-Control": "no-store"
        });
        if (req.method === "HEAD") res.end();
        else res.end(data);
      } catch (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("not found");
      }
    });
    server.on("error", fail);
    server.listen(0, "127.0.0.1", () => {
      done({ server, url: `http://127.0.0.1:${server.address().port}/` });
    });
  });
}

class CDP {
  constructor(chromePath) {
    this.chromePath = chromePath;
    this.nextId = 0;
    this.pending = new Map();
    this.sessionHandlers = new Map();
    this.buf = Buffer.alloc(0);
    this.stderr = "";
    this.profileDir = null;
    this.proc = null;
  }

  async start() {
    this.profileDir = mkdtempSync(join(tmpdir(), "driftlot-render-"));
    const gpu = process.env.DRIFTLOT_GPU === "1";
    const flags = [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu-sandbox",
      "--disable-dev-shm-usage",
      "--remote-debugging-pipe",
      "--user-data-dir=" + this.profileDir,
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      ...(gpu
        ? ["--ignore-gpu-blocklist", "--enable-gpu", "--use-gl=angle", "--use-angle=gl"]
        : ["--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader"]),
      "--hide-scrollbars",
      "--mute-audio",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
      "--disable-backgrounding-occluded-windows",
      "--window-size=" + VIEWPORT.width + "," + VIEWPORT.height,
      "about:blank"
    ];
    this.proc = spawn(this.chromePath, flags, { stdio: ["ignore", "ignore", "pipe", "pipe", "pipe"] });
    this.proc.stderr.on("data", (chunk) => {
      this.stderr = (this.stderr + chunk.toString("utf8")).slice(-4000);
    });
    this.proc.stdio[4].on("data", (chunk) => this.onData(chunk));
    this.proc.on("exit", (code, signal) => {
      const detail = `Chrome exited early (${code == null ? signal : code}). ${this.stderr.slice(-400)}`;
      for (const item of this.pending.values()) {
        clearTimeout(item.timer);
        item.reject(new Error(detail));
      }
      this.pending.clear();
    });
    return this.send("Browser.getVersion");
  }

  onData(chunk) {
    this.buf = Buffer.concat([this.buf, chunk]);
    let at;
    while ((at = this.buf.indexOf(0)) !== -1) {
      const text = this.buf.subarray(0, at).toString("utf8");
      this.buf = this.buf.subarray(at + 1);
      let msg;
      try { msg = JSON.parse(text); } catch (err) { continue; }
      if (msg.id) {
        const item = this.pending.get(msg.id);
        if (!item) continue;
        this.pending.delete(msg.id);
        clearTimeout(item.timer);
        if (msg.error) item.reject(new Error(`${msg.error.message || "CDP error"} ${JSON.stringify(msg.error)}`));
        else item.resolve(msg.result || {});
      } else if (msg.method && msg.sessionId) {
        const handler = this.sessionHandlers.get(msg.sessionId);
        if (handler) handler(msg);
      }
    }
  }

  send(method, params = {}, sessionId) {
    const id = ++this.nextId;
    const msg = { id, method, params };
    if (sessionId) msg.sessionId = sessionId;
    return new Promise((done, fail) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        fail(new Error("Chrome protocol timeout: " + method));
      }, 90000);
      this.pending.set(id, { resolve: done, reject: fail, timer });
      try {
        this.proc.stdio[3].write(JSON.stringify(msg) + "\0");
      } catch (err) {
        clearTimeout(timer);
        this.pending.delete(id);
        fail(err);
      }
    });
  }

  async newPage(dpr) {
    const { browserContextId } = await this.send("Target.createBrowserContext");
    const { targetId } = await this.send("Target.createTarget", { url: "about:blank", browserContextId });
    const { sessionId } = await this.send("Target.attachToTarget", { targetId, flatten: true });
    const page = new Page(this, sessionId, dpr, browserContextId);
    this.sessionHandlers.set(sessionId, (msg) => page.onEvent(msg));
    await page.setup();
    return page;
  }

  async stop() {
    if (this.proc && !this.proc.killed) {
      try { this.proc.kill("SIGKILL"); } catch (err) { /* already gone */ }
    }
    await sleep(100);
    if (this.profileDir) {
      try { rmSync(this.profileDir, { recursive: true, force: true }); } catch (err) { /* temp */ }
    }
  }
}

class Page {
  constructor(cdp, sessionId, dpr, browserContextId) {
    this.cdp = cdp;
    this.sid = sessionId;
    this.dpr = dpr;
    this.browserContextId = browserContextId;
    this.errors = [];
  }

  send(method, params) {
    return this.cdp.send(method, params, this.sid);
  }

  async setup() {
    await this.send("Page.enable");
    await this.send("Runtime.enable");
    await this.send("Log.enable");
    await this.send("Network.enable");
    await this.send("Network.setCacheDisabled", { cacheDisabled: true });
    await this.send("Emulation.setDeviceMetricsOverride", {
      width: VIEWPORT.width,
      height: VIEWPORT.height,
      deviceScaleFactor: this.dpr,
      mobile: true,
      screenWidth: VIEWPORT.width,
      screenHeight: VIEWPORT.height,
      screenOrientation: { type: "portraitPrimary", angle: 0 }
    });
    await this.send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
    await this.send("Emulation.setUserAgentOverride", {
      userAgent: MOBILE_UA,
      platform: "Linux armv8l",
      acceptLanguage: "en-US,en;q=0.9"
    });
  }

  onEvent(msg) {
    const p = msg.params || {};
    if (msg.method === "Runtime.consoleAPICalled" && (p.type === "error" || p.type === "assert")) {
      this.errors.push("console: " + (p.args || []).map((a) => a.value || a.description || "").join(" "));
    } else if (msg.method === "Runtime.exceptionThrown") {
      const d = p.exceptionDetails || {};
      this.errors.push("exception: " + ((d.exception && d.exception.description) || d.text || "uncaught"));
    } else if (msg.method === "Log.entryAdded" && p.entry && p.entry.level === "error") {
      this.errors.push("log: " + p.entry.text + (p.entry.url ? " (" + p.entry.url + ")" : ""));
    } else if (msg.method === "Network.responseReceived" && p.response && p.response.status >= 400) {
      this.errors.push("HTTP " + p.response.status + ": " + p.response.url);
    }
  }

  async evalValue(expression) {
    const r = await this.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) {
      const d = r.exceptionDetails;
      throw new Error((d.exception && d.exception.description) || d.text || "page evaluation failed");
    }
    return r.result ? r.result.value : undefined;
  }

  async waitFor(expression, timeoutMs, label) {
    const started = Date.now();
    let last = null;
    while (Date.now() - started < timeoutMs) {
      try {
        if (await this.evalValue(`Boolean(${expression})`)) return;
      } catch (err) {
        last = err;
      }
      await sleep(100);
    }
    throw new Error(`Timed out waiting for ${label}` + (last ? ` (${last.message})` : ""));
  }

  async waitVisible(selector, label) {
    const sel = JSON.stringify(selector);
    await this.waitFor(
      `(() => { const el = document.querySelector(${sel}); if (!el) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.display !== "none" && cs.visibility !== "hidden"; })()`,
      10000,
      label || selector
    );
  }

  async isVisible(selector) {
    return !!(await this.evalValue(
      `(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.display !== "none" && cs.visibility !== "hidden"; })()`
    ));
  }

  async getRect(selector) {
    return this.evalValue(
      `(() => {
        const el = document.querySelector(${JSON.stringify(selector)});
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        if (r.width <= 0 || r.height <= 0 || cs.display === "none" || cs.visibility === "hidden") return null;
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height };
      })()`
    );
  }

  /* Tap a control and wait for the next screen. Slow CI software rendering
     can drop the first touch, so retry once with a DOM click. */
  async tapOpen(selector, screenSel, label) {
    await this.tap(selector, label);
    for (let i = 0; i < 12; i += 1) {
      await sleep(100);
      if (await this.isVisible(screenSel)) return;
    }
    if (await this.isVisible("#guideModal")) {
      await this.tap("#guideSkip", "guide skip");
      await sleep(150);
    }
    const clicked = await this.evalValue(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; el.click(); return true; })()`);
    if (!clicked) throw new Error("Could not open " + (label || selector));
    await this.waitVisible(screenSel, label);
  }

  /* Bring a control into view, then tap it with a touch event. If the control
     still sits outside the viewport, use a DOM click so far cards still work. */
  async tap(selector, label) {
    const sel = JSON.stringify(selector);
    await this.evalValue(`(() => {
      const el = document.querySelector(${sel});
      if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest", inline: "center" });
      return !!el;
    })()`).catch(() => {});
    await sleep(120);
    const rect = await this.getRect(selector);
    if (!rect) throw new Error("No visible element for " + (label || selector));
    const inside = rect.x >= 0 && rect.y >= 0 && rect.x <= VIEWPORT.width && rect.y <= VIEWPORT.height;
    if (!inside) {
      const clicked = await this.evalValue(`(() => {
        const el = document.querySelector(${sel});
        if (!el) return false;
        el.click();
        return true;
      })()`);
      if (!clicked) throw new Error("Could not click " + (label || selector));
      await sleep(150);
      return;
    }
    await this.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: rect.x, y: rect.y, radiusX: 4, radiusY: 4, force: 1, id: 1 }]
    });
    await sleep(70);
    await this.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await sleep(180);
  }

  async key(key, code, keyCode) {
    await this.send("Input.dispatchKeyEvent", { type: "keyDown", key, code: code || key, windowsVirtualKeyCode: keyCode || 0, nativeVirtualKeyCode: keyCode || 0 });
  }

  async keyUp(key, code, keyCode) {
    await this.send("Input.dispatchKeyEvent", { type: "keyUp", key, code: code || key, windowsVirtualKeyCode: keyCode || 0, nativeVirtualKeyCode: keyCode || 0 });
  }

  async navigate(url) {
    await this.send("Page.navigate", { url });
  }

  async screenshot(path) {
    const { data } = await this.send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false });
    writeFileSync(path, Buffer.from(data, "base64"));
    return path;
  }

  async close() {
    await this.cdp.send("Target.disposeBrowserContext", { browserContextId: this.browserContextId }).catch(() => {});
  }
}

function seedFor(overrides) {
  const save = freshSave();
  save.tutorialDone = true;
  save.guideDone = true;
  save.difficultyPicked = true;
  save.credits = 50000;
  save.owned = CARS.map((c) => c.id);
  save.selected = CARS[0].id;
  save.unlocked = TRACKS.map((t) => t.id);
  save.selectedTrackId = TRACKS[0].id;
  save.selectedMode = "free";
  save.quality = "high";
  save.atmosphere = "base";
  save.modeTips = { free: true, timeAttack: true, checkpointRush: true, elimination: true, knockout: true, rush: true };
  if (save.settings) save.settings.soundOn = false;
  return Object.assign(save, overrides || {});
}

async function waitForPaint(page, label) {
  try {
    await page.evalValue(`new Promise((done) => { requestAnimationFrame(() => requestAnimationFrame(() => done(true))); })`);
  } catch (err) {
    throw new Error("Timed out waiting for " + (label || "paint") + " (" + err.message + ")");
  }
}

async function bootGame(page, url, overrides) {
  await page.navigate(url);
  await page.waitFor("document.readyState === 'complete' && window.__driftBooted === true", 45000, "game boot");
  const seed = seedFor(overrides);
  await page.evalValue(`localStorage.setItem("driftlot.save", ${JSON.stringify(JSON.stringify(seed))})`);
  await page.navigate(url);
  await page.waitFor("document.readyState === 'complete' && window.__driftBooted === true", 45000, "game boot after seed");
  await page.waitFor("(document.fonts ? document.fonts.status === 'loaded' : true)", 5000, "fonts").catch(() => {});
  await waitForPaint(page, "first game frame");
  if (await page.isVisible("#guideModal")) {
    await page.tap("#guideSkip", "guide skip");
    await sleep(200);
  }
  if (await page.isVisible("#difficultyModal")) {
    await page.tap("#difficultyNormal", "difficulty normal");
    await sleep(200);
  }
}

async function renderTrack(page, url, outDir, track) {
  page.errors.length = 0;
  await bootGame(page, url, { selectedTrackId: track.id, selectedMode: "free" });
  await page.tapOpen("#startBtn", "#screen-modes", "mode screen");
  await sleep(150);
  const freeSel = '#modeList .mode-card[data-mode="free"]';
  await page.tapOpen((await page.isVisible(freeSel)) ? freeSel : "#modeList .mode-card", "#screen-tracks", "track screen");
  await sleep(200);
  const card = `#trackList .track-card[data-id="${track.id}"]`;
  await page.waitFor(`document.querySelector(${JSON.stringify(card)})`, 12000, "track card " + track.id);
  await page.tap(card, track.id);
  try {
    await page.waitFor("document.body.classList.contains('racing')", 8000, "race start " + track.id);
  } catch (err) {
    const clicked = await page.evalValue(`(() => { const el = document.querySelector(${JSON.stringify(card)}); if (!el) return false; el.click(); return true; })()`);
    if (!clicked) throw err;
    await page.waitFor("document.body.classList.contains('racing')", 20000, "race start " + track.id);
  }
  await page.waitFor("window.__driftFirstRaceFrameAt > 0", 20000, "first race frame " + track.id);
  await page.waitFor("!document.body.classList.contains('sweeping')", 15000, "sweep end " + track.id).catch(() => {});
  // The countdown is hidden during the camera sweep and for a frame after it,
  // so first wait for a number to show, then for GO or the hidden state.
  await page.waitFor(
    "(() => { const c = document.getElementById('countdown'); return !!c && !c.classList.contains('hidden') && c.textContent.trim().length > 0; })()",
    20000,
    "countdown visible " + track.id
  );
  await page.waitFor(
    "(() => { const c = document.getElementById('countdown'); return !!c && c.classList.contains('hidden'); })()",
    150000,
    "countdown end " + track.id
  );
  // Hold gas for a few game-seconds so the shot shows the road ahead, not
  // only the start gantry. The HUD time counts down from 90.
  await page.key("ArrowUp", "ArrowUp", 38);
  const driveStart = Date.now();
  let hud = { speed: 0, time: 90 };
  while (Date.now() - driveStart < 90000) {
    await sleep(350);
    hud = await page.evalValue(
      `(() => ({ speed: Number((document.getElementById("speed") || {}).textContent) || 0, time: Number((document.getElementById("time") || {}).textContent) || 0 }))()`
    );
    if ((hud.time > 0 && hud.time <= 87) || hud.speed >= 55) break;
  }
  await page.keyUp("ArrowUp", "ArrowUp", 38);
  await waitForPaint(page, "captured track frame " + track.id);
  const file = `track-${track.id}.png`;
  await page.screenshot(join(outDir, file));
  const errors = page.errors.slice();
  // A shot at the start line (speed 0, clock still at 90) is not a track image.
  const moving = (hud.time > 0 && hud.time <= 89) || hud.speed >= 15;
  if (!moving) errors.push(`car did not move (speed ${hud.speed}, time ${hud.time})`);
  return { id: track.id, name: track.name, file, speed: hud.speed, time: hud.time, errors };
}

async function renderCars(page, url, outDir, cars) {
  page.errors.length = 0;
  await bootGame(page, url, { owned: CARS.map((c) => c.id), selected: cars[0].id });
  await page.tapOpen("#garageBtn", "#screen-garage", "garage screen");
  // The 3D showroom must really be on; the flat SVG card alone is not a car render.
  await page.waitFor("(() => { const el = document.getElementById('garagePreview'); return !!el && el.classList.contains('showroom-on'); })()", 60000, "showroom 3D");
  await page.waitFor("(() => { const c = document.getElementById('showroom'); return !!c && c.width > 0 && c.height > 0; })()", 10000, "showroom canvas");
  await waitForPaint(page, "showroom paint");
  await waitForPaint(page, "showroom first frames");
  const rows = [];
  for (const car of cars) {
    page.errors.length = 0;
    const chip = `#carRail .car-chip[data-car="${car.id}"]`;
    await page.waitFor(`document.querySelector(${JSON.stringify(chip)})`, 8000, "car chip " + car.id);
    await page.tap(chip, car.name);
    const previewReady = `(() => { const el = document.querySelector("#carRail .car-chip.preview"); return el && el.getAttribute("data-car") === ${JSON.stringify(car.id)}; })()`;
    try {
      await page.waitFor(previewReady, 6000, "car preview " + car.id);
    } catch (err) {
      const clicked = await page.evalValue(`(() => { const el = document.querySelector(${JSON.stringify(chip)}); if (!el) return false; el.click(); return true; })()`);
      if (!clicked) throw err;
      await page.waitFor(previewReady, 15000, "car preview " + car.id);
    }
    await waitForPaint(page, "showroom car frame " + car.id);
    await waitForPaint(page, "captured car frame " + car.id);
    const info = await page.evalValue(`(() => ({
      name: (document.getElementById("garageCarName") || {}).textContent || null,
      showroom: !!(document.getElementById("garagePreview") && document.getElementById("garagePreview").classList.contains("showroom-on")),
      visible: !document.getElementById("screen-garage").classList.contains("hidden")
    }))()`);
    const file = `car-${car.id}.png`;
    await page.screenshot(join(outDir, file));
    const errors = page.errors.slice();
    if (!info.showroom) errors.push("showroom 3D was not active");
    if (!info.visible) errors.push("garage screen was hidden");
    rows.push({ id: car.id, name: info.name || car.name, file, showroom: info.showroom, errors });
    console.log("car", car.id, info.name || car.name, "showroom:", info.showroom, "errors:", errors.length);
  }
  return rows;
}

function buildMarkdown(report) {
  const lines = [];
  lines.push("# SLIDE CITY render batch", "");
  lines.push(`- Browser: ${report.browser}`);
  lines.push(`- Viewport: ${report.viewport.width}×${report.viewport.height} at device pixel ratio ${report.viewport.dpr}`);
  lines.push(`- Started: ${report.startedAt}`);
  lines.push(`- Result: **${report.ok ? "PASS" : "FAIL"}**`);
  lines.push(`- Page errors: ${report.errors.length}`);
  lines.push("");
  if (report.tracks.length) {
    lines.push("## Tracks", "");
    lines.push("| Track | Name | Image | Speed | Time | Errors |");
    lines.push("|---|---|---|---|---|---|");
    for (const t of report.tracks) {
      lines.push(`| ${t.id} | ${t.name} | \`${t.file}\` | ${t.speed == null ? "—" : t.speed} | ${t.time == null ? "—" : t.time} | ${t.errors.length} |`);
    }
    lines.push("");
  }
  if (report.cars.length) {
    lines.push("## Cars", "");
    lines.push("| Car | Name | Image | Showroom 3D | Errors |");
    lines.push("|---|---|---|---|---|");
    for (const c of report.cars) {
      lines.push(`| ${c.id} | ${c.name} | \`${c.file}\` | ${c.showroom ? "yes" : "no"} | ${c.errors.length} |`);
    }
    lines.push("");
  }
  if (report.errors.length) {
    lines.push("## Errors", "");
    for (const e of report.errors) lines.push(`- ${e}`);
    lines.push("");
  }
  return lines.join("\n");
}

function pickTargets(only) {
  if (!only) return { tracks: TRACKS, cars: CARS };
  const wanted = only.split(",").map((s) => s.trim()).filter(Boolean);
  const all = wanted.includes("all");
  const wantTracks = all || wanted.includes("tracks");
  const wantCars = all || wanted.includes("cars");
  const tracks = TRACKS.filter((t) => wantTracks || wanted.includes(t.id));
  const cars = CARS.filter((c) => wantCars || wanted.includes(c.id));
  if (!tracks.length && !cars.length) throw new Error("--only matched no track or car: " + only);
  return { tracks, cars };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(usage());
    return;
  }
  const targets = pickTargets(opts.only);
  const chrome = findChrome(opts.chrome);
  const outDir = resolve(process.cwd(), opts.out);
  mkdirSync(outDir, { recursive: true });
  const report = {
    browser: "",
    viewport: { width: VIEWPORT.width, height: VIEWPORT.height, dpr: opts.dpr },
    startedAt: new Date().toISOString(),
    tracks: [],
    cars: [],
    errors: [],
    ok: false
  };
  const { server, url } = await startServer(ROOT);
  const cdp = new CDP(chrome);
  let page = null;
  try {
    const version = await cdp.start();
    report.browser = version.product || "";
    page = await cdp.newPage(opts.dpr);
    for (const track of targets.tracks) {
      const row = await renderTrack(page, url, outDir, track);
      report.tracks.push(row);
      for (const e of row.errors) report.errors.push(`track ${track.id}: ${e}`);
      console.log("track", track.id, "speed", row.speed, "time", row.time, "errors:", row.errors.length);
    }
    if (targets.cars.length) {
      const rows = await renderCars(page, url, outDir, targets.cars);
      for (const row of rows) {
        report.cars.push(row);
        for (const e of row.errors) report.errors.push(`car ${row.id}: ${e}`);
      }
    }
  } catch (err) {
    report.errors.push(String(err && err.message ? err.message : err));
    console.error(err);
  } finally {
    if (page) await page.close().catch(() => {});
    await cdp.stop();
    await new Promise((done) => server.close(done));
  }
  // Every requested image must exist and not be empty.
  for (const row of report.tracks) {
    const p = join(outDir, row.file);
    if (!existsSync(p) || statSync(p).size < 1000) report.errors.push("missing or empty image: " + row.file);
  }
  for (const row of report.cars) {
    const p = join(outDir, row.file);
    if (!existsSync(p) || statSync(p).size < 1000) report.errors.push("missing or empty image: " + row.file);
  }
  if (targets.tracks.length !== report.tracks.length) report.errors.push("only " + report.tracks.length + " of " + targets.tracks.length + " tracks rendered");
  if (targets.cars.length !== report.cars.length) report.errors.push("only " + report.cars.length + " of " + targets.cars.length + " cars rendered");
  report.finishedAt = new Date().toISOString();
  report.ok = report.errors.length === 0;
  writeFileSync(join(outDir, "render-report.json"), JSON.stringify(report, null, 2));
  writeFileSync(join(outDir, "report.md"), buildMarkdown(report) + "\n");
  console.log(`rendered ${report.tracks.length} tracks and ${report.cars.length} cars to ${outDir}; errors: ${report.errors.length}`);
  if (!report.ok) {
    for (const e of report.errors) console.error("FAIL " + e);
    process.exitCode = 1;
  }
}

if (import.meta.url === "file://" + process.argv[1]) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
