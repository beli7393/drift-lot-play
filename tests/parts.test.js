import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PARTS,
  MAX_LEVEL,
  DETACH_IMPACT_N,
  DETACH_SECONDS,
  buyPart,
  applyParts,
  detachFromImpact,
  applyDetached,
} from '../src/parts.js';

const STATS = ['power', 'grip', 'drift', 'stability'];
const BASE = { power: 0.5, grip: 0.5, drift: 0.5, stability: 0.5 };
const FULL = { engine: 3, turbo: 3, tyres: 3, suspension: 3, weight: 3, brakes: 3, spoiler: 3 };

// ---------------------------------------------------------------- PARTS

test('PARTS lists the seven parts with three levels and four stat deltas each', () => {
  assert.deepEqual(Object.keys(PARTS), ['engine', 'turbo', 'tyres', 'suspension', 'weight', 'brakes', 'spoiler']);
  assert.ok(Object.isFrozen(PARTS));
  assert.equal(MAX_LEVEL, 3);
  for (const key of Object.keys(PARTS)) {
    const part = PARTS[key];
    assert.ok(Object.isFrozen(part));
    assert.equal(part.costs.length, 3);
    assert.equal(part.deltas.length, 3);
    assert.ok(part.costs[0] > 0);
    assert.ok(part.costs[0] < part.costs[1] && part.costs[1] < part.costs[2]);
    for (const delta of part.deltas) {
      assert.deepEqual(Object.keys(delta).sort(), ['drift', 'grip', 'power', 'stability']);
      for (const stat of STATS) {
        assert.ok(Number.isFinite(delta[stat]));
        assert.ok(Math.abs(delta[stat]) <= 0.1);
      }
    }
  }
});

// ---------------------------------------------------------------- buyPart

test('buyPart buys the next level and takes the cost', () => {
  assert.deepEqual(buyPart(0, 1000, 'engine'), { bought: true, level: 1, credits: 700, cost: 300, reason: 'bought' });
  assert.deepEqual(buyPart(1, 700, 'engine'), { bought: true, level: 2, credits: 50, cost: 650, reason: 'bought' });
  assert.deepEqual(buyPart(2, 1100, 'engine'), { bought: true, level: 3, credits: 0, cost: 1100, reason: 'bought' });
});

test('buyPart reports not enough credits and buys at exact cost', () => {
  assert.deepEqual(buyPart(1, 649, 'engine'), { bought: false, level: 1, credits: 649, cost: 650, reason: 'credits' });
  assert.deepEqual(buyPart(0, 0, 'engine'), { bought: false, level: 0, credits: 0, cost: 300, reason: 'credits' });
  assert.deepEqual(buyPart(0, 299.5, 'engine'), { bought: false, level: 0, credits: 299.5, cost: 300, reason: 'credits' });
  assert.deepEqual(buyPart(1, 650, 'engine'), { bought: true, level: 2, credits: 0, cost: 650, reason: 'bought' });
});

test('buyPart stops at level 3', () => {
  assert.deepEqual(buyPart(3, 9999, 'engine'), { bought: false, level: 3, credits: 9999, cost: 0, reason: 'max' });
  assert.deepEqual(buyPart(9, 9999, 'engine'), { bought: false, level: 3, credits: 9999, cost: 0, reason: 'max' });
});

test('buyPart accepts a part object and rejects unknown parts', () => {
  assert.deepEqual(buyPart(0, 250, PARTS.tyres), { bought: true, level: 1, credits: 0, cost: 250, reason: 'bought' });
  assert.deepEqual(buyPart(0, 5000, 'nitrous'), { bought: false, level: 0, credits: 5000, cost: 0, reason: 'unknown' });
  assert.deepEqual(buyPart(0, 5000, null), { bought: false, level: 0, credits: 5000, cost: 0, reason: 'unknown' });
});

test('buyPart clamps bad levels and bad credits', () => {
  assert.deepEqual(buyPart(-2, 500, 'brakes'), { bought: true, level: 1, credits: 300, cost: 200, reason: 'bought' });
  assert.deepEqual(buyPart(NaN, 500, 'brakes'), { bought: true, level: 1, credits: 300, cost: 200, reason: 'bought' });
  assert.deepEqual(buyPart('1', 500, 'brakes'), { bought: true, level: 1, credits: 300, cost: 200, reason: 'bought' });
  assert.deepEqual(buyPart(1, -50, 'brakes'), { bought: false, level: 1, credits: 0, cost: 450, reason: 'credits' });
  assert.deepEqual(buyPart(0, Infinity, 'brakes'), { bought: false, level: 0, credits: 0, cost: 200, reason: 'credits' });
  assert.deepEqual(buyPart(1.9, 1000, 'brakes'), { bought: true, level: 2, credits: 550, cost: 450, reason: 'bought' });
});

test('a full-level build buys all 21 levels for 13500 credits', () => {
  const keys = Object.keys(PARTS);
  let total = 0;
  for (const key of keys) {
    total += PARTS[key].costs[0] + PARTS[key].costs[1] + PARTS[key].costs[2];
  }
  assert.equal(total, 13500);

  let credits = total;
  const levels = {};
  let buys = 0;
  for (const key of keys) {
    levels[key] = 0;
    for (let step = 0; step < 3; step += 1) {
      const out = buyPart(levels[key], credits, key);
      assert.equal(out.bought, true);
      assert.equal(out.reason, 'bought');
      assert.equal(out.level, levels[key] + 1);
      credits = out.credits;
      levels[key] = out.level;
      buys += 1;
    }
  }
  assert.equal(buys, 21);
  assert.equal(credits, 0);
  assert.deepEqual(levels, FULL);

  // One credit short: the last step fails and the spoiler stays at level 2.
  let shortCredits = total - 1;
  const shortLevels = {};
  let last = null;
  for (const key of keys) {
    shortLevels[key] = 0;
    for (let step = 0; step < 3; step += 1) {
      last = buyPart(shortLevels[key], shortCredits, key);
      if (!last.bought) break;
      shortCredits = last.credits;
      shortLevels[key] = last.level;
    }
  }
  assert.equal(last.bought, false);
  assert.equal(last.reason, 'credits');
  assert.equal(last.cost, 900);
  assert.equal(last.credits, 899);
  assert.deepEqual(shortLevels, { ...FULL, spoiler: 2 });
});

// ---------------------------------------------------------------- applyParts

test('a full-level build adds the expected stat deltas', () => {
  assert.deepEqual(applyParts(BASE, FULL), { power: 0.8, grip: 0.92, drift: 0.68, stability: 0.8 });
});

test('applyParts clamps totals to the 0 to 1 bounds', () => {
  assert.deepEqual(applyParts({ power: 0.9, grip: 0.9, drift: 0.9, stability: 0.9 }, FULL), {
    power: 1,
    grip: 1,
    drift: 1,
    stability: 1,
  });
  assert.deepEqual(applyParts({ power: 0.01, grip: 0.01, drift: 0.02, stability: 0.01 }, { spoiler: 3 }), {
    power: 0.01,
    grip: 0.1,
    drift: 0,
    stability: 0.1,
  });
  assert.deepEqual(applyParts({ power: -5, grip: -5, drift: -5, stability: -5 }, {}), {
    power: 0,
    grip: 0,
    drift: 0,
    stability: 0,
  });
  assert.deepEqual(applyParts({ power: 5, grip: 5, drift: 5, stability: 5 }, {}), {
    power: 1,
    grip: 1,
    drift: 1,
    stability: 1,
  });
});

test('applyParts handles zero, partial and bad levels without changing its inputs', () => {
  const levels = { engine: 1, spoiler: 2 };
  const baseCopy = { ...BASE };
  const levelsCopy = { ...levels };
  assert.deepEqual(applyParts(BASE, levels), { power: 0.54, grip: 0.56, drift: 0.47, stability: 0.56 });
  assert.deepEqual(BASE, baseCopy);
  assert.deepEqual(levels, levelsCopy);

  assert.deepEqual(applyParts(BASE, {}), BASE);
  assert.deepEqual(applyParts(BASE), BASE);
  assert.deepEqual(applyParts(BASE, null), BASE);
  assert.deepEqual(applyParts(BASE, { engine: 99, turbo: -3, tyres: 'two', weight: 2.9 }), {
    power: 0.64,
    grip: 0.54,
    drift: 0.57,
    stability: 0.52,
  });
  assert.deepEqual(applyParts(null, { engine: 1 }), { power: 0.04, grip: 0, drift: 0.01, stability: 0 });
  assert.deepEqual(applyParts(undefined, undefined), { power: 0, grip: 0, drift: 0, stability: 0 });
});

test('applyParts applies each part level delta in order', () => {
  for (const key of Object.keys(PARTS)) {
    for (let level = 1; level <= 3; level += 1) {
      const expected = { ...BASE };
      for (let i = 0; i < level; i += 1) {
        const delta = PARTS[key].deltas[i];
        for (const stat of STATS) expected[stat] += delta[stat];
      }
      for (const stat of STATS) expected[stat] = Math.round(expected[stat] * 1000) / 1000;
      assert.deepEqual(applyParts(BASE, { [key]: level }), expected, key + ' level ' + level);
    }
  }
});

// ---------------------------------------------------------------- detachFromImpact

test('detachFromImpact is false at or under 7500 N', () => {
  assert.equal(DETACH_IMPACT_N, 7500);
  assert.equal(detachFromImpact(7499, 'spoiler'), false);
  assert.equal(detachFromImpact(7499.9, 'spoiler'), false);
  assert.equal(detachFromImpact(7500, 'spoiler'), false);
  assert.equal(detachFromImpact(0, 'spoiler'), false);
  assert.equal(detachFromImpact(-9000, 'spoiler'), false);
  assert.equal(detachFromImpact(NaN, 'spoiler'), false);
  assert.equal(detachFromImpact('9000', 'spoiler'), false);
});

test('detachFromImpact is true just over 7500 N', () => {
  assert.equal(detachFromImpact(7500.1, 'spoiler'), true);
  assert.equal(detachFromImpact(7501, 'spoiler'), true);
  assert.equal(detachFromImpact(9000, 'rearWing'), true);
  assert.equal(detachFromImpact(8000, 'engine'), true);
});

// ---------------------------------------------------------------- applyDetached

test('applyDetached: a lost spoiler cuts grip by 12% and downforce by 15%', () => {
  const stats = { power: 0.8, grip: 0.8, drift: 0.68, stability: 0.8, downforce: 0.6, centerOfMass: 0.5 };
  const out = applyDetached(stats, ['spoiler']);
  assert.equal(out.grip, 0.704); // 0.8 * 0.88
  assert.equal(out.downforce, 0.51); // 0.6 * 0.85
  assert.equal(out.centerOfMass, 0.5);
  assert.equal(out.power, 0.8);
  assert.equal(out.drift, 0.68);
  assert.equal(out.stability, 0.8);
  assert.deepEqual(out.active, [{ name: 'spoiler', time: 0 }]);
  assert.deepEqual(out.culled, []);
});

test('applyDetached: a lost rear wing moves the centre of mass back 4%', () => {
  const stats = { grip: 0.8, downforce: 0.8, centerOfMass: 0.5 };
  const out = applyDetached(stats, ['rearWing']);
  assert.equal(out.grip, 0.8);
  assert.equal(out.downforce, 0.8);
  assert.equal(out.centerOfMass, 0.54);
  assert.deepEqual(out.active, [{ name: 'rearWing', time: 0 }]);

  const alias = applyDetached(stats, 'rear wing');
  assert.equal(alias.centerOfMass, 0.54);
  assert.deepEqual(alias.active, [{ name: 'rearWing', time: 0 }]);
});

test('applyDetached: spoiler and rear wing stack, clamp and apply once', () => {
  const both = applyDetached({ grip: 0.8, downforce: 0.6, centerOfMass: 0.98 }, ['spoiler', 'rear wing']);
  assert.equal(both.grip, 0.704);
  assert.equal(both.downforce, 0.51);
  assert.equal(both.centerOfMass, 1); // 0.98 + 0.04 = 1.02, clamped
  assert.deepEqual(both.active, [{ name: 'spoiler', time: 0 }, { name: 'rearWing', time: 0 }]);

  const twice = applyDetached({ grip: 0.8, downforce: 0.6 }, ['spoiler', 'spoiler']);
  assert.equal(twice.grip, 0.704);
  assert.equal(twice.downforce, 0.51);
});

test('applyDetached: a detached part stays active for 3 s, then is culled', () => {
  const stats = { grip: 0.8, downforce: 0.6, centerOfMass: 0.5 };
  assert.equal(DETACH_SECONDS, 3);

  const first = applyDetached(stats, [{ name: 'spoiler', time: 0 }], 1.5);
  assert.deepEqual(first.active, [{ name: 'spoiler', time: 1.5 }]);
  assert.deepEqual(first.culled, []);
  assert.equal(first.grip, 0.704);

  const second = applyDetached(stats, first.active, 1.0);
  assert.deepEqual(second.active, [{ name: 'spoiler', time: 2.5 }]);
  assert.deepEqual(second.culled, []);
  assert.equal(second.grip, 0.704);

  const third = applyDetached(stats, second.active, 0.5);
  assert.deepEqual(third.active, []);
  assert.deepEqual(third.culled, ['spoiler']);
  assert.equal(third.grip, 0.704); // the part is still off the car

  const later = applyDetached(stats, [{ name: 'spoiler', time: 3 }], 1);
  assert.deepEqual(later.active, []);
  assert.deepEqual(later.culled, []); // culled once only
  assert.equal(later.grip, 0.704);

  const repaired = applyDetached(stats, [], 1);
  assert.equal(repaired.grip, 0.8);
  assert.equal(repaired.downforce, 0.6);

  const jump = applyDetached(stats, 'spoiler', 10);
  assert.deepEqual(jump.active, []);
  assert.deepEqual(jump.culled, ['spoiler']);
  assert.equal(jump.grip, 0.704);
});

test('applyDetached: bad input uses defaults, never throws and does not change inputs', () => {
  const defaults = {
    power: 0,
    grip: 1,
    drift: 0,
    stability: 0,
    downforce: 1,
    centerOfMass: 0.5,
    active: [],
    culled: [],
  };
  assert.deepEqual(applyDetached(), defaults);
  assert.deepEqual(applyDetached(null, null, -5), defaults);

  const odd = applyDetached({ grip: '0.8', downforce: NaN, centerOfMass: 'mid' }, 'engine', 'soon');
  assert.deepEqual(odd, {
    power: 0,
    grip: 1,
    drift: 0,
    stability: 0,
    downforce: 1,
    centerOfMass: 0.5,
    active: [{ name: 'engine', time: 0 }],
    culled: [],
  });
  assert.equal(applyDetached({ grip: 0.8 }, 'engine').grip, 0.8);

  const stats = Object.freeze({ grip: 0.8, downforce: 0.6, centerOfMass: 0.5 });
  const list = Object.freeze([Object.freeze({ name: 'spoiler', time: 0 })]);
  const out = applyDetached(stats, list, 0.25);
  assert.equal(out.grip, 0.704);
  assert.deepEqual(out.active, [{ name: 'spoiler', time: 0.25 }]);
  assert.deepEqual(stats, { grip: 0.8, downforce: 0.6, centerOfMass: 0.5 });
  assert.deepEqual(list, [{ name: 'spoiler', time: 0 }]);
});
