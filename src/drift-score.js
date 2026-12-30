// DRIFT SCORE V2
// Pure drift scoring for one run. No DOM, no three.js, no game state outside
// the scorer object.
//
// Usage:
//   import { createDriftScore } from './drift-score.js';
//   const score = createDriftScore();
//   const out = score.step({ dt, angleDeg, speedKmh, proximity, onLine, nearMiss, crashed });
//   // out = { rate, chain, banked, combo, reason }
//   score.reset(); // new run, all zeros
//
// One step is one frame or one fixed step. The caller decides collection.
// Every input is clamped; bad input never throws. A step allocates one small
// object (the return value) and nothing else.
//
// Input fields (plain numbers or booleans):
//   dt         seconds since the last step, clamped to 0..MAX_DT. Bad = 0.
//   angleDeg   drift angle in degrees, sign ignored, clamped to 0..ANGLE_MAX_DEG. Bad = 0.
//   speedKmh   speed in km/h (km/h = m/s * 3.6), clamped to 0..SPEED_MAX_KMH. Bad = 0.
//   proximity  1/true while close to a wall or another car, else 0/false.
//   onLine     1/true while on the driving line, else 0/false.
//   nearMiss   1/true on the frame of a near miss.
//   crashed    1/true on the frame of a crash.
//
// Rules:
//   Clean drift: angleDeg >= MIN_DRIFT_ANGLE_DEG and speedKmh >= MIN_DRIFT_SPEED_KMH.
//   Rate while drifting:
//     RATE_BASE * (angleDeg / ANGLE_REF_DEG) * (speedKmh / SPEED_REF_KMH)
//       * multiplier * proximityBonus * lineBonus
//     multiplier     = min(MULTIPLIER_MAX, MULTIPLIER_BASE + MULTIPLIER_STEP * chain)
//     proximityBonus = 1 + PROXIMITY_BONUS_PER_SECOND * proximity seconds in this drift
//     lineBonus      = 1 + LINE_BONUS while onLine, else 1
//   Chain: +1 for each CHAIN_SECONDS of clean drift, added up across the run
//     since the last crash. A chain point and its higher multiplier apply from
//     the step that crosses the mark. The chain stays after a bank and resets
//     on a crash or on reset().
//   Combo: rate * dt added to the pending combo on each drifting step.
//   Near miss: NEAR_MISS_POINTS added to the pending combo.
//   Bank: after BANK_SECONDS straight (angleDeg under MIN_DRIFT_ANGLE_DEG), the
//     pending combo moves to banked.
//   Crash: CRASH_TAKE (30%) of the pending combo is lost and the other 70% moves
//     to banked. Chain, timers and combo reset; rate is 0 on that step.
//   Proximity seconds count while drifting and proximity is on. They reset
//     when proximity turns off, when the drift ends, or on a crash.
//   Total score at any moment = banked + combo.
//
// reason (one per step):
//   'crash'     a crash happened (rate is 0)
//   'bank'      straight reached BANK_SECONDS and the combo was banked
//   'near-miss' a near miss added points (rate is 0 or the drift rate)
//   'drift'     clean drift, rate is the current points per second
//   'straight'  angle under MIN_DRIFT_ANGLE_DEG, no bank this step
//   'slow'      angle at or above MIN_DRIFT_ANGLE_DEG but speed under MIN_DRIFT_SPEED_KMH
//   'reset'     returned by reset() only
//
// rate, banked and combo in the returned object are rounded to 2 decimals.
// Internal sums keep full precision.

// ---------------------------------------------------------------- constants

// Base points per second at the reference angle and speed with multiplier 1.
export const RATE_BASE = 100;

// Drift angle in degrees that gives the full base rate in the formula (angleDeg / ANGLE_REF_DEG).
export const ANGLE_REF_DEG = 40;

// Speed in km/h that gives the full base rate in the formula (speedKmh / SPEED_REF_KMH).
export const SPEED_REF_KMH = 120;

// Largest drift angle in degrees the scorer accepts. Larger values are clamped here.
export const ANGLE_MAX_DEG = 90;

// Largest speed in km/h the scorer accepts. Larger values are clamped here.
export const SPEED_MAX_KMH = 400;

// Largest dt in seconds one step can cover. A longer gap (pause, tab switch) is clamped here.
export const MAX_DT = 0.5;

// Drift angle in degrees at or above which a moving car counts as drifting. Under this the car is straight.
export const MIN_DRIFT_ANGLE_DEG = 10;

// Speed in km/h at or above which an angled car counts as drifting.
export const MIN_DRIFT_SPEED_KMH = 30;

// Multiplier at chain 0. multiplier = min(MULTIPLIER_MAX, MULTIPLIER_BASE + MULTIPLIER_STEP * chain).
export const MULTIPLIER_BASE = 1;

// Multiplier added by each chain point (0.1 = +10% per chain point).
export const MULTIPLIER_STEP = 0.1;

// Top multiplier. A higher chain does not raise it.
export const MULTIPLIER_MAX = 5;

// Seconds of clean drift for one more chain point.
export const CHAIN_SECONDS = 2;

// Seconds straight needed to bank the pending combo.
export const BANK_SECONDS = 2;

// Share of the pending combo a crash takes (0.30 = 30%). The rest is banked.
export const CRASH_TAKE = 0.30;

// Points a near miss adds to the pending combo.
export const NEAR_MISS_POINTS = 250;

// Rate bonus for each second of proximity during a drift (0.15 = +15% per second).
export const PROXIMITY_BONUS_PER_SECOND = 0.15;

// Rate bonus while on the driving line (0.20 = +20%).
export const LINE_BONUS = 0.20;

// ---------------------------------------------------------------- helpers

function isNum(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function round2(value) {
  return Math.round(value * 100) / 100;
}

function clamp(value, min, max) {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

// Flags accept true/false or plain numbers: any positive number counts as on.
function flag(value) {
  if (value === true) return true;
  return isNum(value) && value > 0;
}

// The one object a step returns.
function result(rate, chain, banked, combo, reason) {
  return { rate: round2(rate), chain, banked: round2(banked), combo: round2(combo), reason };
}

// ---------------------------------------------------------------- scorer

// Make one scorer for one run. Call step(input) once per frame and reset() for a new run.
export function createDriftScore() {
  let banked = 0;
  let combo = 0;
  let chain = 0;
  let chainTime = 0;
  let straightTime = 0;
  let proximityTime = 0;

  function reset() {
    banked = 0;
    combo = 0;
    chain = 0;
    chainTime = 0;
    straightTime = 0;
    proximityTime = 0;
    return result(0, 0, 0, 0, 'reset');
  }

  function step(input) {
    const data = input !== null && typeof input === 'object' ? input : null;

    const rawDt = data ? data.dt : undefined;
    const dt = isNum(rawDt) ? clamp(rawDt, 0, MAX_DT) : 0;

    const rawAngle = data ? data.angleDeg : undefined;
    const angle = isNum(rawAngle) ? clamp(Math.abs(rawAngle), 0, ANGLE_MAX_DEG) : 0;

    const rawSpeed = data ? data.speedKmh : undefined;
    const speed = isNum(rawSpeed) ? clamp(rawSpeed, 0, SPEED_MAX_KMH) : 0;

    const proximity = flag(data ? data.proximity : undefined);
    const onLine = flag(data ? data.onLine : undefined);
    const nearMiss = flag(data ? data.nearMiss : undefined);
    const crashed = flag(data ? data.crashed : undefined);

    if (crashed) {
      banked += combo * (1 - CRASH_TAKE);
      combo = 0;
      chain = 0;
      chainTime = 0;
      straightTime = 0;
      proximityTime = 0;
      return result(0, chain, banked, combo, 'crash');
    }

    const drifting = angle >= MIN_DRIFT_ANGLE_DEG && speed >= MIN_DRIFT_SPEED_KMH;

    if (drifting) {
      straightTime = 0;
      chainTime += dt;
      while (chainTime >= CHAIN_SECONDS) {
        chainTime -= CHAIN_SECONDS;
        chain += 1;
      }
      if (proximity) proximityTime += dt;
      else proximityTime = 0;

      const multiplier = Math.min(MULTIPLIER_MAX, MULTIPLIER_BASE + MULTIPLIER_STEP * chain);
      const proximityBonus = 1 + PROXIMITY_BONUS_PER_SECOND * proximityTime;
      const lineBonus = onLine ? 1 + LINE_BONUS : 1;
      const rate = RATE_BASE * (angle / ANGLE_REF_DEG) * (speed / SPEED_REF_KMH) * multiplier * proximityBonus * lineBonus;
      combo += rate * dt;
      if (nearMiss) {
        combo += NEAR_MISS_POINTS;
        return result(rate, chain, banked, combo, 'near-miss');
      }
      return result(rate, chain, banked, combo, 'drift');
    }

    proximityTime = 0;
    if (nearMiss) combo += NEAR_MISS_POINTS;

    if (angle < MIN_DRIFT_ANGLE_DEG) {
      straightTime += dt;
      if (straightTime > BANK_SECONDS) straightTime = BANK_SECONDS;
      if (straightTime >= BANK_SECONDS && combo > 0) {
        banked += combo;
        combo = 0;
        return result(0, chain, banked, combo, 'bank');
      }
      if (nearMiss) return result(0, chain, banked, combo, 'near-miss');
      return result(0, chain, banked, combo, 'straight');
    }

    straightTime = 0;
    if (nearMiss) return result(0, chain, banked, combo, 'near-miss');
    return result(0, chain, banked, combo, 'slow');
  }

  return { step, reset };
}
