import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PAINTS,
  RIMS,
  SPOILERS,
  KITS,
  FINISHES,
  LOOK_KINDS,
  EFFECT_CAP,
  PAINT_PRICE_MIN,
  PAINT_PRICE_MAX,
  LOOK_PRICE_MIN,
  LOOK_PRICE_MAX,
  paintById,
  buyLook,
  lookStats,
  lookKey,
} from '../src/paint.js';

const HEX = /^#[0-9A-F]{6}$/;
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function paint(id) {
  const item = paintById(id);
  assert.ok(item, 'missing paint ' + id);
  return item;
}

// ---------------------------------------------------------------- paints

test('PAINTS has 12 frozen original paints with name, colour pair, finish and price', () => {
  assert.equal(PAINTS.length, 12);
  assert.ok(Object.isFrozen(PAINTS));
  assert.deepEqual([...FINISHES], ['gloss', 'matte', 'metallic', 'pearl']);
  for (const item of PAINTS) {
    assert.deepEqual(Object.keys(item), ['id', 'name', 'colours', 'finish', 'price']);
    assert.ok(Object.isFrozen(item), item.id);
    assert.ok(Array.isArray(item.colours), item.id + ' colours');
    assert.ok(Object.isFrozen(item.colours), item.id + ' colours');
    assert.equal(item.colours.length, 2, item.id + ' colour pair');
    assert.ok(FINISHES.includes(item.finish), item.id + ' finish ' + item.finish);
    assert.equal(typeof item.name, 'string');
    assert.ok(item.name.trim().length > 0, item.id + ' name');
    assert.ok(Number.isInteger(item.price), item.id + ' price must be whole');
  }
});

test('paint ids and names are unique and every finish is used', () => {
  const ids = new Set(PAINTS.map((item) => item.id));
  const names = new Set(PAINTS.map((item) => item.name));
  assert.equal(ids.size, 12);
  assert.equal(names.size, 12);
  for (const item of PAINTS) {
    assert.match(item.id, SLUG, item.id);
    assert.equal(item.name, item.name.trim());
  }
  for (const finish of FINISHES) {
    assert.equal(PAINTS.filter((item) => item.finish === finish).length, 3, finish + ' paints');
  }
  // PAINTS is sorted by finish in FINISHES order.
  const order = PAINTS.map((item) => FINISHES.indexOf(item.finish));
  for (let i = 1; i < order.length; i += 1) {
    assert.ok(order[i] >= order[i - 1], 'finish order at ' + PAINTS[i].id);
  }
});

test('paint hex colours are valid and every colour pair is different', () => {
  const seen = new Set();
  for (const item of PAINTS) {
    const [primary, secondary] = item.colours;
    assert.match(primary, HEX, item.id + ' primary ' + primary);
    assert.match(secondary, HEX, item.id + ' secondary ' + secondary);
    assert.notEqual(primary, secondary, item.id + ' pair must differ');
    seen.add(primary);
    seen.add(secondary);
  }
  assert.equal(seen.size, 24, 'every hex colour should be unique');
});

test('paint prices are whole credits in range and rise by finish tier', () => {
  assert.equal(PAINT_PRICE_MIN, 500);
  assert.equal(PAINT_PRICE_MAX, 2500);
  assert.ok(PAINT_PRICE_MIN < PAINT_PRICE_MAX);
  for (const item of PAINTS) {
    assert.ok(Number.isInteger(item.price), item.id + ' price');
    assert.ok(item.price >= PAINT_PRICE_MIN, item.id + ' price ' + item.price + ' below ' + PAINT_PRICE_MIN);
    assert.ok(item.price <= PAINT_PRICE_MAX, item.id + ' price ' + item.price + ' above ' + PAINT_PRICE_MAX);
  }
  for (let i = 1; i < PAINTS.length; i += 1) {
    assert.ok(PAINTS[i].price > PAINTS[i - 1].price, 'price order at ' + PAINTS[i].id);
  }
  const finishPrices = (finish) => PAINTS.filter((item) => item.finish === finish).map((item) => item.price);
  const tierMin = (finish) => Math.min(...finishPrices(finish));
  const tierMax = (finish) => Math.max(...finishPrices(finish));
  assert.ok(tierMin('matte') > tierMax('gloss'), 'matte paints cost more than gloss paints');
  assert.ok(tierMin('metallic') > tierMax('matte'), 'metallic paints cost more than matte paints');
  assert.ok(tierMin('pearl') > tierMax('metallic'), 'pearl paints cost more than metallic paints');
});

// ---------------------------------------------------------------- rims, spoilers, kits

test('RIMS, SPOILERS and KITS have the right counts, shape and prices', () => {
  assert.deepEqual([...LOOK_KINDS], ['paint', 'rim', 'spoiler', 'kit']);
  assert.equal(RIMS.length, 3);
  assert.equal(SPOILERS.length, 3);
  assert.equal(KITS.length, 2);
  assert.equal(LOOK_PRICE_MIN, 300);
  assert.equal(LOOK_PRICE_MAX, 2500);
  assert.ok(LOOK_PRICE_MIN < LOOK_PRICE_MAX);
  for (const list of [RIMS, SPOILERS, KITS]) {
    assert.ok(Object.isFrozen(list));
    for (const item of list) {
      assert.deepEqual(Object.keys(item), ['id', 'name', 'price', 'effect']);
      assert.ok(Object.isFrozen(item), item.id);
      assert.ok(Object.isFrozen(item.effect), item.id + ' effect');
      assert.deepEqual(Object.keys(item.effect), ['weight', 'downforce']);
      assert.match(item.id, SLUG, item.id);
      assert.equal(typeof item.name, 'string');
      assert.ok(item.name.trim().length > 0, item.id + ' name');
      assert.ok(Number.isInteger(item.price), item.id + ' price must be whole');
      assert.ok(item.price >= LOOK_PRICE_MIN, item.id + ' price ' + item.price + ' below ' + LOOK_PRICE_MIN);
      assert.ok(item.price <= LOOK_PRICE_MAX, item.id + ' price ' + item.price + ' above ' + LOOK_PRICE_MAX);
    }
    for (let i = 1; i < list.length; i += 1) {
      assert.ok(list[i].price > list[i - 1].price, 'price order at ' + list[i].id);
    }
  }
});

test('all look ids and names are unique across paints, rims, spoilers and kits', () => {
  const all = [...PAINTS, ...RIMS, ...SPOILERS, ...KITS];
  assert.equal(all.length, 20);
  const ids = new Set(all.map((item) => item.id));
  const names = new Set(all.map((item) => item.name));
  assert.equal(ids.size, 20);
  assert.equal(names.size, 20);
  for (const item of all) assert.match(item.id, SLUG, item.id);
});

test('every rim, spoiler and kit has a small weight or downforce effect inside the cap', () => {
  assert.equal(EFFECT_CAP, 0.05);
  const check = (item) => {
    const { weight, downforce } = item.effect;
    assert.ok(Number.isFinite(weight) && Number.isFinite(downforce), item.id);
    assert.ok(Math.abs(weight) <= EFFECT_CAP, item.id + ' weight ' + weight);
    assert.ok(Math.abs(downforce) <= EFFECT_CAP, item.id + ' downforce ' + downforce);
    assert.ok(weight !== 0 || downforce !== 0, item.id + ' should change weight or downforce');
  };
  for (const item of RIMS) {
    check(item);
    assert.ok(item.effect.weight < 0, item.id + ' rims make the car lighter');
    assert.equal(item.effect.downforce, 0, item.id + ' rims do not add downforce');
  }
  for (const item of SPOILERS) {
    check(item);
    assert.ok(item.effect.downforce > 0, item.id + ' spoilers add downforce');
    assert.ok(item.effect.weight >= 0, item.id + ' spoilers do not remove weight');
  }
  for (const item of KITS) {
    check(item);
    assert.ok(item.effect.downforce > 0, item.id + ' kits add downforce');
    assert.notEqual(item.effect.weight, 0, item.id + ' kits change weight');
  }
});

// ---------------------------------------------------------------- paintById

test('paintById finds paints and returns null for anything else', () => {
  for (const item of PAINTS) assert.equal(paintById(item.id), item);
  assert.equal(paintById(' SUNSET-TIDE '), PAINTS[0]);
  assert.equal(paintById('Violet_Haze'), null);
  assert.equal(paintById('Sunset Tide'), null);
  assert.equal(paintById('mesh-race'), null);
  assert.equal(paintById('lip'), null);
  assert.equal(paintById('__proto__'), null);
  assert.equal(paintById(''), null);
  assert.equal(paintById(null), null);
  assert.equal(paintById(undefined), null);
  assert.equal(paintById(42), null);
});

// ---------------------------------------------------------------- buyLook

test('buyLook buys paints, rims, spoilers and kits with enough credits', () => {
  const owned = ['lip'];
  const ownedCopy = [...owned];
  const paintOut = buyLook('sunset-tide', 'paint', 1000, owned);
  assert.deepEqual(paintOut, {
    bought: true,
    id: 'sunset-tide',
    kind: 'paint',
    item: paint('sunset-tide'),
    price: 600,
    cost: 600,
    credits: 400,
    owned: ['lip', 'sunset-tide'],
    reason: 'bought',
  });
  assert.deepEqual(owned, ownedCopy);

  const rimOut = buyLook('mesh-race', 'rim', 2000, []);
  assert.equal(rimOut.bought, true);
  assert.equal(rimOut.kind, 'rim');
  assert.equal(rimOut.item, RIMS[2]);
  assert.equal(rimOut.cost, 1100);
  assert.equal(rimOut.credits, 900);
  assert.deepEqual(rimOut.owned, ['mesh-race']);

  const spoilerOut = buyLook('ducktail', 'spoiler', 900, []);
  assert.equal(spoilerOut.bought, true);
  assert.equal(spoilerOut.cost, 850);
  assert.equal(spoilerOut.credits, 50);

  // Exact credits, and an id, kind and id case with outer spaces.
  const exact = buyLook(' WIDE-BODY ', ' Kit ', 2200, ['lip']);
  assert.equal(exact.bought, true);
  assert.equal(exact.reason, 'bought');
  assert.equal(exact.id, 'wide-body');
  assert.equal(exact.kind, 'kit');
  assert.equal(exact.item, KITS[1]);
  assert.equal(exact.cost, 2200);
  assert.equal(exact.credits, 0);
  assert.deepEqual(exact.owned, ['lip', 'wide-body']);
});

test('buyLook refuses when credits are not enough and changes nothing', () => {
  const out = buyLook('violet-haze', 'paint', 2399, ['lip']);
  assert.deepEqual(out, {
    bought: false,
    id: 'violet-haze',
    kind: 'paint',
    item: paint('violet-haze'),
    price: 2400,
    cost: 0,
    credits: 2399,
    owned: ['lip'],
    reason: 'credits',
  });

  const broke = buyLook('five-spoke', 'rim', 0, []);
  assert.equal(broke.bought, false);
  assert.equal(broke.reason, 'credits');
  assert.equal(broke.price, 400);
  assert.equal(broke.cost, 0);
  assert.equal(broke.credits, 0);
  assert.deepEqual(broke.owned, []);

  const short = buyLook('sunset-tide', 'paint', 599.99, []);
  assert.equal(short.bought, false);
  assert.equal(short.reason, 'credits');
  assert.equal(short.credits, 599.99);
  assert.deepEqual(short.owned, []);

  // Bad credits count as 0, so no paid look can be bought.
  for (const bad of [-100, NaN, Infinity, '1000', null, undefined]) {
    const result = buyLook('lip', 'spoiler', bad, []);
    assert.equal(result.bought, false, 'credits ' + String(bad));
    assert.equal(result.reason, 'credits', 'credits ' + String(bad));
    assert.equal(result.credits, 0);
    assert.equal(result.cost, 0);
    assert.deepEqual(result.owned, []);
  }
});

test('buyLook reports a look that is already owned without charging', () => {
  const held = ['lip', 'sunset-tide'];
  const out = buyLook('lip', 'spoiler', 0, held);
  assert.equal(out.bought, false);
  assert.equal(out.reason, 'owned');
  assert.equal(out.id, 'lip');
  assert.equal(out.kind, 'spoiler');
  assert.equal(out.item, SPOILERS[0]);
  assert.equal(out.price, 500);
  assert.equal(out.cost, 0);
  assert.equal(out.credits, 0);
  assert.deepEqual(out.owned, held);
  assert.notEqual(out.owned, held);

  // Look objects in the owned list are read by id.
  const withObjects = buyLook('sunset-tide', 'paint', 5000, [paint('sunset-tide'), RIMS[0]]);
  assert.equal(withObjects.bought, false);
  assert.equal(withObjects.reason, 'owned');
  assert.equal(withObjects.credits, 5000);
  const cleaned = buyLook('five-spoke', 'rim', 400, ['lip', 'lip', 'LIP', 42, null, '', ' my_custom ']);
  assert.equal(cleaned.bought, true);
  assert.equal(cleaned.credits, 0);
  assert.deepEqual(cleaned.owned, ['lip', 'my_custom', 'five-spoke']);
});

test('buyLook rejects unknown ids and kinds without throwing', () => {
  const unknownId = buyLook('gold', 'rim', 5000, ['lip']);
  assert.deepEqual(unknownId, {
    bought: false,
    id: 'gold',
    kind: 'rim',
    item: null,
    price: 0,
    cost: 0,
    credits: 5000,
    owned: ['lip'],
    reason: 'unknown',
  });

  // A spoiler id in the rim slot, and a paint id in the kit slot.
  const wrongKind = buyLook('lip', 'rim', 5000, []);
  assert.equal(wrongKind.bought, false);
  assert.equal(wrongKind.reason, 'unknown');
  assert.equal(wrongKind.item, null);
  assert.equal(wrongKind.kind, 'rim');
  assert.equal(wrongKind.id, 'lip');
  assert.equal(wrongKind.price, 0);
  assert.equal(buyLook('sunset-tide', 'kit', 5000, []).reason, 'unknown');

  const unknownKind = buyLook('lip', 'decal', 5000, []);
  assert.equal(unknownKind.bought, false);
  assert.equal(unknownKind.reason, 'unknown');
  assert.equal(unknownKind.item, null);
  assert.equal(unknownKind.kind, 'decal');
  assert.equal(unknownKind.id, 'lip');
  assert.equal(unknownKind.credits, 5000);

  const badId = buyLook(null, 'paint', 5000, null);
  assert.equal(badId.bought, false);
  assert.equal(badId.reason, 'unknown');
  assert.equal(badId.id, null);
  assert.equal(badId.item, null);
  assert.deepEqual(badId.owned, []);

  const badKind = buyLook('lip', 7, 5000, []);
  assert.equal(badKind.reason, 'unknown');
  assert.equal(badKind.kind, null);
});

// ---------------------------------------------------------------- lookStats

test('lookStats sums the equipped rim, spoiler and kit and ignores paints', () => {
  const zero = { power: 0, grip: 0, weight: 0, downforce: 0 };
  assert.deepEqual(lookStats(), zero);
  assert.deepEqual(lookStats(null), zero);
  assert.deepEqual(lookStats({}), zero);
  assert.deepEqual(lookStats({ paint: 'violet-haze' }), zero);

  assert.deepEqual(Object.keys(lookStats({})), ['power', 'grip', 'weight', 'downforce']);

  assert.deepEqual(lookStats({ rim: 'mesh-race' }), { power: 0, grip: 0, weight: -0.025, downforce: 0 });
  assert.deepEqual(lookStats({ spoiler: 'ducktail' }), { power: 0, grip: 0, weight: 0.005, downforce: 0.02 });
  assert.deepEqual(lookStats({ kit: 'wide-body' }), { power: 0, grip: 0, weight: 0.015, downforce: 0.02 });

  assert.deepEqual(lookStats({ paint: 'violet-haze', rim: 'mesh-race', spoiler: 'big-wing', kit: 'aero-kit' }), {
    power: 0,
    grip: 0,
    weight: -0.02,
    downforce: 0.045,
  });
  assert.deepEqual(lookStats({ rim: 'deep-dish', spoiler: 'ducktail', kit: 'wide-body' }), {
    power: 0,
    grip: 0,
    weight: 0.005,
    downforce: 0.04,
  });
  assert.deepEqual(lookStats({ rim: 'five-spoke', spoiler: 'lip', kit: 'wide-body' }), {
    power: 0,
    grip: 0,
    weight: 0.005,
    downforce: 0.035,
  });
  assert.deepEqual(lookStats({ rim: 'mesh-race', spoiler: 'big-wing', kit: 'wide-body' }), {
    power: 0,
    grip: 0,
    weight: 0,
    downforce: 0.05,
  });
  assert.deepEqual(lookStats({ rim: 'mesh-race', spoiler: 'lip', kit: 'aero-kit' }), {
    power: 0,
    grip: 0,
    weight: -0.03,
    downforce: 0.03,
  });

  // Unknown, empty and wrong-kind slots count as stock.
  assert.deepEqual(lookStats({ rim: 'lip', spoiler: 'mesh-race', kit: 'nope', paint: 'nope' }), zero);
  assert.deepEqual(lookStats({ rim: 42, spoiler: '', kit: null }), zero);
  assert.deepEqual(lookStats(['mesh-race']), zero);
});

test('lookStats never changes power or grip and stays inside the cap for every combo', () => {
  const rimIds = [null, ...RIMS.map((item) => item.id)];
  const spoilerIds = [null, ...SPOILERS.map((item) => item.id)];
  const kitIds = [null, ...KITS.map((item) => item.id)];
  let combos = 0;
  let maxDownforce = 0;
  let minWeight = 0;
  let maxWeight = 0;
  for (const rim of rimIds) {
    for (const spoiler of spoilerIds) {
      for (const kit of kitIds) {
        const levels = Object.freeze({
          paint: 'violet-haze',
          rim,
          spoiler,
          kit,
        });
        const stats = lookStats(levels);
        combos += 1;
        assert.equal(stats.power, 0, 'power must stay 0');
        assert.equal(stats.grip, 0, 'grip must stay 0');
        assert.ok(Math.abs(stats.weight) <= EFFECT_CAP, 'weight ' + stats.weight + ' over cap');
        assert.ok(Math.abs(stats.downforce) <= EFFECT_CAP, 'downforce ' + stats.downforce + ' over cap');
        assert.ok(Math.abs(stats.weight * 10000 - Math.round(stats.weight * 10000)) < 1e-6, 'weight precision');
        assert.ok(Math.abs(stats.downforce * 10000 - Math.round(stats.downforce * 10000)) < 1e-6, 'downforce precision');
        maxDownforce = Math.max(maxDownforce, stats.downforce);
        minWeight = Math.min(minWeight, stats.weight);
        maxWeight = Math.max(maxWeight, stats.weight);
      }
    }
  }
  assert.equal(combos, 48);
  assert.equal(maxDownforce, 0.05);
  assert.equal(minWeight, -0.03);
  assert.equal(maxWeight, 0.025);

  // The input object is not changed.
  const levels = Object.freeze({ rim: 'mesh-race', spoiler: 'big-wing', kit: 'aero-kit' });
  lookStats(levels);
  assert.deepEqual(levels, { rim: 'mesh-race', spoiler: 'big-wing', kit: 'aero-kit' });
});

// ---------------------------------------------------------------- lookKey

test('lookKey gives a stable save key for a car and its looks', () => {
  const levels = { paint: 'sunset-tide', rim: 'deep-dish', spoiler: 'ducktail', kit: 'wide-body' };
  const key = lookKey('wedge_86', levels);
  assert.equal(key, 'wedge_86|sunset-tide|deep-dish|ducktail|wide-body');
  assert.equal(lookKey('wedge_86', levels), key);
  assert.equal(lookKey('wedge_86', { ...levels }), key);

  // The key does not depend on the key order in levels or on extra keys.
  assert.equal(
    lookKey('wedge_86', { kit: 'wide-body', spoiler: 'ducktail', rim: 'deep-dish', paint: 'sunset-tide' }),
    key,
  );
  assert.equal(lookKey('wedge_86', { ...levels, unused: 'x', rim: 'deep-dish' }), key);
  assert.equal(lookKey(' WEDGE_86 ', levels), key);

  // Unknown, empty and wrong-kind slots become stock.
  const stock = 'kei_flatbed|stock|stock|stock|stock';
  assert.equal(lookKey('kei_flatbed', {}), stock);
  assert.equal(lookKey('kei_flatbed'), stock);
  assert.equal(lookKey('kei_flatbed', null), stock);
  assert.equal(lookKey('kei_flatbed', []), stock);
  assert.equal(lookKey('kei_flatbed', { paint: 'mesh-race', rim: 'lip', spoiler: 'nope', kit: '  ' }), stock);
  assert.equal(lookKey('kei_flatbed', { paint: null, rim: undefined, spoiler: 42, kit: {} }), stock);

  // Partial looks keep stock in the empty slots.
  assert.equal(lookKey('kei_flatbed', { rim: 'five-spoke' }), 'kei_flatbed|stock|five-spoke|stock|stock');

  // Different cars and different looks give different keys.
  assert.notEqual(lookKey('wedge_86', levels), lookKey('kei_flatbed', levels));
  assert.notEqual(key, lookKey('wedge_86', { ...levels, paint: 'lime-punch' }));
  assert.notEqual(key, lookKey('wedge_86', { ...levels, rim: 'five-spoke' }));
  assert.notEqual(key, lookKey('wedge_86', { ...levels, spoiler: 'lip' }));
  assert.notEqual(key, lookKey('wedge_86', { rim: 'deep-dish', spoiler: 'ducktail' }));
  assert.notEqual(lookKey('wedge_86', { rim: 'five-spoke' }), lookKey('wedge_86', { rim: 'mesh-race' }));

  // A missing or bad car id counts as "car".
  assert.equal(lookKey(null, {}), 'car|stock|stock|stock|stock');
  assert.equal(lookKey('', { rim: 'lip' }), 'car|stock|stock|stock|stock');
  assert.equal(lookKey('   ', {}), 'car|stock|stock|stock|stock');
  assert.equal(lookKey(42, { kit: 'aero-kit' }), 'car|stock|stock|stock|aero-kit');

  // Every key is a single line with no spaces.
  for (const item of PAINTS) {
    const paintKey = lookKey('prism_zero', { paint: item.id });
    assert.match(paintKey, /^\S+\|\S+\|\S+\|\S+\|\S+$/);
  }

  const frozen = Object.freeze({ rim: 'mesh-race', kit: 'aero-kit' });
  lookKey('wedge_86', frozen);
  assert.deepEqual(frozen, { rim: 'mesh-race', kit: 'aero-kit' });
});

// ---------------------------------------------------------------- full garage

test('a full looks garage costs 23400 credits and needs no extra credit', () => {
  const groups = [
    { kind: 'paint', list: PAINTS },
    { kind: 'rim', list: RIMS },
    { kind: 'spoiler', list: SPOILERS },
    { kind: 'kit', list: KITS },
  ];
  const all = groups.flatMap((group) => group.list.map((item) => ({ kind: group.kind, item })));
  let total = 0;
  for (const entry of all) total += entry.item.price;
  assert.equal(all.length, 20);
  assert.equal(total, 23400);

  const walk = (startCredits, stopBeforeLast) => {
    let credits = startCredits;
    let owned = [];
    const reasons = [];
    for (let i = 0; i < all.length; i += 1) {
      if (stopBeforeLast && i === all.length - 1) break;
      const entry = all[i];
      const out = buyLook(entry.item.id, entry.kind, credits, owned);
      assert.ok(Array.isArray(out.owned));
      reasons.push(out.reason);
      credits = out.credits;
      owned = out.owned;
    }
    return { credits, owned, reasons };
  };

  const full = walk(total, false);
  assert.equal(full.reasons.every((reason) => reason === 'bought'), true);
  assert.equal(full.credits, 0);
  assert.equal(full.owned.length, 20);
  assert.equal(new Set(full.owned).size, 20);
  assert.deepEqual(full.owned, all.map((entry) => entry.item.id));

  // One credit short: the last look (wide-body, 2200) fails and nothing changes.
  const short = walk(total - 1, true);
  assert.equal(short.credits, 2199);
  assert.equal(short.owned.length, 19);
  const last = buyLook('wide-body', 'kit', short.credits, short.owned);
  assert.equal(last.bought, false);
  assert.equal(last.reason, 'credits');
  assert.equal(last.price, 2200);
  assert.equal(last.cost, 0);
  assert.equal(last.credits, 2199);
  assert.equal(last.owned.length, 19);

  // With everything owned, every look reports owned and costs nothing.
  for (const entry of all) {
    const again = buyLook(entry.item.id, entry.kind, 0, full.owned);
    assert.equal(again.bought, false, entry.item.id);
    assert.equal(again.reason, 'owned', entry.item.id);
    assert.equal(again.cost, 0, entry.item.id);
    assert.equal(again.credits, 0, entry.item.id);
    assert.equal(again.price, entry.item.price, entry.item.id);
    assert.equal(again.owned.length, 20, entry.item.id);
  }
});
