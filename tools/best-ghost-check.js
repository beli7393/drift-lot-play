#!/usr/bin/env node
/* SLIDE CITY v99 ghost check. Records a run that follows the real track centre
   line, saves it, then reloads the text from storage and replays it. Every
   sample must land on the recorded place and heading, the trace must stay
   small and capped, and a second track must match its own recorded line too.
   Pure Node, no browser, no network. Exit code 1 on any failed check. */
import { trackById, nearestOnTrack } from "../src/tracksCore.js";
import {
  BEST_RUN_RATE,
  BEST_RUN_SAMPLES,
  MAX_BEST_RUN_BYTES,
  bestRunKey,
  createBestRunRecorder,
  recordBestRun,
  loadBestRun,
  createBestRunPlayback
} from "../src/best-run.js";

const HZ = BEST_RUN_RATE;
const checks = [];
let failed = 0;

function check(name, ok, detail) {
  checks.push({ name, ok: !!ok, detail: detail || "" });
  if (!ok) failed += 1;
}

function memoryStorage() {
  const map = new Map();
  return {
    getItem(key) { return map.has(key) ? map.get(key) : null; },
    setItem(key, value) { map.set(key, String(value)); },
    removeItem(key) { map.delete(key); }
  };
}

function mod(a, n) {
  return ((a % n) + n) % n;
}

/* Poses along the track centre line at constant speed, heading along the road. */
function linePoses(track, speed, seconds) {
  const samples = track.samples;
  const n = samples.length;
  const len = track.length;
  const startS = samples[track.startIndex].s;
  const out = [];
  for (let i = 0; i < seconds * HZ; i += 1) {
    const s = mod(startS + speed * (i / HZ), len);
    let idx = 0;
    for (let k = 0; k < n; k += 1) {
      if (samples[k].s <= s) idx = k;
      else break;
    }
    const a = samples[idx];
    const b = samples[(idx + 1) % n];
    const span = b.s > a.s ? b.s - a.s : len - a.s + b.s;
    const k = span > 0 ? Math.min(1, Math.max(0, (s - a.s) / span)) : 0;
    out.push({
      x: a.x + (b.x - a.x) * k,
      z: a.z + (b.z - a.z) * k,
      heading: Math.atan2(b.x - a.x, b.z - a.z)
    });
  }
  return out;
}

function runRecord(track, speed, seconds, score) {
  const poses = linePoses(track, speed, seconds);
  const rec = createBestRunRecorder();
  for (const pose of poses) rec.advance(1 / HZ, pose);
  const storage = memoryStorage();
  const result = recordBestRun(storage, track.id, {
    trackId: track.id,
    time: seconds,
    score,
    samples: rec.samples()
  });
  const raw = storage.getItem(bestRunKey(track.id)) || "";
  const loaded = loadBestRun(storage, track.id);
  return { poses, rec, storage, result, raw, loaded };
}

/* Replay every 5 Hz sample time and compare with the saved pose. */
function replayError(track, loaded) {
  const playback = createBestRunPlayback(loaded);
  let maxPos = 0;
  let maxHead = 0;
  for (let i = 0; i < loaded.samples.length; i += 1) {
    const want = loaded.samples[i];
    const got = playback.sampleAt(want.t);
    maxPos = Math.max(maxPos, Math.hypot(got.x - want.x, got.z - want.z));
    let dh = Math.abs(got.heading - want.h) % (Math.PI * 2);
    if (dh > Math.PI) dh = Math.PI * 2 - dh;
    maxHead = Math.max(maxHead, dh);
  }
  return { playback, maxPos, maxHead };
}

/* 1. City track: save, reload and replay at the right places. */
{
  const track = trackById("city");
  const speed = 24;
  const seconds = 90;
  const run = runRecord(track, speed, seconds, 8400);
  check("saved", run.result.saved === true, "record saved");
  check("read back after reload", !!run.loaded && run.loaded.trackId === track.id,
    "track " + (run.loaded ? run.loaded.trackId : "none"));
  check("keeps run time", !!run.loaded && Math.abs(run.loaded.time - seconds) < 0.01,
    "time " + (run.loaded ? run.loaded.time : "none"));
  check("keeps capped sample count", !!run.loaded && run.loaded.samples.length === BEST_RUN_SAMPLES,
    "samples " + (run.loaded ? run.loaded.samples.length : 0) + " of " + BEST_RUN_SAMPLES);
  check("stays under byte cap", run.raw.length > 0 && run.raw.length <= MAX_BEST_RUN_BYTES,
    run.raw.length + " bytes, cap " + MAX_BEST_RUN_BYTES);
  check("holds no audio fields", !/audio|sound|music|wav|mp3/i.test(run.raw), "no audio in record");

  const { playback, maxPos, maxHead } = replayError(track, run.loaded);
  check("playback builds", !!playback && playback.duration > 89.5, "duration " + (playback ? playback.duration : 0));
  check("replays at recorded places (5 Hz sample times)", maxPos <= 0.02,
    "max position error " + maxPos.toFixed(4) + " m");
  check("replays recorded heading", maxHead <= 0.005, "max heading error " + maxHead.toFixed(5) + " rad");

  let maxTrackDist = 0;
  let worstAt = 0;
  let offTrack = 0;
  for (let t = 0; t <= seconds - 0.001; t += 0.2) {
    const got = playback.sampleAt(t);
    const near = nearestOnTrack(track, got.x, got.z);
    if (near.dist > maxTrackDist) {
      maxTrackDist = near.dist;
      worstAt = t;
    }
    if (near.dist > 1.5) offTrack += 1;
  }
  check("replays on the track line", maxTrackDist <= 1.0 && offTrack === 0,
    "max centre line offset " + maxTrackDist.toFixed(3) + " m at " + worstAt.toFixed(1) + " s, off-track samples " + offTrack);

  let maxBetween = 0;
  for (let t = 0; t <= seconds - 0.25; t += 0.2) {
    const got = playback.sampleAt(t + 0.05);
    maxBetween = Math.max(maxBetween, nearestOnTrack(track, got.x, got.z).dist);
  }
  check("between-sample trace stays near the track", maxBetween <= 1.5,
    "max centre line offset " + maxBetween.toFixed(3) + " m");

  const endPose = playback.sampleAt(seconds + 5);
  const lastPose = run.loaded.samples[run.loaded.samples.length - 1];
  check("holds the last pose after the run", Math.hypot(endPose.x - lastPose.x, endPose.z - lastPose.z) < 1e-6 &&
    endPose.heading === lastPose.h, "end pose held");
  const first = playback.sampleAt(0);
  check("starts at the first recorded pose", Math.hypot(first.x - run.loaded.samples[0].x, first.z - run.loaded.samples[0].z) < 1e-6,
    "start pose matches");
  checks.push({ info: true, name: "sample 1 of 90 s", detail: JSON.stringify({
    track: track.id, speed, samples: run.loaded.samples.length, bytes: run.raw.length,
    maxPosError: Number(maxPos.toFixed(4)), maxHeadingError: Number(maxHead.toFixed(5)),
    maxCentreLineOffset: Number(maxTrackDist.toFixed(3)), maxBetweenOffset: Number(maxBetween.toFixed(3))
  }) });
}

/* 2. Coast track at another speed and run length. */
{
  const track = trackById("coast");
  const run = runRecord(track, 17, 45, 5200);
  const loaded = run.loaded;
  const err = loaded ? replayError(track, loaded) : { playback: null, maxPos: Infinity, maxHead: Infinity };
  let maxDist = 0;
  if (loaded) {
    for (let i = 0; i < loaded.samples.length; i += 1) {
      const got = err.playback.sampleAt(loaded.samples[i].t);
      maxDist = Math.max(maxDist, nearestOnTrack(track, got.x, got.z).dist);
    }
  }
  check("second track replays at its recorded places", !!loaded && loaded.trackId === "coast" &&
    loaded.samples.length === 45 * HZ + 1 && err.maxPos <= 0.02 && err.maxHead <= 0.005,
    "max position error " + err.maxPos.toFixed(4) + " m, heading error " + err.maxHead.toFixed(5) + " rad on coast");
  check("second track stays on its own line", maxDist <= 1.0, "max centre line offset " + maxDist.toFixed(3) + " m");
  checks.push({ info: true, name: "second run", detail: JSON.stringify({
    track: "coast", samples: loaded ? loaded.samples.length : 0, bytes: run.raw.length,
    maxPosError: Number(err.maxPos.toFixed(4)), maxCentreLineOffset: Number(maxDist.toFixed(3))
  }) });
}

/* 3. Cap check: a long trace is trimmed to the sample cap and still replays. */
{
  const track = trackById("city");
  const poses = linePoses(track, 30, 130);
  const rec = createBestRunRecorder();
  for (const pose of poses) rec.advance(1 / HZ, pose);
  check("recorder caps a long run", rec.count() === BEST_RUN_SAMPLES,
    rec.count() + " samples for 130 s, cap " + BEST_RUN_SAMPLES);
  const store = memoryStorage();
  const res = recordBestRun(store, track.id, { trackId: track.id, time: 130, score: 9000, samples: rec.samples() });
  const raw = store.getItem(bestRunKey(track.id)) || "";
  const loaded = loadBestRun(store, track.id);
  check("capped trace saves and replays", res.saved && !!loaded && raw.length <= MAX_BEST_RUN_BYTES &&
    loaded.samples.length <= BEST_RUN_SAMPLES, raw.length + " bytes, " + (loaded ? loaded.samples.length : 0) + " samples");
}

for (const row of checks) {
  if (row.info) console.log("INFO " + row.name + ": " + row.detail);
  else console.log((row.ok ? "PASS" : "FAIL") + " " + row.name + (row.detail ? " (" + row.detail + ")" : ""));
}
const total = checks.filter((c) => !c.info).length;
console.log((failed === 0 ? "PASS" : "FAIL") + " ghost check: " + (total - failed) + "/" + total + " checks passed.");
process.exit(failed === 0 ? 0 : 1);
