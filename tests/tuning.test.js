import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SETUP,
  DEFAULT_BASE_GRIP,
  SETUP_RANGES,
  SETUP_KEYS,
  clampCamber,
  clampToe,
  clampGearing,
  clampPressure,
  clampDiff,
  clampSteer,
  clampAckermann,
  clampSuspension,
  clampDownforce,
  clampSetup,
  gradeSetup,
  applySetup,
} from '../src/tuning.js';

const CLAMPS = {
  camber: clampCamber,
  toe: clampToe,
  gearing: clampGearing,
  pressure: clampPressure,
  diff: clampDiff,
  steer: clampSteer,
  ackermann: clampAckermann,
  suspension: clampSuspension,
  downforce: clampDownforce,
};

// A setup close to the defaults, every control nudged a little.
const NEAR = {
  camber: -3.5,
  toe: 0.1,
  gearing: 4.1,
  pressure: 32,
  diff: 85,
  steer: 57,
  ackermann: 9,
  suspension: 2.6,
  downforce: 45,
};

// Every control far from its sweet spot.
const WILD_A = {
  camber: -8,
  toe: -1,
  gearing: 3.2,
  pressure: 40,
  diff: 0,
  steer: 64,
  ackermann: 20,
  suspension: 1.0,
  downforce: 100,
};

// The same idea at the other end of every slider.
const WILD_B = {
  camber: -1.5,
  toe: 1,
  gearing: 4.8,
  pressure: 26,
  diff: 100,
  steer: 48,
  ackermann: 0,
  suspension: 4.5,
  downforce: 0,
};

test('constants match the brief and defaults sit inside their ranges', () => {
  assert.deepEqual(SETUP_KEYS, ['camber', 'toe', 'gearing', 'pressure', 'diff', 'steer', 'ackermann', 'suspension', 'downforce']);
  assert.equal(DEFAULT_SETUP.camber, -3);
  assert.equal(DEFAULT_SETUP.toe, 0.2);
  assert.equal(DEFAULT_SETUP.gearing, 4.0);
  assert.equal(DEFAULT_SETUP.pressure, 33);
  assert.equal(DEFAULT_SETUP.diff, 90);
  assert.equal(DEFAULT_SETUP.steer, 56);
  assert.equal(DEFAULT_SETUP.ackermann, 10);
  assert.equal(DEFAULT_SETUP.suspension, 2.75);
  assert.equal(DEFAULT_SETUP.downforce, 40);

  const expected = {
    camber: [-8, -1.5],
    toe: [-1, 1],
    gearing: [3.2, 4.8],
    pressure: [26, 40],
    diff: [0, 100],
    steer: [48, 64],
    ackermann: [0, 20],
    suspension: [1.0, 4.5],
    downforce: [0, 100],
  };
  for (const key of SETUP_KEYS) {
    const range = SETUP_RANGES[key];
    assert.equal(range.min, expected[key][0]);
    assert.equal(range.max, expected[key][1]);
    assert.equal(range.default, DEFAULT_SETUP[key]);
    assert.ok(range.default >= range.min && range.default <= range.max);
  }
  assert.ok(Object.isFrozen(DEFAULT_SETUP));
  assert.ok(Object.isFrozen(SETUP_RANGES));
});

test('each control has its own clamp', () => {
  for (const key of SETUP_KEYS) {
    const clamp = CLAMPS[key];
    const { min, max, default: fallback } = SETUP_RANGES[key];
    assert.equal(typeof clamp, 'function');
    assert.equal(clamp(min - 10), min);
    assert.equal(clamp(max + 10), max);
    assert.equal(clamp(min), min);
    assert.equal(clamp(max), max);
    const inside = (min + max) / 2;
    assert.equal(clamp(inside), inside);
    assert.equal(clamp(NaN), fallback);
    assert.equal(clamp(undefined), fallback);
    assert.equal(clamp(null), fallback);
    assert.equal(clamp('3'), fallback);
    assert.equal(clamp(Infinity), fallback);
  }
});

test('clampSetup fills missing controls and clamps the rest', () => {
  const input = { camber: -99, toe: 5, gearing: 3 };
  const out = clampSetup(input);
  assert.deepEqual(out, { ...DEFAULT_SETUP, camber: -8, toe: 1, gearing: 3.2 });
  assert.deepEqual(input, { camber: -99, toe: 5, gearing: 3 });
  assert.notEqual(clampSetup(), DEFAULT_SETUP);

  assert.deepEqual(clampSetup(), DEFAULT_SETUP);
  assert.deepEqual(clampSetup(null), DEFAULT_SETUP);
  assert.deepEqual(clampSetup('bad'), DEFAULT_SETUP);

  const full = { ...DEFAULT_SETUP, pressure: 12, diff: 250, steer: 10, ackermann: -4, suspension: 0.2, downforce: 101 };
  assert.deepEqual(clampSetup(full), {
    ...DEFAULT_SETUP,
    pressure: 26,
    diff: 100,
    steer: 48,
    ackermann: 0,
    suspension: 1.0,
    downforce: 100,
  });
});

test('the default setup grades high', () => {
  const grades = gradeSetup(DEFAULT_SETUP);
  assert.deepEqual(grades, { grip: 92.7, drift: 86.8, stability: 88 });
  assert.ok(grades.grip >= 85 && grades.drift >= 85 && grades.stability >= 85);
  assert.ok(grades.grip <= 100 && grades.drift <= 100 && grades.stability <= 100);
});

test('a sweet spot near the defaults scores high', () => {
  const grades = gradeSetup(NEAR);
  assert.deepEqual(grades, { grip: 91.5, drift: 85.4, stability: 79.9 });
  assert.ok(grades.grip >= 80 && grades.drift >= 80 && grades.stability >= 75);
});

test('a wild setup scores low', () => {
  const wild = gradeSetup(WILD_A);
  const base = gradeSetup(DEFAULT_SETUP);
  assert.deepEqual(wild, { grip: 6.2, drift: 9.7, stability: 4 });
  assert.ok(wild.grip < 15 && wild.drift < 15 && wild.stability < 15);
  assert.ok(base.grip - wild.grip >= 60);
  assert.ok(base.drift - wild.drift >= 60);
  assert.ok(base.stability - wild.stability >= 60);
});

test('the opposite wild setup also scores low', () => {
  const wild = gradeSetup(WILD_B);
  const base = gradeSetup(DEFAULT_SETUP);
  assert.deepEqual(wild, { grip: 23.5, drift: 25.4, stability: 20.7 });
  assert.ok(wild.grip < 30 && wild.drift < 30 && wild.stability < 30);
  assert.ok(base.grip - wild.grip >= 50);
  assert.ok(base.drift - wild.drift >= 50);
  assert.ok(base.stability - wild.stability >= 50);
});

test('gradeSetup clamps the setup the same way clampSetup does', () => {
  const odd = { camber: -99, diff: -50, pressure: 1000, toe: 'wide' };
  const direct = gradeSetup(odd);
  assert.deepEqual(direct, gradeSetup(clampSetup(odd)));
  assert.deepEqual(direct, gradeSetup({ camber: -8, diff: 0, pressure: 40 }));
});

test('gradeSetup accepts missing or partial setups and keeps only the three grades', () => {
  const base = gradeSetup(DEFAULT_SETUP);
  assert.deepEqual(gradeSetup(), base);
  assert.deepEqual(gradeSetup({}), base);
  assert.deepEqual(gradeSetup(null), base);
  assert.deepEqual(gradeSetup('bad'), base);
  assert.deepEqual(gradeSetup({ camber: -3, extra: 1 }), base);
  assert.deepEqual(Object.keys(gradeSetup(DEFAULT_SETUP)), ['grip', 'drift', 'stability']);
  assert.deepEqual(gradeSetup(Object.freeze({ ...DEFAULT_SETUP })), base);
});

test('every control moves at least one grade', () => {
  const base = gradeSetup(DEFAULT_SETUP);
  for (const key of SETUP_KEYS) {
    const range = SETUP_RANGES[key];
    const atMin = gradeSetup({ ...DEFAULT_SETUP, [key]: range.min });
    const atMax = gradeSetup({ ...DEFAULT_SETUP, [key]: range.max });
    const drop = Math.max(
      base.grip - atMin.grip,
      base.grip - atMax.grip,
      base.drift - atMin.drift,
      base.drift - atMax.drift,
      base.stability - atMin.stability,
      base.stability - atMax.stability,
    );
    assert.ok(drop >= 1, key + ' should move at least one grade by 1 point or more');
  }
});

test('applySetup turns grades into values from 0 to 1', () => {
  const grades = gradeSetup(DEFAULT_SETUP);
  const applied = applySetup(1, DEFAULT_SETUP);
  assert.deepEqual(applied, { grip: 0.927, drift: 0.868, stability: 0.88 });
  assert.equal(applied.grip, grades.grip / 100);
  assert.equal(applied.drift, grades.drift / 100);
  assert.equal(applied.stability, grades.stability / 100);

  const softer = applySetup(0.8, DEFAULT_SETUP);
  assert.deepEqual(softer, { grip: 0.742, drift: 0.694, stability: 0.704 });
  for (const value of [applied.grip, applied.drift, applied.stability, softer.grip, softer.drift, softer.stability]) {
    assert.ok(value >= 0 && value <= 1);
  }
});

test('applySetup keeps a good setup near base grip and drops a wild setup', () => {
  const good = applySetup(1, DEFAULT_SETUP);
  assert.ok(good.grip >= 0.85 && good.drift >= 0.85 && good.stability >= 0.85);

  const wildA = applySetup(1, WILD_A);
  assert.deepEqual(wildA, { grip: 0.062, drift: 0.097, stability: 0.04 });
  assert.ok(wildA.grip < 0.15 && wildA.drift < 0.15 && wildA.stability < 0.15);

  const wildB = applySetup(1, WILD_B);
  assert.deepEqual(wildB, { grip: 0.235, drift: 0.254, stability: 0.207 });
  assert.ok(wildB.grip < 0.3 && wildB.drift < 0.3 && wildB.stability < 0.3);
});

test('applySetup clamps baseGrip and handles bad baseGrip', () => {
  const full = applySetup(1, DEFAULT_SETUP);
  assert.deepEqual(applySetup(5, DEFAULT_SETUP), full);
  assert.deepEqual(applySetup(-2, DEFAULT_SETUP), { grip: 0, drift: 0, stability: 0 });

  const half = { grip: 0.464, drift: 0.434, stability: 0.44 };
  assert.equal(DEFAULT_BASE_GRIP, 0.5);
  assert.deepEqual(applySetup(0.5, DEFAULT_SETUP), half);
  assert.deepEqual(applySetup(NaN, DEFAULT_SETUP), half);
  assert.deepEqual(applySetup(undefined, DEFAULT_SETUP), half);
  assert.deepEqual(applySetup('0.8', DEFAULT_SETUP), half);
});

test('grades and applied values stay in range for many setups', () => {
  const allMin = {};
  const allMax = {};
  for (const key of SETUP_KEYS) {
    allMin[key] = SETUP_RANGES[key].min;
    allMax[key] = SETUP_RANGES[key].max;
  }
  const setups = [{}, { ...DEFAULT_SETUP }, allMin, allMax, NEAR, WILD_A, WILD_B];
  for (const key of SETUP_KEYS) {
    const range = SETUP_RANGES[key];
    setups.push({ ...DEFAULT_SETUP, [key]: range.min });
    setups.push({ ...DEFAULT_SETUP, [key]: range.max });
    setups.push({ ...DEFAULT_SETUP, [key]: (range.min + range.max) / 2 });
  }
  for (const setup of setups) {
    const grades = gradeSetup(setup);
    for (const grade of [grades.grip, grades.drift, grades.stability]) {
      assert.ok(Number.isFinite(grade));
      assert.ok(grade >= 0 && grade <= 100);
    }
    const applied = applySetup(0.9, setup);
    for (const value of [applied.grip, applied.drift, applied.stability]) {
      assert.ok(Number.isFinite(value));
      assert.ok(value >= 0 && value <= 0.9 + 1e-9);
    }
  }
});
