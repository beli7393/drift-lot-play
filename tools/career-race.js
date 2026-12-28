#!/usr/bin/env node
/* SLIDE CITY — career race simulator.
   Races every career event with the stock car for that event and records
   win rate and places. It runs the real player and rival physics step in
   Node only (no browser). The player model is the scripted racing-line
   driver from tools/sim.js with small steering wobble and occasional short
   throttle/brake mistakes, so repeated runs give a repeatable score spread.

   Usage:
     node tools/career-race.js [--runs 60] [--out FILE]
     node tools/career-race.js --tune [--runs 80] [--out FILE]
   --tune searches event target scores and rival pace to place every event
   in the fair band (about 50 to 75 percent wins, lower later).
   Exit code 1 when the table is outside the fair band. */
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { CAREER_EVENTS } from "../src/career.js";
import { CONFIG } from "../src/config.js";
import { CARS } from "../src/cars.js";
import { TRACKS, trackById } from "../src/tracks.js";
import { createCar, createRun, step, clamp } from "../src/physics.js";
import { createRival, stepRival, rivalPaceFactor, rivalPlannedScore, rubberBand, RIVAL_BAND_UP } from "../src/rival.js";
import { createDriver, runCombo, configFor } from "./sim.js";

export const DT = 1 / 120;
export const PLAYER_NOISE = 0.08;
export const PLAYER_MISTAKE_RATE = 0.05;
export const HEAVY_MISTAKE_RATE = 0.25;
export const FIRST_RACE_HEAVY_WIN_FLOOR = 0.50;
export const DEFAULT_RUNS = 60;
export const TUNE_RUNS = 80;
export const WIN_BAND_LOW = 0.50;
export const WIN_BAND_HIGH = 0.75;
export const TRAJECTORY_STRIDE = 6;

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashText(text) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

export function runSeed(event, index) {
  return (hashText(event.id) + Math.imul(index + 1, 7919) + 13) >>> 0;
}

function round10(value) {
  return Math.max(10, Math.round(value / 10) * 10);
}

/* One race attempt in the real physics loop. The player and the rival use
   the same step()/stepRival() functions as the game. */
export function runCareerAttempt(event, seed, options = {}) {
  const track = trackById(event.trackId);
  if (!track) throw new Error("unknown career track " + event.trackId);
  const level = Number.isFinite(options.level) ? clamp(options.level, 0, 3) : 0;
  const cfg = configFor(event.car, track, level);
  const car = createCar();
  car.x = track.start.x;
  car.z = track.start.z;
  car.heading = track.start.heading;

  const run = createRun({ ...cfg, runSeconds: event.time });
  const driver = createDriver(track);
  const rand = mulberry32(seed);
  const noise = Number.isFinite(options.noise) ? options.noise : PLAYER_NOISE;
  const mistakeRate = Number.isFinite(options.mistakeRate) ? options.mistakeRate : PLAYER_MISTAKE_RATE;
  const withRival = options.withRival !== false;
  const rival = withRival
    ? createRival(event, { cfg: CONFIG, track, difficulty: options.difficulty || "normal" })
    : null;

  const frames = Math.round(event.time / DT);
  const trajectory = options.trackTrajectory ? [] : null;
  let wobble = 0;
  let mistakeUntil = 0;

  for (let i = 0; i < frames && !run.over; i += 1) {
    const t = i * DT;
    const baseInput = driver(car, cfg);
    wobble = wobble * 0.96 + (rand() * 2 - 1) * noise * 0.25;
    let steer = clamp(baseInput.steer + wobble, -1, 1);
    let throttle = baseInput.throttle;
    let brake = baseInput.brake;
    let handbrake = baseInput.handbrake;

    if (t > mistakeUntil && rand() < mistakeRate * DT) {
      mistakeUntil = t + 0.25 + rand() * 0.45;
    }
    if (t < mistakeUntil) {
      throttle = Math.min(throttle, 0.15 + rand() * 0.2);
      brake = Math.max(brake, 0.15 + rand() * 0.2);
      handbrake = false;
    }

    step(car, run, { throttle, brake, steer, handbrake, nitro: false }, DT, cfg);
    if (rival && !rival.run.over) {
      stepRival(rival, DT, null, { playerScore: run.score });
    }
    if (trajectory && (i % TRAJECTORY_STRIDE === 0 || i === frames - 1)) {
      trajectory.push(Math.round(run.score));
    }
  }

  const score = Math.round(run.score);
  const rivalScore = rival ? Math.round(rival.run.score) : 0;
  const won = score >= event.target && (!rival || score >= rivalScore);
  return {
    player: event.car,
    track: event.trackId,
    score,
    rivalScore,
    won,
    place: won ? 1 : 2,
    distance: run.distance,
    bestLap: run.bestLap,
    finished: run.finished,
    trajectory
  };
}

/* How hard each event should be: a gentle fall from 70% wins early to 54%
   late, so later career events are harder while every event stays in the
   fair band and a loss is always possible. */
export function desiredWinRate(index, total) {
  const span = Math.max(1, total - 1);
  return 0.70 - 0.16 * (index / span);
}

function percentile(sorted, q) {
  if (!sorted.length) return 0;
  const at = Math.min(sorted.length - 1, Math.max(0, Math.floor(q * (sorted.length - 1))));
  return sorted[at];
}

function rivalScoreFromTrajectory(event, target, pace, trajectory) {
  const clone = { ...event, target, rival: { ...(event.rival || {}), pace } };
  const planned = rivalPlannedScore(clone, CONFIG, event.time, "normal");
  const ceiling = planned * (1 + RIVAL_BAND_UP);
  const time = event.time;
  const n = trajectory.length;
  if (!n || !(planned > 0)) return 0;
  const dt = time / n;
  let score = 0;
  for (let i = 0; i < n; i += 1) {
    const progress = clamp((i + 1) / n, 0, 1);
    const base = planned * progress;
    const factor = rubberBand((trajectory[i] - base) / Math.max(1, planned));
    score = Math.min(ceiling, score + (planned / Math.max(0.001, time)) * factor * dt);
  }
  return score;
}

function evaluateCandidate(event, target, factor, trajectories, minTargetRatio) {
  const datePace = clamp((factor - 0.82) / 0.055, 0, 8);
  const pace = Math.round(datePace * 100) / 100;
  const actualFactor = rivalPaceFactor(pace);
  let wins = 0;
  for (let i = 0; i < trajectories.length; i += 1) {
    const score = trajectories[i].score;
    if (score < target) continue;
    const rivalScore = rivalScoreFromTrajectory(event, target, pace, trajectories[i].trajectory);
    if (score >= rivalScore) wins += 1;
  }
  return { target, pace, factor: actualFactor, wins, winRate: wins / trajectories.length };
}

/* Search event target scores and rival pace for one event. Uses player runs
   without the rival (player physics is independent of the rival score) and
   applies the same rival score formula as stepRival. */
export function tuneEvent(event, index, options = {}) {
  const runs = options.runs || TUNE_RUNS;
  const total = options.total || CAREER_EVENTS.length;
  const trajectories = [];
  for (let i = 0; i < runs; i += 1) {
    trajectories.push(runCareerAttempt(event, runSeed(event, i), {
      withRival: false,
      trackTrajectory: true,
      level: options.level || 0
    }));
  }
  const sorted = trajectories.map((r) => r.score).sort((a, b) => a - b);
  const stock = runCombo(event.car, event.trackId, 0, { seconds: event.time }).score;
  const desired = desiredWinRate(index, total);
  const idealFactor = 0.94 + 0.06 * (index / Math.max(1, total - 1));
  const maxTarget = Math.floor((stock / 1.08) / 10) * 10;

  const targetSet = new Set();
  for (let q = 0.02; q <= 0.86; q += 0.02) {
    const raw = round10(percentile(sorted, q));
    targetSet.add(raw);
    targetSet.add(raw - 10);
    targetSet.add(raw + 10);
  }
  for (let i = 0; i < sorted.length; i += Math.max(1, Math.floor(sorted.length / 24))) {
    targetSet.add(round10(sorted[i]));
  }
  const targets = [...targetSet].filter((t) => t >= 10 && t <= maxTarget).sort((a, b) => a - b);
  const factors = [];
  for (let f = 0.80; f <= 1.121; f += 0.02) factors.push(Math.round(f * 100) / 100);

  let best = null;
  for (const target of targets) {
    const ratio = target / stock;
    for (const factor of factors) {
      const cand = evaluateCandidate(event, target, factor, trajectories, 0);
      // A careful stock run must still beat the normal rival's planned score.
      if (target * cand.factor > stock * 0.98) continue;
      const winRate = cand.winRate;
      let cost = Math.abs(winRate - desired) * 100;
      if (winRate < WIN_BAND_LOW || winRate > WIN_BAND_HIGH) cost += 100;
      cost += Math.abs(cand.factor - idealFactor) * 20;
      if (ratio > 0.92) cost += 30;
      if (ratio < 0.45) cost += 15;
      // Prefer a target that gives a clear loss even with rival beatings.
      if (winRate > 0.75) cost += (winRate - 0.75) * 200;
      if (!best || cost < best.cost) best = { ...cand, cost, ratio, expectedWinRate: winRate };
    }
  }
  const target = best.target;
  const span = Math.max(20, stock - target);
  const silver = round10(target + Math.max(10, span * 0.35));
  const gold = round10(silver + Math.max(10, span * 0.35));
  return {
    id: event.id,
    name: event.name,
    car: event.car,
    trackId: event.trackId,
    stockScore: stock,
    desiredWinRate: Math.round(desired * 1000) / 1000,
    target,
    ratio: Math.round((target / stock) * 1000) / 1000,
    pace: best.pace,
    rivalFactor: Math.round(best.factor * 1000) / 1000,
    plannedRival: Math.round(rivalPlannedScore({ ...event, target, rival: { ...event.rival, pace: best.pace } }, CONFIG, event.time, "normal")),
    expectedWinRate: Math.round(best.expectedWinRate * 1000) / 1000,
    medals: [target, silver, gold]
  };
}

export function tuneCareer(options = {}) {
  const out = [];
  for (let i = 0; i < CAREER_EVENTS.length; i += 1) {
    const ev = CAREER_EVENTS[i];
    out.push(tuneEvent(ev, i, { ...options, total: CAREER_EVENTS.length }));
  }
  return out;
}

/* Race all career events in order with the stock car named by each event.
   The affordable check mirrors the career wallet using the unchanged first
   win rewards: each event's car must be affordable before it is raced. */
export function simulateCareer(options = {}) {
  const runs = options.runs || DEFAULT_RUNS;
  const rows = [];
  let credits = 0;
  const owned = new Set(["kei_flatbed"]);
  const purchases = [];
  let winsTotal = 0;
  let attemptsTotal = 0;
  let p1Total = 0;
  let p2Total = 0;

  for (let i = 0; i < CAREER_EVENTS.length; i += 1) {
    const ev = CAREER_EVENTS[i];
    const car = CARS.find((c) => c.id === ev.car);
    let affordable = true;
    if (!owned.has(ev.car)) {
      const price = car ? car.price : 0;
      affordable = credits >= price;
      if (affordable) {
        credits -= price;
        owned.add(ev.car);
        purchases.push({ id: ev.car, price, atEvent: ev.id });
      }
    }
    const results = [];
    for (let r = 0; r < runs; r += 1) {
      results.push(runCareerAttempt(ev, runSeed(ev, r), {
        level: options.level || 0,
        difficulty: options.difficulty || "normal",
        mistakeRate: options.mistakeRate
      }));
    }
    const wins = results.filter((x) => x.won).length;
    const losses = runs - wins;
    const places = { 1: wins, 2: losses };
    const scores = results.map((x) => x.score);
    const rivalScores = results.map((x) => x.rivalScore);
    const meanScore = scores.reduce((a, b) => a + b, 0) / runs;
    const meanRival = rivalScores.reduce((a, b) => a + b, 0) / runs;
    const row = {
      index: i,
      tutorial: i === 0,
      id: ev.id,
      name: ev.name,
      car: ev.car,
      trackId: ev.trackId,
      target: ev.target,
      medals: ev.medals,
      pace: ev.rival.pace,
      skill: ev.rival.skill,
      plannedRival: Math.round(rivalPlannedScore(ev, CONFIG, ev.time, options.difficulty || "normal")),
      stockScore: runCombo(ev.car, ev.trackId, 0, { seconds: ev.time }).score,
      runs,
      wins,
      losses,
      winRate: wins / runs,
      places,
      place1: p1Total + wins,
      place2: p2Total + losses,
      meanScore: Math.round(meanScore),
      meanRival: Math.round(meanRival),
      minScore: Math.min(...scores),
      maxScore: Math.max(...scores),
      affordable
    };
    rows.push(row);
    winsTotal += wins;
    attemptsTotal += runs;
    p1Total += wins;
    p2Total += losses;
    // Each earlier event is eventually won once in career progress, so its
    // unchanged first-win reward is available for the next car purchase.
    credits += ev.reward;
  }

  const overallWinRate = attemptsTotal > 0 ? winsTotal / attemptsTotal : 0;
  /* The first race is the learning race: heavy mistakes still win at 50% or
     better, so its normal win rate can sit above the later-event band. Every
     later event keeps the fair 50-75 percent band. */
  const bandOk = rows.every((r) => r.winRate >= WIN_BAND_LOW &&
    (r.tutorial ? r.winRate <= 1 : r.winRate <= WIN_BAND_HIGH));
  const affordableAll = rows.every((r) => r.affordable);
  const early = rows.slice(0, Math.max(1, Math.floor(rows.length / 3)));
  const late = rows.slice(Math.min(rows.length - 1, Math.ceil(rows.length * 2 / 3)));
  const avg = (list) => list.reduce((a, r) => a + r.winRate, 0) / Math.max(1, list.length);
  return {
    ok: bandOk && affordableAll,
    band: [WIN_BAND_LOW, WIN_BAND_HIGH],
    runsPerEvent: runs,
    overallWinRate: Math.round(overallWinRate * 1000) / 1000,
    earlyAverageWinRate: Math.round(avg(early) * 1000) / 1000,
    lateAverageWinRate: Math.round(avg(late) * 1000) / 1000,
    places: { 1: p1Total, 2: p2Total },
    events: rows,
    purchases,
    creditsLeft: credits,
    affordableAll
  };
}

function pct(rate) {
  return String(Math.round(rate * 100)).padStart(2) + "%";
}

function printTable(report) {
  console.log("event            car          track       target  rival  win%  P1/P2     mean  range");
  for (const r of report.events) {
    console.log(
      r.id.padEnd(16) + " " +
      r.car.padEnd(12) + " " +
      r.trackId.padEnd(11) + " " +
      String(r.target).padStart(6) + " " +
      String(r.plannedRival).padStart(6) + " " +
      pct(r.winRate).padStart(4) + "  " +
      (String(r.places[1]).padStart(3) + "/" + String(r.places[2]).padEnd(3)) + " " +
      String(r.meanScore).padStart(6) + "  " +
      r.minScore + "-" + r.maxScore +
      (r.affordable ? "" : "  NOT AFFORDABLE")
    );
  }
  console.log("Career race sim: " + pct(report.overallWinRate) + " overall wins, places 1st " +
    report.places[1] + " / 2nd " + report.places[2] +
    ", early " + pct(report.earlyAverageWinRate) + " -> late " + pct(report.lateAverageWinRate) +
    ", " + (report.ok ? "PASS" : "FAIL") + " band " + pct(report.band[0]) + "-" + pct(report.band[1]));
}

function parseArgs(argv) {
  const opts = { runs: null, out: null, tune: false, help: false, mistakes: null, firstRace: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--runs") opts.runs = Number(argv[++i]);
    else if (a.startsWith("--runs=")) opts.runs = Number(a.slice(7));
    else if (a === "--out") opts.out = argv[++i];
    else if (a.startsWith("--out=")) opts.out = a.slice(6);
    else if (a === "--mistakes") opts.mistakes = Number(argv[++i]);
    else if (a.startsWith("--mistakes=")) opts.mistakes = Number(a.slice(11));
    else if (a === "--first-race") opts.firstRace = true;
    else if (a === "--tune") opts.tune = true;
    else if (a === "--help" || a === "-h") opts.help = true;
    else throw new Error("Unknown option: " + a);
  }
  if (opts.help) {
    console.log("Usage: node tools/career-race.js [--runs 60] [--out FILE] [--tune] [--mistakes 0.25] [--first-race]");
    process.exit(0);
  }
  if (opts.mistakes != null && (!Number.isFinite(opts.mistakes) || opts.mistakes < 0)) throw new Error("--mistakes must be 0 or more");
  if (opts.runs != null && (!Number.isFinite(opts.runs) || opts.runs < 1)) throw new Error("--runs must be at least 1");
  return opts;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.tune) {
    const rows = tuneCareer({ runs: opts.runs || TUNE_RUNS });
    for (const r of rows) {
      console.log(r.id.padEnd(16) + " target " + String(r.target).padStart(5) + " (" + (r.ratio * 100).toFixed(1) + "% stock, was " +
        String(CAREER_EVENTS.find((e) => e.id === r.id).target).padStart(5) + ")" +
        " pace " + r.pace + " factor " + r.rivalFactor + " rival " + String(r.plannedRival).padStart(5) +
        " expected win " + pct(r.expectedWinRate) + " medals " + JSON.stringify(r.medals));
    }
    if (opts.out) {
      mkdirSync(dirname(resolve(opts.out)), { recursive: true });
      writeFileSync(resolve(opts.out), JSON.stringify(rows, null, 2) + "\n");
      console.log("written " + resolve(opts.out));
    }
    process.exit(0);
  }
  if (opts.firstRace) {
    const ev = CAREER_EVENTS[0];
    const runs = opts.runs || DEFAULT_RUNS;
    const mistakeRate = opts.mistakes == null ? HEAVY_MISTAKE_RATE : opts.mistakes;
    let wins = 0;
    let score = 0;
    let rival = 0;
    for (let r = 0; r < runs; r += 1) {
      const attempt = runCareerAttempt(ev, runSeed(ev, r), { mistakeRate });
      if (attempt.won) wins += 1;
      score += attempt.score;
      rival += attempt.rivalScore;
    }
    const winRate = wins / runs;
    const ok = winRate >= FIRST_RACE_HEAVY_WIN_FLOOR;
    console.log("FIRST SLIDE heavy-mistake sim: " + pct(winRate) + " wins (" + wins + "/" + runs +
      "), mean score " + Math.round(score / runs) + ", mean rival " + Math.round(rival / runs) +
      ", mistake rate " + mistakeRate + ", " + (ok ? "PASS" : "FAIL") +
      " floor " + pct(FIRST_RACE_HEAVY_WIN_FLOOR));
    if (opts.out) {
      mkdirSync(dirname(resolve(opts.out)), { recursive: true });
      writeFileSync(resolve(opts.out), JSON.stringify({ event: ev.id, runs, mistakeRate, wins, winRate, ok }, null, 2) + "\n");
      console.log("written " + resolve(opts.out));
    }
    if (!ok) process.exit(1);
    process.exit(0);
  }
  const report = simulateCareer({ runs: opts.runs || DEFAULT_RUNS, mistakeRate: opts.mistakes == null ? undefined : opts.mistakes });
  printTable(report);
  if (opts.out) {
    mkdirSync(dirname(resolve(opts.out)), { recursive: true });
    writeFileSync(resolve(opts.out), JSON.stringify(report, null, 2) + "\n");
    console.log("written " + resolve(opts.out));
  }
  if (!report.ok) process.exit(1);
}
