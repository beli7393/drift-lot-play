#!/usr/bin/env node
/* SLIDE CITY — v104 lineup render batch.
   Renders the 10 car hero plates (1080x1080), picker thumbnails, contact sheet
   and the pure black silhouette sheet from the real buildCarModel, then takes
   the 390x844 picker screenshot from the built game.
   Set DRIFTLOT_GPU=1 to render on the real GPU. Run `bash build.sh` first. */
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { CARS } from "../src/cars.js";

const ROOT = resolve(fileURLToPath(new URL(".", import.meta.url)), "..");
const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json", ".woff2": "font/woff2", ".ico": "image/x-icon"
};
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

function parseArgs(argv) {
  const o = { out: "live/qa/car-lineup-2026-12-21", chrome: process.env.CHROME_BIN || null, skipPicker: false, skipLineup: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--out") o.out = argv[++i];
    else if (a === "--chrome") o.chrome = argv[++i];
    else if (a === "--skip-picker") o.skipPicker = true;
    else if (a === "--skip-lineup") o.skipLineup = true;
    else if (a === "--help" || a === "-h") o.help = true;
    else throw new Error("Unknown option: " + a);
  }
  return o;
}

function findChrome(preferred) {
  const list = [preferred, process.env.CHROME_BIN, "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium", "/usr/bin/chromium-browser", "/snap/bin/chromium",
    join(process.env.HOME || "", ".cache/ms-playwright/chromium-1228/chrome-linux64/chrome")].filter(Boolean);
  for (const p of list) if (existsSync(p)) return p;
  throw new Error("No Chrome found. Set CHROME_BIN or pass --chrome PATH.");
}

function serve(root) {
  const base = resolve(root);
  return new Promise((done, fail) => {
    const server = createServer((req, res) => {
      try {
        const u = new URL(req.url, "http://127.0.0.1");
        let rel = decodeURIComponent(u.pathname);
        if (rel === "/") rel = "/index.html";
        const full = resolve(base, "." + rel);
        if (full !== base && !full.startsWith(base + sep)) { res.writeHead(403); res.end(); return; }
        const data = readFileSync(full);
        res.writeHead(200, { "Content-Type": MIME[extname(full).toLowerCase()] || "application/octet-stream", "Content-Length": data.length, "Cache-Control": "no-store" });
        res.end(data);
      } catch (err) {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("not found");
      }
    });
    server.on("error", fail);
    server.listen(0, "127.0.0.1", () => done({ server, url: "http://127.0.0.1:" + server.address().port + "/" }));
  });
}

class CDP {
  constructor(chrome) {
    this.chrome = chrome; this.nextId = 1; this.pending = new Map(); this.buf = Buffer.alloc(0);
    this.listeners = new Map(); this.profileDir = null; this.proc = null; this.stderr = "";
  }
  async start() {
    this.profileDir = mkdtempSync(join(tmpdir(), "driftlot-lineup-"));
    const gpu = process.env.DRIFTLOT_GPU === "1";
    const flags = [
      "--headless=new", "--no-sandbox", "--disable-gpu-sandbox", "--disable-dev-shm-usage",
      "--remote-debugging-pipe", "--user-data-dir=" + this.profileDir, "--no-first-run",
      "--no-default-browser-check", "--disable-extensions", "--hide-scrollbars", "--mute-audio",
      "--disable-background-timer-throttling", "--disable-renderer-backgrounding",
      "--disable-backgrounding-occluded-windows", "--window-size=1280,960",
      ...(gpu ? ["--ignore-gpu-blocklist", "--enable-gpu", "--use-gl=angle", "--use-angle=gl"]
        : ["--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader"]),
      "about:blank"
    ];
    const env = gpu ? Object.assign({}, process.env, { DRI_PRIME: process.env.DRIFTLOT_DRI_PRIME || "1" }) : process.env;
    this.proc = spawn(this.chrome, flags, { stdio: ["ignore", "ignore", "pipe", "pipe", "pipe"], env });
    this.proc.stderr.on("data", (d) => { this.stderr = (this.stderr + d.toString()).slice(-4000); });
    this.proc.stdio[4].on("data", (d) => this.onData(d));
    this.proc.on("exit", (code, sig) => {
      for (const p of this.pending.values()) { clearTimeout(p.timer); p.reject(new Error("Chrome exited " + (code == null ? sig : code) + " " + this.stderr.slice(-300))); }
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
      let msg; try { msg = JSON.parse(text); } catch (e) { continue; }
      if (msg.id) {
        const p = this.pending.get(msg.id); if (!p) continue;
        this.pending.delete(msg.id); clearTimeout(p.timer);
        if (msg.error) p.reject(new Error(msg.error.message || JSON.stringify(msg.error))); else p.resolve(msg.result || {});
      } else if (msg.sessionId && this.listeners.has(msg.sessionId)) {
        this.listeners.get(msg.sessionId)(msg);
      }
    }
  }
  send(method, params = {}, sessionId) {
    const id = ++this.nextId;
    const msg = { id, method, params };
    if (sessionId) msg.sessionId = sessionId;
    return new Promise((done, fail) => {
      const timer = setTimeout(() => { this.pending.delete(id); fail(new Error("CDP timeout: " + method)); }, 180000);
      this.pending.set(id, { resolve: done, reject: fail, timer });
      try { this.proc.stdio[3].write(JSON.stringify(msg) + "\0"); } catch (e) { clearTimeout(timer); fail(e); }
    });
  }
  async page(errors) {
    const { browserContextId } = await this.send("Target.createBrowserContext");
    const { targetId } = await this.send("Target.createTarget", { url: "about:blank", browserContextId });
    const { sessionId } = await this.send("Target.attachToTarget", { targetId, flatten: true });
    const pg = new Page(this, sessionId, errors);
    this.listeners.set(sessionId, (m) => pg.onEvent(m));
    await pg.send("Page.enable"); await pg.send("Runtime.enable"); await pg.send("Log.enable");
    await pg.send("Network.enable"); await pg.send("Network.setCacheDisabled", { cacheDisabled: true });
    return pg;
  }
  async stop() {
    if (this.proc && !this.proc.killed) { try { this.proc.kill("SIGKILL"); } catch (e) {} }
    await sleep(80);
    if (this.profileDir) { try { rmSync(this.profileDir, { recursive: true, force: true }); } catch (e) {} }
  }
}

class Page {
  constructor(cdp, sid, errors) { this.cdp = cdp; this.sid = sid; this.errors = errors; }
  send(m, p) { return this.cdp.send(m, p, this.sid); }
  onEvent(msg) {
    const p = msg.params || {};
    if (msg.method === "Runtime.exceptionThrown") {
      const d = p.exceptionDetails || {};
      this.errors.push("exception: " + ((d.exception && d.exception.description) || d.text || "uncaught"));
    } else if (msg.method === "Log.entryAdded" && p.entry && p.entry.level === "error") {
      this.errors.push("log: " + p.entry.text + (p.entry.url ? " (" + p.entry.url + ")" : ""));
    } else if (msg.method === "Network.responseReceived" && p.response && p.response.status >= 400) {
      this.errors.push("HTTP " + p.response.status + ": " + p.response.url);
    }
  }
  async metrics(width, height, mobile, dpr) {
    await this.send("Emulation.setDeviceMetricsOverride", {
      width, height, deviceScaleFactor: dpr || 1, mobile: !!mobile,
      screenWidth: width, screenHeight: height,
      screenOrientation: { type: "portraitPrimary", angle: 0 }
    });
    await this.send("Emulation.setTouchEmulationEnabled", { enabled: !!mobile, maxTouchPoints: mobile ? 5 : 1 });
  }
  async evalValue(expression, timeoutMs) {
    const r = await this.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true, timeout: timeoutMs || 150000 });
    if (r.exceptionDetails) {
      const d = r.exceptionDetails;
      throw new Error((d.exception && d.exception.description) || d.text || "page evaluation failed");
    }
    return r.result ? r.result.value : undefined;
  }
  async waitFor(expr, ms, label) {
    const start = Date.now(); let last = null;
    while (Date.now() - start < ms) {
      try { if (await this.evalValue("Boolean(" + expr + ")")) return; } catch (e) { last = e; }
      await sleep(100);
    }
    throw new Error("Timeout waiting for " + label + (last ? " (" + last.message + ")" : ""));
  }
  async navigate(url) { await this.send("Page.navigate", { url }); }
  async screenshot(file) {
    const { data } = await this.send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: false });
    writeFileSync(file, Buffer.from(data, "base64"));
    return file;
  }
}

function saveDataUrl(file, dataUrl) {
  if (!dataUrl || typeof dataUrl !== "string" || dataUrl.indexOf("base64,") < 0) throw new Error("Bad image data for " + file);
  writeFileSync(file, Buffer.from(dataUrl.slice(dataUrl.indexOf("base64,") + 7), "base64"));
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) { console.log("Usage: node tools/car-lineup-render.js [--out DIR] [--chrome PATH] [--skip-picker] [--skip-lineup]"); return; }
  const outDir = resolve(ROOT, opts.out);
  mkdirSync(join(outDir, "thumbs"), { recursive: true });
  const chrome = findChrome(opts.chrome);
  const { server, url } = await serve(ROOT);
  const errors = [];
  const cdp = new CDP(chrome);
  const report = { startedAt: new Date().toISOString(), gpu: process.env.DRIFTLOT_GPU === "1", chrome, cars: [], errors };
  try {
    await cdp.start();
    if (!opts.skipLineup) {
      const page = await cdp.page(errors);
      await page.metrics(1280, 960, false, 1);
      await page.navigate(url + "tools/car-lineup.html");
      await page.waitFor("window.__lineupReady === true", 60000, "lineup studio");
      report.webgl = await page.evalValue(`(() => { const c = document.createElement("canvas"); const gl = c.getContext("webgl2") || c.getContext("webgl"); const e = gl && gl.getExtension("WEBGL_debug_renderer_info"); return gl ? gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER) : "none"; })()`);
      report.webglVendor = await page.evalValue(`(() => { const c = document.createElement("canvas"); const gl = c.getContext("webgl2") || c.getContext("webgl"); const e = gl && gl.getExtension("WEBGL_debug_renderer_info"); return gl ? gl.getParameter(gl.VENDOR) : "none"; })()`);
      if (process.env.DRIFTLOT_GPU === "1" && !/AMD Radeon RX 580/i.test(String(report.webgl))) {
        throw new Error("GPU batch must run on the AMD Radeon RX 580, but Chrome used: " + report.webgl);
      }
      for (const car of CARS) {
        const t0 = Date.now();
        saveDataUrl(join(outDir, car.id + ".png"), await page.evalValue("window.renderCarShot(" + JSON.stringify(car.id) + ")", 180000));
        saveDataUrl(join(outDir, "thumbs", car.id + ".png"), await page.evalValue("window.renderCarThumb(" + JSON.stringify(car.id) + ")", 180000));
        report.cars.push({ id: car.id, name: car.name, ms: Date.now() - t0 });
        console.log("rendered", car.id, (Date.now() - t0) + " ms");
      }
      saveDataUrl(join(outDir, "contact-sheet.png"), await page.evalValue("window.renderContactSheet()", 180000));
      console.log("rendered contact-sheet.png");
      saveDataUrl(join(outDir, "silhouettes.png"), await page.evalValue("window.renderSilhouettes()", 180000));
      console.log("rendered silhouettes.png");
      report.modelStats = await page.evalValue("window.lineupModelStats()", 180000);
      report.renderInfo = await page.evalValue("window.lineupRenderInfo()", 60000);
    }
    if (!opts.skipPicker) {
      const page = await cdp.page(errors);
      await page.metrics(390, 844, true, 1);
      await page.send("Emulation.setUserAgentOverride", {
        userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36",
        platform: "Linux armv8l", acceptLanguage: "en-US,en;q=0.9"
      });
      await page.navigate(url);
      await page.waitFor("document.readyState === 'complete' && window.__driftBooted === true", 60000, "game boot");
      const seed = {
        version: 4, tutorialDone: true, guideDone: true, difficultyPicked: true,
        modeTips: { free: true, timeAttack: true, checkpointRush: true, elimination: true, knockout: true, rush: true },
        credits: 250000, owned: CARS.map((c) => c.id), selected: "kei_flatbed", quality: "high"
      };
      await page.evalValue("localStorage.setItem('driftlot.save', " + JSON.stringify(JSON.stringify(seed)) + ")");
      await page.navigate(url);
      await page.waitFor("document.readyState === 'complete' && window.__driftBooted === true", 60000, "game boot after seed");
      await sleep(500);
      await page.evalValue(`(() => { for (const id of ["guideSkip","difficultyNormal"]) { const el = document.getElementById(id); if (el) el.click(); } return true; })()`);
      await sleep(250);
      await page.evalValue("document.getElementById('garageBtn').click(); true");
      await page.waitFor("(() => { const el = document.getElementById('screen-garage'); return !!el && !el.classList.contains('hidden'); })()", 15000, "garage screen");
      await page.waitFor("(() => { const el = document.getElementById('garagePreview'); return !!el && el.classList.contains('showroom-on'); })()", 40000, "3D showroom");
      await page.waitFor("document.querySelectorAll('#carRail .car-photo-img').length >= 10", 90000, "10 picker photos");
      await page.waitFor("Array.from(document.querySelectorAll('#carRail .car-photo-img')).every((img) => img.complete && img.naturalWidth > 0)", 30000, "picker photos loaded");
      await sleep(700);
      const sources = await page.evalValue("Array.from(document.querySelectorAll('#carRail .car-photo-img')).map((img) => img.src)");
      const hashes = sources.map((s) => createHash("sha1").update(s).digest("hex").slice(0, 12));
      report.picker = { photos: sources.length, distinctPhotos: new Set(hashes).size, hashes };
      console.log("picker photos:", sources.length, "distinct:", report.picker.distinctPhotos);
      await page.screenshot(join(outDir, "picker-390x844.png"));
      console.log("rendered picker-390x844.png");
    }
    report.errors = errors.slice();
    report.finishedAt = new Date().toISOString();
    writeFileSync(join(outDir, "render-report.json"), JSON.stringify(report, null, 2));
    if (errors.length) { console.error("PAGE ERRORS:\n" + errors.join("\n")); process.exitCode = 1; }
    else console.log("DONE", outDir, "webgl:", report.webgl || "");
  } finally {
    await cdp.stop();
    server.close();
  }
}

main().catch((err) => { console.error(err.stack || err); process.exitCode = 1; });
