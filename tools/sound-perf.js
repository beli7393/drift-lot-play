#!/usr/bin/env node
/* SLIDE CITY — sound on against sound off performance check.
   Runs the same 5 minute 390x844 Low soak twice in real Chromium, once with
   sound on and once with sound off, and compares frame rate, JS heap and the
   measured audio update cost per frame. No audio files are downloaded.

   Usage:
     node tools/sound-perf.js [--minutes 5] [--sample 10] [--local]
       [--dir /tmp/driftlot-sound-perf] [--out FILE.json]
   Default runs the local built repo; pass --live to use the live play site.
   Exit code 1 on a failed soak or if the sound-on audio cost is 1 ms/frame or more. */
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { argValue } from "./ui-check-helpers.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const MINUTES = Math.max(0.2, Number(argValue("--minutes", "5")) || 5);
const SAMPLE = Math.max(5, Number(argValue("--sample", "10")) || 10);
const DIR = resolve(argValue("--dir", "/tmp/driftlot-sound-perf"));
const OUT = argValue("--out", null);
const LIVE = process.argv.includes("--live");

function round(n, d) {
  const k = 10 ** d;
  return Math.round(n * k) / k;
}

function runSoak(sound) {
  const out = join(DIR, "soak-sound-" + sound + ".json");
  const args = ["tools/soak.js", "--minutes", String(MINUTES), "--sample", String(SAMPLE), "--sound", sound, "--out", out];
  if (!LIVE) args.push("--local");
  console.log("sound-perf: soak sound " + sound + " for " + MINUTES + " min");
  const run = spawnSync(process.execPath, args, { cwd: ROOT, stdio: "inherit" });
  if (run.status !== 0) throw new Error("soak sound " + sound + " failed with exit " + run.status);
  const report = JSON.parse(readFileSync(out, "utf8"));
  const samples = (report.samples || []).filter((s) => s && typeof s.fps === "number");
  const fpsList = samples.map((s) => s.fps).filter((n) => Number.isFinite(n));
  const heapList = samples.map((s) => s.heapMB).filter((n) => Number.isFinite(n));
  const cpuAvg = samples.map((s) => s.audioCpuAvgMs).filter((n) => Number.isFinite(n));
  const cpuMax = samples.map((s) => s.audioCpuMaxMs).filter((n) => Number.isFinite(n));
  const fpsMean = fpsList.length ? fpsList.reduce((a, b) => a + b, 0) / fpsList.length : null;
  const heapStart = report.start ? report.start.heapMB : (heapList[0] ?? null);
  const heapEnd = report.end ? report.end.heapMB : (heapList[heapList.length - 1] ?? null);
  const heapPeak = heapList.length ? Math.max(...heapList) : null;
  return {
    sound,
    ok: report.ok === true,
    durationSec: report.durationSec,
    runs: report.runs,
    completedRuns: report.completedRuns,
    quitRuns: report.quitRuns,
    pageErrors: (report.pageErrors || []).length,
    faults: report.faults || [],
    fpsMean: fpsMean == null ? null : round(fpsMean, 1),
    fpsMin: fpsList.length ? round(Math.min(...fpsList), 1) : null,
    fpsMax: fpsList.length ? round(Math.max(...fpsList), 1) : null,
    p95MsMax: samples.map((s) => s.p95Ms).filter(Number.isFinite).length
      ? round(Math.max(...samples.map((s) => s.p95Ms).filter(Number.isFinite)), 2) : null,
    heapStartMB: heapStart == null ? null : round(heapStart, 2),
    heapEndMB: heapEnd == null ? null : round(heapEnd, 2),
    heapPeakMB: heapPeak == null ? null : round(heapPeak, 2),
    audioContextsMax: samples.length ? Math.max(...samples.map((s) => s.audioContexts || 0)) : 0,
    audioBuilds: samples.map((s) => s.audioBuilds).filter(Number.isFinite).length
      ? Math.max(...samples.map((s) => s.audioBuilds).filter(Number.isFinite)) : 0,
    audioCpuAvgMs: cpuAvg.length ? round(cpuAvg[cpuAvg.length - 1], 4) : null,
    audioCpuMaxMs: cpuMax.length ? round(Math.max(...cpuMax), 4) : null,
    samples: samples.length,
    reportPath: out
  };
}

function main() {
  mkdirSync(DIR, { recursive: true });
  const on = runSoak("on");
  const off = runSoak("off");
  const costOk = on.audioCpuAvgMs != null && on.audioCpuAvgMs < 1;
  const report = {
    date: new Date().toISOString(),
    minutes: MINUTES,
    sampleSec: SAMPLE,
    viewport: "390x844",
    quality: "low",
    url: LIVE ? "https://beli7393.github.io/drift-lot-play/" : "local built repo",
    ok: on.ok && off.ok && costOk,
    audioCostUnder1ms: costOk,
    soundOn: on,
    soundOff: off,
    delta: {
      fps: on.fpsMean != null && off.fpsMean != null ? round(on.fpsMean - off.fpsMean, 1) : null,
      heapEndMB: on.heapEndMB != null && off.heapEndMB != null ? round(on.heapEndMB - off.heapEndMB, 2) : null,
      heapPeakMB: on.heapPeakMB != null && off.heapPeakMB != null ? round(on.heapPeakMB - off.heapPeakMB, 2) : null
    }
  };
  if (OUT) {
    mkdirSync(dirname(resolve(OUT)), { recursive: true });
    writeFileSync(resolve(OUT), JSON.stringify(report, null, 2) + "\n");
    console.log("sound-perf report: " + resolve(OUT));
  }
  console.log("");
  console.log("Sound   FPS mean   FPS min   p95 max   heap start/end/peak          audio CPU avg/max   ctx/builds");
  for (const row of [on, off]) {
    console.log(
      row.sound.padEnd(7) + " " +
      String(row.fpsMean == null ? "--" : row.fpsMean).padStart(8) + "   " +
      String(row.fpsMin == null ? "--" : row.fpsMin).padStart(7) + "   " +
      String(row.p95MsMax == null ? "--" : row.p95MsMax).padStart(6) + "ms  " +
      (row.heapStartMB + " / " + row.heapEndMB + " / " + row.heapPeakMB + " MB").padEnd(27) + "  " +
      ((row.audioCpuAvgMs == null ? "--" : row.audioCpuAvgMs) + " / " + (row.audioCpuMaxMs == null ? "--" : row.audioCpuMaxMs) + " ms").padEnd(18) + " " +
      row.audioContextsMax + "/" + row.audioBuilds
    );
  }
  console.log("");
  console.log("sound-perf " + (report.ok ? "PASS" : "FAIL") + ": sound on " + on.fpsMean + " fps vs sound off " +
    off.fpsMean + " fps, heap end " + on.heapEndMB + " vs " + off.heapEndMB + " MB, audio update " +
    on.audioCpuAvgMs + " ms/frame average, " + on.audioCpuMaxMs + " ms max");
  if (!report.ok) process.exit(1);
}

try {
  main();
} catch (err) {
  console.error("sound-perf FAIL: " + (err && err.stack ? err.stack : err));
  process.exit(1);
}
