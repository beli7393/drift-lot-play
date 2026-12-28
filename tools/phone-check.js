#!/usr/bin/env node
/* SLIDE CITY phone check. Starts the built game in headless Chrome, taps through
   the screens at phone sizes and writes screenshots plus a short report.

   Use:
     node tools/phone-check.js                 # this worktree
     node tools/phone-check.js ~/some/folder   # any folder with index.html + built game bundle
     node tools/phone-check.js feat/settings   # another git worktree, by branch
     node tools/phone-check.js feat/settings --out /tmp/qa-settings
     node tools/phone-check.js --viewport 390x844   # one phone size only

   Output goes to live/qa/ for this worktree. For another target it goes to
   live/qa/<target>/ so other workers' folders are never written to. Use --out
   to pick a folder. Set CHROME_BIN or --chrome if Chrome is not in a usual path.
   Set DRIFTLOT_GPU=1 to check on the real GPU instead of software WebGL
   (on a dual-GPU box also set DRI_PRIME=1 and DISPLAY for the fast card).

   On the title screen (fresh save) the tool also checks the phone header
   layout (B14/B15): the install hint shows, the controls hint stays hidden
   and does not overlap it, and a forced achievement toast stays off the title
   kicker.

   Exit code is 1 if the page logs an error, if a visible button is smaller
   than 44x44 CSS px, if the page can scroll sideways, if the title layout
   check fails, or if a screen flow that exists fails to open. No npm packages
   are needed. */

import { spawn, execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { saveChecksum } from "../src/save.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const SCRIPT_REPO = resolve(HERE, "..");
const MIN_TAP = 44;
const VIEWPORTS = [
  { name: "390x844", width: 390, height: 844, dpr: 2 },
  { name: "428x926", width: 428, height: 926, dpr: 3 }
];
const MOBILE_UA = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36";
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

const MEASURE_JS = `(() => {
  const out = [];
  const nodes = document.querySelectorAll('button, [role="button"], a[href], input[type="button"], input[type="submit"], input[type="reset"]');
  for (const el of nodes) {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (r.width <= 0 || r.height <= 0) continue;
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    if (el.getClientRects().length === 0) continue;
    if (el.closest("[hidden]")) continue;
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    if (cx >= 0 && cy >= 0 && cx <= window.innerWidth && cy <= window.innerHeight) {
      const top = document.elementFromPoint(cx, cy);
      if (top && !(el === top || el.contains(top) || top.contains(el))) continue;
    }
    const shown = (el.innerText || el.textContent || "").replace(/\\s+/g, " ").trim();
    const label = shown || (el.getAttribute("aria-label") || "").trim() || el.id || el.tagName.toLowerCase();
    const classes = typeof el.className === "string" && el.className.trim()
      ? "." + el.className.trim().split(/\\s+/).slice(0, 2).join(".")
      : "";
    const ref = el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + classes;
    out.push({
      label: label.slice(0, 80),
      ref: ref.slice(0, 80),
      w: Math.round(r.width * 100) / 100,
      h: Math.round(r.height * 100) / 100
    });
  }
  return out;
})()`;

const OVERFLOW_JS = `(() => {
  const de = document.documentElement;
  const body = document.body;
  const iw = window.innerWidth;
  const widths = [de.scrollWidth, body ? body.scrollWidth : 0];
  window.scrollTo(100, 0);
  const sx = window.scrollX;
  window.scrollTo(0, 0);
  const sw = Math.max.apply(null, widths);
  return { innerWidth: iw, scrollWidth: sw, scrollX: sx, horizontal: sw > iw + 1 || sx > 0 };
})()`;

/* Title layout check (B14 install/controls hints, B15 achievement toast).
   Measures real boxes on the title screen. The toast is forced to its full
   .show state with transitions off so the check does not depend on timing. */
const TITLE_LAYOUT_JS = `(() => {
  const round = (n) => Math.round(n * 100) / 100;
  const box = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (r.width <= 0 || r.height <= 0) return null;
    if (cs.display === "none" || cs.visibility === "hidden") return null;
    if (Number(cs.opacity) <= 0.01) return null;
    return {
      left: round(r.left), top: round(r.top), right: round(r.right), bottom: round(r.bottom),
      width: round(r.width), height: round(r.height)
    };
  };
  const overlaps = (a, b) => !!a && !!b &&
    a.left < b.right - 0.5 && a.right > b.left + 0.5 &&
    a.top < b.bottom - 0.5 && a.bottom > b.top + 0.5;
  const start = document.getElementById("screen-start");
  const kicker = document.querySelector("#screen-start .kicker");
  const install = document.getElementById("installHint");
  const controls = document.getElementById("controlsHint");
  const toast = document.getElementById("achToast");
  const startVisible = !!start && !start.classList.contains("hidden") && getComputedStyle(start).display !== "none";
  const kickerBox = box(kicker);
  const installBox = box(install);
  const controlsBox = box(controls);
  let toastBox = null;
  if (toast) {
    const nameEl = toast.querySelector(".ach-toast-name");
    const subEl = toast.querySelector(".ach-toast-sub");
    const saved = {
      show: toast.classList.contains("show"),
      transition: toast.style.transition,
      name: nameEl ? nameEl.textContent : null,
      sub: subEl ? subEl.textContent : null
    };
    toast.style.transition = "none";
    if (nameEl) nameEl.textContent = "Title layout check";
    if (subEl) subEl.textContent = "+100 credits · phone layout check";
    toast.classList.remove("show");
    void toast.offsetWidth;
    toast.classList.add("show");
    void toast.offsetWidth;
    toastBox = box(toast);
    toast.classList.toggle("show", saved.show);
    if (saved.transition) toast.style.transition = saved.transition;
    else toast.style.removeProperty("transition");
    if (nameEl && saved.name !== null) nameEl.textContent = saved.name;
    if (subEl && saved.sub !== null) subEl.textContent = saved.sub;
  }
  return {
    startVisible,
    kicker: kickerBox,
    install: installBox,
    controls: controlsBox,
    toast: toastBox,
    toastHost: !!toast,
    installControlsOverlap: overlaps(installBox, controlsBox),
    toastKickerOverlap: overlaps(toastBox, kickerBox)
  };
})()`;

function sleep(ms) {
  return new Promise((done) => setTimeout(done, ms));
}

function fmt(n) {
  return Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100);
}

function usage() {
  return [
    "Usage: node tools/phone-check.js [folder | branch-worktree] [--out DIR] [--chrome PATH] [--viewport WxH]",
    "",
    "Runs the built game in headless Chrome at 390x844 and 428x926 (or one --viewport size).",
    "Saves screenshots and report.md into live/qa/ (or live/qa/<target>/ for another target).",
    "Exit code 1 on a page error, a visible button under 44x44 px, sideways page scroll, or a title layout failure."
  ].join("\n");
}

function parseViewport(spec) {
  const match = /^(\d+)x(\d+)$/i.exec(String(spec || "").trim());
  if (!match) throw new Error("--viewport must look like 390x844");
  const width = Number(match[1]);
  const height = Number(match[2]);
  if (!(width > 0) || !(height > 0)) throw new Error("--viewport must look like 390x844");
  const known = VIEWPORTS.find((v) => v.width === width && v.height === height);
  return known || { name: `${width}x${height}`, width, height, dpr: 2 };
}

function parseArgs(argv) {
  const opts = { target: null, out: null, chrome: process.env.CHROME_BIN || null, viewport: null, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--help" || a === "-h") opts.help = true;
    else if (a === "--out") { opts.out = argv[++i]; if (!opts.out) throw new Error("--out needs a folder"); }
    else if (a === "--chrome") { opts.chrome = argv[++i]; if (!opts.chrome) throw new Error("--chrome needs a path"); }
    else if (a === "--viewport" || a === "--size") { opts.viewport = argv[++i]; if (!opts.viewport) throw new Error("--viewport needs a size such as 390x844"); }
    else if (a.startsWith("--out=")) opts.out = a.slice(6);
    else if (a.startsWith("--chrome=")) opts.chrome = a.slice(9);
    else if (a.startsWith("--viewport=")) opts.viewport = a.slice(11);
    else if (a.startsWith("--size=")) opts.viewport = a.slice(7);
    else if (a.startsWith("-")) throw new Error("Unknown option: " + a);
    else if (!opts.target) opts.target = a;
    else throw new Error("More than one target given: " + opts.target + " and " + a);
  }
  return opts;
}

function gitOut(dir, args) {
  try {
    return execFileSync("git", ["-C", dir, ...args], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
  } catch (err) {
    return null;
  }
}

function listWorktrees() {
  const text = gitOut(SCRIPT_REPO, ["worktree", "list", "--porcelain"]);
  if (!text) return [];
  const list = [];
  let cur = {};
  for (const line of text.split("\n")) {
    if (!line.trim()) {
      if (cur.path) list.push(cur);
      cur = {};
      continue;
    }
    const at = line.indexOf(" ");
    const key = at === -1 ? line : line.slice(0, at);
    const val = at === -1 ? "" : line.slice(at + 1);
    if (key === "worktree") cur.path = val;
    else if (key === "branch") cur.branch = val.replace(/^refs\/heads\//, "");
    else if (key === "HEAD") cur.head = val;
  }
  if (cur.path) list.push(cur);
  return list;
}

function safeName(text) {
  return String(text).replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "target";
}

function resolveTarget(arg) {
  if (!arg) return { path: SCRIPT_REPO, own: true, label: null };
  const asDir = resolve(process.cwd(), arg);
  if (existsSync(asDir) && statSync(asDir).isDirectory()) {
    const label = safeName(basename(asDir));
    return { path: asDir, own: asDir === SCRIPT_REPO, label };
  }
  const worktrees = listWorktrees();
  const wanted = arg.replace(/^refs\/heads\//, "");
  const wt = worktrees.find((w) => w.branch === wanted) ||
    worktrees.find((w) => basename(w.path) === wanted);
  if (wt) {
    return {
      path: wt.path,
      own: wt.path === SCRIPT_REPO,
      label: safeName(wt.branch || basename(wt.path))
    };
  }
  const known = worktrees.map((w) => `${w.branch || "(detached)"} -> ${w.path}`).join("; ");
  throw new Error(
    `Target not found: ${arg}. Give a folder path or a branch worktree name.` +
    (known ? ` Known worktrees: ${known}` : "")
  );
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
    const found = execFileSync("sh", ["-c", "command -v google-chrome || command -v chromium || command -v chromium-browser"], {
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
      const port = server.address().port;
      done({ server, url: `http://127.0.0.1:${port}/` });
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
    this.profileDir = mkdtempSync(join(tmpdir(), "driftlot-qa-"));
    const flags = [
      "--headless=new",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--remote-debugging-pipe",
      "--user-data-dir=" + this.profileDir,
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      ...(process.env.DRIFTLOT_GPU === "1"
        ? ["--ignore-gpu-blocklist", "--enable-gpu", "--disable-gpu-sandbox", "--use-gl=angle", "--use-angle=gl"]
        : ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"]),
      "--mute-audio",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
      "--disable-backgrounding-occluded-windows",
      "--window-size=390,844",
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
    const version = await this.send("Browser.getVersion");
    return version;
  }

  onData(chunk) {
    this.buf = Buffer.concat([this.buf, chunk]);
    let at;
    while ((at = this.buf.indexOf(0)) !== -1) {
      const text = this.buf.subarray(0, at).toString("utf8");
      this.buf = this.buf.subarray(at + 1);
      let msg;
      try { msg = JSON.parse(text); } catch (err) { continue; }
      this.onMessage(msg);
    }
  }

  onMessage(msg) {
    if (msg.id) {
      const item = this.pending.get(msg.id);
      if (!item) return;
      this.pending.delete(msg.id);
      clearTimeout(item.timer);
      if (msg.error) item.reject(new Error(`${msg.error.message || "CDP error"} ${JSON.stringify(msg.error)}`));
      else item.resolve(msg.result || {});
      return;
    }
    if (msg.method && msg.sessionId) {
      const handler = this.sessionHandlers.get(msg.sessionId);
      if (handler) handler(msg);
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
      }, 60000);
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

  async newPage(viewport, results) {
    const { browserContextId } = await this.send("Target.createBrowserContext");
    let targetId;
    try {
      ({ targetId } = await this.send("Target.createTarget", { url: "about:blank", browserContextId }));
      const { sessionId } = await this.send("Target.attachToTarget", { targetId, flatten: true });
      const page = new Page(this, sessionId, viewport, results, browserContextId);
      this.sessionHandlers.set(sessionId, (msg) => page.onEvent(msg));
      await page.setup();
      return page;
    } catch (err) {
      await this.send("Target.disposeBrowserContext", { browserContextId }).catch(() => {});
      throw err;
    }
  }

  async closePage(page) {
    if (!page) return;
    this.sessionHandlers.delete(page.sid);
    await this.send("Target.disposeBrowserContext", { browserContextId: page.browserContextId }).catch(() => {});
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
  constructor(cdp, sessionId, viewport, results, browserContextId) {
    this.cdp = cdp;
    this.sid = sessionId;
    this.vp = viewport;
    this.results = results;
    this.browserContextId = browserContextId;
    this.currentScreen = "start";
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
      width: this.vp.width,
      height: this.vp.height,
      deviceScaleFactor: this.vp.dpr,
      mobile: true,
      screenWidth: this.vp.width,
      screenHeight: this.vp.height,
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
    const where = `${this.vp.name}/${this.currentScreen}`;
    if (msg.method === "Runtime.consoleAPICalled" && (p.type === "error" || p.type === "assert")) {
      const text = (p.args || []).map(formatRemote).join(" ");
      addError(this.results, where, "console." + p.type, text);
    } else if (msg.method === "Runtime.exceptionThrown") {
      const d = p.exceptionDetails || {};
      const text = (d.exception && d.exception.description) || d.text || "uncaught exception";
      addError(this.results, where, "page exception", text);
    } else if (msg.method === "Log.entryAdded" && p.entry && p.entry.level === "error") {
      addError(this.results, where, "log error", p.entry.text + (p.entry.url ? " (" + p.entry.url + ")" : ""));
    } else if (msg.method === "Network.responseReceived") {
      const r = p.response || {};
      if (r.status >= 400) addError(this.results, where, "HTTP " + r.status, r.url || "request");
    } else if (msg.method === "Network.loadingFailed") {
      if (p.errorText !== "net::ERR_ABORTED" && !p.canceled) {
        addError(this.results, where, "request failed", p.errorText || "loading failed");
      }
    }
  }

  async evalValue(expression) {
    const r = await this.send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (r.exceptionDetails) {
      const d = r.exceptionDetails;
      throw new Error((d.exception && d.exception.description) || d.text || "page evaluation failed");
    }
    return r.result ? r.result.value : undefined;
  }

  async evalBool(expression) {
    return !!(await this.evalValue(`Boolean(${expression})`));
  }

  async waitFor(expression, timeoutMs, label) {
    const started = Date.now();
    let last = null;
    while (Date.now() - started < timeoutMs) {
      try {
        if (await this.evalBool(expression)) return;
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
      6000,
      label
    );
  }

  async waitHidden(selector, label) {
    const sel = JSON.stringify(selector);
    await this.waitFor(
      `(() => { const el = document.querySelector(${sel}); if (!el) return true; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width === 0 || r.height === 0 || cs.display === "none" || cs.visibility === "hidden"; })()`,
      6000,
      label
    );
  }

  async isVisible(selector) {
    return this.evalBool(
      `(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.display !== "none" && cs.visibility !== "hidden"; })()`
    );
  }

  async getRect(selector) {
    return this.evalValue(
      `(() => {
        const el = document.querySelector(${JSON.stringify(selector)});
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        if (r.width <= 0 || r.height <= 0 || cs.display === "none" || cs.visibility === "hidden") return null;
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, disabled: !!el.disabled };
      })()`
    );
  }

  /* Short screens scroll (for example the title at 360x640). A thumb scrolls an
     offscreen control into view before tapping it, so the check does the same. */
  async scrollIntoViewIfNeeded(selector, rect) {
    const vp = await this.evalValue("({ w: innerWidth, h: innerHeight })");
    if (rect.x >= 0 && rect.y >= 0 && rect.x <= vp.w && rect.y <= vp.h) return rect;
    await this.evalValue(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (el && el.scrollIntoView) el.scrollIntoView({ block: "center", inline: "nearest" }); return true; })()`);
    await sleep(250);
    return this.getRect(selector);
  }

  async tap(selector, label) {
    let rect = await this.getRect(selector);
    if (!rect) throw new Error("No visible element for " + (label || selector));
    if (rect.disabled) throw new Error((label || selector) + " is disabled");
    rect = await this.scrollIntoViewIfNeeded(selector, rect);
    if (!rect) throw new Error("No visible element for " + (label || selector) + " after scroll");
    if (rect.disabled) throw new Error((label || selector) + " is disabled");
    await this.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: rect.x, y: rect.y, radiusX: 4, radiusY: 4, force: 1, id: 1 }]
    });
    await sleep(70);
    await this.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await sleep(180);
  }

  async touchStart(selector) {
    const rect = await this.getRect(selector);
    if (!rect) throw new Error("No visible touch control for " + selector);
    await this.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: rect.x, y: rect.y, radiusX: 4, radiusY: 4, force: 1, id: 1 }]
    });
    return rect;
  }

  async touchEnd() {
    await this.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  }

  async screenshot(screen) {
    const { data } = await this.send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
      captureBeyondViewport: false
    });
    const name = `${this.vp.name}-${screen}.png`;
    writeFileSync(join(this.results.outDir, name), Buffer.from(data, "base64"));
    return name;
  }

  async findControl(ids, text) {
    for (const id of ids) {
      const sel = "#" + id;
      if (await this.isVisible(sel)) return sel;
    }
    const wanted = JSON.stringify(text.toUpperCase());
    const sel = await this.evalValue(`(() => {
      const wanted = ${wanted};
      const el = [...document.querySelectorAll("button")].find((b) => {
        const r = b.getBoundingClientRect();
        const cs = getComputedStyle(b);
        if (r.width <= 0 || r.height <= 0 || cs.display === "none" || cs.visibility === "hidden") return false;
        return (b.innerText || b.textContent || "").replace(/\\s+/g, " ").trim().toUpperCase() === wanted;
      });
      if (!el) return null;
      el.setAttribute("data-qa-target", wanted);
      return '[data-qa-target="' + wanted + '"]';
    })()`);
    return sel;
  }
}

function formatRemote(arg) {
  if (!arg) return "";
  if (arg.value !== undefined) return typeof arg.value === "string" ? arg.value : JSON.stringify(arg.value);
  if (arg.description) return arg.description;
  if (arg.unserializableValue) return arg.unserializableValue;
  return arg.type || "";
}

function addError(results, where, kind, text) {
  const clean = String(text || "").replace(/\s+/g, " ").trim().slice(0, 400);
  if (!clean) return;
  const key = where + "|" + kind + "|" + clean;
  if (results.errorKeys.has(key)) return;
  results.errorKeys.add(key);
  results.errors.push({ where, kind, text: clean });
}

const WALLET_JS = `(() => {
  const scr = document.getElementById("screen-garage");
  const h2 = document.getElementById("garageTitle");
  const wallet = scr && scr.querySelector(".garage-wallet");
  const creditsEl = document.getElementById("garageCredits");
  if (!scr || !h2 || !wallet || !creditsEl) return null;
  const range = document.createRange();
  range.selectNodeContents(h2);
  const rects = [...range.getClientRects()].map((r) => ({ l: r.left, r: r.right, t: r.top, b: r.bottom }));
  if (!rects.length) return null;
  const wr = wallet.getBoundingClientRect();
  const textRight = rects.reduce((m, r) => Math.max(m, r.r), 0);
  const textTop = rects.reduce((m, r) => Math.min(m, r.t), Infinity);
  const textBottom = rects.reduce((m, r) => Math.max(m, r.b), 0);
  const sameRow = !(textBottom <= wr.top + 0.5 || textTop >= wr.bottom - 0.5);
  return {
    credits: (creditsEl.textContent || "").trim(),
    lines: rects.length,
    sameRow,
    gapPx: sameRow ? Math.round((wr.left - textRight) * 10) / 10 : null,
    textRight: Math.round(textRight),
    walletLeft: Math.round(wr.left),
    walletRight: Math.round(wr.right),
    vw: window.innerWidth,
    scrollW: Math.max(scr.scrollWidth, document.documentElement.scrollWidth),
    clientW: scr.clientWidth
  };
})()`;

/* Garage jump controls (v62): both buttons must fit on the first view, and
   each must scroll its card into view and focus its heading. */
const GARAGE_JUMP_STATE_JS = `(() => {
  const rect = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const visible = r.width > 0 && r.height > 0 && cs.display !== "none" && cs.visibility !== "hidden";
    return {
      top: Math.round(r.top * 10) / 10, bottom: Math.round(r.bottom * 10) / 10,
      left: Math.round(r.left * 10) / 10, right: Math.round(r.right * 10) / 10,
      w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
      visible
    };
  };
  const scr = document.getElementById("screen-garage");
  if (!scr) return null;
  return {
    vw: window.innerWidth,
    vh: window.innerHeight,
    scrollTop: Math.round(scr.scrollTop * 10) / 10,
    scrollW: Math.max(scr.scrollWidth, document.documentElement.scrollWidth),
    hint: (document.getElementById("garageHint") || {}).textContent || "",
    upBtn: rect(document.getElementById("garageUpgradesBtn")),
    paintBtn: rect(document.getElementById("garagePaintBtn")),
    upgradeCard: rect(document.getElementById("upgradeCard")),
    paintCard: rect(document.getElementById("paintCard")),
    active: document.activeElement ? document.activeElement.id : ""
  };
})()`;

export function garageJumpVerdict(m) {
  const data = m || {};
  const problems = [];
  const first = data.first;
  const up = data.up;
  const reopen = data.reopen;
  const paint = data.paint;
  const btnOk = (b) => !!b && b.visible && b.w >= MIN_TAP - 0.01 && b.h >= MIN_TAP - 0.01;
  const inView = (b, vh) => !!b && b.visible && b.top >= -0.5 && b.bottom <= vh + 0.5;
  const noSide = (s) => !!s && s.scrollW <= s.vw + 1;
  if (!first || !up || !reopen || !paint) {
    problems.push("The garage jump check did not collect all four states.");
    return { problems, ok: false };
  }
  if (first.scrollTop > 0.5) problems.push(`The garage opens at scroll y ${first.scrollTop}, not the top.`);
  if (!/upgrades and paint/i.test(first.hint || "")) problems.push("The garage hint does not name upgrades and paint.");
  if (!btnOk(first.upBtn) || !inView(first.upBtn, first.vh)) problems.push("The Upgrades button is not a visible 44 px target on the first garage view.");
  if (!btnOk(first.paintBtn) || !inView(first.paintBtn, first.vh)) problems.push("The Paint shop button is not a visible 44 px target on the first garage view.");
  if (!noSide(first)) problems.push("The garage scrolls sideways on the first view.");
  if (up.scrollTop <= 1) problems.push("Tap Upgrades did not scroll the garage.");
  if (!up.upgradeCard || up.upgradeCard.top < -0.5 || up.upgradeCard.top > 140) problems.push(`Tap Upgrades landed the card at y ${up.upgradeCard ? up.upgradeCard.top : "missing"}.`);
  if (up.active !== "upgradesTitle") problems.push("Tap Upgrades did not focus the Upgrades heading.");
  if (!noSide(up)) problems.push("The garage scrolls sideways after the Upgrades jump.");
  if (reopen.scrollTop > 0.5) problems.push(`Reopening the garage kept scroll y ${reopen.scrollTop}; it must reset to the top.`);
  if (!btnOk(reopen.upBtn) || !inView(reopen.upBtn, reopen.vh)) problems.push("The Upgrades button is not back in view after reopening the garage.");
  if (!btnOk(reopen.paintBtn) || !inView(reopen.paintBtn, reopen.vh)) problems.push("The Paint shop button is not back in view after reopening the garage.");
  if (paint.scrollTop <= 1) problems.push("Tap Paint shop did not scroll the garage.");
  if (!paint.paintCard || paint.paintCard.top < -0.5 || paint.paintCard.top > Math.round(paint.vh * 0.35)) problems.push(`Tap Paint shop landed the card at y ${paint.paintCard ? paint.paintCard.top : "missing"}.`);
  if (paint.active !== "paintTitle") problems.push("Tap Paint shop did not focus the Paint shop heading.");
  if (!noSide(paint)) problems.push("The garage scrolls sideways after the Paint shop jump.");
  return { problems, ok: problems.length === 0 };
}

/* A 7-digit wallet balance must never touch the "Choose a car" heading: the
   heading stays on one line, clears the wallet by at least 2 px (or the wallet
   wraps to its own row on very narrow phones), and nothing scrolls sideways. */
function judgeWallet(item) {
  const digits = (item.credits.match(/\d/g) || []).length;
  const ok = digits >= 7 &&
    item.lines === 1 &&
    item.walletRight <= item.vw + 0.5 &&
    item.scrollW <= item.clientW + 1 &&
    (!item.sameRow || item.gapPx >= 2);
  return { digits, ok };
}

async function checkScreen(page, vp, screen, results) {
  const controls = await page.evalValue(MEASURE_JS);
  for (const c of controls || []) {
    const item = { viewport: vp.name, screen, label: c.label, ref: c.ref, w: c.w, h: c.h };
    results.targets.push(item);
    if (c.w < MIN_TAP - 0.01 || c.h < MIN_TAP - 0.01) results.small.push(item);
  }
  const overflow = await page.evalValue(OVERFLOW_JS);
  if (overflow && (overflow.horizontal || overflow.innerWidth > vp.width + 1)) {
    results.overflow.push({ viewport: vp.name, screen, deviceWidth: vp.width, ...overflow });
  }
}

function boxText(rect) {
  if (!rect) return "hidden";
  return `${fmt(rect.width)}×${fmt(rect.height)} @ ${fmt(rect.left)},${fmt(rect.top)}`;
}

export function titleLayoutVerdict(m) {
  const data = m || {};
  const kickerVisible = !!data.kicker;
  const installVisible = !!data.install;
  const controlsVisible = !!data.controls;
  const toastVisible = !!data.toast;
  const installControlsOverlap = !!data.installControlsOverlap;
  const toastKickerOverlap = !!data.toastKickerOverlap;
  const problems = [];
  if (!m || !data.startVisible) problems.push("The start screen is not visible for the title layout check.");
  if (!kickerVisible) problems.push("The title kicker is not visible.");
  if (!installVisible) problems.push("The install hint is not visible on a fresh title screen.");
  if (installControlsOverlap) {
    problems.push(`The install hint and controls hint overlap (${boxText(data.install)} / ${boxText(data.controls)}).`);
  }
  if (installVisible && controlsVisible) {
    problems.push("The install hint and controls hint both show on the title screen (B14).");
  }
  if (!m || !data.toastHost) problems.push("The achievement toast host (#achToast) is missing.");
  if (toastVisible) {
    problems.push(`The achievement toast shows on the title screen (${boxText(data.toast)}); it must stay hidden while the title screen is visible.`);
  }
  if (toastKickerOverlap) {
    problems.push(`The achievement toast covers the title kicker (${boxText(data.toast)} / ${boxText(data.kicker)}).`);
  }
  return {
    kickerVisible,
    installVisible,
    controlsVisible,
    installControlsOverlap,
    toastVisible,
    toastKickerOverlap,
    kicker: data.kicker || null,
    install: data.install || null,
    controls: data.controls || null,
    toast: data.toast || null,
    problems,
    ok: problems.length === 0
  };
}

async function checkTitleLayout(page, vp, results) {
  await page.waitFor("!!document.getElementById('achToast')", 2000, "achievement toast host").catch(() => {});
  const m = await page.evalValue(TITLE_LAYOUT_JS);
  const row = { viewport: vp.name, ...titleLayoutVerdict(m) };
  results.titleLayout.push(row);
  console.log(
    `title layout ${vp.name}: ${row.ok ? "PASS" : "FAIL"} ` +
    `(install ${row.installVisible ? "shown" : "missing"}, controls ${row.controlsVisible ? "shown" : "hidden"}, ` +
    `hints overlap ${row.installControlsOverlap ? "yes" : "no"}, toast on title ${row.toastVisible ? "shown" : "hidden"}, ` +
    `toast/kicker overlap ${row.toastKickerOverlap ? "yes" : "no"})`
  );
  return row;
}

async function checkGarageJumps(page, vp, garageSel, results) {
  const visible = (await page.isVisible("#garageUpgradesBtn")) && (await page.isVisible("#garagePaintBtn"));
  if (!visible) {
    results.failures.push(`${vp.name}: garage jump buttons are missing`);
    return;
  }
  const first = await page.evalValue(GARAGE_JUMP_STATE_JS);
  await page.tap("#garageUpgradesBtn", "garage Upgrades jump");
  await sleep(950);
  const up = await page.evalValue(GARAGE_JUMP_STATE_JS);
  const upShot = await page.screenshot("garage-upgrades");
  // The Back button scrolls with the screen, so close from the DOM to keep
  // the scrolled position and prove reopen resets it to the top.
  await page.evalValue(`(() => { const b = document.getElementById("garageClose"); if (b) b.click(); return true; })()`);
  await page.waitHidden("#screen-garage", "garage close after Upgrades");
  await sleep(200);
  await page.tap(garageSel, "GARAGE (reopen for Paint shop)");
  await page.waitVisible("#screen-garage", "garage reopen for Paint shop");
  await sleep(350);
  const reopen = await page.evalValue(GARAGE_JUMP_STATE_JS);
  await page.tap("#garagePaintBtn", "garage Paint shop jump");
  await sleep(950);
  const paint = await page.evalValue(GARAGE_JUMP_STATE_JS);
  const paintShot = await page.screenshot("garage-paint");
  await page.evalValue(`(() => { const b = document.getElementById("garageClose"); if (b) b.click(); return true; })()`);
  await page.waitHidden("#screen-garage", "garage close after Paint shop");
  await sleep(200);
  await page.tap(garageSel, "GARAGE (reopen after Paint shop)");
  await page.waitVisible("#screen-garage", "garage reopen after Paint shop");
  await sleep(350);
  const verdict = garageJumpVerdict({ first, up, reopen, paint });
  for (const p of verdict.problems) results.failures.push(`${vp.name}: ${p}`);
  results.garageJumps.push({ viewport: vp.name, ok: verdict.ok, problems: verdict.problems, first, up, reopen, paint, shots: [upShot, paintShot] });
  results.screens.push({
    viewport: vp.name,
    screen: "garage jumps",
    status: verdict.ok ? "seen (Upgrades and Paint shop on first view)" : "FAIL",
    shot: upShot
  });
}

async function runViewport(cdp, vp, results) {
  const page = await cdp.newPage(vp, results);
  try {
    page.currentScreen = "start";
    await page.send("Page.navigate", { url: results.url });
    await page.waitFor("document.readyState === 'complete' && window.__driftBooted === true", 25000, "game boot");
    await page.waitFor("(document.fonts ? document.fonts.status === 'loaded' : true)", 4000, "fonts").catch(() => {});
    await sleep(450);

    // v121 new-player intro: tap to start, one controls screen, then the first race.
    try {
      await page.waitFor("(() => { const el = document.getElementById('firstLaunchIntro'); return !!el && getComputedStyle(el).display !== 'none'; })()", 5000, "first-launch intro").catch(() => {});
    } catch (err) { /* old builds have no intro */ }
    if (await page.isVisible("#firstLaunchIntro")) {
      page.currentScreen = "intro";
      let introShot = await page.screenshot("intro-start");
      results.screens.push({ viewport: vp.name, screen: "intro start", status: "seen", shot: introShot });
      await checkScreen(page, vp, "intro start", results);
      await page.tap("#firstLaunchNext", "intro start");
      await sleep(250);
      page.currentScreen = "intro controls";
      introShot = await page.screenshot("intro-controls");
      results.screens.push({ viewport: vp.name, screen: "intro controls", status: "seen", shot: introShot });
      await checkScreen(page, vp, "intro controls", results);
      await page.tap("#firstLaunchSkip", "intro skip");
      await page.waitHidden("#firstLaunchIntro", "intro skip");
      await sleep(220);
    }

    // First-run guide: shown once on a fresh save, skippable before the start screen.
    await page.waitFor("(() => { const g = document.getElementById('guideModal'); return g && !g.classList.contains('hidden'); })()", 10000, "first-run guide").catch(() => {});
    if (await page.isVisible("#guideModal")) {
      page.currentScreen = "guide";
      const guideShot = await page.screenshot("guide");
      results.screens.push({ viewport: vp.name, screen: "guide", status: "seen", shot: guideShot });
      await checkScreen(page, vp, "guide", results);
      const skipSel = await page.findControl(["guideSkip"], "SKIP");
      if (!skipSel) throw new Error("no SKIP button on first-run guide");
      await page.tap(skipSel, "guide skip");
      await page.waitHidden("#guideModal", "guide skip");
      await sleep(200);
    }

    // First-run difficulty picker: shown once on a fresh save, after the guide.
    await page.waitFor("(() => { const m = document.getElementById('difficultyModal'); return !m || !m.classList.contains('hidden'); })()", 10000, "difficulty picker").catch(() => {});
    if (await page.isVisible("#difficultyModal")) {
      page.currentScreen = "difficulty";
      const diffShot = await page.screenshot("difficulty");
      results.screens.push({ viewport: vp.name, screen: "difficulty", status: "seen", shot: diffShot });
      await checkScreen(page, vp, "difficulty", results);
      const normalSel = await page.findControl(["difficultyNormal"], "NORMAL");
      if (!normalSel) throw new Error("no NORMAL button on first-run difficulty picker");
      await page.tap(normalSel, "difficulty normal");
      await page.waitHidden("#difficultyModal", "difficulty pick");
      await sleep(200);
    }

    page.currentScreen = "start";
    if (!(await page.isVisible("#screen-start"))) throw new Error("start screen is not visible");
    let shot = await page.screenshot("start");
    results.screens.push({ viewport: vp.name, screen: "start", status: "seen", shot });
    await checkScreen(page, vp, "start", results);
    await checkTitleLayout(page, vp, results);

    // Garage: present on the garage build and later merges.
    page.currentScreen = "garage";
    const garageSel = await page.findControl(["garageBtn"], "GARAGE");
    if (garageSel) {
      await page.tap(garageSel, "GARAGE");
      await page.waitVisible("#screen-garage", "garage screen");
      await sleep(300);
      shot = await page.screenshot("garage");
      results.screens.push({ viewport: vp.name, screen: "garage", status: "seen", shot });
      await checkScreen(page, vp, "garage", results);

      // Wallet fit with 7-digit credits: reseed the save, reload so the HUD
      // reads it, reopen the garage and measure the heading against the wallet.
      const savedText = await page.evalValue(`localStorage.getItem("driftlot.save") || "{}"`);
      const raw = JSON.parse(savedText);
      raw.credits = 1004049;
      delete raw.integrity;
      raw.integrity = saveChecksum(raw);
      await page.evalValue(`(() => {
        localStorage.setItem("driftlot.save", ${JSON.stringify(JSON.stringify(raw))});
        return true;
      })()`);
      await page.send("Page.reload", {});
      await page.waitFor("document.readyState === 'complete' && window.__driftBooted === true", 25000, "game boot after wallet seed");
      await page.waitFor("(document.fonts ? document.fonts.status === 'loaded' : true)", 4000, "fonts after wallet seed").catch(() => {});
      await sleep(400);
      await page.tap(garageSel, "GARAGE (7-digit wallet)");
      await page.waitVisible("#screen-garage", "garage screen (7-digit wallet)");
      await sleep(350);
      const wallet = await page.evalValue(WALLET_JS);
      const walletShot = await page.screenshot("garage-wallet");
      const item = { viewport: vp.name, shot: walletShot, credits: "", lines: 0, sameRow: false, gapPx: null, walletRight: 0, vw: 0, ok: false };
      if (!wallet) {
        item.status = "missing heading or wallet";
        results.failures.push(`${vp.name}: garage wallet check found no heading or wallet`);
      } else {
        const verdict = judgeWallet(wallet);
        Object.assign(item, wallet, verdict);
        if (verdict.digits < 7) results.failures.push(`${vp.name}: garage wallet shows "${wallet.credits}" (needs 7 digits)`);
        if (wallet.lines !== 1) results.failures.push(`${vp.name}: garage heading wraps to ${wallet.lines} lines`);
        if (wallet.sameRow && wallet.gapPx < 2) results.failures.push(`${vp.name}: garage heading is ${wallet.gapPx} px from the wallet box (needs 2 px)`);
        if (wallet.walletRight > wallet.vw + 0.5) results.failures.push(`${vp.name}: garage wallet right edge ${wallet.walletRight} px is past the ${wallet.vw} px viewport`);
        if (wallet.scrollW > wallet.clientW + 1) results.failures.push(`${vp.name}: garage scrolls sideways with a 7-digit wallet (${wallet.scrollW} px in ${wallet.clientW} px)`);
      }
      results.walletChecks.push(item);
      results.screens.push({
        viewport: vp.name,
        screen: "garage wallet (7 digits)",
        status: item.ok
          ? `seen (${item.credits}, ${item.sameRow ? item.gapPx + " px clear" : "own row"})`
          : "FAIL",
        shot: walletShot
      });

      await checkGarageJumps(page, vp, garageSel, results);

      const second = await page.evalValue(`(() => {
        const chips = [...document.querySelectorAll("#carRail .car-chip")];
        return chips.length > 1 ? chips[1].getAttribute("data-car") : null;
      })()`);
      if (second) {
        const chipSel = `[data-car="${second}"]`;
        if (await page.isVisible(chipSel)) await page.tap(chipSel, "car chip");
        await sleep(150);
      }
      const closeSel = (await page.isVisible("#garageClose"))
        ? "#garageClose"
        : await page.findControl([], "✕");
      if (!closeSel) throw new Error("no close button on garage screen");
      await page.tap(closeSel, "garage close");
      await page.waitHidden("#screen-garage", "garage close");
      await sleep(180);
    } else {
      results.screens.push({
        viewport: vp.name,
        screen: "garage",
        status: "not present (no GARAGE control)",
        shot: null
      });
    }

    // Settings: present on the settings build and later merges.
    page.currentScreen = "start";
    page.currentScreen = "settings";
    const settingsSel = await page.findControl(["settingsBtn"], "SETTINGS");
    if (settingsSel) {
      await page.tap(settingsSel, "SETTINGS");
      await page.waitVisible("#screen-settings", "settings screen");
      await sleep(300);
      shot = await page.screenshot("settings");
      results.screens.push({ viewport: vp.name, screen: "settings", status: "seen", shot });
      await checkScreen(page, vp, "settings", results);
      const closeSel = (await page.isVisible("#settingsClose"))
        ? "#settingsClose"
        : await page.findControl([], "DONE");
      if (!closeSel) throw new Error("no close button on settings screen");
      await page.tap(closeSel, "settings close");
      await page.waitHidden("#screen-settings", "settings close");
      await sleep(180);
    } else {
      results.screens.push({
        viewport: vp.name,
        screen: "settings",
        status: "not present (no SETTINGS control)",
        shot: null
      });
    }

    // Short run: start, hold GAS with touch, take one screenshot.
    page.currentScreen = "run";
    const startSel = await page.findControl(["startBtn"], "START ENGINE") ||
      await page.findControl(["startBtn"], "START");
    if (!startSel) throw new Error("no START button on start screen");
    await page.tap(startSel, "START");
    await page.waitFor("document.getElementById('screen-start').classList.contains('hidden')", 6000, "run start");
    await sleep(350);
    if (await page.isVisible("#screen-modes")) {
      page.currentScreen = "modes";
      await sleep(220);
      shot = await page.screenshot("modes");
      const cardCount = await page.evalValue("document.querySelectorAll('#modeList .mode-card').length");
      results.screens.push({
        viewport: vp.name,
        screen: "modes",
        status: `seen (${cardCount} modes)`,
        shot
      });
      await checkScreen(page, vp, "modes", results);
      const modeSel = await page.evalValue(`(() => {
        const card = document.querySelector("#modeList .mode-card");
        if (!card) return null;
        card.setAttribute("data-qa-target", "mode");
        return '[data-qa-target="mode"]';
      })()`);
      if (!modeSel) throw new Error("no mode card on the mode screen");
      await page.tap(modeSel, "mode card");
      await page.waitVisible("#screen-tracks", "track screen after mode pick");
      await page.waitFor("(() => { const cards = document.querySelectorAll('#trackList .track-card'); return cards.length > 0 && !!document.querySelector('#trackList .track-card:not([disabled])'); })()", 15000, "track picker ready");
    }
    if (await page.isVisible("#screen-garage")) {
      if (!(await page.isVisible("#quickRaceBtn"))) throw new Error("no QUICK RACE button in the garage");
      await page.tap("#quickRaceBtn", "QUICK RACE");
      await page.waitFor("document.getElementById('screen-garage').classList.contains('hidden')", 6000, "quick race start");
    } else if (await page.isVisible("#screen-tracks")) {
      const trackSel = await page.evalValue(`(() => {
        const card = document.querySelector("#trackList .track-card:not([disabled])");
        if (!card) return null;
        card.setAttribute("data-qa-target", "track");
        return '[data-qa-target="track"]';
      })()`);
      if (!trackSel) throw new Error("no enabled track card on the track screen");
      await page.tap(trackSel, "track card");
      try {
        await page.waitFor("document.getElementById('screen-tracks').classList.contains('hidden')", 8000, "track picked");
      } catch (err) {
        const clicked = await page.evalValue(`(() => { const el = document.querySelector(${JSON.stringify(trackSel)}); if (!el) return false; el.click(); return true; })()`);
        if (!clicked) throw err;
        await page.waitFor("document.getElementById('screen-tracks').classList.contains('hidden')", 20000, "track picked after retry");
      }
    }
    // Slow software-rendered CI runners reach the run at 1-2 fps, so these two
    // waits are generous. The checks themselves are the same on every runner.
    await page.waitFor(`(() => {
      const el = document.querySelector(".tbtn.gas");
      if (!el) return false;
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && cs.display !== "none" && cs.visibility !== "hidden";
    })()`, 60000, "touch controls on the run screen");
    const gasSel = (await page.isVisible(".tbtn.gas"))
      ? ".tbtn.gas"
      : (await page.isVisible('[data-input="gas"]') ? '[data-input="gas"]' : null);
    if (!gasSel) throw new Error("GAS touch button is not visible on the run screen");
    await page.touchStart(gasSel);
    try {
      await page.waitFor(
        "Number((document.getElementById('speed') || {}).textContent) >= 15 && Number((document.getElementById('time') || {}).textContent) < 90",
        90000,
        "the car to move and the run clock to tick"
      );
      await sleep(250);
      const live = await page.evalValue(`(() => ({
        speed: Number((document.getElementById("speed") || {}).textContent) || 0,
        time: Number((document.getElementById("time") || {}).textContent) || 0,
        startHidden: document.getElementById("screen-start").classList.contains("hidden"),
        overHidden: document.getElementById("screen-over").classList.contains("hidden")
      }))()`);
      if (!live.startHidden) throw new Error("start screen is still visible during the run");
      results.runStats = live;
      shot = await page.screenshot("run");
      results.screens.push({
        viewport: vp.name,
        screen: "run",
        status: `seen (speed ${live.speed} km/h, time ${live.time} s)`,
        shot
      });
      await checkScreen(page, vp, "run", results);
      await sleep(500);
    } finally {
      await page.touchEnd().catch(() => {});
    }
  } finally {
    await cdp.closePage(page);
  }
}

export function phoneCheckPassed(results) {
  return results.errors.length === 0 &&
    results.small.length === 0 &&
    results.overflow.length === 0 &&
    results.failures.length === 0 &&
    results.titleLayout.length === results.viewports.length &&
    results.titleLayout.every((t) => t.ok);
}

function buildReport(results) {
  const passed = phoneCheckPassed(results);
  const lines = [];
  lines.push("# SLIDE CITY phone check", "");
  lines.push(`Result: **${passed ? "PASS" : "FAIL"}**`, "");
  const gitBit = results.branch
    ? ` (branch \`${results.branch}\`${results.commit ? `, commit ${results.commit}` : ""})`
    : "";
  lines.push(`- Target: \`${results.targetPath}\`${gitBit}`);
  lines.push(`- Built game: \`${results.bundleName}\` ${results.buildSize} bytes`);
  lines.push(`- Browser: ${results.chromeVersion}`);
  const viewports = results.viewports || VIEWPORTS;
  lines.push(`- Checked: ${results.startedAt}`);
  lines.push(`- Viewports: ${viewports.map((v) => `${v.width}×${v.height}`).join(", ")}`);
  lines.push("");

  lines.push("## Screens", "");
  lines.push("| Viewport | Screen | Status | Screenshot |");
  lines.push("|---|---|---|---|");
  for (const s of results.screens) {
    lines.push(`| ${s.viewport} | ${s.screen} | ${escapeCell(s.status)} | ${s.shot ? "`" + s.shot + "`" : "—"} |`);
  }
  if (!results.screens.length) lines.push("| — | — | no screen was reached | — |");
  lines.push("");

  lines.push("## Garage wallet with 7-digit credits", "");
  if (!results.walletChecks || !results.walletChecks.length) lines.push("The 7-digit garage wallet check did not run.");
  else {
    lines.push("| Viewport | Credits | Heading lines | Gap to wallet | Wallet right | Result | Screenshot |");
    lines.push("|---|---|---|---|---|---|---|");
    for (const w of results.walletChecks) {
      const gap = w.gapPx == null ? "own row" : w.gapPx + " px";
      const right = w.vw ? w.walletRight + " / " + w.vw + " px" : "\u2014";
      lines.push(`| ${w.viewport} | ${escapeCell(w.credits || "\u2014")} | ${w.lines || "\u2014"} | ${gap} | ${right} | ${w.ok ? "pass" : "**FAIL**"} | ${w.shot ? "`" + w.shot + "`" : "\u2014"} |`);
    }
  }
  lines.push("");

  lines.push("## Garage jump buttons (v62)", "");
  if (!results.garageJumps || !results.garageJumps.length) lines.push("The garage jump check did not run.");
  else {
    lines.push("On the first garage view both jump buttons must be visible 44 px targets. Each tap must scroll its card near the top and focus its heading, and reopening must reset scroll to the top.");
    lines.push("");
    lines.push("| Viewport | First view buttons | Upgrades card | Paint shop card | Reopen scroll | Result |");
    lines.push("|---|---|---|---|---|---|");
    for (const g of results.garageJumps) {
      const first = g.first && g.first.upBtn && g.first.paintBtn
        ? `y ${fmt(g.first.upBtn.top)} to ${fmt(g.first.paintBtn.bottom)} (${fmt(g.first.upBtn.w)}x${fmt(g.first.upBtn.h)}, ${fmt(g.first.paintBtn.w)}x${fmt(g.first.paintBtn.h)})`
        : "missing";
      const upTop = g.up && g.up.upgradeCard ? `y ${fmt(g.up.upgradeCard.top)}, focus ${g.up.active || "none"}` : "missing";
      const paintTop = g.paint && g.paint.paintCard ? `y ${fmt(g.paint.paintCard.top)}, focus ${g.paint.active || "none"}` : "missing";
      const reopen = g.reopen ? `y ${fmt(g.reopen.scrollTop)}` : "missing";
      lines.push(`| ${g.viewport} | ${first} | ${upTop} | ${paintTop} | ${reopen} | ${g.ok ? "pass" : "**FAIL**"} |`);
    }
    lines.push("");
    for (const g of results.garageJumps) {
      for (const p of g.problems) lines.push(`- **FAIL** ${g.viewport}: ${escapeCell(p)}`);
    }
    if (results.garageJumps.some((g) => g.problems.length)) lines.push("");
  }
  lines.push("");

  lines.push("## Title layout (B14)", "");
  lines.push("With a fresh save on the title screen: the install hint shows, the controls hint must not show with it or overlap it, and a forced achievement toast must stay hidden off the title kicker.");
  lines.push("");
  if (!results.titleLayout.length) lines.push("No title layout check ran.");
  else {
    lines.push("| Viewport | Kicker | Install hint | Controls hint | Hint overlap | Toast on title | Toast/kicker overlap | Result |");
    lines.push("|---|---|---|---|---|---|---|---|");
    for (const t of results.titleLayout) {
      lines.push(
        `| ${t.viewport} | ${boxText(t.kicker)} | ${boxText(t.install)} | ${boxText(t.controls)} | ` +
        `${t.installControlsOverlap ? "**yes**" : "no"} | ${boxText(t.toast)} | ` +
        `${t.toastKickerOverlap ? "**yes**" : "no"} | ${t.ok ? "pass" : "**FAIL**"} |`
      );
    }
    lines.push("");
    for (const t of results.titleLayout) {
      for (const p of t.problems) lines.push(`- **FAIL** ${t.viewport}: ${escapeCell(p)}`);
    }
    if (results.titleLayout.some((t) => t.problems.length)) lines.push("");
  }
  lines.push("");

  lines.push("## Errors", "");
  if (!results.errors.length) lines.push("No page errors.");
  else {
    for (const e of results.errors) {
      lines.push(`- **FAIL** ${e.where}: ${e.kind}: ${escapeCell(e.text)}`);
    }
  }
  lines.push("");

  lines.push("## Sideways scroll", "");
  if (!results.overflow.length) lines.push("No screen scrolls sideways.");
  else {
    for (const o of results.overflow) {
      const why = o.innerWidth > o.deviceWidth + 1
        ? `the page is ${o.innerWidth} px wide on a ${o.deviceWidth} px screen`
        : `document is ${o.scrollWidth} px wide in a ${o.innerWidth} px viewport`;
      lines.push(`- **FAIL** ${o.viewport}/${o.screen}: ${why} (scrollX ${o.scrollX}).`);
    }
  }
  lines.push("");

  lines.push("## Tap target sizes (min 44×44 px)", "");
  if (!results.small.length) lines.push("Every visible button is at least 44×44 px.");
  else {
    for (const s of results.small) {
      lines.push(`- **FAIL** ${s.viewport}/${s.screen}: ${s.label} (${s.ref}) is ${fmt(s.w)}×${fmt(s.h)} px.`);
    }
  }
  lines.push("");

  const screenOrder = ["guide", "difficulty", "start", "garage", "settings", "run"];
  const groups = new Map();
  for (const t of results.targets) {
    const key = t.screen + "\u0001" + t.ref;
    let group = groups.get(key);
    if (!group) {
      group = { screen: t.screen, control: t.label + " (" + t.ref + ")", sizes: {}, dims: [] };
      groups.set(key, group);
    }
    if (!group.sizes[t.viewport]) group.sizes[t.viewport] = `${fmt(t.w)}×${fmt(t.h)}`;
    group.dims.push(t.w, t.h);
  }
  if (groups.size) {
    const heads = viewports.map((v) => `${v.width}×${v.height}`);
    lines.push("| Screen | Control | " + heads.join(" | ") + " | Min | Result |");
    lines.push("|---|" + "---|".repeat(heads.length + 2));
    const rows = [...groups.values()].sort((a, b) => {
      const sa = screenOrder.indexOf(a.screen) - screenOrder.indexOf(b.screen);
      return sa !== 0 ? sa : a.control.localeCompare(b.control);
    });
    for (const g of rows) {
      const min = Math.min.apply(null, g.dims);
      const ok = min >= MIN_TAP - 0.01;
      const cells = viewports.map((v) => g.sizes[v.name] || "—");
      lines.push(
        `| ${g.screen} | ${escapeCell(g.control)} | ${cells.join(" | ")} | ` +
        `${fmt(min)} | ${ok ? "pass" : "**FAIL**"} |`
      );
    }
    lines.push("");
  }

  if (results.failures.length) {
    lines.push("## Failures", "");
    for (const f of results.failures) lines.push(`- ${escapeCell(f)}`);
    lines.push("");
  }
  if (results.notes.length) {
    lines.push("## Notes", "");
    for (const n of results.notes) lines.push(`- ${escapeCell(n)}`);
    lines.push("");
  }
  return lines.join("\n");
}

function builtBundle(root) {
  const html = readFileSync(join(root, "index.html"), "utf8");
  const match = /<script[^>]*type="module"[^>]*src="([^"]+\.js)"/i.exec(html) ||
    /<script[^>]*src="([^"]+\.js)"[^>]*type="module"/i.exec(html);
  if (match) return match[1];
  const swPath = join(root, "sw.js");
  if (existsSync(swPath)) {
    const cache = /const CACHE = "([^"]+)"/.exec(readFileSync(swPath, "utf8"));
    if (cache) return "game-" + cache[1].replace("driftlot-", "") + ".js";
  }
  return "game.js";
}

function escapeCell(text) {
  return String(text).replace(/\|/g, "\\|").replace(/\n/g, " ");
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(usage());
    return 0;
  }
  const target = resolveTarget(opts.target);
  const targetPath = resolve(target.path);
  const viewports = opts.viewport ? [parseViewport(opts.viewport)] : VIEWPORTS;
  if (!existsSync(join(targetPath, "index.html"))) {
    throw new Error("No index.html in target: " + targetPath);
  }
  const bundleName = builtBundle(targetPath);
  const gameFile = join(targetPath, bundleName);
  if (!existsSync(gameFile)) {
    throw new Error("No built " + bundleName + " in " + targetPath + ". Run bash build.sh there first.");
  }

  const branch = gitOut(targetPath, ["rev-parse", "--abbrev-ref", "HEAD"]);
  const commit = gitOut(targetPath, ["rev-parse", "--short", "HEAD"]);
  const label = target.own ? null : (branch && branch !== "HEAD" ? safeName(branch) : target.label);
  const outDir = opts.out
    ? resolve(opts.out)
    : (label ? join(SCRIPT_REPO, "live", "qa", label) : join(SCRIPT_REPO, "live", "qa"));
  mkdirSync(outDir, { recursive: true });

  const results = {
    targetPath,
    branch: branch && branch !== "HEAD" ? branch : null,
    commit: commit || null,
    outDir,
    url: "",
    startedAt: new Date().toISOString(),
    chromeVersion: "",
    bundleName,
    buildSize: statSync(gameFile).size,
    viewports,
    screens: [],
    targets: [],
    small: [],
    overflow: [],
    errors: [],
    errorKeys: new Set(),
    failures: [],
    titleLayout: [],
    notes: [],
    walletChecks: [],
    garageJumps: []
  };

  let server = null;
  let cdp = null;
  let exitCode = 0;
  try {
    const served = await startServer(targetPath);
    server = served.server;
    results.url = served.url;

    const chromePath = findChrome(opts.chrome);
    cdp = new CDP(chromePath);
    const info = await cdp.start();
    results.chromeVersion = info.product || "Chrome";
    if (info["User-Agent"]) results.chromeVersion += " (" + info["User-Agent"] + ")";

    for (const vp of viewports) {
      try {
        await runViewport(cdp, vp, results);
      } catch (err) {
        const where = `${vp.name}/run`;
        results.failures.push(`${vp.name}: ${err.message}`);
        addError(results, where, "check failed", err.message);
      }
    }
  } catch (err) {
    results.failures.push(err.message);
    addError(results, "setup", "check failed", err.message);
  } finally {
    if (cdp) await cdp.stop();
    if (server) await new Promise((done) => server.close(done));
    writeFileSync(join(outDir, "report.md"), buildReport(results));
  }

  const passed = phoneCheckPassed(results);
  console.log(`SLIDE CITY phone check: ${passed ? "PASS" : "FAIL"}`);
  console.log(`Target: ${targetPath}${results.branch ? " [" + results.branch + "]" : ""}`);
  console.log(`Report: ${join(outDir, "report.md")}`);
  if (!passed) {
    exitCode = 1;
    for (const e of results.errors) console.log(`FAIL error [${e.where}] ${e.kind}: ${e.text}`);
    for (const s of results.small) {
      console.log(`FAIL small button [${s.viewport}/${s.screen}] ${s.label} (${s.ref}): ${fmt(s.w)}x${fmt(s.h)} px`);
    }
    for (const o of results.overflow) {
      console.log(`FAIL sideways scroll [${o.viewport}/${o.screen}] page ${o.innerWidth}px on ${o.deviceWidth}px screen, scrollWidth ${o.scrollWidth}px, scrollX ${o.scrollX}`);
    }
    for (const f of results.failures) console.log(`FAIL flow: ${f}`);
    for (const t of results.titleLayout) {
      for (const p of t.problems) console.log(`FAIL title layout [${t.viewport}] ${p}`);
    }
  }
  return exitCode;
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isDirectRun) {
  main().then(
    (code) => { process.exitCode = code; },
    (err) => {
      console.error("SLIDE CITY phone check: FAIL");
      console.error("FAIL: " + (err && err.message ? err.message : String(err)));
      process.exitCode = 1;
    }
  );
}
