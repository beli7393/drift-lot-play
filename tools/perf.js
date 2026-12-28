/* SLIDE CITY — headless performance measurement.
   Runs the real world, cars and physics in headless Chrome (software WebGL)
   at a phone-sized canvas. For every track and preset (High and Low) it
   reports, in the chase camera view:
     draw calls, triangles, points, material changes, shader programs,
     textures on the GPU, texture memory, render pixels, shadow settings,
     frame time and frames per second over a fixed-length driving run:
     average FPS, mean frame time, worst frame time and worst-frame FPS.

   Usage:
     node tools/perf.js [--out report.md] [--baseline before.json] [--json out.json]
       [--tracks city,greenhell,...] [--qualities high,low] [--frames 24]
       [--viewport 390x844] [--dpr 1.5] [--chrome PATH] [--modes 1]
       [--adaptive 0] [--levels 0]
   Needs Chrome, Chromium or the Playwright Chromium headless shell.
   No install, no network. */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { spawn, spawnSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME_CANDIDATES = [
  "google-chrome",
  "google-chrome-stable",
  "chromium",
  "chromium-browser"
];

const HARNESS = `<!doctype html>
<html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000}canvas{display:block}</style></head>
<body><pre id="out">pending</pre><canvas id="scene"></canvas>
<script>window.addEventListener("error",function(e){document.getElementById("out").textContent="ERR "+e.message+" "+e.filename+":"+e.lineno;});window.addEventListener("unhandledrejection",function(e){document.getElementById("out").textContent="REJ "+(e.reason&&e.reason.stack||e.reason);});</script>
<script type="module">
import * as THREE from "/vendor/three.module.js";
import { createWorld } from "/src/world.js";
import { createCarView, createGhostView, createFieldView } from "/src/car.js";
import { createModeState } from "/src/modes.js";
import { createCar, createRun, step } from "/src/physics.js";
import { TRACKS, trackConfig } from "/src/tracks.js";
import { effectiveConfig } from "/src/garage.js";
import { freshSave } from "/src/save.js";
import { createDriver } from "/tools/sim.js";

const CFG = __PERF_CONFIG__;

function median(list) {
  const a = list.slice().sort((x, y) => x - y);
  return a[Math.floor(a.length / 2)];
}

function round(n, d) {
  const k = Math.pow(10, d == null ? 2 : d);
  return Math.round(n * k) / k;
}

const canvas = document.getElementById("scene");
const world = createWorld(canvas);
const view = createCarView(world.scene);
view.setCamera(world.camera);
const renderer = world.renderer;
const scene = world.scene;
const camera = world.camera;
const gl = renderer.getContext();
const syncPixel = new Uint8Array(4);
function gpuSync() {
  gl.finish();
  gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, syncPixel);
}

function sceneStats() {
  scene.updateMatrixWorld(true);
  camera.updateMatrixWorld(true);
  const frustum = new THREE.Frustum().setFromProjectionMatrix(
    new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
  );
  const point = new THREE.Vector3();
  let lastMat = null;
  let materialChanges = 0;
  let draws = 0;
  let tris = 0;
  const textures = new Map();
  function addTex(tex) {
    if (!tex || textures.has(tex.uuid)) return;
    const img = tex.image || {};
    const w = img.width || 0;
    const h = img.height || 0;
    textures.set(tex.uuid, { w, h, bytes: w * h * 4 });
  }
  scene.traverseVisible(function (obj) {
    const isDraw = obj.isMesh || obj.isPoints || obj.isLine || obj.isSprite;
    if (!isDraw) return;
    if (obj.isSprite) {
      obj.getWorldPosition(point);
      if (!frustum.containsPoint(point)) return;
    } else if (obj.frustumCulled !== false) {
      if (!frustum.intersectsObject(obj)) return;
    }
    draws += 1;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (let i = 0; i < mats.length; i += 1) {
      const m = mats[i];
      if (!m) continue;
      if (m.uuid !== lastMat) { materialChanges += 1; lastMat = m.uuid; }
      addTex(m.map);
      addTex(m.emissiveMap);
    }
    if (obj.isMesh && obj.geometry) {
      const g = obj.geometry;
      let count = g.index ? g.index.count : (g.attributes.position ? g.attributes.position.count : 0);
      if (obj.isInstancedMesh) count *= obj.count;
      tris += count / 3;
    }
  });
  let texBytes = 0;
  let maxEdge = 0;
  textures.forEach(function (t) {
    texBytes += t.bytes;
    maxEdge = Math.max(maxEdge, t.w, t.h);
  });
  return {
    visibleDraws: draws,
    visibleTriangles: Math.round(tris),
    materialChanges,
    textureCount: textures.size,
    textureMb: round(texBytes / (1024 * 1024), 2),
    maxTextureEdge: maxEdge
  };
}

function measure() {
  renderer.info.reset();
  world.render();
  gpuSync();
  const s = sceneStats();
  const info = renderer.info;
  const size = renderer.getSize(new THREE.Vector2());
  const prof = world.profile();
  return {
    calls: info.render.calls,
    triangles: info.render.triangles,
    points: info.render.points,
    lines: info.render.lines,
    programs: info.programs ? info.programs.length : 0,
    geometries: info.memory.geometries,
    gpuTextures: info.memory.textures,
    materialChanges: s.materialChanges,
    textureCount: s.textureCount,
    textureMb: s.textureMb,
    maxTextureEdge: s.maxTextureEdge,
    pixelRatio: round(renderer.getPixelRatio(), 2),
    renderWidth: Math.round(size.x * renderer.getPixelRatio()),
    renderHeight: Math.round(size.y * renderer.getPixelRatio()),
    shadows: prof.shadows
  };
}

const save = freshSave();
const carId = save.selected;
const out = {
  viewport: { width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio },
  config: CFG,
  scenes: [],
  levels: [],
  modes: []
};

function runScene(track, quality) {
  world.setTrack(track);
  world.setQuality(quality);
  world.setEffectsLevel(quality === "low" ? 2 : 0);
  world.setAdaptiveLevel(CFG.adaptive || 0);
  const cfg = effectiveConfig(trackConfig(track), save, carId);
  const car = createCar();
  car.x = track.start.x;
  car.z = track.start.z;
  car.heading = track.start.heading;
  const run = createRun(cfg);
  const driver = createDriver(track);

  for (let i = 0; i < 90; i += 1) {
    world.follow(car, 1 / 60, true, { nitro: false, throttle: 0 });
    view.setPose(car, 0);
    view.update(1 / 60, car, { feel: false, braking: false, throttle: 0, nitro: false });
  }
  /* Compile shaders and upload textures before timing starts. */
  world.render();
  gpuSync();
  world.render();
  gpuSync();
  const stats = measure();

  const times = [];
  const logic = [];
  for (let f = 0; f < CFG.frames; f += 1) {
    const t0 = performance.now();
    const input = driver(car, cfg);
    step(car, run, input, 1 / 120, cfg);
    step(car, run, input, 1 / 120, cfg);
    world.follow(car, 1 / 60, true, { nitro: false, throttle: input.throttle });
    view.setPose(car, 0);
    view.update(1 / 60, car, { feel: true, braking: input.brake > 0, throttle: input.throttle, nitro: false });
    const tLogic = performance.now();
    world.render();
    gpuSync();
    const t1 = performance.now();
    times.push(t1 - t0);
    logic.push(tLogic - t0);
  }
  const total = times.reduce(function (a, b) { return a + b; }, 0);
  const mean = total / times.length;
  let worst = 0;
  for (let i = 0; i < times.length; i += 1) if (times[i] > worst) worst = times[i];
  const logicMean = logic.reduce(function (a, b) { return a + b; }, 0) / logic.length;
  return {
    id: track.id,
    name: track.name,
    quality,
    frames: CFG.frames,
    avgFps: round(CFG.frames * 1000 / total, 2),
    meanMs: round(mean, 2),
    worstMs: round(worst, 2),
    worstFps: round(1000 / worst, 2),
    logicMeanMs: round(logicMean, 3),
    renderMeanMs: round(mean - logicMean, 2),
    calls: stats.calls,
    triangles: stats.triangles,
    points: stats.points,
    materialChanges: stats.materialChanges,
    programs: stats.programs,
    gpuTextures: stats.gpuTextures,
    textureCount: stats.textureCount,
    textureMb: stats.textureMb,
    maxTextureEdge: stats.maxTextureEdge,
    pixelRatio: stats.pixelRatio,
    renderWidth: stats.renderWidth,
    renderHeight: stats.renderHeight,
    shadows: stats.shadows
  };
}

const wantedTracks = CFG.tracks && CFG.tracks.length ? CFG.tracks : null;
for (let ti = 0; ti < TRACKS.length; ti += 1) {
  const track = TRACKS[ti];
  if (wantedTracks && wantedTracks.indexOf(track.id) === -1) continue;
  for (let qi = 0; qi < CFG.qualities.length; qi += 1) {
    out.scenes.push(runScene(track, CFG.qualities[qi]));
  }
  if (CFG.levels && track.id === (wantedTracks ? wantedTracks[0] : "city")) {
    for (let level = 0; level <= 3; level += 1) {
      world.setEffectsLevel(level);
      const m = measure();
      out.levels.push({ level, calls: m.calls, triangles: m.triangles, programs: m.programs, pixelRatio: m.pixelRatio, renderWidth: m.renderWidth, renderHeight: m.renderHeight, textureCount: m.textureCount, textureMb: m.textureMb });
    }
    world.setEffectsLevel(2);
    world.setQuality("low");
    const low = measure();
    out.levels.push({ level: "low", calls: low.calls, triangles: low.triangles, programs: low.programs, pixelRatio: low.pixelRatio, renderWidth: low.renderWidth, renderHeight: low.renderHeight, textureCount: low.textureCount, textureMb: low.textureMb });
    world.setQuality("high");
    world.setEffectsLevel(0);
  }
}

/* Mode views: Knockout rivals, Rush traffic and best-lap ghost. */
if (CFG.modes) {
  const ghost = createGhostView(scene);
  ghost.hide();
  const field = createFieldView(scene, 24);
  field.hide();
  function setupModeView(track) {
    world.setTrack(track);
    world.setQuality("high");
    world.setEffectsLevel(0);
    const car = createCar();
    car.x = track.start.x;
    car.z = track.start.z;
    car.heading = track.start.heading;
    for (let i = 0; i < 90; i += 1) {
      world.follow(car, 1 / 60, true, { nitro: false, throttle: 0 });
      view.setPose(car, 0);
      view.update(1 / 60, car, { feel: false, braking: false, throttle: 0, nitro: false });
    }
    world.render();
    gpuSync();
    return car;
  }
  function modeRow(id, trackId, kind) {
    const track = TRACKS.find(function (t) { return t.id === trackId; });
    const car = setupModeView(track);
    ghost.hide();
    field.hide();
    let cars = 0;
    if (kind === "ghost") {
      ghost.setPose(track.start.x, track.start.z, track.start.heading, true);
    } else {
      const cfg = effectiveConfig(trackConfig(track), save, carId);
      const state = createModeState(kind, track, cfg);
      let list;
      if (kind === "knockout") {
        list = state.knockout.entrants.filter(function (e) { return !e.isPlayer && e.active; });
      } else {
        list = state.rush.traffic;
      }
      cars = list.length;
      field.setCars(list.map(function (e) { return { x: e.x, z: e.z, heading: e.heading, color: e.color }; }));
    }
    const m = measure();
    const row = {
      id, track: trackId, kind, cars,
      calls: m.calls, triangles: m.triangles, points: m.points,
      materialChanges: m.materialChanges, programs: m.programs,
      pixelRatio: m.pixelRatio, renderWidth: m.renderWidth, renderHeight: m.renderHeight,
      textureCount: m.textureCount, textureMb: m.textureMb
    };
    ghost.hide();
    field.hide();
    return row;
  }
  out.modes.push(modeRow("knockout-city", "city", "knockout"));
  out.modes.push(modeRow("knockout-motorway", "motorway", "knockout"));
  out.modes.push(modeRow("rush-city", "city", "rush"));
  out.modes.push(modeRow("rush-motorway", "motorway", "rush"));
  out.modes.push(modeRow("ghost-city", "city", "ghost"));
}

document.getElementById("out").textContent = JSON.stringify(out);
</script></body></html>`;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json"
};

function startServer(harnessHtml) {
  const server = http.createServer(function (req, res) {
    const url = new URL(req.url, "http://127.0.0.1");
    if (url.pathname === "/__perf.html") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(harnessHtml);
      return;
    }
    const rel = decodeURIComponent(url.pathname).replace(/^\/+/, "");
    const file = path.resolve(ROOT, rel);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.writeHead(404);
      res.end("not found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(function (resolve) {
    server.listen(0, "127.0.0.1", function () { resolve({ server, port: server.address().port }); });
  });
}

function findChrome(explicit) {
  if (explicit && fs.existsSync(explicit)) return explicit;
  if (process.env.CHROME_BIN && fs.existsSync(process.env.CHROME_BIN)) return process.env.CHROME_BIN;
  for (const name of CHROME_CANDIDATES) {
    const r = spawnSync("which", [name], { encoding: "utf8" });
    if (r.status === 0 && r.stdout.trim()) return r.stdout.trim();
  }
  const roots = [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    path.join(os.homedir(), ".cache", "ms-playwright"),
    "/root/.cache/ms-playwright"
  ].filter(Boolean);
  for (const root of roots) {
    if (!fs.existsSync(root)) continue;
    let dirs = [];
    try { dirs = fs.readdirSync(root); } catch (err) { dirs = []; }
    const ordered = dirs.slice().sort(function (a, b) {
      const ah = /headless_shell/.test(a) ? 0 : 1;
      const bh = /headless_shell/.test(b) ? 0 : 1;
      return ah - bh;
    });
    for (const dir of ordered) {
      if (/^chromium_headless_shell-/.test(dir)) {
        const bin = path.join(root, dir, "chrome-headless-shell-linux64", "chrome-headless-shell");
        if (fs.existsSync(bin)) return bin;
      }
      if (/^chromium-/.test(dir)) {
        const bin = path.join(root, dir, "chrome-linux64", "chrome");
        if (fs.existsSync(bin)) return bin;
      }
    }
  }
  return null;
}

function runChrome(chrome, url, cfg, timeoutMs) {
  return new Promise(function (resolve, reject) {
    const args = [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu-sandbox",
      "--enable-unsafe-swiftshader",
      "--use-gl=angle",
      "--use-angle=swiftshader",
      "--hide-scrollbars",
      "--window-size=" + cfg.viewport,
      "--force-device-scale-factor=" + cfg.dpr,
      "--dump-dom",
      url
    ];
    if (/headless-shell/.test(path.basename(chrome))) args[0] = "--headless";
    const child = spawn(chrome, args, { stdio: ["ignore", "pipe", "pipe"] });
    let html = "";
    let errText = "";
    const timer = setTimeout(function () {
      child.kill("SIGKILL");
      reject(new Error("headless Chrome timed out after " + Math.round(timeoutMs / 1000) + " s"));
    }, timeoutMs);
    child.stdout.on("data", function (chunk) { html += chunk.toString("utf8"); });
    child.stderr.on("data", function (chunk) { errText += chunk.toString("utf8"); });
    child.on("error", function (err) { clearTimeout(timer); reject(err); });
    child.on("close", function () {
      clearTimeout(timer);
      const m = html.match(/<pre id="out">([\s\S]*?)<\/pre>/);
      if (!m) {
        reject(new Error("No measurement output from headless Chrome.\n" + html.slice(0, 500) + "\n" + errText.slice(0, 800)));
        return;
      }
      try {
        resolve(JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")));
      } catch (err) {
        reject(new Error("Bad measurement JSON: " + m[1].slice(0, 500)));
      }
    });
  });
}

function fmt(n, d) {
  return Number(n).toFixed(d == null ? 2 : d);
}

function sceneTable(scenes, before) {
  const lines = [];
  lines.push("| Track | Preset | Avg FPS | Mean ms | Worst frame ms | Worst FPS | Draw calls | Triangles | Programs | Textures MB | Render px |");
  lines.push("|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|");
  for (const s of scenes) {
    const b = before ? before.scenes.find(function (x) { return x.id === s.id && x.quality === s.quality; }) : null;
    const before_ = b ? b.avgFps + " -> " : "";
    lines.push("| " + s.id + " | " + s.quality + " | " + before_ + s.avgFps +
      " | " + (b ? fmt(b.meanMs) + " -> " : "") + fmt(s.meanMs) +
      " | " + (b ? fmt(b.worstMs) + " -> " : "") + fmt(s.worstMs) +
      " | " + (b ? b.worstFps + " -> " : "") + s.worstFps +
      " | " + (b ? b.calls + " -> " : "") + s.calls +
      " | " + (b ? b.triangles.toLocaleString("en-US") + " -> " : "") + s.triangles.toLocaleString("en-US") +
      " | " + (b ? b.programs + " -> " : "") + s.programs +
      " | " + (b ? fmt(b.textureMb) + " -> " : "") + fmt(s.textureMb) +
      " | " + (b ? b.renderWidth + "x" + b.renderHeight + " -> " : "") + s.renderWidth + "x" + s.renderHeight + " @" + s.pixelRatio + " |");
  }
  return lines;
}

export function buildReport(after, before) {
  const lines = [];
  lines.push("# SLIDE CITY — performance report, 2026-12-27");
  lines.push("");
  lines.push("Tool: `node tools/perf.js` (headless Chrome / Chromium, software WebGL via SwiftShader).");
  lines.push("Canvas: " + after.viewport.width + "x" + after.viewport.height +
    " CSS px at device pixel ratio " + after.viewport.dpr + ", chase camera view.");
  lines.push("Each scene runs a fixed-length drive of " + (after.scenes[0] ? after.scenes[0].frames : 0) +
    " frames with the scripted driver; frame time includes game logic, chase camera, car update, scene render, bloom, shadows and a GPU finish.");
  lines.push("");
  lines.push("Software WebGL is far slower than a phone GPU, so use these numbers to compare scenes and before/after cost, not as real device FPS.");
  lines.push("");
  lines.push("## Scenes (before -> after where a baseline is given)");
  lines.push("");
  lines.push(...sceneTable(after.scenes, before));
  lines.push("");
  if (after.levels && after.levels.length) {
    lines.push("## Effect levels (first profiled track)");
    lines.push("");
    lines.push("| Level | Draw calls | Triangles | Programs | Pixel ratio (render px) | GPU textures / MB |");
    lines.push("|---|---:|---:|---:|---|---|");
    for (const l of after.levels) {
      lines.push("| " + l.level + " | " + l.calls + " | " + l.triangles.toLocaleString("en-US") + " | " +
        l.programs + " | " + l.pixelRatio + " (" + l.renderWidth + "x" + l.renderHeight + ") | " +
        l.textureCount + " / " + l.textureMb.toFixed(2) + " |");
    }
    lines.push("");
  }
  if (after.modes && after.modes.length) {
    lines.push("## Mode views (Knockout, Rush, best-lap ghost)");
    lines.push("");
    lines.push("| View | Track | Field cars | Draw calls | Triangles |");
    lines.push("|---|---|---:|---:|---:|");
    for (const m of after.modes) {
      lines.push("| " + m.id + " | " + m.track + " | " + (m.kind === "ghost" ? "ghost" : m.cars) + " | " +
        m.calls + " | " + m.triangles.toLocaleString("en-US") + " |");
    }
    lines.push("");
  }
  return lines.join("\n");
}

async function main() {
  const args = process.argv.slice(2);
  function arg(name) {
    const i = args.indexOf(name);
    return i >= 0 && i + 1 < args.length ? args[i + 1] : null;
  }
  const tracks = (arg("--tracks") || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
  const qualities = (arg("--qualities") || "high,low").split(",").map(function (s) { return s.trim(); })
    .filter(function (q) { return q === "high" || q === "low"; });
  const frames = Math.max(1, Math.min(600, Number(arg("--frames") || 24) || 24));
  const viewport = arg("--viewport") || "390x844";
  const dpr = arg("--dpr") || "1.5";
  const modes = arg("--modes") !== "0";
  const levels = arg("--levels") !== "0";
  const timeoutSec = Math.max(30, Number(arg("--timeout") || 280) || 280);
  const adaptive = Math.max(0, Math.min(4, Math.round(Number(arg("--adaptive") || 0) || 0)));
  const cfg = { tracks, qualities: qualities.length ? qualities : ["high", "low"], frames, viewport, dpr, modes, levels, adaptive };
  const harnessHtml = HARNESS.replace("__PERF_CONFIG__", JSON.stringify(cfg));
  const chrome = findChrome(arg("--chrome"));
  if (!chrome) {
    console.error("No Chrome, Chromium or Playwright Chromium headless shell found. Install google-chrome or set CHROME_BIN.");
    process.exit(1);
  }
  const { server, port } = await startServer(harnessHtml);
  let data;
  try {
    data = await runChrome(chrome, "http://127.0.0.1:" + port + "/__perf.html", cfg, timeoutSec * 1000);
  } finally {
    server.close();
  }
  const jsonOut = arg("--json");
  if (jsonOut) {
    const jp = path.resolve(ROOT, jsonOut);
    fs.mkdirSync(path.dirname(jp), { recursive: true });
    fs.writeFileSync(jp, JSON.stringify(data, null, 2));
  }
  const baselinePath = arg("--baseline");
  let before = null;
  if (baselinePath) {
    const p = path.resolve(ROOT, baselinePath);
    if (fs.existsSync(p)) before = JSON.parse(fs.readFileSync(p, "utf8"));
  }
  const report = buildReport(data, before);
  const outPath = arg("--out");
  if (outPath) {
    const p = path.resolve(ROOT, outPath);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, report + "\n");
    console.log("wrote " + outPath);
  } else {
    console.log(report);
  }
  if (process.env.PERF_VERBOSE) console.log(JSON.stringify(data, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(function (err) { console.error(err); process.exit(1); });
}
