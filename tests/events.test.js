import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EVENTS,
  CAR_CLASSES,
  FLAGS,
  FLAG_LABELS,
  NEEDS_WORK_FLAGS,
  REWARD_MIN,
  REWARD_MAX,
  eventForDay,
  validateEvent,
  eventSummary,
} from '../src/events.js';

const FLAG_ORDER = ['rain', 'night', 'traffic', 'noNitro', 'tightCones', 'reverseGrid', 'tandemOnly', 'oneClass'];
const CLASS_ORDER = ['rookie', 'street', 'sport', 'muscle', 'drift', 'pro'];

function eventById(id) {
  const event = EVENTS.find((item) => item.id === id);
  assert.ok(event, 'missing event ' + id);
  return event;
}

// ---------------------------------------------------------------- data

test('EVENTS has 12 frozen events with the required fields', () => {
  assert.equal(EVENTS.length, 12);
  assert.ok(Object.isFrozen(EVENTS));
  for (const event of EVENTS) {
    assert.deepEqual(Object.keys(event), ['id', 'name', 'rule', 'flags', 'class', 'reward', 'flavour', 'needsWork']);
    assert.ok(Object.isFrozen(event), event.id);
    assert.ok(Object.isFrozen(event.flags), event.id + ' flags');
    assert.ok(Object.isFrozen(event.flavour), event.id + ' flavour');
    assert.deepEqual(Object.keys(event.flags), FLAG_ORDER);
    assert.equal(Object.keys(event.flags).length, 8);
    for (const flag of FLAG_ORDER) {
      assert.equal(typeof event.flags[flag], 'boolean', event.id + ' ' + flag);
    }
    assert.equal(typeof event.rule, 'string');
    assert.ok(event.rule.length > 10, event.id + ' rule');
    assert.ok(CLASS_ORDER.includes(event.class), event.id + ' class ' + event.class);
    assert.equal(event.name, event.name.toUpperCase());
    assert.equal(event.flavour.length, 2, event.id + ' flavour lines');
    for (const line of event.flavour) {
      assert.equal(typeof line, 'string');
      assert.ok(line.trim().length > 0);
      assert.notEqual(line, event.rule);
    }
    assert.equal(typeof event.needsWork, 'boolean');
  }
});

test('event ids, names and flavour lines are unique', () => {
  const ids = new Set(EVENTS.map((event) => event.id));
  const names = new Set(EVENTS.map((event) => event.name));
  const lines = new Set(EVENTS.flatMap((event) => event.flavour));
  assert.equal(ids.size, 12);
  assert.equal(names.size, 12);
  assert.equal(lines.size, 24);
  for (const event of EVENTS) {
    assert.match(event.id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(event.name.trim().length > 0);
  }
});

test('every event passes validateEvent', () => {
  for (const event of EVENTS) {
    assert.deepEqual(validateEvent(event), { valid: true, errors: [] }, event.id);
  }
});

test('every car class is used by at least one event', () => {
  assert.deepEqual([...CAR_CLASSES], CLASS_ORDER);
  for (const carClass of CLASS_ORDER) {
    assert.ok(EVENTS.some((event) => event.class === carClass), 'no event uses ' + carClass);
  }
  for (const event of EVENTS) assert.ok(CLASS_ORDER.includes(event.class), event.id);
});

test('all eight modifier flags are used and only tightCones and reverseGrid need work', () => {
  assert.deepEqual([...FLAGS], FLAG_ORDER);
  assert.deepEqual([...NEEDS_WORK_FLAGS], ['tightCones', 'reverseGrid']);
  for (const flag of FLAG_ORDER) {
    assert.ok(EVENTS.some((event) => event.flags[flag] === true), 'flag never used: ' + flag);
  }

  const needsWorkIds = EVENTS.filter((event) => event.needsWork).map((event) => event.id);
  const readyIds = EVENTS.filter((event) => !event.needsWork).map((event) => event.id);
  assert.deepEqual(needsWorkIds, ['cone-corridor', 'back-marker', 'grid-lock']);
  assert.equal(readyIds.length, 9);

  for (const event of EVENTS) {
    const unsupported = event.flags.tightCones || event.flags.reverseGrid;
    assert.equal(event.needsWork, unsupported, event.id);
    if (!event.needsWork) {
      assert.equal(event.flags.tightCones, false, event.id);
      assert.equal(event.flags.reverseGrid, false, event.id);
    }
  }
});

test('rewards are whole numbers in range and vary across the cards', () => {
  assert.equal(REWARD_MIN, 150);
  assert.equal(REWARD_MAX, 1000);
  assert.ok(REWARD_MIN < REWARD_MAX);
  for (const event of EVENTS) {
    assert.ok(Number.isInteger(event.reward), event.id + ' reward must be a whole number');
    assert.ok(event.reward >= REWARD_MIN, event.id + ' reward ' + event.reward + ' below ' + REWARD_MIN);
    assert.ok(event.reward <= REWARD_MAX, event.id + ' reward ' + event.reward + ' above ' + REWARD_MAX);
  }
  const rewards = EVENTS.map((event) => event.reward);
  assert.ok(Math.min(...rewards) >= REWARD_MIN + 50, 'lowest reward sits inside the range');
  assert.ok(Math.max(...rewards) <= REWARD_MAX - 50, 'highest reward sits inside the range');
  assert.ok(new Set(rewards).size >= 8, 'rewards should vary');
});

// ---------------------------------------------------------------- eventForDay

test('eventForDay gives card 1 on day 1 and cycles across 24 days', () => {
  assert.equal(EVENTS[0].id, 'rain-dance');
  const days = [];
  for (let day = 1; day <= 24; day += 1) {
    const event = eventForDay(day);
    assert.equal(event, EVENTS[(day - 1) % 12], 'day ' + day);
    days.push(event.id);
  }
  assert.deepEqual(days.slice(0, 12), EVENTS.map((event) => event.id));
  assert.deepEqual(days.slice(12), EVENTS.map((event) => event.id));
  assert.equal(days[0], days[12]);
  assert.equal(days[11], days[23]);
  assert.equal(eventForDay(1), eventForDay(13));
  assert.equal(eventForDay(1), eventForDay(25));
  assert.equal(eventForDay(12), eventForDay(24));
  assert.equal(eventForDay(12).id, 'night-shift');
  assert.equal(eventForDay(24).id, 'night-shift');
  assert.equal(eventForDay(37), EVENTS[0]);
});

test('eventForDay wraps below day 1, rounds fractions down and rejects bad input', () => {
  assert.equal(eventForDay(0), EVENTS[11]);
  assert.equal(eventForDay(-1), EVENTS[10]);
  assert.equal(eventForDay(-11), EVENTS[0]);
  assert.equal(eventForDay(1.9), EVENTS[0]);
  assert.equal(eventForDay(2.5), EVENTS[1]);
  assert.equal(eventForDay(13.99), EVENTS[0]);
  assert.equal(eventForDay(0.5), EVENTS[11]);
  for (const bad of [NaN, Infinity, -Infinity, '3', null, undefined, {}, [], true]) {
    assert.equal(eventForDay(bad), null, 'bad day ' + String(bad));
  }
});

// ---------------------------------------------------------------- validateEvent

test('validateEvent rejects unknown flags', () => {
  const base = EVENTS[0];

  const one = validateEvent({ ...base, flags: { ...base.flags, weather: true } });
  assert.equal(one.valid, false);
  assert.equal(one.errors.length, 1);
  assert.match(one.errors[0], /unknown flag "weather"/);

  const two = validateEvent({ ...base, flags: { ...base.flags, cones: true, no_nitro: false } });
  assert.equal(two.valid, false);
  assert.equal(two.errors.length, 2);
  assert.ok(two.errors.some((error) => error.includes('"cones"')));
  assert.ok(two.errors.some((error) => error.includes('"no_nitro"')));

  // Flag names are case sensitive: noNitro is known, nonitro is not.
  const wrongCase = validateEvent({ ...base, flags: { ...base.flags, nonitro: true } });
  assert.equal(wrongCase.valid, false);
  assert.ok(wrongCase.errors.some((error) => error.includes('"nonitro"')));
});

test('validateEvent rejects missing or non-boolean flags', () => {
  const base = EVENTS[0];

  const noFlags = validateEvent({ ...base, flags: undefined });
  assert.equal(noFlags.valid, false);
  assert.ok(noFlags.errors.some((error) => error.startsWith('flags:')));

  const arrayFlags = validateEvent({ ...base, flags: ['rain'] });
  assert.equal(arrayFlags.valid, false);
  assert.ok(arrayFlags.errors.some((error) => error.startsWith('flags:')));

  const stringFlag = validateEvent({ ...base, flags: { ...base.flags, rain: 'yes' } });
  assert.equal(stringFlag.valid, false);
  assert.ok(stringFlag.errors.includes('flags.rain: must be true or false'));

  const numberFlag = validateEvent({ ...base, flags: { ...base.flags, traffic: 1 } });
  assert.equal(numberFlag.valid, false);
  assert.ok(numberFlag.errors.includes('flags.traffic: must be true or false'));

  const missing = { ...base.flags };
  delete missing.oneClass;
  const missingFlag = validateEvent({ ...base, flags: missing });
  assert.equal(missingFlag.valid, false);
  assert.ok(missingFlag.errors.includes('flags.oneClass: must be true or false'));

  // Flipping known flags is fine as long as needsWork still matches.
  const flipped = validateEvent({ ...base, flags: { ...base.flags, rain: false, traffic: true } });
  assert.deepEqual(flipped, { valid: true, errors: [] });
});

test('validateEvent rejects bad id, name, rule, class, reward, flavour and needsWork', () => {
  const base = EVENTS[0];
  const cases = [
    [{ id: 'Rain Dance' }, 'id:'],
    [{ id: '' }, 'id:'],
    [{ id: 'rain--dance' }, 'id:'],
    [{ id: 42 }, 'id:'],
    [{ name: '' }, 'name:'],
    [{ name: '   ' }, 'name:'],
    [{ name: null }, 'name:'],
    [{ rule: '' }, 'rule:'],
    [{ rule: 7 }, 'rule:'],
    [{ class: 'hyper' }, 'class:'],
    [{ class: 'Street' }, 'class:'],
    [{ class: null }, 'class:'],
    [{ reward: REWARD_MIN - 1 }, 'reward:'],
    [{ reward: REWARD_MAX + 1 }, 'reward:'],
    [{ reward: 300.5 }, 'reward:'],
    [{ reward: '300' }, 'reward:'],
    [{ reward: NaN }, 'reward:'],
    [{ flavour: ['only one line'] }, 'flavour:'],
    [{ flavour: ['a', 'b', 'c'] }, 'flavour:'],
    [{ flavour: ['a', '  '] }, 'flavour:'],
    [{ flavour: 'two lines' }, 'flavour:'],
    [{ flavour: [1, 2] }, 'flavour:'],
    [{ needsWork: 'yes' }, 'needsWork: must be true or false'],
    [{ needsWork: 1 }, 'needsWork: must be true or false'],
  ];
  for (const [change, expected] of cases) {
    const result = validateEvent({ ...base, ...change });
    assert.equal(result.valid, false, JSON.stringify(change));
    assert.ok(
      result.errors.some((error) => error.startsWith(expected)),
      JSON.stringify(change) + ' -> ' + JSON.stringify(result.errors),
    );
  }

  // Boundary rewards are accepted.
  assert.deepEqual(validateEvent({ ...base, reward: REWARD_MIN }), { valid: true, errors: [] });
  assert.deepEqual(validateEvent({ ...base, reward: REWARD_MAX }), { valid: true, errors: [] });

  // Not an object at all.
  for (const bad of [null, undefined, 'event', 7, [], true]) {
    const result = validateEvent(bad);
    assert.equal(result.valid, false);
    assert.deepEqual(result.errors, ['event: must be an object']);
  }
});

test('validateEvent checks needsWork against tightCones and reverseGrid', () => {
  const base = EVENTS[0]; // rain only, needsWork false

  // A new-system flag is set, but needsWork is left false.
  const hiddenCones = validateEvent({ ...base, flags: { ...base.flags, tightCones: true } });
  assert.equal(hiddenCones.valid, false);
  assert.ok(hiddenCones.errors.includes('needsWork: must be true when tightCones or reverseGrid is set'));

  const hiddenGrid = validateEvent({ ...base, flags: { ...base.flags, reverseGrid: true }, needsWork: false });
  assert.equal(hiddenGrid.valid, false);
  assert.ok(hiddenGrid.errors.includes('needsWork: must be true when tightCones or reverseGrid is set'));

  // needsWork is true, but no unsupported flag is set.
  const cone = eventById('cone-corridor');
  const overclaimed = validateEvent({ ...cone, flags: { ...cone.flags, tightCones: false } });
  assert.equal(overclaimed.valid, false);
  assert.ok(overclaimed.errors.includes('needsWork: must be false when tightCones and reverseGrid are off'));

  // Turning the grid flag off makes that card ready to build.
  const grid = eventById('back-marker');
  const ready = validateEvent({ ...grid, flags: { ...grid.flags, reverseGrid: false }, needsWork: false });
  assert.deepEqual(ready, { valid: true, errors: [] });

  // Both unsupported flags on a ready base event: valid once needsWork is true.
  const both = validateEvent({
    ...base,
    flags: { ...base.flags, tightCones: true, reverseGrid: true },
    needsWork: true,
  });
  assert.deepEqual(both, { valid: true, errors: [] });
});

// ---------------------------------------------------------------- eventSummary

test('eventSummary gives one short HUD string for every event', () => {
  const expected = {
    'rain-dance': 'RAIN DANCE | rain | street class | 300 cr',
    'midnight-lot': 'MIDNIGHT LOT | night, one class | rookie class | 250 cr',
    'rush-hour-hero': 'RUSH HOUR HERO | traffic | street class | 400 cr',
    'quiet-knockout': 'QUIET KNOCKOUT | no nitro, one class | sport class | 500 cr',
    'neon-drizzle': 'NEON DRIZZLE | rain, night, one class | drift class | 450 cr',
    'twin-slide': 'TWIN SLIDE | tandem only | drift class | 550 cr',
    'mirror-run': 'MIRROR RUN | night, tandem only, one class | street class | 600 cr',
    'wet-rush': 'WET RUSH | rain, traffic, no nitro, one class | muscle class | 650 cr',
    'cone-corridor': 'CONE CORRIDOR | tight cones | rookie class | 350 cr | needs work',
    'back-marker': 'BACK MARKER | reverse grid | muscle class | 700 cr | needs work',
    'grid-lock': 'GRID LOCK | reverse grid, one class | pro class | 900 cr | needs work',
    'night-shift': 'NIGHT SHIFT | night, traffic, one class | sport class | 550 cr',
  };
  assert.equal(Object.keys(expected).length, 12);
  for (const event of EVENTS) {
    const summary = eventSummary(event);
    assert.equal(summary, expected[event.id], event.id);
    assert.ok(summary.length <= 80, event.id + ' summary too long: ' + summary.length);
    assert.ok(summary.startsWith(event.name + ' | '), event.id);
    assert.ok(summary.includes(' | ' + event.class + ' class | '), event.id);
    assert.ok(summary.includes(' | ' + event.reward + ' cr'), event.id);
    assert.equal(summary.endsWith(' | needs work'), event.needsWork, event.id);
  }
});

test('eventSummary handles no modifiers, missing fields and bad input', () => {
  assert.equal(eventSummary(null), '');
  assert.equal(eventSummary(undefined), '');
  assert.equal(eventSummary('RAIN DANCE'), '');
  assert.equal(eventSummary([]), '');

  const plainFlags = {};
  for (const flag of FLAGS) plainFlags[flag] = false;
  const plain = { name: 'OPEN LOT', flags: plainFlags, class: 'street', reward: 200, needsWork: false };
  assert.equal(eventSummary(plain), 'OPEN LOT | no modifiers | street class | 200 cr');

  assert.equal(eventSummary({ flags: { rain: true } }), 'EVENT | rain | any class | no reward');
  assert.equal(eventSummary({ flags: plainFlags }), 'EVENT | no modifiers | any class | no reward');
  assert.equal(
    eventSummary({ name: 'NIGHT RUN', flags: { night: true, tandemOnly: true }, class: 'drift', reward: 500, needsWork: true }),
    'NIGHT RUN | night, tandem only | drift class | 500 cr | needs work',
  );

  // Unknown flags are ignored in the summary text.
  assert.equal(
    eventSummary({ name: 'ODD', flags: { rain: true, weather: true }, class: 'pro', reward: 600, needsWork: false }),
    'ODD | rain | pro class | 600 cr',
  );

  // A hand-built event with tightCones set still gets the needs work marker.
  assert.equal(
    eventSummary({ name: 'CONES', flags: { tightCones: true }, class: 'rookie', reward: 350, needsWork: false }),
    'CONES | tight cones | rookie class | 350 cr | needs work',
  );

  // Labels exist for every flag, in flag order.
  assert.deepEqual(Object.keys(FLAG_LABELS), [...FLAGS]);
  for (const flag of FLAGS) {
    assert.equal(typeof FLAG_LABELS[flag], 'string');
    assert.ok(FLAG_LABELS[flag].length > 0);
  }
});
