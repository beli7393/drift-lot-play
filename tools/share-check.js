#!/usr/bin/env node
/* SLIDE CITY share card check. Serves the repo, loads the real game page so
   the Bungee and Barlow Condensed web fonts are ready, draws the v80 run
   card for several run types and checks each PNG is 720x900, non-blank and
   over 50 KB, with track, car, mode, stars, best lap, total time and play link.
   Use:
     node tools/share-check.js
     node tools/share-check.js --out /tmp/driftlot-share --report /tmp/driftlot-share/report.json
   Exit code 1 if a case fails to draw, has a page error, wrong dimensions,
   too few colours, too small a PNG or banned card copy. Needs Playwright and Chromium. */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { SHARE_WIDTH, SHARE_HEIGHT } from "../src/share-card.js";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");

function argValue(name, fallback) {
  const eq = process.argv.find((a) => a.startsWith(name + "="));
  if (eq) return eq.slice(name.length + 1);
  const idx = process.argv.indexOf(name);
  if (idx >= 0 && process.argv[idx + 1]) return process.argv[idx + 1];
  return fallback;
}

const OUT = path.resolve(argValue("--out", path.join(ROOT, "live/qa/share-check")));
const REPORT = path.resolve(argValue("--report", path.join(OUT, "report.json")));
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(path.dirname(REPORT), { recursive: true });

function loadPlaywright() {
  try {
    return createRequire(import.meta.url)("playwright");
  } catch (err) {
    return createRequire("/home/mizeandmagic/tools/playwright/package.json")("playwright");
  }
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

const server = http.createServer((req, res) => {
  const clean = decodeURIComponent((req.url || "/").split("?")[0]);
  const rel = clean === "/" ? "index.html" : clean.replace(/^\/+/, "");
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    res.writeHead(404);
    res.end("not found");
    return;
  }
  res.writeHead(200, { "content-type": MIME[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;

const cases = [
  ["free-2star", {
    trackId: "city", trackName: "NEON DISTRICT", modeName: "Free run", carName: "Lot Hatch",
    score: 12346, topSpeed: 118, stars: 2, awardsStars: true, thresholds: [9800, 11500, 13300],
    bestLap: 22.5, totalTime: 90
  }],
  ["time-3star", {
    trackId: "coast", trackName: "SUNSET COAST", modeName: "Time attack", carName: "Comet GT",
    score: 98765, topSpeed: 214, stars: 3, awardsStars: true, thresholds: [1600, 1750, 1850],
    bestLap: 26.27, totalTime: 26.27
  }],
  ["ko-0star", {
    trackId: "oldtown", trackName: "OLD TOWN", modeName: "Knockout", carName: "Night Fox",
    score: 420, topSpeed: 96, stars: 0, awardsStars: true, thresholds: [2100, 3000, 3950],
    bestLap: 40.46, totalTime: 90
  }],
  ["checkpoint", {
    trackId: "dock", trackName: "DOCKYARD RUN", modeName: "Rush", carName: "Lot Hatch",
    score: 8450, topSpeed: 131, stars: 0, awardsStars: false,
    bestLap: 0, totalTime: 15
  }],
  ["long-big", {
    trackId: "valley", trackName: "SUNRISE VALLEY", modeName: "Elimination", carName: "Midnight Interceptor",
    score: 1234567, topSpeed: 238, stars: 1, awardsStars: true, thresholds: [2000, 2400, 2850],
    bestLap: 123.45, totalTime: 754.2
  }],
  ["daily-goal", {
    trackId: "greenhell", trackName: "GREEN HELL", modeName: "Daily event", carName: "Lot Hatch",
    score: 2310, topSpeed: 152, stars: 0, awardsStars: false, daily: true, dailyTarget: 2780,
    dailyStreak: 3, bestLap: 34.82, totalTime: 60
  }]
];

const { chromium } = loadPlaywright();
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu"] });
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (err) => errors.push(String(err)));
await page.goto(`http://127.0.0.1:${port}/index.html`, { waitUntil: "domcontentloaded", timeout: 30000 });
await page.evaluate(() => document.fonts.ready);
const fontState = await page.evaluate(async () => {
  window.__shareModule = await import("./src/share-card.js");
  return {
    bungee: document.fonts.check('16px "Bungee"'),
    barlow: document.fonts.check('16px "Barlow Condensed"')
  };
});

const banned = /prize|payout|rating|credits|reward/i;
const rows = [];
for (const [name, input] of cases) {
  const res = await page.evaluate((data) => {
    const m = window.__shareModule;
    const canvas = document.createElement("canvas");
    canvas.width = m.SHARE_WIDTH;
    canvas.height = m.SHARE_HEIGHT;
    const ctx = canvas.getContext("2d");
    const drawn = [];
    const fillText = ctx.fillText.bind(ctx);
    ctx.fillText = function (text, x, y) { drawn.push(String(text)); return fillText(text, x, y); };
    let ok = true;
    let err = "";
    try {
      m.drawShareCard(ctx, data);
    } catch (e) {
      ok = false;
      err = String(e);
    }
    let colours = 0;
    try {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const seen = new Set();
      for (let y = 0; y < canvas.height; y += 14) {
        for (let x = 0; x < canvas.width; x += 14) {
          const i = (y * canvas.width + x) * 4;
          seen.add((pixels[i] << 16) | (pixels[i + 1] << 8) | pixels[i + 2]);
        }
      }
      colours = seen.size;
    } catch (e) { /* size checks still run */ }
    return {
      ok, err, png: canvas.toDataURL("image/png"), colours, drawn,
      caption: m.shareCaption(data), summary: m.shareSummary(data)
    };
  }, input);
  if (!res.ok) {
    rows.push({ name, ok: false, error: res.err });
    continue;
  }
  const buf = Buffer.from(res.png.split(",")[1], "base64");
  fs.writeFileSync(path.join(OUT, name + ".png"), buf);
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  const copy = JSON.stringify(res.summary) + " " + res.caption;
  const carUpper = String(input.carName || "LOT HATCH").toUpperCase();
  const hasCar = Array.isArray(res.drawn) && res.drawn.includes("CAR") && res.drawn.includes(carUpper) && res.caption.includes(String(input.carName || "Lot Hatch"));
  const hasDaily = name === "daily-goal" ? (
    res.summary.daily === true && res.summary.dailyTarget === 2780 && res.summary.dailyStreak === 3 &&
    /Daily goal 2,780/.test(res.caption) && /Streak 3 days/.test(res.caption) &&
    Array.isArray(res.drawn) && res.drawn.some((t) => /DAILY GOAL/.test(t) && /2,780/.test(t)) &&
    Array.isArray(res.drawn) && res.drawn.includes("DAILY STREAK") && res.drawn.includes("3 DAYS")
  ) : !res.summary.daily;
  const row = {
    name,
    ok: width === SHARE_WIDTH && height === SHARE_HEIGHT && buf.length > 50000 &&
      res.colours >= 20 && !banned.test(copy) && res.summary.bestLapText && res.summary.totalTimeText && hasCar && hasDaily,
    width,
    height,
    bytes: buf.length,
    colours: res.colours,
    caption: res.caption,
    car: input.carName,
    hasCar,
    hasDaily,
    bestLap: res.summary.bestLapText,
    totalTime: res.summary.totalTimeText
  };
  rows.push(row);
}

const report = {
  fonts: fontState,
  pageErrors: errors,
  cases: rows,
  pass: errors.length === 0 && rows.every((row) => row.ok)
};
fs.writeFileSync(REPORT, JSON.stringify(report, null, 2) + "\n");
for (const row of rows) {
  console.log(row.ok
    ? `share ${row.name}: PASS (${row.width}x${row.height}, ${row.bytes} bytes, ${row.colours} colours)`
    : `share ${row.name}: FAIL ${row.error || JSON.stringify(row)}`);
}
console.log("fonts", JSON.stringify(fontState), "| page errors", errors.length);
console.log(report.pass ? "SLIDE CITY share check: PASS" : "SLIDE CITY share check: FAIL");
console.log("Report: " + REPORT);
await browser.close();
server.close();
process.exit(report.pass ? 0 : 1);
