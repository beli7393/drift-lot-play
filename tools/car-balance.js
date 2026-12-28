/* SLIDE CITY — fixed-lap car balance benchmark.
   Drives one standing lap with the same automated driver for every car.
   Tracks cover one tight, one fast and one mixed course.
   Records lap time, top speed, grip and spin count so outliers can be found. */
import { CARS } from "../src/cars.js";
import { TRACKS, nearestOnTrack } from "../src/tracks.js";
import { configFor } from "./sim.js";
import { createCar, createRun, step, wrapAngle, clamp } from "../src/physics.js";

const DT = 1 / 120;

export const BALANCE_BAND = 0.06;

export const BALANCE_TRACKS = [
  { id: "oldtown", kind: "tight", label: "Tight" },
  { id: "motorway", kind: "fast", label: "Fast" },
  { id: "greenhell", kind: "mixed", label: "Mixed" }
];

function sampleAhead(track, index, metres) {
  const samples = track.samples;
  const n = samples.length;
  const stepLen = track.length / n;
  const offset = Math.max(1, Math.round(metres / stepLen));
  return samples[(index + offset) % n];
}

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

/* Same racing-line, yaw-rate driver for all cars. Corner speed scales with
   grip and the straight-line target uses each car's own top speed. */
function createHotLapDriver(track) {
  let index = track.startIndex;
  return function drive(car, cfg) {
    const speed = car.speed;
    const vf = Math.abs(car.vx * Math.sin(car.heading) + car.vz * Math.cos(car.heading));
    const near = nearestOnTrack(track, car.x, car.z);
    index = near.index;

    const turnNear = signedTurn(track, index, 10 + speed * 0.45);
    const turnFar = signedTurn(track, index, 20 + speed * 0.65);
    const cornerSign = Math.abs(turnFar) > 0.22 || Math.abs(turnNear) > 0.22
      ? Math.sign(Math.abs(turnFar) >= Math.abs(turnNear) ? turnFar : turnNear)
      : 0;
    const severity = Math.max(Math.abs(turnNear), Math.abs(turnFar) * 0.8);

    const lookDist = 6 + speed * 0.38;
    const target = sampleAhead(track, index, lookDist);
    const wallLimit = track.width / 2 - cfg.carRadius;
    const wallFrac = near.dist / Math.max(0.1, wallLimit);
    const outwardSpeed = car.vx * near.nx + car.vz * near.nz;
    const avoid = wallFrac > 0.45 && outwardSpeed > -0.5
      ? clamp((wallFrac - 0.45) / 0.3, 0, 1)
      : 0;
    const width = wallLimit - 1;
    const inside = cornerSign * Math.min(1.8, width * 0.3) * (1 - avoid);
    const nx = target.tz;
    const nz = -target.tx;
    const tx = target.x + nx * inside - near.nx * avoid * 3.0;
    const tz = target.z + nz * inside - near.nz * avoid * 3.0;
    const error = wrapAngle(Math.atan2(tx - car.x, tz - car.z) - car.heading);

    const narrow = Math.sqrt(clamp(wallLimit / 6.1, 0.45, 1));
    const gripScale = Math.pow(clamp(cfg.grip / 9.5, 0.55, 1.7), 0.25);
    let targetSpeed = cfg.maxSpeed || 30;
    if (severity > 0.22) targetSpeed = clamp(15 * gripScale / severity, 5.5, 36) * narrow;
    if (Math.abs(turnFar) > 1.3) targetSpeed = Math.min(targetSpeed, 10 * gripScale * narrow);
    if (Math.abs(turnFar) > 2.0) targetSpeed = Math.min(targetSpeed, 7.5 * gripScale * narrow);

    let throttle = 1;
    let brake = 0;
    if (speed > targetSpeed + 0.4) {
      throttle = 0;
      brake = clamp((speed - targetSpeed) / 6, 0, 1);
    } else if (speed > targetSpeed) {
      throttle = 0.3;
    }
    if (avoid > 0.25) brake = Math.max(brake, 0.25 * avoid);

    const angle = Math.abs(car.driftAngle);
    let handbrake = cornerSign !== 0 && severity > 0.3 && speed > 7 && brake < 0.75 && avoid < 0.1;
    if (angle > 0.85) handbrake = false;

    let desiredYaw = clamp(error * 2.6, -2.2, 2.2);
    if (handbrake && cornerSign !== 0 && angle > 0.48) {
      desiredYaw -= cornerSign * (angle - 0.48) * 2.2;
    }
    const steerFactor =
      Math.min(1, vf / cfg.steerSpeedRef) *
      (1 - cfg.steerHighSpeedCut * Math.min(1, vf / 40));
    const maxYaw = cfg.steerRate * steerFactor * (handbrake ? cfg.handbrakeTurn : 1);
    const steer = maxYaw > 1e-6 ? clamp(desiredYaw / maxYaw, -1, 1) : 0;

    return { throttle, brake, steer, handbrake, nitro: false };
  };
}

export function runFixedLap(carId, trackId, level = 0) {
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
  const driver = createHotLapDriver(track);

  let crashes = 0;
  let spins = 0;
  let inSpin = false;
  let maxDriftAngle = 0;
  let topSpeed = 0;
  const maxSeconds = 180;
  for (let i = 0; i < maxSeconds / DT && !run.over && run.lap < 1; i += 1) {
    const events = step(car, run, driver(car, cfg), DT, cfg);
    for (const event of events) {
      if (event.type === "crash") crashes += 1;
    }
    const angle = Math.abs(car.driftAngle);
    if (angle > maxDriftAngle) maxDriftAngle = angle;
    const speed = Math.hypot(car.vx, car.vz);
    if (speed > topSpeed) topSpeed = speed;
    /* A spin is a slide past 1.0 rad that clears below 0.65 rad or drops
       under 2 m/s. One event is counted per slide. */
    if (angle > 1.0 && speed > 4) {
      if (!inSpin) {
        spins += 1;
        inSpin = true;
      }
    } else if (angle < 0.65 || speed < 2) {
      inSpin = false;
    }
  }

  return {
    car: carDef.id,
    name: carDef.name,
    track: track.id,
    trackName: track.name,
    level,
    lap: run.lap,
    lapSec: run.lap >= 1 ? run.bestLap : 0,
    topKmh: +(topSpeed * 3.6).toFixed(1),
    ratedTopKmh: carDef.topSpeed,
    grip: +cfg.grip.toFixed(2),
    power: +cfg.engineForce.toFixed(1),
    weight: +cfg.weight.toFixed(2),
    spins,
    crashes,
    maxDriftAngle: +maxDriftAngle.toFixed(2)
  };
}

export function medianLap(rows) {
  const times = rows.filter((r) => r.lap >= 1 && r.lapSec > 0).map((r) => r.lapSec).sort((a, b) => a - b);
  if (!times.length) return 0;
  const mid = Math.floor(times.length / 2);
  return times.length % 2 ? times[mid] : (times[mid - 1] + times[mid]) / 2;
}

export function runBalance(level = 0) {
  const rows = [];
  for (const track of BALANCE_TRACKS) {
    for (const car of CARS) rows.push(runFixedLap(car.id, track.id, level));
  }
  return {
    band: BALANCE_BAND,
    tracks: BALANCE_TRACKS,
    rows,
    summaries: BALANCE_TRACKS.map((track) => {
      const list = rows.filter((r) => r.track === track.id);
      const median = medianLap(list);
      const sorted = list.slice().sort((a, b) => {
        if (a.lap !== b.lap) return b.lap - a.lap;
        return a.lapSec - b.lapSec;
      });
      const cars = sorted.map((r) => ({
        ...r,
        deltaPct: r.lap >= 1 && median > 0 ? +(((r.lapSec / median) - 1) * 100).toFixed(2) : Infinity
      }));
      return {
        ...track,
        median,
        best: cars[0],
        worst: cars[cars.length - 1],
        cars
      };
    })
  };
}

export function formatBalance(report) {
  const lines = [];
  for (const s of report.summaries) {
    lines.push("=== " + s.label + " (" + s.kind + ") median " + s.median.toFixed(2) + "s ===");
    lines.push("| Car | Lap | Delta | Top km/h | Grip | Power | Weight | Spins |");
    lines.push("|---|---:|---:|---:|---:|---:|---:|---:|");
    for (const r of s.cars) {
      lines.push(
        "| " + r.name + " | " + (r.lap >= 1 ? r.lapSec.toFixed(2) + "s" : "no lap") +
          " | " + (r.deltaPct >= 0 ? "+" : "") + r.deltaPct.toFixed(1) + "%" +
          " | " + r.topKmh.toFixed(0) + " | " + r.grip.toFixed(2) +
          " | " + r.power.toFixed(1) + " | " + r.weight.toFixed(2) +
          " | " + r.spins + " |"
      );
    }
  }
  return lines.join("\n");
}

if (typeof process !== "undefined" && process.argv && import.meta.url === "file://" + process.argv[1]) {
  console.log(formatBalance(runBalance(0)));
}
