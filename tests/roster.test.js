import test from 'node:test';
import assert from 'node:assert/strict';
import { CARS, CLASSES, carById, carsByClass, unlockCar, starterCars } from '../src/roster.js';

// The 10 cars in the v248 game roster (game-v248-career.js), id to name.
const V248 = {
  kei_flatbed: 'KEI FLATBED',
  wedge_86: 'WEDGE 86',
  tire_wagon: 'TIRE WAGON',
  tube_kart: 'TUBE KART',
  boso_sedan: 'BOSO SEDAN',
  whale_tail: 'WHALE TAIL',
  blower_rod: 'BLOWER ROD',
  group_b: 'GROUP B',
  rig_18: 'GT3 APEX',
  prism_zero: 'PRISM ZERO',
};
const CLASS_ORDER = ['rookie', 'street', 'sport', 'muscle', 'drift', 'pro'];
const STAT_KEYS = ['power', 'grip', 'drift', 'stability', 'weight'];

function mean(className, stat) {
  const cars = carsByClass(className);
  let sum = 0;
  for (const car of cars) sum += car.stats[stat];
  return sum / cars.length;
}

// ---------------------------------------------------------------- roster data

test('CARS has 16 cars and the 10 v248 cars keep their ids and names', () => {
  assert.equal(CARS.length, 16);
  const byId = new Map(CARS.map((car) => [car.id, car]));
  for (const [id, name] of Object.entries(V248)) {
    assert.ok(byId.has(id), 'missing v248 car ' + id);
    assert.equal(byId.get(id).name, name, id);
  }
  assert.equal(Object.keys(V248).length, 10);
  assert.equal(CARS.length - Object.keys(V248).length, 6);
});

test('car ids and names are unique', () => {
  const ids = new Set(CARS.map((car) => car.id));
  const names = new Set(CARS.map((car) => car.name));
  assert.equal(ids.size, CARS.length);
  assert.equal(names.size, CARS.length);
  for (const car of CARS) {
    assert.match(car.id, /^[a-z0-9]+(_[a-z0-9]+)*$/);
    assert.equal(typeof car.name, 'string');
    assert.ok(car.name.length > 0);
    assert.equal(car.name, car.name.toUpperCase());
  }
});

test('every car has id, name, class, price and five stats', () => {
  assert.deepEqual(CLASSES, CLASS_ORDER);
  for (const car of CARS) {
    assert.deepEqual(Object.keys(car), ['id', 'name', 'class', 'price', 'stats']);
    assert.deepEqual(Object.keys(car.stats), STAT_KEYS);
    assert.ok(CLASS_ORDER.includes(car.class), car.id + ' class ' + car.class);
    assert.ok(Number.isInteger(car.price) && car.price >= 0, car.id + ' price ' + car.price);
    for (const stat of STAT_KEYS) assert.equal(typeof car.stats[stat], 'number', car.id + ' ' + stat);
  }
});

test('all stats are 0 to 1 numbers', () => {
  for (const car of CARS) {
    for (const stat of STAT_KEYS) {
      const value = car.stats[stat];
      assert.ok(Number.isFinite(value), car.id + ' ' + stat);
      assert.ok(value >= 0 && value <= 1, car.id + ' ' + stat + ' = ' + value);
    }
  }
});

test('every class has cars and the class lists cover the roster', () => {
  assert.equal(CLASSES.length, 6);
  assert.deepEqual(CLASS_ORDER.map((name) => carsByClass(name).length), [3, 3, 3, 2, 3, 2]);
  let total = 0;
  for (const name of CLASS_ORDER) {
    const cars = carsByClass(name);
    assert.ok(cars.length > 0, name + ' is empty');
    total += cars.length;
    for (const car of cars) assert.equal(car.class, name);
  }
  assert.equal(total, 16);
  const all = CLASS_ORDER.flatMap((name) => carsByClass(name).map((car) => car.id));
  assert.deepEqual(all, CARS.map((car) => car.id));
});

test('prices rise with class and follow the roster order', () => {
  assert.ok(!CLASS_ORDER.includes('constructor'));
  for (let i = 0; i < CLASS_ORDER.length - 1; i += 1) {
    const lower = carsByClass(CLASS_ORDER[i]).map((car) => car.price);
    const higher = carsByClass(CLASS_ORDER[i + 1]).map((car) => car.price);
    const maxLower = Math.max(...lower);
    const minHigher = Math.min(...higher);
    assert.ok(
      minHigher > maxLower,
      CLASS_ORDER[i] + ' max ' + maxLower + ' vs ' + CLASS_ORDER[i + 1] + ' min ' + minHigher,
    );
  }
  for (let i = 1; i < CARS.length; i += 1) {
    assert.ok(CARS[i].price > CARS[i - 1].price, 'price order at ' + CARS[i].id);
    const prevClass = CLASS_ORDER.indexOf(CARS[i - 1].class);
    const nextClass = CLASS_ORDER.indexOf(CARS[i].class);
    assert.ok(nextClass >= prevClass, 'class order at ' + CARS[i].id);
  }
  assert.equal(CARS[0].class, 'rookie');
  assert.equal(CARS[CARS.length - 1].class, 'pro');
});

test('each class has its own feel', () => {
  // drift has the highest mean drift
  for (const name of CLASS_ORDER) {
    if (name !== 'drift') assert.ok(mean('drift', 'drift') > mean(name, 'drift'), 'drift vs ' + name);
  }
  // pro leads power, grip and stability
  for (const stat of ['power', 'grip', 'stability']) {
    for (const name of CLASS_ORDER) {
      if (name !== 'pro') assert.ok(mean('pro', stat) > mean(name, stat), 'pro ' + stat + ' vs ' + name);
    }
  }
  // muscle is the heaviest and has the lowest grip
  for (const name of CLASS_ORDER) {
    if (name === 'muscle') continue;
    assert.ok(mean('muscle', 'weight') > mean(name, 'weight'), 'muscle weight vs ' + name);
    assert.ok(mean('muscle', 'grip') < mean(name, 'grip'), 'muscle grip vs ' + name);
  }
  // rookie has the lowest power
  for (const name of CLASS_ORDER) {
    if (name !== 'rookie') assert.ok(mean('rookie', 'power') < mean(name, 'power'), 'rookie power vs ' + name);
  }
  // sport has the second best grip, behind pro
  for (const name of CLASS_ORDER) {
    if (name === 'pro' || name === 'sport') continue;
    assert.ok(mean('sport', 'grip') > mean(name, 'grip'), 'sport grip vs ' + name);
  }
});

// ---------------------------------------------------------------- lookups

test('carById finds each car and returns null for unknown or bad ids', () => {
  for (const car of CARS) assert.equal(carById(car.id), car);
  assert.equal(carById(' kei_flatbed '), CARS[0]);
  assert.equal(carById('WEDGE_86'), carById('wedge_86'));
  assert.equal(carById('kei-flatbed'), null);
  assert.equal(carById('nitrous'), null);
  assert.equal(carById('__proto__'), null);
  assert.equal(carById(''), null);
  assert.equal(carById(null), null);
  assert.equal(carById(undefined), null);
  assert.equal(carById(42), null);
});

test('carsByClass returns a new list in price order and ignores case', () => {
  assert.deepEqual(carsByClass('rookie').map((car) => car.id), ['kei_flatbed', 'pocket_hatch', 'rental_rocket']);
  assert.deepEqual(carsByClass('street').map((car) => car.id), ['wedge_86', 'panel_van', 'sunday_coupe']);
  assert.deepEqual(carsByClass('sport').map((car) => car.id), ['tube_kart', 'group_b', 'track_hatch']);
  assert.deepEqual(carsByClass('muscle').map((car) => car.id), ['blower_rod', 'torque_box']);
  assert.deepEqual(carsByClass('drift').map((car) => car.id), ['tire_wagon', 'boso_sedan', 'whale_tail']);
  assert.deepEqual(carsByClass('pro').map((car) => car.id), ['rig_18', 'prism_zero']);

  const street = carsByClass('street');
  assert.notEqual(street, carsByClass('street'));
  assert.deepEqual(carsByClass(' Street ').map((car) => car.id), street.map((car) => car.id));
  street.pop();
  assert.equal(carsByClass('street').length, 3);

  assert.deepEqual(carsByClass('hyper'), []);
  assert.deepEqual(carsByClass(''), []);
  assert.deepEqual(carsByClass('constructor'), []);
  assert.deepEqual(carsByClass(null), []);
  assert.deepEqual(carsByClass(7), []);
});

test('starterCars is the free car a new player owns', () => {
  const starters = starterCars();
  assert.deepEqual(starters.map((car) => car.id), ['kei_flatbed']);
  assert.equal(starters[0], carById('kei_flatbed'));
  assert.equal(starters[0].price, 0);
  assert.equal(starters[0].class, 'rookie');
  assert.deepEqual(starters, CARS.filter((car) => car.price === 0));
  assert.notEqual(starters, starterCars());
  starters.length = 0;
  assert.equal(starterCars().length, 1);
});

// ---------------------------------------------------------------- unlockCar

test('unlockCar buys a car when credits are enough', () => {
  const owned = ['kei_flatbed'];
  const ownedCopy = [...owned];
  const out = unlockCar('wedge_86', 10000, owned);
  assert.deepEqual(out, {
    unlocked: true,
    id: 'wedge_86',
    car: carById('wedge_86'),
    price: 6500,
    cost: 6500,
    credits: 3500,
    owned: ['kei_flatbed', 'wedge_86'],
    reason: 'bought',
  });
  assert.deepEqual(owned, ownedCopy);

  const exact = unlockCar('wedge_86', 6500, []);
  assert.equal(exact.unlocked, true);
  assert.equal(exact.reason, 'bought');
  assert.equal(exact.cost, 6500);
  assert.equal(exact.credits, 0);
  assert.deepEqual(exact.owned, ['wedge_86']);

  // The free starter car costs nothing, even with no credits.
  const free = unlockCar('kei_flatbed', 0, []);
  assert.deepEqual(free, {
    unlocked: true,
    id: 'kei_flatbed',
    car: carById('kei_flatbed'),
    price: 0,
    cost: 0,
    credits: 0,
    owned: ['kei_flatbed'],
    reason: 'bought',
  });
});

test('unlockCar refuses when credits are not enough and changes nothing', () => {
  const out = unlockCar('prism_zero', 129999, ['kei_flatbed']);
  assert.deepEqual(out, {
    unlocked: false,
    id: 'prism_zero',
    car: carById('prism_zero'),
    price: 130000,
    cost: 0,
    credits: 129999,
    owned: ['kei_flatbed'],
    reason: 'credits',
  });

  const broke = unlockCar('wedge_86', 0, []);
  assert.equal(broke.unlocked, false);
  assert.equal(broke.reason, 'credits');
  assert.equal(broke.price, 6500);
  assert.equal(broke.cost, 0);
  assert.equal(broke.credits, 0);
  assert.deepEqual(broke.owned, []);

  const short = unlockCar('wedge_86', 6499.99, []);
  assert.equal(short.unlocked, false);
  assert.equal(short.reason, 'credits');
  assert.equal(short.credits, 6499.99);
  assert.deepEqual(short.owned, []);
});

test('unlockCar does not charge for a car that is already owned', () => {
  const held = ['kei_flatbed', 'wedge_86'];
  const out = unlockCar('wedge_86', 0, held);
  assert.equal(out.unlocked, true);
  assert.equal(out.reason, 'owned');
  assert.equal(out.id, 'wedge_86');
  assert.equal(out.car, carById('wedge_86'));
  assert.equal(out.price, 6500);
  assert.equal(out.cost, 0);
  assert.equal(out.credits, 0);
  assert.deepEqual(out.owned, held);
  assert.notEqual(out.owned, held);

  // Car objects in the owned list are read by id.
  const withObjects = unlockCar('wedge_86', 500, [carById('kei_flatbed'), carById('wedge_86')]);
  assert.equal(withObjects.unlocked, true);
  assert.equal(withObjects.reason, 'owned');
  assert.equal(withObjects.credits, 500);
  assert.deepEqual(withObjects.owned, ['kei_flatbed', 'wedge_86']);
});

test('unlockCar cleans the owned list: ids normalized, duplicates and junk dropped', () => {
  const held = ['kei_flatbed', 'kei_flatbed', 'KEI_FLATBED', 42, null, '', ' my_custom_car '];
  const out = unlockCar('wedge_86', 10000, held);
  assert.equal(out.reason, 'bought');
  assert.equal(out.credits, 3500);
  assert.deepEqual(out.owned, ['kei_flatbed', 'my_custom_car', 'wedge_86']);
  assert.deepEqual(held, ['kei_flatbed', 'kei_flatbed', 'KEI_FLATBED', 42, null, '', ' my_custom_car ']);
});

test('unlockCar rejects unknown ids and bad input without throwing', () => {
  const unknown = unlockCar('nitrous', 5000, ['kei_flatbed']);
  assert.deepEqual(unknown, {
    unlocked: false,
    id: 'nitrous',
    car: null,
    price: 0,
    cost: 0,
    credits: 5000,
    owned: ['kei_flatbed'],
    reason: 'unknown',
  });

  const badId = unlockCar(null, 5000, null);
  assert.equal(badId.unlocked, false);
  assert.equal(badId.reason, 'unknown');
  assert.equal(badId.id, null);
  assert.equal(badId.car, null);
  assert.equal(badId.price, 0);
  assert.equal(badId.cost, 0);
  assert.equal(badId.credits, 5000);
  assert.deepEqual(badId.owned, []);

  // Bad credits count as 0, so a paid car cannot be bought.
  for (const bad of [-100, NaN, Infinity, '5000', null, undefined]) {
    const out = unlockCar('wedge_86', bad, []);
    assert.equal(out.unlocked, false, 'credits ' + String(bad));
    assert.equal(out.reason, 'credits', 'credits ' + String(bad));
    assert.equal(out.credits, 0);
    assert.deepEqual(out.owned, []);
  }

  // The free starter car still unlocks with bad credits and a bad owned list.
  const free = unlockCar('kei_flatbed', -100, 'not a list');
  assert.equal(free.unlocked, true);
  assert.equal(free.reason, 'bought');
  assert.equal(free.cost, 0);
  assert.equal(free.credits, 0);
  assert.deepEqual(free.owned, ['kei_flatbed']);

  // Id lookup ignores case and outer spaces.
  const spaced = unlockCar(' WEDGE_86 ', 6500, []);
  assert.equal(spaced.unlocked, true);
  assert.equal(spaced.id, 'wedge_86');
  assert.equal(spaced.credits, 0);
});

test('a full garage costs 570500 credits and unlocks in roster order', () => {
  let total = 0;
  for (const car of CARS) total += car.price;
  assert.equal(total, 570500);

  let credits = total;
  let owned = [];
  const order = [];
  for (const car of CARS) {
    const out = unlockCar(car.id, credits, owned);
    assert.equal(out.unlocked, true, car.id);
    assert.equal(out.reason, 'bought', car.id);
    assert.equal(out.cost, car.price, car.id);
    assert.equal(out.id, car.id);
    credits = out.credits;
    owned = out.owned;
    order.push(out.id);
  }
  assert.equal(credits, 0);
  assert.equal(owned.length, 16);
  assert.equal(new Set(owned).size, 16);
  assert.deepEqual(order, CARS.map((car) => car.id));

  // One credit short: the last car cannot be bought.
  let shortCredits = total - 1;
  let shortOwned = [];
  for (let i = 0; i < CARS.length - 1; i += 1) {
    const out = unlockCar(CARS[i].id, shortCredits, shortOwned);
    assert.equal(out.reason, 'bought', CARS[i].id);
    shortCredits = out.credits;
    shortOwned = out.owned;
  }
  assert.equal(shortCredits, 129999);
  const last = unlockCar('prism_zero', shortCredits, shortOwned);
  assert.equal(last.unlocked, false);
  assert.equal(last.reason, 'credits');
  assert.equal(last.price, 130000);
  assert.equal(last.cost, 0);
  assert.equal(last.credits, 129999);
  assert.equal(last.owned.length, 15);

  // With the full garage owned, every car reports owned and costs nothing.
  for (const car of CARS) {
    const again = unlockCar(car.id, 0, owned);
    assert.equal(again.unlocked, true, car.id);
    assert.equal(again.reason, 'owned', car.id);
    assert.equal(again.cost, 0, car.id);
    assert.equal(again.credits, 0, car.id);
    assert.deepEqual(again.owned, CARS.map((car) => car.id));
  }
});

test('the roster, its cars and stats are frozen', () => {
  assert.ok(Object.isFrozen(CARS));
  assert.ok(Object.isFrozen(CLASSES));
  for (const car of CARS) {
    assert.ok(Object.isFrozen(car), car.id);
    assert.ok(Object.isFrozen(car.stats), car.id + ' stats');
  }
  assert.throws(() => {
    CARS[0].stats.power = 1;
  }, TypeError);
  assert.throws(() => {
    carById('kei_flatbed').name = 'CHANGED';
  }, TypeError);
  assert.throws(() => {
    CARS.push({});
  }, TypeError);
  assert.throws(() => {
    CLASSES.push('bonus');
  }, TypeError);
});
