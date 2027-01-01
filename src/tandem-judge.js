// TANDEM JUDGE
// Pure scoring for a two-run tandem battle. No DOM, no three.js, no game state.
//
// The caller collects the numbers and passes them in. One sample is one frame
// or one fixed step. A run is an array of samples. Empty or bad input never
// throws; it scores 0.
//
// Lead sample (the lead car in its lead run):
//   { angle, speed, line, dt }
//   angle  drift angle in degrees, signed. The judge uses Math.abs(angle).
//   speed  car speed in m/s (km/h / 3.6).
//   line   line adherence, 0 to 1. 1 = on the line, 0 = off the line.
//   dt     seconds since the last sample. Missing, 0 or negative = DEFAULT_DT.
//
// Follow sample (the follow car in its follow run):
//   { gap, angle, leadAngle, speed, inZone, dt }
//   gap        metres from the follow car to the lead car.
//   angle      follow car drift angle in degrees, signed.
//   leadAngle  lead car drift angle in degrees, signed, in the same frame.
//   speed      follow car speed in m/s (used by the default drift zone).
//   inZone     1 or 0 (or true / false) when the caller knows the drift zone.
//              Leave it out and the judge counts the sample as in the drift
//              zone when the follow car drifts at DRIFT_ZONE_MIN_DEG or more,
//              moves at DRIFT_ZONE_MIN_SPEED or more, and the gap is more
//              than 0 and up to GAP_FAR.
//   dt         seconds since the last sample.
//
// Both sample types: crashed = 1 (or true) ends the run and gives it CRASH_SCORE.
// A sample with none of the numbers it needs is skipped and counted in ignored.
// A missing field in an otherwise usable sample scores 0 for that part.
//
// Battle input:
//   judgeBattle({ aLead, aFollow, bLead, bFollow })
//   Each slot takes a samples array, or the result object that scoreLead or
//   scoreFollow returned. aLead is driver a in the lead run, aFollow is driver
//   a in the follow run, and so on.
//
// Results:
//   scoreLead(samples)   -> { role, score, valid, crashed, crashAt, samples,
//                             ignored, seconds, breakdown: { angle, speed, line } }
//   scoreFollow(samples) -> { role, score, valid, crashed, crashAt, samples,
//                             ignored, seconds, zoneSeconds,
//                             breakdown: { gap, angleMatch, zoneTime } }
//   judgeBattle(runs)    -> { winner, margin, a, b, runs }
//     winner  'a', 'b' or 'tie'. a and b win when their battle score is higher.
//     margin  points between the two battle scores, 0 to 100.
//     a, b    { lead, follow, score }. score is the average of the two run
//             scores, 0 to 100.
//     runs    two run summaries: { lead, follow, leadScore, followScore, winner }.
//             winner is 'lead', 'follow' or 'tie' for that run.
//     A driver's score is 0 for a crashed run or a run with no usable samples.
//     Breakdown values are 0 to 1. All score parts are 0 when a run crashes.
//     valid is true only when a run has at least one usable sample and no crash.

// ---------------------------------------------------------------- shared

// Top score for one lead run, one follow run and one battle score.
export const SCORE_MAX = 100;

// Seconds counted for a sample when its dt is missing, zero or negative.
export const DEFAULT_DT = 1 / 60;

// Largest dt in seconds the judge accepts. A longer gap (pause, tab switch) is capped here.
export const MAX_DT = 0.5;

// Score for a run that crashes. A crash ends the run at once and later samples are ignored.
export const CRASH_SCORE = 0;

// ---------------------------------------------------------------- lead score

// Lead score weights. They add up to 1 and split 100 points between angle, speed and line.
export const LEAD_WEIGHT_ANGLE = 0.45;
export const LEAD_WEIGHT_SPEED = 0.25;
export const LEAD_WEIGHT_LINE = 0.30;

// Lead angle curve in degrees (absolute value). 0 points under 5 deg, full points from 25 to 45 deg, 0 points at 70 deg or more.
export const ANGLE_ZERO_DEG = 5;
export const ANGLE_FULL_MIN_DEG = 25;
export const ANGLE_FULL_MAX_DEG = 45;
export const ANGLE_OVER_DEG = 70;

// Lead speed curve in m/s (1 m/s = 3.6 km/h). 0 points at 8 m/s or less (about 29 km/h), full points at 25 m/s or more (90 km/h).
export const SPEED_ZERO = 8;
export const SPEED_FULL = 25;

// ---------------------------------------------------------------- follow score

// Follow score weights. They add up to 1 and split 100 points between gap, angle match and drift zone time.
export const FOLLOW_WEIGHT_GAP = 0.40;
export const FOLLOW_WEIGHT_ANGLE_MATCH = 0.30;
export const FOLLOW_WEIGHT_ZONE_TIME = 0.30;

// Follow gap curve in metres. 0 points at 0 m (contact), full points from 3 m to 8 m, 0 points at 20 m or more.
export const GAP_ZERO = 0;
export const GAP_FULL_MIN = 3;
export const GAP_FULL_MAX = 8;
export const GAP_FAR = 20;

// Follow angle match curve in degrees of difference between the two cars. Full points at 5 deg or less, 0 points at 30 deg or more.
export const MATCH_FULL_DEG = 5;
export const MATCH_ZERO_DEG = 30;

// Drift angle in degrees at which a car counts as drifting. Used for angle match and the default drift zone.
export const DRIFT_ZONE_MIN_DEG = 10;

// Speed in m/s at which a car counts as moving in the default drift zone.
export const DRIFT_ZONE_MIN_SPEED = 8;

// Seconds in the drift zone for full zone points. More time does not add more points.
export const ZONE_FULL_SECONDS = 5;

// ---------------------------------------------------------------- helpers

function isNum(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function clamp01(value) {
  if (!isNum(value)) return 0;
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

function ramp(value, from, to) {
  if (!(to > from)) return value >= to ? 1 : 0;
  if (value <= from) return 0;
  if (value >= to) return 1;
  return (value - from) / (to - from);
}

function round1(value) {
  return Math.round(value * 10) / 10;
}

function round2(value) {
  return Math.round(value * 100) / 100;
}

function round3(value) {
  return Math.round(value * 1000) / 1000;
}

// Seconds this sample covers, with bad values replaced and long gaps capped.
function sampleDt(dt) {
  if (!isNum(dt) || dt <= 0) return DEFAULT_DT;
  return dt > MAX_DT ? MAX_DT : dt;
}

// 0 under ANGLE_ZERO_DEG, 1 from ANGLE_FULL_MIN_DEG to ANGLE_FULL_MAX_DEG, 0 at ANGLE_OVER_DEG or more.
function angleCurve(deg) {
  if (!isNum(deg)) return 0;
  const angle = Math.abs(deg);
  if (angle <= ANGLE_ZERO_DEG || angle >= ANGLE_OVER_DEG) return 0;
  if (angle < ANGLE_FULL_MIN_DEG) return ramp(angle, ANGLE_ZERO_DEG, ANGLE_FULL_MIN_DEG);
  if (angle <= ANGLE_FULL_MAX_DEG) return 1;
  return 1 - ramp(angle, ANGLE_FULL_MAX_DEG, ANGLE_OVER_DEG);
}

function speedCurve(speed) {
  if (!isNum(speed)) return 0;
  return ramp(speed, SPEED_ZERO, SPEED_FULL);
}

// 0 at GAP_ZERO, 1 from GAP_FULL_MIN to GAP_FULL_MAX, 0 at GAP_FAR or more.
function gapCurve(gap) {
  if (!isNum(gap) || gap <= GAP_ZERO) return 0;
  if (gap < GAP_FULL_MIN) return ramp(gap, GAP_ZERO, GAP_FULL_MIN);
  if (gap <= GAP_FULL_MAX) return 1;
  return 1 - ramp(gap, GAP_FULL_MAX, GAP_FAR);
}

// 1 when both cars drift the same way and the angles differ by MATCH_FULL_DEG or less, 0 at MATCH_ZERO_DEG or more.
function matchCurve(angle, leadAngle) {
  if (!isNum(angle) || !isNum(leadAngle)) return 0;
  if (Math.abs(angle) < DRIFT_ZONE_MIN_DEG || Math.abs(leadAngle) < DRIFT_ZONE_MIN_DEG) return 0;
  const diff = Math.abs(angle - leadAngle);
  if (diff <= MATCH_FULL_DEG) return 1;
  if (diff >= MATCH_ZERO_DEG) return 0;
  return 1 - ramp(diff, MATCH_FULL_DEG, MATCH_ZERO_DEG);
}

// Explicit inZone value as true or false, or null when the sample has none.
function zoneFlag(sample) {
  const value = sample.inZone;
  if (typeof value === 'boolean') return value;
  if (isNum(value)) return value > 0;
  return null;
}

// Default drift zone from the plain numbers: drifting close, at speed.
function defaultZone(sample) {
  if (!isNum(sample.angle) || !isNum(sample.speed) || !isNum(sample.gap)) return false;
  if (Math.abs(sample.angle) < DRIFT_ZONE_MIN_DEG) return false;
  if (sample.speed < DRIFT_ZONE_MIN_SPEED) return false;
  return sample.gap > GAP_ZERO && sample.gap <= GAP_FAR;
}

// ---------------------------------------------------------------- lead score

// Score one lead run from an array of lead samples.
export function scoreLead(samples) {
  const list = Array.isArray(samples) ? samples : [];
  let count = 0;
  let ignored = 0;
  let time = 0;
  let sumAngle = 0;
  let sumSpeed = 0;
  let sumLine = 0;
  let crashed = false;
  let crashAt = -1;

  for (let i = 0; i < list.length; i += 1) {
    const sample = list[i];
    if (!sample || typeof sample !== 'object') {
      ignored += 1;
      continue;
    }
    if (sample.crashed) {
      crashed = true;
      crashAt = i;
      ignored += list.length - i;
      break;
    }
    const hasAngle = isNum(sample.angle);
    const hasSpeed = isNum(sample.speed);
    const hasLine = isNum(sample.line);
    if (!hasAngle && !hasSpeed && !hasLine) {
      ignored += 1;
      continue;
    }
    const dt = sampleDt(sample.dt);
    sumAngle += (hasAngle ? angleCurve(sample.angle) : 0) * dt;
    sumSpeed += (hasSpeed ? speedCurve(sample.speed) : 0) * dt;
    sumLine += (hasLine ? clamp01(sample.line) : 0) * dt;
    time += dt;
    count += 1;
  }

  const empty = { angle: 0, speed: 0, line: 0 };
  if (crashed) {
    return {
      role: 'lead',
      score: CRASH_SCORE,
      valid: false,
      crashed: true,
      crashAt,
      samples: count,
      ignored,
      seconds: round2(time),
      breakdown: empty,
    };
  }
  if (count === 0 || time <= 0) {
    return {
      role: 'lead',
      score: 0,
      valid: false,
      crashed: false,
      crashAt: -1,
      samples: 0,
      ignored,
      seconds: 0,
      breakdown: empty,
    };
  }

  const averageAngle = sumAngle / time;
  const averageSpeed = sumSpeed / time;
  const averageLine = sumLine / time;
  const total = LEAD_WEIGHT_ANGLE * averageAngle + LEAD_WEIGHT_SPEED * averageSpeed + LEAD_WEIGHT_LINE * averageLine;
  return {
    role: 'lead',
    score: round1(total * SCORE_MAX),
    valid: true,
    crashed: false,
    crashAt: -1,
    samples: count,
    ignored,
    seconds: round2(time),
    breakdown: {
      angle: round3(averageAngle),
      speed: round3(averageSpeed),
      line: round3(averageLine),
    },
  };
}

// ---------------------------------------------------------------- follow score

// Score one follow run from an array of follow samples.
export function scoreFollow(samples) {
  const list = Array.isArray(samples) ? samples : [];
  let count = 0;
  let ignored = 0;
  let time = 0;
  let zoneSeconds = 0;
  let sumGap = 0;
  let sumMatch = 0;
  let crashed = false;
  let crashAt = -1;

  for (let i = 0; i < list.length; i += 1) {
    const sample = list[i];
    if (!sample || typeof sample !== 'object') {
      ignored += 1;
      continue;
    }
    if (sample.crashed) {
      crashed = true;
      crashAt = i;
      ignored += list.length - i;
      break;
    }
    const hasGap = isNum(sample.gap);
    const hasAngle = isNum(sample.angle);
    const hasLeadAngle = isNum(sample.leadAngle);
    const hasSpeed = isNum(sample.speed);
    const flag = zoneFlag(sample);
    if (!hasGap && !hasAngle && flag === null && !hasSpeed) {
      ignored += 1;
      continue;
    }
    const dt = sampleDt(sample.dt);
    sumGap += (hasGap ? gapCurve(sample.gap) : 0) * dt;
    sumMatch += (hasAngle && hasLeadAngle ? matchCurve(sample.angle, sample.leadAngle) : 0) * dt;
    const inZone = flag === null ? defaultZone(sample) : flag;
    if (inZone) zoneSeconds += dt;
    time += dt;
    count += 1;
  }

  const empty = { gap: 0, angleMatch: 0, zoneTime: 0 };
  if (crashed) {
    return {
      role: 'follow',
      score: CRASH_SCORE,
      valid: false,
      crashed: true,
      crashAt,
      samples: count,
      ignored,
      seconds: round2(time),
      zoneSeconds: 0,
      breakdown: empty,
    };
  }
  if (count === 0 || time <= 0) {
    return {
      role: 'follow',
      score: 0,
      valid: false,
      crashed: false,
      crashAt: -1,
      samples: 0,
      ignored,
      seconds: 0,
      zoneSeconds: 0,
      breakdown: empty,
    };
  }

  const averageGap = sumGap / time;
  const averageMatch = sumMatch / time;
  const zonePart = clamp01(zoneSeconds / ZONE_FULL_SECONDS);
  const total = FOLLOW_WEIGHT_GAP * averageGap + FOLLOW_WEIGHT_ANGLE_MATCH * averageMatch + FOLLOW_WEIGHT_ZONE_TIME * zonePart;
  return {
    role: 'follow',
    score: round1(total * SCORE_MAX),
    valid: true,
    crashed: false,
    crashAt: -1,
    samples: count,
    ignored,
    seconds: round2(time),
    zoneSeconds: round2(zoneSeconds),
    breakdown: {
      gap: round3(averageGap),
      angleMatch: round3(averageMatch),
      zoneTime: round3(zonePart),
    },
  };
}

// ---------------------------------------------------------------- battle

// Take a samples array and score it, or keep a result object that is already scored.
function runResult(value, scorer) {
  if (Array.isArray(value)) return scorer(value);
  if (value && typeof value === 'object' && isNum(value.score)) return value;
  return scorer(value);
}

function runSummary(leadDriver, leadScore, followDriver, followScore) {
  let winner = 'tie';
  if (leadScore > followScore) winner = 'lead';
  else if (followScore > leadScore) winner = 'follow';
  return { lead: leadDriver, follow: followDriver, leadScore, followScore, winner };
}

// Judge a battle from two runs: each driver leads once and follows once.
export function judgeBattle(runs) {
  const input = runs && typeof runs === 'object' ? runs : {};
  const aLead = runResult(input.aLead, scoreLead);
  const aFollow = runResult(input.aFollow, scoreFollow);
  const bLead = runResult(input.bLead, scoreLead);
  const bFollow = runResult(input.bFollow, scoreFollow);

  const aScore = round1((aLead.score + aFollow.score) / 2);
  const bScore = round1((bLead.score + bFollow.score) / 2);
  const margin = round1(Math.abs(aScore - bScore));
  let winner = 'tie';
  if (aScore > bScore) winner = 'a';
  else if (bScore > aScore) winner = 'b';

  return {
    winner,
    margin,
    a: { lead: aLead, follow: aFollow, score: aScore },
    b: { lead: bLead, follow: bFollow, score: bScore },
    runs: [
      runSummary('a', aLead.score, 'b', bFollow.score),
      runSummary('b', bLead.score, 'a', aFollow.score),
    ],
  };
}
