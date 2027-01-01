import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createDriftScore,
  RATE_BASE,
  ANGLE_REF_DEG,
  SPEED_REF_KMH,
  ANGLE_MAX_DEG,
  SPEED_MAX_KMH,
  MAX_DT,
  MULTIPLIER_BASE,
  MULTIPLIER_STEP,
  MULTIPLIER_MAX,
  CHAIN_SECONDS,
  BANK_SECONDS,
  CRASH_TAKE,
  NEAR_MISS_POINTS,
  PROXIMITY_BONUS_PER_SECOND,
  LINE_BONUS,
} from '../src/drift-score.js';

function feed(scorer, n, sample) {
  let out = null;
  for (let i = 0; i < n; i += 1) out = scorer.step(sample);
  return out;
}

// 40 deg at 120 km/h for 0.25 s: reference angle and speed, dt is exact in binary.
const DRIFT = { dt: 0.25, angleDeg: 40, speedKmh: 120 };

// Same drift at 10 steps per second.
const DRIFT_10HZ = { dt: 0.1, angleDeg: 40, speedKmh: 120 };

// Straight at 120 km/h, 0.25 s steps.
const STRAIGHT = { dt: 0.25, angleDeg: 0, speedKmh: 120 };

// ---------------------------------------------------------------- constants

test('constants match the brief', () => {
  assert.equal(RATE_BASE, 100);
  assert.equal(ANGLE_REF_DEG, 40);
  assert.equal(SPEED_REF_KMH, 120);
  assert.equal(MULTIPLIER_BASE, 1);
  assert.equal(MULTIPLIER_STEP, 0.1);
  assert.equal(MULTIPLIER_MAX, 5);
  assert.equal(CHAIN_SECONDS, 2);
  assert.equal(BANK_SECONDS, 2);
  assert.equal(CRASH_TAKE, 0.30);
  assert.equal(NEAR_MISS_POINTS, 250);
  assert.equal(PROXIMITY_BONUS_PER_SECOND, 0.15);
  assert.equal(LINE_BONUS, 0.20);
});

// ---------------------------------------------------------------- straight and drift

test('straight line gives 0', () => {
  const scorer = createDriftScore();
  const out = feed(scorer, 40, STRAIGHT); // 10 s straight
  assert.equal(out.rate, 0);
  assert.equal(out.chain, 0);
  assert.equal(out.banked, 0);
  assert.equal(out.combo, 0);
  assert.equal(out.reason, 'straight');
});

test('a shallow angle or a low speed gives 0', () => {
  const shallow = feed(createDriftScore(), 20, { dt: 0.25, angleDeg: 9.9, speedKmh: 120 });
  assert.equal(shallow.rate, 0);
  assert.equal(shallow.chain, 0);
  assert.equal(shallow.combo, 0);
  assert.equal(shallow.reason, 'straight');

  const slow = feed(createDriftScore(), 20, { dt: 0.25, angleDeg: 40, speedKmh: 29.9 });
  assert.equal(slow.rate, 0);
  assert.equal(slow.chain, 0);
  assert.equal(slow.combo, 0);
  assert.equal(slow.reason, 'slow');
});

test('clean drift: 40 deg at 120 km/h scores 100 per second', () => {
  const scorer = createDriftScore();
  const out = feed(scorer, 10, DRIFT_10HZ); // 1 s
  assert.equal(out.rate, 100);
  assert.equal(out.chain, 0);
  assert.equal(out.banked, 0);
  assert.equal(out.combo, 100);
  assert.equal(out.reason, 'drift');
});

// ---------------------------------------------------------------- chain growth and cap

test('chain grows by 1 every 2 s of clean drift', () => {
  const scorer = createDriftScore();
  const before = feed(scorer, 7, DRIFT); // 1.75 s
  assert.equal(before.chain, 0);
  assert.equal(before.rate, 100);

  const after = scorer.step(DRIFT); // 2 s: chain point 1, multiplier 1.1
  assert.equal(after.chain, 1);
  assert.equal(after.rate, 110);
  assert.equal(after.combo, 202.5);
  assert.equal(after.reason, 'drift');

  const four = feed(scorer, 8, DRIFT); // 4 s: chain point 2, multiplier 1.2
  assert.equal(four.chain, 2);
  assert.equal(four.rate, 120);
  assert.equal(four.combo, 425);
});

test('multiplier rises with chain and caps at 5', () => {
  const scorer = createDriftScore();
  const ten = feed(scorer, 40, DRIFT); // 10 s: chain 5, multiplier 1.5
  assert.equal(ten.chain, 5);
  assert.equal(ten.rate, 150);

  const eighty = feed(scorer, 280, DRIFT); // 80 s: chain 40, multiplier 5
  assert.equal(eighty.chain, 40);
  assert.equal(eighty.rate, 500);

  const more = feed(scorer, 8, DRIFT); // 82 s: chain 41, multiplier stays 5
  assert.equal(more.chain, 41);
  assert.equal(more.rate, 500);
});

// ---------------------------------------------------------------- crash and bank

test('crash takes 30 percent of the combo and banks the rest', () => {
  const scorer = createDriftScore();
  const built = feed(scorer, 8, DRIFT); // 2 s: combo 202.5, chain 1
  assert.equal(built.combo, 202.5);
  assert.equal(built.chain, 1);

  const crash = scorer.step({ dt: 0.25, crashed: 1 });
  assert.equal(crash.rate, 0);
  assert.equal(crash.chain, 0);
  assert.equal(crash.combo, 0);
  assert.equal(crash.banked, 141.75); // 202.5 * 0.70
  assert.equal(crash.reason, 'crash');

  const again = scorer.step({ dt: 0.25, crashed: true });
  assert.equal(again.banked, 141.75);
  assert.equal(again.reason, 'crash');

  const after = feed(scorer, 8, DRIFT); // chain starts again from 0
  assert.equal(after.banked, 141.75);
  assert.equal(after.chain, 1);
  assert.equal(after.rate, 110);
  assert.equal(after.combo, 202.5);
});

test('straight for 2 s banks the combo, not before', () => {
  const scorer = createDriftScore();
  const built = feed(scorer, 8, DRIFT);
  assert.equal(built.combo, 202.5);
  assert.equal(built.chain, 1);

  const almost = feed(scorer, 7, STRAIGHT); // 1.75 s
  assert.equal(almost.banked, 0);
  assert.equal(almost.combo, 202.5);
  assert.equal(almost.rate, 0);
  assert.equal(almost.reason, 'straight');

  const bank = scorer.step(STRAIGHT); // 2 s
  assert.equal(bank.banked, 202.5);
  assert.equal(bank.combo, 0);
  assert.equal(bank.rate, 0);
  assert.equal(bank.chain, 1);
  assert.equal(bank.reason, 'bank');

  const rest = scorer.step(STRAIGHT);
  assert.equal(rest.banked, 202.5);
  assert.equal(rest.reason, 'straight');

  const next = scorer.step(DRIFT); // next drift keeps chain 1
  assert.equal(next.rate, 110);
  assert.equal(next.chain, 1);
  assert.equal(next.combo, 27.5);
  assert.equal(next.banked, 202.5);
  assert.equal(next.reason, 'drift');
});

// ---------------------------------------------------------------- bonuses

test('near miss adds 250 to the combo and banks with the combo', () => {
  const scorer = createDriftScore();
  const hit = scorer.step({ dt: 0.25, angleDeg: 0, speedKmh: 120, nearMiss: 1 });
  assert.equal(hit.rate, 0);
  assert.equal(hit.combo, 250);
  assert.equal(hit.banked, 0);
  assert.equal(hit.reason, 'near-miss');

  const bank = feed(scorer, 7, STRAIGHT); // 2 s straight in total
  assert.equal(bank.banked, 250);
  assert.equal(bank.combo, 0);
  assert.equal(bank.reason, 'bank');

  const driftHit = createDriftScore().step({ dt: 0.25, angleDeg: 40, speedKmh: 120, nearMiss: 1 });
  assert.equal(driftHit.rate, 100);
  assert.equal(driftHit.combo, 275);
  assert.equal(driftHit.reason, 'near-miss');
});

test('proximity adds 15 percent per second and resets when it ends', () => {
  const scorer = createDriftScore();
  const close = { dt: 0.25, angleDeg: 40, speedKmh: 120, proximity: 1 };
  assert.equal(scorer.step(close).rate, 103.75); // 0.25 s in proximity
  assert.equal(scorer.step(close).rate, 107.5); // 0.5 s
  assert.equal(scorer.step(close).rate, 111.25); // 0.75 s
  const one = scorer.step(close); // 1 s
  assert.equal(one.rate, 115);
  assert.equal(one.combo, 109.38);

  const away = scorer.step({ dt: 0.25, angleDeg: 40, speedKmh: 120, proximity: 0 });
  assert.equal(away.rate, 100);
  assert.equal(away.combo, 134.38);
});

test('line bonus adds 20 percent while on the line', () => {
  const scorer = createDriftScore();
  const on = scorer.step({ dt: 0.25, angleDeg: 40, speedKmh: 120, onLine: 1 });
  assert.equal(on.rate, 120);
  assert.equal(on.combo, 30);

  const off = scorer.step({ dt: 0.25, angleDeg: 40, speedKmh: 120, onLine: 0 });
  assert.equal(off.rate, 100);
  assert.equal(off.combo, 55);
});

// ---------------------------------------------------------------- bad input

test('bad input: missing and wrong types never throw and give a zero state', () => {
  const scorer = createDriftScore();
  const zero = { rate: 0, chain: 0, banked: 0, combo: 0, reason: 'straight' };
  for (const bad of [undefined, null, 42, 'bad', true, []]) {
    assert.deepEqual(scorer.step(bad), zero);
  }
  const odd = scorer.step({
    dt: -5,
    angleDeg: NaN,
    speedKmh: Infinity,
    proximity: 'yes',
    onLine: {},
    nearMiss: 'x',
    crashed: 0,
  });
  assert.deepEqual(odd, zero);
});

test('bad input: dt, angle and speed are clamped to their limits', () => {
  const scorer = createDriftScore();
  const out = scorer.step({ dt: 100, angleDeg: 999, speedKmh: 99999 });
  assert.equal(out.rate, 750);
  assert.equal(out.combo, 375);
  assert.equal(out.chain, 0);
  assert.equal(out.reason, 'drift');

  const expected = RATE_BASE * (ANGLE_MAX_DEG / ANGLE_REF_DEG) * (SPEED_MAX_KMH / SPEED_REF_KMH);
  assert.equal(out.rate, Math.round(expected * 100) / 100);
  assert.equal(out.combo, Math.round(expected * MAX_DT * 100) / 100);

  const negative = createDriftScore().step({ dt: 0.25, angleDeg: -40, speedKmh: 120 });
  assert.equal(negative.rate, 100);
  assert.equal(negative.combo, 25);
  assert.equal(negative.reason, 'drift');
});

test('bad input: input objects are not changed and string numbers count as 0', () => {
  const scorer = createDriftScore();
  const frozen = Object.freeze({ dt: 0.25, angleDeg: 40, speedKmh: 120 });
  const out = scorer.step(frozen);
  assert.equal(out.rate, 100);
  assert.equal(out.combo, 25);

  const strings = createDriftScore().step({ dt: '0.25', angleDeg: '40', speedKmh: '120' });
  assert.equal(strings.rate, 0);
  assert.equal(strings.combo, 0);
  assert.equal(strings.reason, 'straight');
});

// ---------------------------------------------------------------- reset

test('reset clears banked score, chain and timers', () => {
  const scorer = createDriftScore();
  feed(scorer, 8, DRIFT);
  feed(scorer, 8, STRAIGHT); // bank 202.5
  const cleared = scorer.reset();
  assert.deepEqual(cleared, { rate: 0, chain: 0, banked: 0, combo: 0, reason: 'reset' });

  const straight = feed(scorer, 8, STRAIGHT);
  assert.equal(straight.banked, 0);
  assert.equal(straight.reason, 'straight');

  const drift = scorer.step(DRIFT);
  assert.equal(drift.rate, 100);
  assert.equal(drift.chain, 0);
  assert.equal(drift.combo, 25);
});
