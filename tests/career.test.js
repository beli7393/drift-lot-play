import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CAREER,
  ERAS,
  MAX_STARS,
  CAR_CLASSES,
  MODES,
  TRACKS,
  PAINT_TIERS,
  eventById,
  starsFor,
  careerProgress,
} from '../src/career.js';

// Best score that gives exactly the requested stars on an event.
function scoreFor(event, stars) {
  if (stars === 0) return 0;
  return event.starTargets[stars - 1];
}

// Results object with the same star count on the first count events.
function resultsForStars(count, stars) {
  const results = {};
  for (let index = 0; index < count; index += 1) {
    results[CAREER[index].id] = scoreFor(CAREER[index], stars);
  }
  return results;
}

test('data: eight career events in order, each with the full shape and a next link', () => {
  assert.equal(CAREER.length, 8);
  assert.equal(MAX_STARS, 24);
  assert.ok(Object.isFrozen(CAREER));
  assert.deepEqual(CAREER.map((event) => event.id), [
    'first-roll',
    'city-lights',
    'dock-run',
    'dock-duel',
    'coast-rush',
    'coast-heat',
    'canyon-tandem',
    'neon-finale',
  ]);
  assert.equal(new Set(CAREER.map((event) => event.id)).size, 8);
  for (let index = 0; index < CAREER.length; index += 1) {
    const event = CAREER[index];
    assert.deepEqual(Object.keys(event).sort(), [
      'carClass',
      'era',
      'id',
      'mode',
      'name',
      'next',
      'starTargets',
      'track',
    ]);
    assert.ok(Object.isFrozen(event) && Object.isFrozen(event.starTargets));
    assert.match(event.id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.equal(typeof event.name, 'string');
    assert.ok(event.name.length > 0);
    assert.equal(event.next, index + 1 < CAREER.length ? CAREER[index + 1].id : null);
  }
});

test('data: every event has rising score targets for 1, 2 and 3 stars', () => {
  let previousFirst = 0;
  let previousThird = 0;
  for (const event of CAREER) {
    assert.equal(event.starTargets.length, 3);
    for (const target of event.starTargets) {
      assert.ok(Number.isInteger(target) && target > 0);
    }
    assert.ok(event.starTargets[0] < event.starTargets[1]);
    assert.ok(event.starTargets[1] < event.starTargets[2]);
    assert.ok(event.starTargets[0] > previousFirst, event.id + ': first target should rise');
    assert.ok(event.starTargets[2] > previousThird, event.id + ': third target should rise');
    previousFirst = event.starTargets[0];
    previousThird = event.starTargets[2];
  }
  // Spot check the first and last events.
  assert.deepEqual(CAREER[0].starTargets, [3000, 6000, 10000]);
  assert.deepEqual(CAREER[7].starTargets, [15000, 30000, 50000]);
});

test('data: career tracks, modes and car classes come from the game lists', () => {
  assert.deepEqual(CAR_CLASSES, ['rookie', 'street', 'sport', 'muscle', 'drift', 'pro']);
  assert.deepEqual(MODES, [
    'free',
    'timeAttack',
    'checkpointRush',
    'elimination',
    'knockout',
    'rush',
    'trafficRun',
    'tandem',
  ]);
  assert.deepEqual(Object.keys(TRACKS), ['city', 'dock', 'coast', 'canyon', 'neondistrict']);
  assert.deepEqual(PAINT_TIERS, ['gloss', 'matte', 'metallic', 'pearl', 'custom']);
  assert.ok(Object.isFrozen(CAR_CLASSES));
  assert.ok(Object.isFrozen(MODES));
  assert.ok(Object.isFrozen(TRACKS));
  assert.ok(Object.isFrozen(PAINT_TIERS));

  assert.deepEqual(CAREER.map((event) => event.track), [
    'city',
    'city',
    'dock',
    'dock',
    'coast',
    'coast',
    'canyon',
    'neondistrict',
  ]);
  assert.deepEqual(CAREER.map((event) => event.mode), [
    'timeAttack',
    'free',
    'checkpointRush',
    'elimination',
    'rush',
    'trafficRun',
    'tandem',
    'knockout',
  ]);
  assert.deepEqual(CAREER.map((event) => event.carClass), [
    'rookie',
    'street',
    'street',
    'sport',
    'sport',
    'muscle',
    'drift',
    'pro',
  ]);
  // All eight modes are used once, and the five tracks all appear in order.
  assert.equal(new Set(CAREER.map((event) => event.mode)).size, 8);
  assert.deepEqual([...new Set(CAREER.map((event) => event.track))], Object.keys(TRACKS));
  for (const event of CAREER) {
    assert.ok(Object.prototype.hasOwnProperty.call(TRACKS, event.track));
    assert.ok(MODES.includes(event.mode));
    assert.ok(CAR_CLASSES.includes(event.carClass));
  }
});

test('data: five eras run from the 1980s to today with rising star gates and unlocks', () => {
  assert.equal(ERAS.length, 5);
  assert.ok(Object.isFrozen(ERAS));
  assert.deepEqual(ERAS.map((era) => era.id), [
    'og-eighties',
    'street-nineties',
    'tuner-2000s',
    'pro-2010s',
    'now-2020s',
  ]);
  assert.deepEqual(ERAS.map((era) => era.name), [
    'OG Lot',
    'Street Heat',
    'Tuner Boom',
    'Pro Grid',
    'Today Lot',
  ]);
  assert.deepEqual(ERAS.map((era) => era.decade), ['1980s', '1990s', '2000s', '2010s', '2020s']);
  assert.deepEqual(ERAS.map((era) => era.starsNeeded), [0, 4, 9, 15, 20]);
  for (let index = 0; index < ERAS.length; index += 1) {
    const era = ERAS[index];
    assert.deepEqual(Object.keys(era).sort(), ['decade', 'id', 'name', 'starsNeeded', 'unlocks']);
    assert.deepEqual(Object.keys(era.unlocks).sort(), ['carClass', 'paintTier', 'track']);
    assert.ok(Object.isFrozen(era) && Object.isFrozen(era.unlocks));
    assert.ok(Number.isInteger(era.starsNeeded) && era.starsNeeded >= 0);
    if (index > 0) assert.ok(era.starsNeeded > ERAS[index - 1].starsNeeded);
    assert.ok(Object.prototype.hasOwnProperty.call(TRACKS, era.unlocks.track));
    assert.ok(CAR_CLASSES.includes(era.unlocks.carClass));
    assert.ok(PAINT_TIERS.includes(era.unlocks.paintTier));
  }
  // The eras unlock the five non-starter classes in price order.
  assert.deepEqual(ERAS.map((era) => era.unlocks.carClass), ['street', 'sport', 'muscle', 'drift', 'pro']);
  assert.equal(ERAS.some((era) => era.unlocks.carClass === 'rookie'), false);
  assert.equal(CAR_CLASSES.includes('rookie'), true);
  // And each paint tier once, cheapest first.
  assert.deepEqual(ERAS.map((era) => era.unlocks.paintTier), PAINT_TIERS);
  // And each track once, in career order.
  assert.deepEqual(ERAS.map((era) => era.unlocks.track), ['city', 'dock', 'coast', 'canyon', 'neondistrict']);
});

test('data: each event sits in the era that unlocks its track, and each era gate is reachable', () => {
  const eraIndex = new Map(ERAS.map((era, index) => [era.id, index]));
  for (const event of CAREER) {
    assert.ok(eraIndex.has(event.era), event.id + ': unknown era ' + event.era);
    const index = eraIndex.get(event.era);
    assert.equal(ERAS[index].unlocks.track, event.track);
    // The class is the starter class or a class unlocked by this era or an earlier one.
    const openClasses = CAR_CLASSES.filter(
      (name) => name === 'rookie' || ERAS.slice(0, index + 1).some((era) => era.unlocks.carClass === name),
    );
    assert.ok(openClasses.includes(event.carClass), event.id + ': ' + event.carClass);
  }
  // Every era gate can be met with 3 stars on every event of the earlier eras.
  for (let index = 0; index < ERAS.length; index += 1) {
    const era = ERAS[index];
    const earlier = CAREER.filter((event) => eraIndex.get(event.era) < index);
    assert.ok(earlier.length * 3 >= era.starsNeeded, era.id + ' gate is out of reach');
  }
  // The first era starts at 0, so the first event is always open.
  assert.equal(ERAS[0].starsNeeded, 0);
});

test('eventById finds events, ignores case and outer spaces, and returns null for unknown ids', () => {
  for (const event of CAREER) {
    assert.equal(eventById(event.id), event);
    assert.equal(eventById('  ' + event.id.toUpperCase() + '  '), event);
  }
  assert.equal(eventById('First-Roll'), CAREER[0]);
  assert.equal(eventById('\tNeon-Finale\n'), CAREER[7]);
  assert.ok(Object.isFrozen(eventById('first-roll')));
  for (const junk of [
    'nope',
    '',
    '   ',
    'first roll',
    'first_roll',
    'first--roll',
    'first-roll-2',
    null,
    undefined,
    0,
    42,
    true,
    {},
    [],
    ['first-roll'],
    { id: 'first-roll' },
    { name: 'First Roll' },
  ]) {
    assert.equal(eventById(junk), null);
  }
});

test('star thresholds: each target gives its star and one point below gives the star before', () => {
  for (const event of CAREER) {
    const [one, two, three] = event.starTargets;
    assert.equal(starsFor(0, event), 0);
    assert.equal(starsFor(one - 1, event), 0);
    assert.equal(starsFor(one, event), 1);
    assert.equal(starsFor(two - 1, event), 1);
    assert.equal(starsFor(two, event), 2);
    assert.equal(starsFor(three - 1, event), 2);
    assert.equal(starsFor(three, event), 3);
    assert.equal(starsFor(three * 10, event), 3);
  }
  // Spot check FIRST ROLL: targets 3000, 6000 and 10000.
  const first = CAREER[0];
  assert.equal(starsFor(2999, first), 0);
  assert.equal(starsFor(3000, first), 1);
  assert.equal(starsFor(5999, first), 1);
  assert.equal(starsFor(6000, first), 2);
  assert.equal(starsFor(9999, first), 2);
  assert.equal(starsFor(10000, first), 3);
});

test('starsFor accepts an event id or event object, handles decimals, and junk gives 0 stars', () => {
  assert.equal(starsFor(7500, 'first-roll'), 2);
  assert.equal(starsFor(7500, '  FIRST-ROLL  '), 2);
  assert.equal(starsFor(7500, CAREER[0]), 2);
  assert.equal(starsFor(50000, 'neon-finale'), 3);
  assert.equal(starsFor(5999.99, CAREER[0]), 1);
  assert.equal(starsFor(6000.01, CAREER[0]), 2);
  assert.equal(starsFor(3000.5, 'first-roll'), 1);
  assert.equal(starsFor(2.5, 'first-roll'), 0);

  for (const junk of [undefined, null, '6000', NaN, Infinity, -Infinity, -1, -3000, true, {}, [], [6000]]) {
    assert.equal(starsFor(junk, CAREER[0]), 0);
  }
  for (const junkEvent of [
    'nope',
    '',
    '   ',
    null,
    undefined,
    42,
    {},
    [],
    { id: 'nope' },
    { starTargets: [1, 2, 3] },
  ]) {
    assert.equal(starsFor(999999, junkEvent), 0);
  }
});

test('careerProgress with no results: only the first event is open, 0 stars, first era', () => {
  const progress = careerProgress();
  assert.equal(progress.events.length, 8);
  assert.equal(progress.totalStars, 0);
  assert.equal(progress.maxStars, 24);
  assert.deepEqual(progress.unlockedEvents, ['first-roll']);
  assert.equal(progress.nextEvent, 'first-roll');
  assert.equal(progress.currentEra, ERAS[0]);
  assert.deepEqual(progress.unlockedEras, ['og-eighties']);
  assert.equal(progress.nextEra, ERAS[1]);
  assert.equal(progress.starsToNextEra, 4);
  assert.equal(progress.events[0].unlocked, true);
  assert.equal(progress.events[0].stars, 0);
  assert.equal(progress.events[0].score, 0);
  for (let index = 1; index < 8; index += 1) {
    assert.equal(progress.events[index].unlocked, false);
    assert.equal(progress.events[index].stars, 0);
    assert.equal(progress.events[index].score, 0);
  }
  assert.deepEqual(progress.starsByEvent, {
    'first-roll': 0,
    'city-lights': 0,
    'dock-run': 0,
    'dock-duel': 0,
    'coast-rush': 0,
    'coast-heat': 0,
    'canyon-tandem': 0,
    'neon-finale': 0,
  });
  assert.deepEqual(Object.keys(progress.events[0]).sort(), [
    'carClass',
    'era',
    'id',
    'mode',
    'name',
    'next',
    'score',
    'starTargets',
    'stars',
    'track',
    'unlocked',
  ]);
});

test('locked next event: event 1 unlocks event 2 only with at least 1 star', () => {
  const zero = careerProgress({ 'first-roll': 2999 });
  assert.equal(zero.events[0].stars, 0);
  assert.equal(zero.events[0].unlocked, true);
  assert.equal(zero.events[1].unlocked, false);
  assert.equal(zero.totalStars, 0);
  assert.deepEqual(zero.unlockedEvents, ['first-roll']);
  assert.equal(zero.nextEvent, 'first-roll');

  const one = careerProgress({ 'first-roll': 3000 });
  assert.equal(one.events[0].stars, 1);
  assert.equal(one.events[1].unlocked, true);
  assert.equal(one.events[1].stars, 0);
  assert.equal(one.events[2].unlocked, false);
  assert.equal(one.totalStars, 1);
  assert.deepEqual(one.unlockedEvents, ['first-roll', 'city-lights']);
  assert.equal(one.nextEvent, 'city-lights');

  const two = careerProgress({ 'first-roll': 6000 });
  assert.equal(two.events[0].stars, 2);
  assert.equal(two.events[1].unlocked, true);
  assert.equal(two.totalStars, 2);

  // A result for a locked event is ignored until the event opens.
  const lockedResult = careerProgress({ 'first-roll': 2999, 'city-lights': 13000 });
  assert.equal(lockedResult.events[1].unlocked, false);
  assert.equal(lockedResult.events[1].score, 0);
  assert.equal(lockedResult.events[1].stars, 0);
  assert.equal(lockedResult.totalStars, 0);
  assert.equal(lockedResult.starsByEvent['city-lights'], 0);
});

test('era gates: the 1990s era needs 4 stars and the 2000s era needs 9', () => {
  // 2 + 2 = 4 stars opens the 1990s era and the first dock event.
  const four = careerProgress({ 'first-roll': 6000, 'city-lights': 8000 });
  assert.equal(four.totalStars, 4);
  assert.equal(four.currentEra, ERAS[1]);
  assert.equal(four.currentEra.id, 'street-nineties');
  assert.deepEqual(four.unlockedEras, ['og-eighties', 'street-nineties']);
  assert.equal(four.nextEra, ERAS[2]);
  assert.equal(four.starsToNextEra, 5);
  assert.deepEqual(four.unlockedEvents, ['first-roll', 'city-lights', 'dock-run']);
  assert.equal(four.events[2].unlocked, true);
  assert.equal(four.events[2].stars, 0);
  assert.equal(four.events[3].unlocked, false);

  // 2 + 1 = 3 stars is not enough for the 1990s era, even with the chain open.
  const three = careerProgress({ 'first-roll': 6000, 'city-lights': 4000 });
  assert.equal(three.totalStars, 3);
  assert.equal(three.currentEra, ERAS[0]);
  assert.equal(three.nextEra, ERAS[1]);
  assert.equal(three.starsToNextEra, 1);
  assert.equal(three.events[2].unlocked, false);
  assert.equal(three.events[2].era, 'street-nineties');
  assert.deepEqual(three.unlockedEvents, ['first-roll', 'city-lights']);

  // The dock result does not count while the era is locked.
  const gated = careerProgress({ 'first-roll': 6000, 'city-lights': 4000, 'dock-run': 16000 });
  assert.equal(gated.totalStars, 3);
  assert.equal(gated.events[2].unlocked, false);
  assert.equal(gated.events[2].score, 0);
  assert.equal(gated.events[2].stars, 0);

  // 3 + 3 + 2 = 8 stars is not enough for the 2000s era.
  const eight = careerProgress({ 'first-roll': 10000, 'city-lights': 13000, 'dock-run': 10000 });
  assert.equal(eight.totalStars, 8);
  assert.equal(eight.currentEra, ERAS[1]);
  assert.equal(eight.nextEra.id, 'tuner-2000s');
  assert.equal(eight.starsToNextEra, 1);
  assert.equal(eight.events[3].unlocked, true);
  assert.equal(eight.events[4].unlocked, false);
  assert.equal(eight.events[4].era, 'tuner-2000s');

  // One more star (3 + 3 + 2 + 1 = 9) opens the 2000s era and the first coast event.
  const nine = careerProgress({
    'first-roll': 10000,
    'city-lights': 13000,
    'dock-run': 10000,
    'dock-duel': 6000,
  });
  assert.equal(nine.totalStars, 9);
  assert.equal(nine.currentEra, ERAS[2]);
  assert.equal(nine.currentEra.id, 'tuner-2000s');
  assert.deepEqual(nine.unlockedEras, ['og-eighties', 'street-nineties', 'tuner-2000s']);
  assert.equal(nine.nextEra.id, 'pro-2010s');
  assert.equal(nine.starsToNextEra, 6);
  assert.equal(nine.events[4].unlocked, true);
  assert.equal(nine.events[4].stars, 0);
  assert.equal(nine.events[5].unlocked, false);
});

test('total star maths: stars add up per event, and locked results do not count', () => {
  const results = {
    'first-roll': 7500, // 2 stars
    'city-lights': 13000, // 3 stars
    'dock-run': 16000, // 3 stars
    'dock-duel': 12000, // 2 stars
    'coast-rush': 16000, // 2 stars
    'coast-heat': 32000, // 3 stars
  };
  const progress = careerProgress(results);
  assert.deepEqual(progress.starsByEvent, {
    'first-roll': 2,
    'city-lights': 3,
    'dock-run': 3,
    'dock-duel': 2,
    'coast-rush': 2,
    'coast-heat': 3,
    'canyon-tandem': 0,
    'neon-finale': 0,
  });
  assert.equal(progress.totalStars, 15);
  assert.equal(progress.totalStars, Object.values(progress.starsByEvent).reduce((sum, stars) => sum + stars, 0));
  assert.equal(progress.maxStars, 24);
  assert.deepEqual(progress.unlockedEvents, [
    'first-roll',
    'city-lights',
    'dock-run',
    'dock-duel',
    'coast-rush',
    'coast-heat',
    'canyon-tandem',
  ]);
  assert.equal(progress.events[0].score, 7500);
  assert.equal(progress.events[0].stars, 2);
  assert.equal(progress.events[5].score, 32000);
  assert.equal(progress.events[5].stars, 3);
  assert.equal(progress.events[6].unlocked, true);
  assert.equal(progress.events[6].stars, 0);
  assert.equal(progress.events[7].unlocked, false);
  assert.equal(progress.nextEvent, 'canyon-tandem');
  assert.equal(progress.currentEra, ERAS[3]);
  assert.equal(progress.currentEra.id, 'pro-2010s');
  assert.equal(progress.nextEra, ERAS[4]);
  assert.equal(progress.starsToNextEra, 5);
});

test('unlocked events follow the chain: the next event needs at least 1 star on the one before', () => {
  // The era is open and dock-run is unlocked, but 0 stars on it keeps dock-duel locked.
  const gap = careerProgress({
    'first-roll': 10000, // 3
    'city-lights': 13000, // 3, total 6
    'dock-run': 0, // 0
    'dock-duel': 20000, // locked, ignored
  });
  assert.equal(gap.totalStars, 6);
  assert.equal(gap.currentEra, ERAS[1]);
  assert.deepEqual(gap.unlockedEvents, ['first-roll', 'city-lights', 'dock-run']);
  assert.equal(gap.events[3].unlocked, false);
  assert.equal(gap.events[3].stars, 0);
  assert.equal(gap.events[3].score, 0);
  assert.equal(gap.nextEvent, 'dock-run');

  // 3 + 3 + 1 + 1 = 8 stars: four events in a row are open, each with a star.
  const chain = careerProgress({
    'first-roll': 10000, // 3
    'city-lights': 13000, // 3, total 6
    'dock-run': 5000, // 1, total 7
    'dock-duel': 6000, // 1, total 8
  });
  assert.equal(chain.totalStars, 8);
  assert.deepEqual(chain.unlockedEvents, ['first-roll', 'city-lights', 'dock-run', 'dock-duel']);
  assert.equal(chain.events[4].unlocked, false); // 2000s era needs 9 stars
  assert.equal(chain.nextEvent, null);

  // One more star on dock-duel makes 9 and opens coast-rush.
  const next = careerProgress({
    'first-roll': 10000,
    'city-lights': 13000,
    'dock-run': 5000,
    'dock-duel': 12000, // 2 stars, total 9
  });
  assert.equal(next.totalStars, 9);
  assert.equal(next.events[4].unlocked, true);
  assert.equal(next.events[5].unlocked, false);
  assert.equal(next.nextEvent, 'coast-rush');
});

test('late era gates wait for 15 and 20 stars, and a perfect run opens everything', () => {
  const firstSix = resultsForStars(6, 3);
  const eighteen = careerProgress(firstSix);
  assert.equal(eighteen.totalStars, 18);
  assert.equal(eighteen.currentEra, ERAS[3]);
  assert.deepEqual(eighteen.unlockedEras, ['og-eighties', 'street-nineties', 'tuner-2000s', 'pro-2010s']);
  assert.equal(eighteen.events[6].unlocked, true);
  assert.equal(eighteen.events[7].unlocked, false);
  assert.equal(eighteen.nextEra, ERAS[4]);
  assert.equal(eighteen.starsToNextEra, 2);
  assert.equal(eighteen.nextEvent, 'canyon-tandem');

  // 1 star on event 7 gives 19, still short of the 2020s era.
  const nineteen = careerProgress({ ...firstSix, 'canyon-tandem': CAREER[6].starTargets[0] });
  assert.equal(nineteen.totalStars, 19);
  assert.equal(nineteen.events[6].stars, 1);
  assert.equal(nineteen.events[7].unlocked, false);
  assert.equal(nineteen.currentEra, ERAS[3]);
  assert.equal(nineteen.nextEra, ERAS[4]);
  assert.equal(nineteen.starsToNextEra, 1);

  // 2 stars on event 7 gives 20: the 2020s era and the last event open.
  const twenty = careerProgress({ ...firstSix, 'canyon-tandem': CAREER[6].starTargets[1] });
  assert.equal(twenty.totalStars, 20);
  assert.equal(twenty.currentEra, ERAS[4]);
  assert.equal(twenty.currentEra.id, 'now-2020s');
  assert.deepEqual(twenty.unlockedEras, ERAS.map((era) => era.id));
  assert.equal(twenty.nextEra, null);
  assert.equal(twenty.starsToNextEra, 0);
  assert.equal(twenty.events[7].unlocked, true);
  assert.equal(twenty.events[7].stars, 0);
  assert.equal(twenty.nextEvent, 'neon-finale');
  assert.equal(twenty.unlockedEvents.length, 8);

  // Before 20 stars the last event result does not count.
  const earlyFinale = careerProgress({ ...firstSix, 'neon-finale': 50000 });
  assert.equal(earlyFinale.events[7].unlocked, false);
  assert.equal(earlyFinale.events[7].score, 0);
  assert.equal(earlyFinale.events[7].stars, 0);
  assert.equal(earlyFinale.totalStars, 18);
});

test('the last event has no next, and a perfect run gives 24 stars with no next event or era', () => {
  assert.equal(CAREER[7].next, null);
  for (let index = 0; index < CAREER.length - 1; index += 1) {
    assert.notEqual(CAREER[index].next, null);
    assert.equal(eventById(CAREER[index].next), CAREER[index + 1]);
  }
  // No event points at itself, and every next id is a real event.
  for (const event of CAREER) {
    if (event.next !== null) {
      assert.notEqual(event.next, event.id);
      assert.notEqual(eventById(event.next), null);
    }
  }

  const perfect = careerProgress(resultsForStars(8, 3));
  assert.equal(perfect.totalStars, 24);
  assert.equal(perfect.maxStars, 24);
  assert.equal(perfect.unlockedEvents.length, 8);
  assert.equal(perfect.events.every((item) => item.unlocked && item.stars === 3), true);
  assert.equal(perfect.events[7].next, null);
  assert.equal(perfect.currentEra, ERAS[4]);
  assert.equal(perfect.currentEra.id, 'now-2020s');
  assert.deepEqual(perfect.unlockedEras, ['og-eighties', 'street-nineties', 'tuner-2000s', 'pro-2010s', 'now-2020s']);
  assert.equal(perfect.nextEra, null);
  assert.equal(perfect.starsToNextEra, 0);
  assert.equal(perfect.nextEvent, null);
  assert.equal(Object.values(perfect.starsByEvent).reduce((sum, stars) => sum + stars, 0), 24);

  // Even a score far above the top target gives only 3 stars per event.
  const huge = {};
  for (const event of CAREER) huge[event.id] = 999999999;
  assert.equal(careerProgress(huge).totalStars, 24);
});

test('careerProgress reads numbers and { score } results, ignores junk and unknown ids, and keeps input', () => {
  const results = Object.freeze({
    'first-roll': 7500,
    'city-lights': { score: 13000, time: 42 },
    'dock-run': '16000',
    'dock-duel': { score: '20000' },
    'coast-rush': -50,
    'coast-heat': { other: 1 },
    'neon-finale': 50000,
    'unknown-event': 999999,
  });
  const progress = careerProgress(results);
  assert.equal(progress.events[0].score, 7500);
  assert.equal(progress.events[0].stars, 2);
  assert.equal(progress.events[1].score, 13000);
  assert.equal(progress.events[1].stars, 3);
  assert.equal(progress.events[2].unlocked, true);
  assert.equal(progress.events[2].score, 0);
  assert.equal(progress.events[2].stars, 0);
  assert.equal(progress.events[3].unlocked, false);
  assert.equal(progress.totalStars, 5);
  assert.deepEqual(progress.unlockedEvents, ['first-roll', 'city-lights', 'dock-run']);
  assert.equal(progress.nextEvent, 'dock-run');
  assert.equal(progress.currentEra, ERAS[1]);
  assert.equal(progress.starsToNextEra, 4);
  assert.equal(Object.keys(progress.starsByEvent).length, 8);
  assert.equal('unknown-event' in progress.starsByEvent, false);
  // The frozen input object is unchanged.
  assert.equal(results['dock-run'], '16000');
  assert.deepEqual(results['city-lights'], { score: 13000, time: 42 });
  assert.equal(results['unknown-event'], 999999);

  // 0, negative, NaN and infinite results count as 0 stars.
  const junkResults = {
    'first-roll': 0,
    'city-lights': -100,
    'dock-run': NaN,
    'dock-duel': Infinity,
  };
  assert.equal(careerProgress(junkResults).totalStars, 0);
  for (const junk of [undefined, null, 'junk', 42, [], [100, 200], true]) {
    assert.deepEqual(careerProgress(junk), careerProgress({}));
  }
});

test('careerProgress returns fresh entries and keeps CAREER and ERAS frozen', () => {
  const a = careerProgress();
  const b = careerProgress();
  assert.notEqual(a, b);
  assert.notEqual(a.events, b.events);
  assert.notEqual(a.events[0], b.events[0]);
  assert.notEqual(a.events[0], CAREER[0]);
  assert.notEqual(a.starsByEvent, b.starsByEvent);
  assert.notEqual(a.unlockedEvents, b.unlockedEvents);
  assert.equal(a.currentEra, ERAS[0]);
  assert.equal(a.events[0].starTargets, CAREER[0].starTargets);
  assert.equal(a.events[0].next, CAREER[0].next);
  // Changing a returned summary does not touch the module data or another summary.
  a.events[0].stars = 3;
  a.starsByEvent['first-roll'] = 3;
  a.unlockedEvents.push('dock-run');
  assert.equal(b.events[0].stars, 0);
  assert.equal(b.starsByEvent['first-roll'], 0);
  assert.equal(b.unlockedEvents.length, 1);
  assert.equal(Object.prototype.hasOwnProperty.call(CAREER[0], 'stars'), false);
  assert.equal(Object.prototype.hasOwnProperty.call(CAREER[0], 'unlocked'), false);
  assert.equal(CAREER.length, 8);
  assert.equal(ERAS.length, 5);
  assert.ok(Object.isFrozen(CAREER[0]));
  assert.ok(Object.isFrozen(ERAS[0]));
});

test('low scores stop at the era gate: one star per event unlocks only the first two events', () => {
  const low = careerProgress(resultsForStars(8, 1));
  assert.equal(low.totalStars, 2);
  assert.deepEqual(low.unlockedEvents, ['first-roll', 'city-lights']);
  assert.equal(low.events[0].stars, 1);
  assert.equal(low.events[1].stars, 1);
  assert.equal(low.events[2].unlocked, false);
  assert.equal(low.events[2].stars, 0);
  assert.equal(low.currentEra, ERAS[0]);
  assert.equal(low.nextEra, ERAS[1]);
  assert.equal(low.starsToNextEra, 2);
  assert.equal(low.nextEvent, null);
});

