/* SLIDE CITY — headless balance simulator.
   Drives the real physics step with a simple scripted driver:
   it follows the racing line, brakes into corners and drifts out of them.
   No DOM, no three.js. Used by the balance report and the guard test. */
import { CONFIG } from "../src/config.js";
import { CARS, MAX_UPGRADE_LEVEL } from "../src/cars.js";
import { TRACKS, trackConfig, nearestOnTrack } from "../src/tracks.js";
import { effectiveConfig } from "../src/garage.js";
import { freshSave } from "../src/save.js";
import { createCar, createRun, step, wrapAngle, clamp } from "../src/physics.js";
import { createModeState, stepMode } from "../src/modes.js";
import { RUSH_START } from "../src/modesMeta.js";

const DT = 1 / 120;

/* ---------- car + upgrade setup ---------- */

export function saveAtLevel(carId, level) {
  const lvl = clamp(level, 0, MAX_UPGRADE_LEVEL);
  const save = freshSave();
  save.owned = [carId];
  save.selected = carId;
  save.upgrades[carId] = {
    engine: lvl,
    tyres: lvl,
    weight: lvl
  };
  return save;
}

export function configFor(carId, track, level) {
  return effectiveConfig(trackConfig(track), saveAtLevel(carId, level), carId);
}

/* ---------- scripted driver ---------- */

function sampleAhead(track, index, metres) {
  const samples = track.samples;
  const n = samples.length;
  const stepLen = track.length / n;
  const offset = Math.max(1, Math.round(metres / stepLen));
  return samples[(index + offset) % n];
}

/* Signed heading change over the next `metres` of road. */
function signedTurn(track, index, metres) {
  const samples = track.samples;
  const n = samples.length;
  const stepLen = track.length / n;
  const count = Math.max(2, Math.round(metres / stepLen));
  let total = 0;
  let prev = samples[index].heading;
  for (let k = 1; k <= count; k += 1) {
    const h = samples[(index + k) % n].heading;
    total += wrapAngle(h - prev);
    prev = h;
  }
  return total;
}

/* Build a driver close over one track: follows the racing line, brakes into
   corners and holds a handbrake slide out of them. Steering is a yaw-rate
   controller, so each car's own steering rate is respected. */
export function createDriver(track) {
  let index = track.startIndex;

  return function drive(car, cfg) {
    const samples = track.samples;
    const n = samples.length;
    const speed = car.speed;
    const vf = Math.abs(car.vx * Math.sin(car.heading) + car.vz * Math.cos(car.heading));

    const near = nearestOnTrack(track, car.x, car.z);
    index = near.index;

    // Turn coming up: near for the slide, far for the brake.
    const turnNear = signedTurn(track, index, 10 + speed * 0.45);
    const turnFar = signedTurn(track, index, 20 + speed * 0.65);
    const cornerSign = Math.abs(turnFar) > 0.22 || Math.abs(turnNear) > 0.22
      ? Math.sign(Math.abs(turnFar) >= Math.abs(turnNear) ? turnFar : turnNear)
      : 0;
    const severity = Math.max(Math.abs(turnNear), Math.abs(turnFar) * 0.8);

    // Racing line target: ahead on the centerline, pulled to the inside of the bend.
    const lookDist = 6 + speed * 0.38;
    const target = sampleAhead(track, index, lookDist);
    const wallLimit = track.width / 2 - cfg.carRadius;
    const wallFrac = near.dist / Math.max(0.1, wallLimit);
    const outwardSpeed = car.vx * near.nx + car.vz * near.nz;
    const avoid = wallFrac > 0.45 && outwardSpeed > -0.5
      ? clamp((wallFrac - 0.45) / 0.3, 0, 1)
      : 0;
    const width = wallLimit - 1;
    const inside = (cornerSign * Math.min(1.8, width * 0.3)) * (1 - avoid);
    // Right-hand normal of the road at the target sample.
    const nx = target.tz;
    const nz = -target.tx;
    const tx = target.x + nx * inside - near.nx * avoid * 3.0;
    const tz = target.z + nz * inside - near.nz * avoid * 3.0;
    const desired = Math.atan2(tx - car.x, tz - car.z);
    const error = wrapAngle(desired - car.heading);

    // Narrow roads need lower corner speeds.
    const narrow = Math.sqrt(clamp(wallLimit / 6.1, 0.45, 1));

    // Corner speed target: sharper bends need less speed.
    let targetSpeed = Math.min(cfg.maxSpeed || 30, 28);
    if (severity > 0.22) {
      targetSpeed = clamp(10.5 / severity, 5.5, 22) * narrow;
    }
    if (Math.abs(turnFar) > 1.3) targetSpeed = Math.min(targetSpeed, 8 * narrow);
    if (Math.abs(turnFar) > 2.0) targetSpeed = Math.min(targetSpeed, 6.5 * narrow);

    let throttle = 1;
    let brake = 0;
    if (speed > targetSpeed + 0.4) {
      throttle = 0;
      brake = clamp((speed - targetSpeed) / 5, 0, 1);
    } else if (speed > targetSpeed) {
      throttle = 0.3;
    }

    if (avoid > 0.25) brake = Math.max(brake, 0.25 * avoid);
    const angle = Math.abs(car.driftAngle);
    // Handbrake on through a real bend; off on the straights so the chain banks.
    let handbrake = cornerSign !== 0 && severity > 0.3 && speed > 7 && brake < 0.75 && avoid < 0.1;
    // Drop the handbrake before the slide gets too wide.
    if (angle > 0.85) handbrake = false;

    // Yaw-rate controller: ask for the turn rate that closes the heading error,
    // then convert it to steering using this car's actual steering rate.
    let desiredYaw = clamp(error * 2.6, -2.2, 2.2);
    // While sliding, counter-steer if the angle grows too large.
    const driftTarget = 0.48;
    if (handbrake && cornerSign !== 0 && angle > driftTarget) {
      const excess = angle - driftTarget;
      desiredYaw -= cornerSign * excess * 2.2;
    }
    const steerFactor =
      Math.min(1, vf / cfg.steerSpeedRef) *
      (1 - cfg.steerHighSpeedCut * Math.min(1, vf / 40));
    const maxYaw = cfg.steerRate * steerFactor * (handbrake ? cfg.handbrakeTurn : 1);
    const steer = maxYaw > 1e-6 ? clamp(desiredYaw / maxYaw, -1, 1) : 0;

    return { throttle, brake, steer, handbrake, nitro: false };
  };
}

/* ---------- one run ---------- */

export function runCombo(carId, trackId, level, options = {}) {
  const track = TRACKS.find((t) => t.id === trackId);
  if (!track) throw new Error("unknown track " + trackId);
  const carDef = CARS.find((c) => c.id === carId);
  if (!carDef) throw new Error("unknown car " + carId);

  const cfg = configFor(carId, track, level);
  const car = createCar();
  car.x = track.start.x;
  car.z = track.start.z;
  car.heading = track.start.heading;

  const run = createRun(cfg);
  const driver = createDriver(track);
  const seconds = options.seconds || cfg.runSeconds;
  const frames = Math.round(seconds / DT);
  let crashes = 0;
  let maxDriftAngle = 0;

  for (let i = 0; i < frames && !run.over; i += 1) {
    const input = driver(car, cfg);
    const events = step(car, run, input, DT, cfg);
    for (let e = 0; e < events.length; e += 1) {
      if (events[e].type === "crash") crashes += 1;
    }
    if (Math.abs(car.driftAngle) > maxDriftAngle) maxDriftAngle = Math.abs(car.driftAngle);
  }
  if (run.chain > 0) {
    // Run loop normally banks the last chain at the clock; make sure a short
    // custom run still counts what it held.
    run.score += Math.round(run.chain);
    run.chain = 0;
  }

  const elapsed = seconds;
  const spm = elapsed > 0 ? (run.score * 60) / elapsed : 0;

  return {
    car: carDef.id,
    name: carDef.name,
    cls: carDef.tag,
    track: track.id,
    trackName: track.name,
    level: clamp(level, 0, MAX_UPGRADE_LEVEL),
    score: Math.round(run.score),
    spm: Math.round(spm),
    finished: run.finished,
    bestLap: run.bestLap,
    banks: run.banks,
    crashes,
    distance: run.distance,
    topSpeed: run.topSpeed,
    maxDriftAngle
  };
}

/* One Rush mode attempt with the scripted driver. Used by the balance
   guard to prove the gate target is reachable on every track and car. */
export function runCheckpointRush(carId, trackId, level, options = {}) {
  const track = TRACKS.find((t) => t.id === trackId);
  if (!track) throw new Error("unknown track " + trackId);
  const carDef = CARS.find((c) => c.id === carId);
  if (!carDef) throw new Error("unknown car " + carId);
  const cfg = configFor(carId, track, level);
  const car = createCar();
  car.x = track.start.x;
  car.z = track.start.z;
  car.heading = track.start.heading;
  const run = createRun(cfg);
  run.timeLeft = RUSH_START;
  const state = createModeState("checkpointRush", track, cfg);
  const driver = createDriver(track);
  const maxSeconds = options.maxSeconds || 180;
  const frames = Math.round(maxSeconds / DT);
  for (let i = 0; i < frames && !state.ended && !run.over; i += 1) {
    const input = driver(car, cfg);
    step(car, run, input, DT, cfg);
    stepMode(state, { dt: DT, track, car, run, cfg });
  }
  return {
    car: carDef.id,
    track: track.id,
    level: clamp(level, 0, MAX_UPGRADE_LEVEL),
    checkpoints: state.checkpoints,
    won: !!state.won,
    elapsed: state.elapsed
  };
}

export function runAll(options = {}) {
  const rows = [];
  for (const track of TRACKS) {
    for (const car of CARS) {
      for (const level of [0, MAX_UPGRADE_LEVEL]) {
        rows.push(runCombo(car.id, track.id, level, options));
      }
    }
  }
  return rows;
}

/* ---------- summary helpers ---------- */

/* Fairness limit: the best car on a track may score at most this many times
   the worst car per minute (same track, same upgrade level). Above 1.45 the
   worst car gives up more than 31% of the best car's score (1 - 1/1.45),
   so picking the wrong car feels forced rather than a style choice. */
export const MAX_SPREAD_RATIO = 1.45;

export function trackSummaries(rows) {
  const out = [];
  for (const track of TRACKS) {
    for (const level of [0, MAX_UPGRADE_LEVEL]) {
      const list = rows.filter((r) => r.track === track.id && r.level === level);
      list.sort((a, b) => b.spm - a.spm);
      const best = list[0];
      const worst = list[list.length - 1];
      const ratio = worst && worst.spm > 0 ? best.spm / worst.spm : Infinity;
      out.push({
        track: track.id,
        trackName: track.name,
        level,
        best,
        worst,
        ratio,
        spreadPct: worst && worst.spm > 0 ? Math.round((ratio - 1) * 100) : Infinity,
        cars: list
      });
    }
  }
  return out;
}

export function formatReport(rows) {
  const lines = [];
  const head = "| Car | Class | Track | L0 score/min | L3 score/min | L0 lap | L3 lap |";
  lines.push(head);
  lines.push("|---|---|---|---:|---:|---|---|");
  for (const track of TRACKS) {
    for (const car of CARS) {
      const l0 = rows.find((r) => r.track === track.id && r.car === car.id && r.level === 0);
      const l3 = rows.find((r) => r.track === track.id && r.car === car.id && r.level === MAX_UPGRADE_LEVEL);
      lines.push(
        "| " + car.name + " | " + car.tag + " | " + track.name + " | " +
          l0.spm.toLocaleString() + " | " + l3.spm.toLocaleString() + " | " +
          (l0.finished ? l0.bestLap.toFixed(2) + "s" : "no lap") + " | " +
          (l3.finished ? l3.bestLap.toFixed(2) + "s" : "no lap") + " |"
      );
    }
  }
  return lines.join("\n");
}

if (typeof process !== "undefined" && process.argv && import.meta.url === "file://" + process.argv[1]) {
  const rows = runAll();
  console.log(formatReport(rows));
  console.log("\nTrack summaries:");
  for (const s of trackSummaries(rows)) {
    console.log(
      `${s.trackName} L${s.level}: best ${s.best.name} ${s.best.spm}, worst ${s.worst.name} ${s.worst.spm}, spread ${s.ratio.toFixed(2)}x (${s.spreadPct}%)`
    );
  }
}
