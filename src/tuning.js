// TUNING SHEET
// Pure car setup rules for the garage tuning screen. No DOM, no three.js.
//
// Controls, ranges, units and defaults:
//   camber      -8 to -1.5 degrees (default -3)
//   toe         -1 to +1 degrees (default +0.2)
//   gearing     3.2 to 4.8 ratio (default 4.0)
//   pressure    26 to 40 psi tyre pressure (default 33)
//   diff        0 to 100 % diff lock (default 90)
//   steer       48 to 64 degrees steering angle (default 56)
//   ackermann   0 to 20 % Ackermann (default 10)
//   suspension  1.0 to 4.5 Hz (default 2.75)
//   downforce   0 to 100 % (default 40)
//
// Every value is clamped to its range. A missing or bad value uses the default
// for that control. Nothing here throws.
//
// Exports:
//   DEFAULT_SETUP                    the default sheet (frozen)
//   SETUP_RANGES                     min, max, default and unit for each control
//   SETUP_KEYS                       the nine control names
//   clampCamber(value)               clamp one control (-8 to -1.5)
//   clampToe(value)                  clamp one control (-1 to 1)
//   clampGearing(value)              clamp one control (3.2 to 4.8)
//   clampPressure(value)             clamp one control (26 to 40)
//   clampDiff(value)                 clamp one control (0 to 100)
//   clampSteer(value)                clamp one control (48 to 64)
//   clampAckermann(value)            clamp one control (0 to 20)
//   clampSuspension(value)           clamp one control (1.0 to 4.5)
//   clampDownforce(value)            clamp one control (0 to 100)
//   clampSetup(setup)                new object with all nine controls clamped
//   gradeSetup(setup)                { grip, drift, stability }, each 0 to 100
//   applySetup(baseGrip, setup)      { grip, drift, stability }, each 0 to 1
//
// gradeSetup:
//   Each grade is a weighted sum of the nine controls. Every control has an
//   ideal value and a tolerance for each grade: it scores 1 at the ideal value
//   and falls in a straight line to 0 at the tolerance. The weights for each
//   grade add up to 1. The defaults grade high and wild setups grade low.
//   Missing controls use the defaults, so gradeSetup() grades the default sheet.
//
// applySetup:
//   Each value is baseGrip * grade / 100, with baseGrip clamped to 0 to 1.
//   A grade of 100 keeps the full baseGrip. A grade of 0 gives 0.
//   A missing or bad baseGrip uses DEFAULT_BASE_GRIP.

// ---------------------------------------------------------------- constants

// Base grip used by applySetup when baseGrip is missing or not a number.
export const DEFAULT_BASE_GRIP = 0.5;

// Range, default and unit for each control. The default sheet sits inside every range.
export const SETUP_RANGES = Object.freeze({
  camber: Object.freeze({ min: -8, max: -1.5, default: -3, unit: 'deg' }),
  toe: Object.freeze({ min: -1, max: 1, default: 0.2, unit: 'deg' }),
  gearing: Object.freeze({ min: 3.2, max: 4.8, default: 4.0, unit: 'ratio' }),
  pressure: Object.freeze({ min: 26, max: 40, default: 33, unit: 'psi' }),
  diff: Object.freeze({ min: 0, max: 100, default: 90, unit: '%' }),
  steer: Object.freeze({ min: 48, max: 64, default: 56, unit: 'deg' }),
  ackermann: Object.freeze({ min: 0, max: 20, default: 10, unit: '%' }),
  suspension: Object.freeze({ min: 1.0, max: 4.5, default: 2.75, unit: 'Hz' }),
  downforce: Object.freeze({ min: 0, max: 100, default: 40, unit: '%' }),
});

// The default setup sheet.
export const DEFAULT_SETUP = Object.freeze({
  camber: -3,
  toe: 0.2,
  gearing: 4.0,
  pressure: 33,
  diff: 90,
  steer: 56,
  ackermann: 10,
  suspension: 2.75,
  downforce: 40,
});

// The nine control names, in the same order as SETUP_RANGES.
export const SETUP_KEYS = Object.freeze([
  'camber',
  'toe',
  'gearing',
  'pressure',
  'diff',
  'steer',
  'ackermann',
  'suspension',
  'downforce',
]);

// Weight of each control in each grade. Each grade's weights add up to 1.
const WEIGHTS = Object.freeze({
  camber: Object.freeze({ grip: 0.16, drift: 0.14, stability: 0.12 }),
  toe: Object.freeze({ grip: 0.08, drift: 0.06, stability: 0.12 }),
  gearing: Object.freeze({ grip: 0.06, drift: 0.10, stability: 0.06 }),
  pressure: Object.freeze({ grip: 0.16, drift: 0.14, stability: 0.12 }),
  diff: Object.freeze({ grip: 0.10, drift: 0.18, stability: 0.12 }),
  steer: Object.freeze({ grip: 0.10, drift: 0.14, stability: 0.10 }),
  ackermann: Object.freeze({ grip: 0.08, drift: 0.06, stability: 0.12 }),
  suspension: Object.freeze({ grip: 0.14, drift: 0.10, stability: 0.14 }),
  downforce: Object.freeze({ grip: 0.12, drift: 0.08, stability: 0.10 }),
});

// Sweet spot for each control in each grade: ideal value and the distance at
// which the control scores 0 for that grade. The default sheet sits near every
// ideal, so it grades high.
const SWEET_SPOTS = Object.freeze({
  camber: Object.freeze({
    grip: Object.freeze({ ideal: -3.0, tolerance: 2.6 }),
    drift: Object.freeze({ ideal: -3.2, tolerance: 2.2 }),
    stability: Object.freeze({ ideal: -2.8, tolerance: 2.0 }),
  }),
  toe: Object.freeze({
    grip: Object.freeze({ ideal: 0.2, tolerance: 0.8 }),
    drift: Object.freeze({ ideal: 0.1, tolerance: 0.6 }),
    stability: Object.freeze({ ideal: 0.3, tolerance: 0.7 }),
  }),
  gearing: Object.freeze({
    grip: Object.freeze({ ideal: 4.0, tolerance: 0.8 }),
    drift: Object.freeze({ ideal: 4.05, tolerance: 0.8 }),
    stability: Object.freeze({ ideal: 4.0, tolerance: 0.8 }),
  }),
  pressure: Object.freeze({
    grip: Object.freeze({ ideal: 32, tolerance: 7 }),
    drift: Object.freeze({ ideal: 34, tolerance: 7 }),
    stability: Object.freeze({ ideal: 33, tolerance: 7 }),
  }),
  diff: Object.freeze({
    grip: Object.freeze({ ideal: 80, tolerance: 50 }),
    drift: Object.freeze({ ideal: 95, tolerance: 55 }),
    stability: Object.freeze({ ideal: 80, tolerance: 50 }),
  }),
  steer: Object.freeze({
    grip: Object.freeze({ ideal: 55, tolerance: 10 }),
    drift: Object.freeze({ ideal: 58, tolerance: 10 }),
    stability: Object.freeze({ ideal: 54, tolerance: 10 }),
  }),
  ackermann: Object.freeze({
    grip: Object.freeze({ ideal: 10, tolerance: 12 }),
    drift: Object.freeze({ ideal: 8, tolerance: 12 }),
    stability: Object.freeze({ ideal: 12, tolerance: 12 }),
  }),
  suspension: Object.freeze({
    grip: Object.freeze({ ideal: 2.6, tolerance: 2.2 }),
    drift: Object.freeze({ ideal: 2.5, tolerance: 1.9 }),
    stability: Object.freeze({ ideal: 3.0, tolerance: 2.0 }),
  }),
  downforce: Object.freeze({
    grip: Object.freeze({ ideal: 45, tolerance: 55 }),
    drift: Object.freeze({ ideal: 30, tolerance: 50 }),
    stability: Object.freeze({ ideal: 45, tolerance: 55 }),
  }),
});

// ---------------------------------------------------------------- helpers

function isNum(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function round1(value) {
  return Math.round(value * 10) / 10;
}

function round3(value) {
  return Math.round(value * 1000) / 1000;
}

function clampTo(key, value) {
  const range = SETUP_RANGES[key];
  if (!isNum(value)) return range.default;
  if (value < range.min) return range.min;
  if (value > range.max) return range.max;
  return value;
}

// 1 at the ideal value, falling in a straight line to 0 at the tolerance.
function controlScore(value, spot) {
  const distance = Math.abs(value - spot.ideal);
  if (distance >= spot.tolerance) return 0;
  return 1 - distance / spot.tolerance;
}

// ---------------------------------------------------------------- clamps

// Clamp camber in degrees to -8..-1.5.
export function clampCamber(value) {
  return clampTo('camber', value);
}

// Clamp toe in degrees to -1..1.
export function clampToe(value) {
  return clampTo('toe', value);
}

// Clamp gearing ratio to 3.2..4.8.
export function clampGearing(value) {
  return clampTo('gearing', value);
}

// Clamp tyre pressure in psi to 26..40.
export function clampPressure(value) {
  return clampTo('pressure', value);
}

// Clamp diff lock in percent to 0..100.
export function clampDiff(value) {
  return clampTo('diff', value);
}

// Clamp steering angle in degrees to 48..64.
export function clampSteer(value) {
  return clampTo('steer', value);
}

// Clamp Ackermann in percent to 0..20.
export function clampAckermann(value) {
  return clampTo('ackermann', value);
}

// Clamp suspension in Hz to 1.0..4.5.
export function clampSuspension(value) {
  return clampTo('suspension', value);
}

// Clamp downforce in percent to 0..100.
export function clampDownforce(value) {
  return clampTo('downforce', value);
}

// New setup object with every control clamped. Missing or bad controls use defaults.
export function clampSetup(setup) {
  const data = setup !== null && typeof setup === 'object' ? setup : null;
  return {
    camber: clampCamber(data ? data.camber : undefined),
    toe: clampToe(data ? data.toe : undefined),
    gearing: clampGearing(data ? data.gearing : undefined),
    pressure: clampPressure(data ? data.pressure : undefined),
    diff: clampDiff(data ? data.diff : undefined),
    steer: clampSteer(data ? data.steer : undefined),
    ackermann: clampAckermann(data ? data.ackermann : undefined),
    suspension: clampSuspension(data ? data.suspension : undefined),
    downforce: clampDownforce(data ? data.downforce : undefined),
  };
}

// ---------------------------------------------------------------- grades

// Grade a setup sheet: grip, drift and stability, each 0 to 100.
export function gradeSetup(setup) {
  const tuned = clampSetup(setup);
  let grip = 0;
  let drift = 0;
  let stability = 0;
  for (let i = 0; i < SETUP_KEYS.length; i += 1) {
    const key = SETUP_KEYS[i];
    const value = tuned[key];
    const weight = WEIGHTS[key];
    const spot = SWEET_SPOTS[key];
    grip += weight.grip * controlScore(value, spot.grip);
    drift += weight.drift * controlScore(value, spot.drift);
    stability += weight.stability * controlScore(value, spot.stability);
  }
  return {
    grip: round1(grip * 100),
    drift: round1(drift * 100),
    stability: round1(stability * 100),
  };
}

// Turn a setup into grip, drift and stability values from 0 to 1 for the game.
// Each value is baseGrip * grade / 100, with baseGrip clamped to 0 to 1.
export function applySetup(baseGrip, setup) {
  const base = isNum(baseGrip) ? (baseGrip < 0 ? 0 : baseGrip > 1 ? 1 : baseGrip) : DEFAULT_BASE_GRIP;
  const grades = gradeSetup(setup);
  return {
    grip: round3((base * grades.grip) / 100),
    drift: round3((base * grades.drift) / 100),
    stability: round3((base * grades.stability) / 100),
  };
}
