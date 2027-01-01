import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CURRENT_VERSION,
  OLD_SCORE_FACTOR,
  CREDITS_MAX,
  SCORE_MAX,
  TIME_MAX,
  STREAK_MAX,
  STARTER_CAR,
  MAX_PART_LEVEL,
  CAR_IDS,
  PART_IDS,
  MODES,
  LOOK_IDS,
  SETUP_KEYS,
  SETUP_RANGES,
  DEFAULT_SETUP,
  QUALITIES,
  SETTING_KEYS,
  DEFAULT_SETTINGS,
  emptySave,
  migrate,
  validateSave,
  mergeSave,
} from '../src/save.js';

const ZERO_PARTS = Object.freeze({
  engine: 0,
  turbo: 0,
  tyres: 0,
  suspension: 0,
  weight: 0,
  brakes: 0,
  spoiler: 0,
});

// A complete, valid save with some progress in every field.
function sampleSave() {
  const save = emptySave();
  save.credits = 4200;
  save.ownedCars = ['kei_flatbed', 'wedge_86', 'boso_sedan'];
  save.records = {
    city: { score: 12500, time: 42.5 },
    coast: { score: 8000, time: 0 },
  };
  save.modeBests = { free: 6000, timeAttack: 5200, tandem: 3000 };
  save.setup = { ...save.setup, camber: -4, downforce: 60 };
  save.parts = { ...save.parts, engine: 2, tyres: 1 };
  save.looks = {
    kei_flatbed: 'kei_flatbed|sunset-tide|five-spoke|lip|stock',
    wedge_86: 'wedge_86|violet-haze|mesh-race|big-wing|wide-body',
  };
  save.dailyStreak = { count: 4, last: '2026-12-29' };
  save.settings = { ...save.settings, masterVolume: 0.5, highContrast: true, quality: 'low' };
  return save;
}

test('constants and emptySave give a complete valid save for a new player', () => {
  assert.equal(CURRENT_VERSION, 2);
  assert.equal(OLD_SCORE_FACTOR, 10);
  assert.equal(STARTER_CAR, 'kei_flatbed');
  assert.equal(CAR_IDS.length, 16);
  assert.equal(new Set(CAR_IDS).size, 16);
  assert.ok(CAR_IDS.includes(STARTER_CAR));
  assert.deepEqual([...PART_IDS], ['engine', 'turbo', 'tyres', 'suspension', 'weight', 'brakes', 'spoiler']);
  assert.equal(MAX_PART_LEVEL, 3);
  assert.deepEqual(
    [...MODES],
    ['free', 'timeAttack', 'checkpointRush', 'elimination', 'knockout', 'rush', 'trafficRun', 'tandem'],
  );
  assert.equal(LOOK_IDS.paint.length, 12);
  assert.deepEqual([...LOOK_IDS.rim], ['five-spoke', 'deep-dish', 'mesh-race']);
  assert.deepEqual([...LOOK_IDS.spoiler], ['lip', 'ducktail', 'big-wing']);
  assert.deepEqual([...LOOK_IDS.kit], ['aero-kit', 'wide-body']);
  assert.deepEqual(Object.keys(DEFAULT_SETUP), [...SETUP_KEYS]);
  assert.deepEqual(Object.keys(DEFAULT_SETTINGS), [...SETTING_KEYS]);
  assert.equal(DEFAULT_SETUP.camber, SETUP_RANGES.camber.default);
  assert.deepEqual([...QUALITIES], ['auto', 'low', 'high']);

  const save = emptySave();
  assert.deepEqual(Object.keys(save), [
    'version',
    'credits',
    'ownedCars',
    'records',
    'modeBests',
    'setup',
    'parts',
    'looks',
    'dailyStreak',
    'settings',
  ]);
  assert.equal(save.version, CURRENT_VERSION);
  assert.equal(save.credits, 0);
  assert.deepEqual(save.ownedCars, [STARTER_CAR]);
  assert.deepEqual(save.records, {});
  assert.deepEqual(save.modeBests, {});
  assert.deepEqual(save.setup, DEFAULT_SETUP);
  assert.deepEqual(save.parts, ZERO_PARTS);
  assert.deepEqual(save.looks, {});
  assert.deepEqual(save.dailyStreak, { count: 0, last: '' });
  assert.deepEqual(save.settings, DEFAULT_SETTINGS);
  assert.deepEqual(validateSave(save), { valid: true, errors: [], fixed: save });

  // Every call returns new objects.
  const first = emptySave();
  first.credits = 99;
  first.ownedCars.push('wedge_86');
  first.setup.camber = -6;
  first.parts.engine = 3;
  first.looks.kei_flatbed = 'kei_flatbed|sunset-tide|stock|stock|stock';
  first.dailyStreak.count = 9;
  first.settings.soundOn = false;
  const second = emptySave();
  assert.deepEqual(second, save);
  assert.notEqual(second, save);
  assert.notEqual(second.ownedCars, save.ownedCars);
  assert.notEqual(second.setup, save.setup);
  assert.notEqual(second.parts, save.parts);
  assert.notEqual(second.looks, save.looks);
  assert.notEqual(second.dailyStreak, save.dailyStreak);
  assert.notEqual(second.settings, save.settings);
  assert.ok(Object.isFrozen(DEFAULT_SETUP));
  assert.ok(Object.isFrozen(DEFAULT_SETTINGS));
  assert.ok(Object.isFrozen(SETUP_RANGES));
  assert.ok(Object.isFrozen(CAR_IDS));
  assert.ok(Object.isFrozen(PART_IDS));
  assert.ok(Object.isFrozen(MODES));
  assert.ok(Object.isFrozen(LOOK_IDS));
});

test('migrate: a v1-shaped save with no new fields becomes a complete valid save', () => {
  const v1 = {
    version: 1,
    credits: 1500,
    owned: ['kei_flatbed', 'wedge_86', 'boso_sedan'],
    tracks: {
      city: { bestScore: 1200, bestTime: 45.2 },
      coast: { bestScore: 950 },
    },
    modeBests: { free: 800, timeAttack: 640 },
    dailyStreak: 4,
    soundOn: false,
    masterVolume: 0.4,
  };
  const copy = structuredClone(v1);
  const save = migrate(v1);
  assert.deepEqual(v1, copy);

  assert.equal(save.version, CURRENT_VERSION);
  assert.equal(save.credits, 1500);
  assert.deepEqual(save.ownedCars, ['kei_flatbed', 'wedge_86', 'boso_sedan']);
  // Old score scale: every v1 score is multiplied by 10.
  assert.deepEqual(save.records, {
    city: { score: 12000, time: 45.2 },
    coast: { score: 9500, time: 0 },
  });
  assert.deepEqual(save.modeBests, { free: 8000, timeAttack: 6400 });
  // v1 had no sheets, parts or looks.
  assert.deepEqual(save.setup, DEFAULT_SETUP);
  assert.deepEqual(save.parts, ZERO_PARTS);
  assert.deepEqual(save.looks, {});
  assert.deepEqual(save.dailyStreak, { count: 4, last: '' });
  // Old flat settings fill the matching settings, the rest stay default.
  assert.equal(save.settings.soundOn, false);
  assert.equal(save.settings.masterVolume, 0.4);
  assert.equal(save.settings.musicVolume, DEFAULT_SETTINGS.musicVolume);
  assert.equal(save.settings.quality, 'auto');
  assert.deepEqual(validateSave(save), { valid: true, errors: [], fixed: save });
});

test('migrate: an old save with only some fields gets defaults and the old scale', () => {
  const old = { credits: 50, records: { dock: 300 }, owned: ['boso_sedan'] };
  const save = migrate(old);
  assert.equal(save.version, CURRENT_VERSION);
  assert.equal(save.credits, 50);
  // The starter car is added and the list is put in roster order.
  assert.deepEqual(save.ownedCars, ['kei_flatbed', 'boso_sedan']);
  // No version means v1, so scores are on the old scale.
  assert.deepEqual(save.records, { dock: { score: 3000, time: 0 } });
  assert.deepEqual(save.modeBests, {});
  assert.deepEqual(save.setup, DEFAULT_SETUP);
  assert.deepEqual(save.parts, ZERO_PARTS);
  assert.deepEqual(save.looks, {});
  assert.deepEqual(save.dailyStreak, { count: 0, last: '' });
  assert.deepEqual(save.settings, DEFAULT_SETTINGS);
  assert.deepEqual(validateSave(save), { valid: true, errors: [], fixed: save });
});

test('migrate: a current v2 save passes through unchanged and keeps its score scale', () => {
  const good = sampleSave();
  const copy = structuredClone(good);
  const save = migrate(good);
  assert.deepEqual(save, good);
  assert.deepEqual(good, copy);
  assert.notEqual(save, good);
  assert.notEqual(save.setup, good.setup);
  assert.notEqual(save.parts, good.parts);
  assert.notEqual(save.records, good.records);
  assert.deepEqual(save.records.city, { score: 12500, time: 42.5 });
  // A second migration changes nothing.
  assert.deepEqual(migrate(save), save);
  assert.deepEqual(migrate(JSON.stringify(good)), good);
});

test('migrate: junk, non-objects and broken JSON give a complete save', () => {
  assert.deepEqual(migrate(null), emptySave());
  assert.deepEqual(migrate(undefined), emptySave());
  assert.deepEqual(migrate(42), emptySave());
  assert.deepEqual(migrate(true), emptySave());
  assert.deepEqual(migrate([]), emptySave());
  assert.deepEqual(migrate('not json'), emptySave());
  assert.deepEqual(migrate('{"credits":40,"version":2}'), { ...emptySave(), credits: 40 });
  assert.deepEqual(migrate({ credits: 'lots' }), emptySave());
  for (const bad of [null, 'not json', 42, [], true, { credits: 'lots' }, { version: 1 }, { version: 2 }]) {
    const save = migrate(bad);
    assert.equal(save.version, CURRENT_VERSION);
    assert.deepEqual(save.ownedCars, [STARTER_CAR]);
    assert.equal(typeof save.credits, 'number');
    assert.deepEqual(validateSave(save), { valid: true, errors: [], fixed: save });
  }
});

test('migrate: old looks, flat upgrades, streak alias and per-car upgrades', () => {
  const old = {
    version: 1,
    credits: 100,
    ownedCars: ['kei_flatbed', 'wedge_86'],
    setup: { camber: -5, toe: 0.1 },
    upgrades: { engine: 2, tyres: 1, spoiler: 9 },
    looks: { wedge_86: { paint: 'sunset-tide', rim: 'deep-dish', spoiler: 'ducktail', kit: 'wide-body' } },
    dailyRunStreak: { count: 6, last: '2026-12-28' },
    settings: { soundOn: 'yes', quality: 'ultra' },
  };
  const save = migrate(old);
  // A partial sheet keeps the given controls and defaults the rest.
  assert.deepEqual(save.setup, { ...DEFAULT_SETUP, camber: -5, toe: 0.1 });
  // A flat upgrades map fills parts; a level over the cap is clamped.
  assert.deepEqual(save.parts, { ...ZERO_PARTS, engine: 2, tyres: 1, spoiler: MAX_PART_LEVEL });
  // Old levels objects become look keys.
  assert.deepEqual(save.looks, { wedge_86: 'wedge_86|sunset-tide|deep-dish|ducktail|wide-body' });
  assert.deepEqual(save.dailyStreak, { count: 6, last: '2026-12-28' });
  // Bad setting values use the defaults.
  assert.equal(save.settings.soundOn, true);
  assert.equal(save.settings.quality, 'auto');
  assert.deepEqual(validateSave(save), { valid: true, errors: [], fixed: save });

  // The game stores upgrades per car. That map is not a parts map.
  const perCar = migrate({ credits: 10, upgrades: { kei_flatbed: { engine: 3, tyres: 2 } }, streak: 3 });
  assert.deepEqual(perCar.parts, ZERO_PARTS);
  assert.deepEqual(perCar.dailyStreak, { count: 3, last: '' });
  assert.deepEqual(validateSave(perCar), { valid: true, errors: [], fixed: perCar });
});

test('migrate: missing or low versions use the old scale, version 2 and up do not', () => {
  for (const version of [undefined, 0, 1, 1.9, '1', -3, null]) {
    const raw = { credits: 10, modeBests: { free: 50 }, records: { city: 70 } };
    if (version !== undefined) raw.version = version;
    const save = migrate(raw);
    assert.equal(save.modeBests.free, 500, 'modeBests for version ' + String(version));
    assert.equal(save.records.city.score, 700, 'records for version ' + String(version));
  }
  for (const version of [2, 3, 5, 99]) {
    const save = migrate({ version, credits: 10, modeBests: { free: 50 }, records: { city: 70 } });
    assert.equal(save.version, CURRENT_VERSION);
    assert.equal(save.modeBests.free, 50, 'modeBests for version ' + version);
    assert.equal(save.records.city.score, 70, 'records for version ' + version);
  }
});

test('migrate: a v249-style save with top-level settings, owned, tracks and streak migrates', () => {
  const v249 = {
    version: 5,
    credits: 7700,
    owned: ['kei_flatbed', 'rig_18', 'tire_wagon'],
    tracks: { city: { bestScore: 9900, bestTime: 41.2, finished: true, bestStars: 3 } },
    modeBests: { free: 3000 },
    upgrades: { kei_flatbed: { engine: 2, tyres: 1 } },
    dailyStreak: { count: 2, last: '2026-12-29' },
    soundOn: false,
    musicVolume: 0.3,
    quality: 'low',
    selectedMode: 'free',
    tutorialDone: true,
  };
  const save = migrate(v249);
  assert.equal(save.version, CURRENT_VERSION);
  assert.equal(save.credits, 7700);
  // Roster order, not save order.
  assert.deepEqual(save.ownedCars, ['kei_flatbed', 'tire_wagon', 'rig_18']);
  // Version 5 is not v1, so the score is not multiplied.
  assert.deepEqual(save.records, { city: { score: 9900, time: 41.2 } });
  assert.deepEqual(save.modeBests, { free: 3000 });
  assert.deepEqual(save.parts, ZERO_PARTS);
  assert.deepEqual(save.looks, {});
  assert.deepEqual(save.dailyStreak, { count: 2, last: '2026-12-29' });
  assert.equal(save.settings.soundOn, false);
  assert.equal(save.settings.musicVolume, 0.3);
  assert.equal(save.settings.quality, 'low');
  assert.equal(save.settings.masterVolume, DEFAULT_SETTINGS.masterVolume);
  assert.equal(save.tutorialDone, undefined);
  assert.equal(save.selectedMode, undefined);
  assert.deepEqual(validateSave(save), { valid: true, errors: [], fixed: save });
});

test('validateSave accepts a complete valid save and returns a canonical fixed save', () => {
  const good = sampleSave();
  const copy = structuredClone(good);
  const result = validateSave(good);
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.fixed, good);
  assert.deepEqual(good, copy);
  assert.notEqual(result.fixed, good);
  assert.notEqual(result.fixed.setup, good.setup);

  // ownedCars order is not an error; fixed is in roster order.
  const reordered = { ...sampleSave(), ownedCars: ['wedge_86', 'boso_sedan', 'kei_flatbed'] };
  const order = validateSave(reordered);
  assert.equal(order.valid, true);
  assert.deepEqual(order.errors, []);
  assert.deepEqual(order.fixed.ownedCars, ['kei_flatbed', 'wedge_86', 'boso_sedan']);

  // A mode best of 0 means no best yet. It is left out without an error.
  const zero = validateSave({ ...emptySave(), modeBests: { free: 0 } });
  assert.equal(zero.valid, true);
  assert.deepEqual(zero.errors, []);
  assert.deepEqual(zero.fixed.modeBests, {});
});

test('validateSave rejects and repairs a corrupt save with junk values', () => {
  const corrupt = {
    version: 1,
    credits: -250,
    ownedCars: ['kei_flatbed', 'wedge_86', 'wedge_86', 'spaceship', 42, null],
    records: {
      city: { score: 'big', time: 5 },
      coast: { score: 4000, time: -2 },
      'Bad Key!': { score: 1, time: 0 },
      dock: 900,
    },
    modeBests: { free: 1500, timeAttack: -50, bogus: 900, tandem: 'lots', rush: 250.9 },
    setup: { camber: 5, toe: 'zero', gearing: 99, pressure: 33, diff: -5, steer: 56, ackermann: 10, suspension: 2.75, downforce: 40 },
    parts: { engine: 9, turbo: -2, tyres: 1.8, suspension: 'three', weight: 0, brakes: 0, spoiler: 0, nitro: 2 },
    looks: {
      wedge_86: 'wedge_86|sunset-tide|lip|lip|wide-body',
      boso_sedan: { paint: 'violet-haze' },
      ghost: 'ghost|stock|stock|stock|stock',
      kei_flatbed: 42,
    },
    dailyStreak: { count: -3, last: 'yesterday' },
    settings: {
      soundOn: 'off',
      masterVolume: 3,
      musicVolume: -1,
      sfxVolume: 0.456,
      quality: 'ultra',
      assistSteer: true,
      assistBrake: true,
      drivingLine: false,
      reduceMotion: false,
      highContrast: false,
      turboMode: true,
    },
    extraField: 'ignored',
  };
  const copy = structuredClone(corrupt);
  const result = validateSave(corrupt);
  assert.deepEqual(corrupt, copy);
  assert.equal(result.valid, false);
  assert.ok(result.errors.length >= 25, 'expected many errors, got ' + result.errors.length);
  const errors = result.errors;
  assert.ok(errors.includes('version: must be 2'));
  assert.ok(errors.includes('credits: must be a whole number from 0 to 9999999'));
  assert.ok(errors.includes('ownedCars: duplicate car id "wedge_86"'));
  assert.ok(errors.includes('ownedCars: unknown car id "spaceship"'));
  assert.ok(errors.includes('records: bad key "Bad Key!"'));
  assert.ok(errors.some((e) => e.startsWith('records.city:')));
  assert.ok(errors.includes('modeBests: unknown mode "bogus"'));
  assert.ok(errors.includes('parts: unknown part "nitro"'));
  assert.ok(errors.includes('looks: unknown car id "ghost"'));
  assert.ok(errors.some((e) => e.startsWith('looks.wedge_86:')));
  assert.ok(errors.some((e) => e.startsWith('looks.kei_flatbed:')));
  assert.ok(errors.includes('settings: unknown setting "turboMode"'));

  const fixed = result.fixed;
  assert.equal(fixed.version, 2);
  assert.equal(fixed.credits, 0);
  assert.deepEqual(fixed.ownedCars, ['kei_flatbed', 'wedge_86']);
  assert.deepEqual(fixed.records, {
    coast: { score: 4000, time: 0 },
    dock: { score: 900, time: 0 },
  });
  assert.deepEqual(fixed.modeBests, { free: 1500, rush: 250 });
  assert.deepEqual(fixed.setup, {
    camber: -1.5,
    toe: 0.2,
    gearing: 4.8,
    pressure: 33,
    diff: 0,
    steer: 56,
    ackermann: 10,
    suspension: 2.75,
    downforce: 40,
  });
  assert.deepEqual(fixed.parts, { engine: 3, turbo: 0, tyres: 1, suspension: 0, weight: 0, brakes: 0, spoiler: 0 });
  assert.deepEqual(fixed.looks, {
    wedge_86: 'wedge_86|sunset-tide|stock|lip|wide-body',
    boso_sedan: 'boso_sedan|violet-haze|stock|stock|stock',
  });
  assert.deepEqual(fixed.dailyStreak, { count: 0, last: '' });
  assert.deepEqual(fixed.settings, {
    soundOn: true,
    masterVolume: 1,
    musicVolume: 0,
    sfxVolume: 0.46,
    quality: 'auto',
    assistSteer: true,
    assistBrake: true,
    drivingLine: false,
    reduceMotion: false,
    highContrast: false,
  });
  assert.equal(fixed.extraField, undefined);
  // The repaired save passes and is stable.
  assert.deepEqual(validateSave(fixed), { valid: true, errors: [], fixed });
});

test('validateSave rejects non-objects and missing fields', () => {
  for (const bad of [null, undefined, 'save', 7, [], true]) {
    const result = validateSave(bad);
    assert.equal(result.valid, false);
    assert.deepEqual(result.errors, ['save: must be an object']);
    assert.deepEqual(result.fixed, emptySave());
  }
  const missing = validateSave({});
  assert.equal(missing.valid, false);
  assert.ok(missing.errors.includes('version: must be 2'));
  assert.ok(missing.errors.includes('credits: must be a whole number from 0 to 9999999'));
  assert.ok(missing.errors.includes('ownedCars: must be an array of car ids'));
  assert.ok(missing.errors.includes('records: must be an object'));
  assert.ok(missing.errors.includes('modeBests: must be an object'));
  assert.ok(missing.errors.includes('setup: must be an object'));
  assert.ok(missing.errors.includes('parts: must be an object'));
  assert.ok(missing.errors.includes('looks: must be an object'));
  assert.ok(missing.errors.includes('dailyStreak: must be an object'));
  assert.ok(missing.errors.includes('settings: must be an object'));
  assert.deepEqual(missing.fixed, emptySave());

  // A missing key inside a field is an error and is filled or zeroed.
  const partial = sampleSave();
  delete partial.parts.brakes;
  delete partial.setup.steer;
  delete partial.settings.soundOn;
  const result = validateSave(partial);
  assert.equal(result.valid, false);
  assert.equal(result.fixed.parts.brakes, 0);
  assert.equal(result.fixed.setup.steer, SETUP_RANGES.steer.default);
  assert.equal(result.fixed.settings.soundOn, DEFAULT_SETTINGS.soundOn);
});

test('validateSave repairs credits, cars and streak edge cases', () => {
  const over = validateSave({ ...sampleSave(), credits: 12.7 });
  assert.equal(over.valid, false);
  assert.equal(over.fixed.credits, 12);
  assert.ok(over.errors.includes('credits: must be a whole number from 0 to 9999999'));
  const huge = validateSave({ ...sampleSave(), credits: 1e12 });
  assert.equal(huge.fixed.credits, CREDITS_MAX);
  assert.equal(huge.valid, false);
  const maxed = validateSave({ ...sampleSave(), credits: CREDITS_MAX });
  assert.equal(maxed.valid, true);
  assert.equal(maxed.fixed.credits, CREDITS_MAX);
  const text = validateSave({ ...sampleSave(), credits: '100' });
  assert.equal(text.valid, false);
  assert.equal(text.fixed.credits, 0);
  const nan = validateSave({ ...sampleSave(), credits: NaN });
  assert.equal(nan.valid, false);
  assert.equal(nan.fixed.credits, 0);

  const noStarter = validateSave({ ...sampleSave(), ownedCars: ['wedge_86', 'boso_sedan'] });
  assert.equal(noStarter.valid, false);
  assert.ok(noStarter.errors.includes('ownedCars: must include the starter car kei_flatbed'));
  assert.deepEqual(noStarter.fixed.ownedCars, ['kei_flatbed', 'wedge_86', 'boso_sedan']);
  const emptyOwned = validateSave({ ...sampleSave(), ownedCars: [] });
  assert.equal(emptyOwned.valid, false);
  assert.deepEqual(emptyOwned.fixed.ownedCars, ['kei_flatbed']);
  const junkOwned = validateSave({ ...sampleSave(), ownedCars: 'kei_flatbed' });
  assert.equal(junkOwned.valid, false);
  assert.deepEqual(junkOwned.fixed.ownedCars, ['kei_flatbed']);
  assert.ok(junkOwned.errors.includes('ownedCars: must be an array of car ids'));
  const unknownOwned = validateSave({ ...sampleSave(), ownedCars: ['kei_flatbed', 'hovercraft', 'wedge_86', 7] });
  assert.equal(unknownOwned.valid, false);
  assert.deepEqual(unknownOwned.fixed.ownedCars, ['kei_flatbed', 'wedge_86']);
  assert.ok(unknownOwned.errors.includes('ownedCars: unknown car id "hovercraft"'));
  assert.ok(unknownOwned.errors.includes('ownedCars: bad car id'));

  const okStreak = validateSave({ ...sampleSave(), dailyStreak: { count: 7, last: '2026-12-29' } });
  assert.equal(okStreak.valid, true);
  const noDate = validateSave({ ...sampleSave(), dailyStreak: { count: 7, last: '' } });
  assert.equal(noDate.valid, true);
  assert.deepEqual(noDate.fixed.dailyStreak, { count: 7, last: '' });
  const zeroWithDate = validateSave({ ...sampleSave(), dailyStreak: { count: 0, last: '2026-12-29' } });
  assert.equal(zeroWithDate.valid, false);
  assert.deepEqual(zeroWithDate.fixed.dailyStreak, { count: 0, last: '' });
  const badDate = validateSave({ ...sampleSave(), dailyStreak: { count: 7, last: '2026-13-40' } });
  assert.equal(badDate.valid, false);
  assert.deepEqual(badDate.fixed.dailyStreak, { count: 7, last: '' });
  const fracStreak = validateSave({ ...sampleSave(), dailyStreak: { count: 2.5, last: '' } });
  assert.equal(fracStreak.valid, false);
  assert.equal(fracStreak.fixed.dailyStreak.count, 2);
  const hugeStreak = validateSave({ ...sampleSave(), dailyStreak: { count: 1e9, last: '' } });
  assert.equal(hugeStreak.valid, false);
  assert.equal(hugeStreak.fixed.dailyStreak.count, STREAK_MAX);
  const numberStreak = validateSave({ ...sampleSave(), dailyStreak: 4 });
  assert.equal(numberStreak.valid, false);
  assert.deepEqual(numberStreak.fixed.dailyStreak, { count: 4, last: '' });
});

test('validateSave clamps record scores and times and mode bests', () => {
  const save = {
    ...sampleSave(),
    records: {
      city: { score: 1234.9, time: 41.567 },
      coast: { score: -5, time: 0 },
      dock: { score: 1e12, time: 1e9 },
    },
    modeBests: { free: 1234.9, rush: -100, tandem: 1e12 },
  };
  const result = validateSave(save);
  assert.equal(result.valid, false);
  assert.equal(SCORE_MAX, 999999999);
  assert.equal(TIME_MAX, 86400);
  assert.deepEqual(result.fixed.records, {
    city: { score: 1234, time: 41.57 },
    coast: { score: 0, time: 0 },
    dock: { score: SCORE_MAX, time: TIME_MAX },
  });
  assert.deepEqual(result.fixed.modeBests, { free: 1234, tandem: SCORE_MAX });
  assert.ok(result.errors.includes(
    'records.city: must be { score, time } with score 0 to 999999999 and time 0 to 86400',
  ));
  assert.ok(result.errors.includes('records.coast: must be { score, time } with score 0 to 999999999 and time 0 to 86400'));
  assert.ok(result.errors.includes('modeBests.free: must be a whole number from 0 to 999999999'));
  assert.ok(result.errors.includes('modeBests.rush: must be a whole number from 0 to 999999999'));
  assert.deepEqual(validateSave(result.fixed), { valid: true, errors: [], fixed: result.fixed });
});

test('validateSave checks looks keys and repairs bad slots', () => {
  const save = emptySave();
  save.looks = {
    wedge_86: 'wedge_86|mesh-race|mesh-race|lip|stock',
    boso_sedan: 'kei_flatbed|violet-haze|stock|stock|wide-body',
    tube_kart: { rim: 'five-spoke' },
    ghost_car: 'ghost_car|stock|stock|stock|stock',
    rig_18: 'not-a-key',
    prism_zero: null,
  };
  const result = validateSave(save);
  assert.equal(result.valid, false);
  assert.deepEqual(result.fixed.looks, {
    wedge_86: 'wedge_86|stock|mesh-race|lip|stock',
    tube_kart: 'tube_kart|stock|five-spoke|stock|stock',
    boso_sedan: 'boso_sedan|violet-haze|stock|stock|wide-body',
  });
  assert.ok(result.errors.includes('looks: unknown car id "ghost_car"'));
  assert.ok(result.errors.some((e) => e.startsWith('looks.wedge_86:')));
  assert.ok(result.errors.some((e) => e.startsWith('looks.boso_sedan:')));
  assert.ok(result.errors.some((e) => e.startsWith('looks.tube_kart:')));
  assert.ok(result.errors.some((e) => e.startsWith('looks.rig_18:')));
  assert.ok(result.errors.some((e) => e.startsWith('looks.prism_zero:')));
  assert.deepEqual(validateSave(result.fixed), { valid: true, errors: [], fixed: result.fixed });

  // A look for an owned car in the paint.js key form is valid.
  const ok = sampleSave();
  assert.deepEqual(validateSave(ok), { valid: true, errors: [], fixed: ok });
  const junkLooks = validateSave({ ...sampleSave(), looks: 'stock' });
  assert.equal(junkLooks.valid, false);
  assert.deepEqual(junkLooks.fixed.looks, {});
  assert.ok(junkLooks.errors.includes('looks: must be an object'));
});

test('mergeSave keeps more credits from one save and the better record from the other', () => {
  const a = emptySave();
  a.credits = 9000;
  a.ownedCars = ['kei_flatbed', 'wedge_86'];
  a.records = { city: { score: 8000, time: 45.5 }, coast: { score: 9000, time: 0 } };
  a.modeBests = { free: 5000, tandem: 1000 };
  const b = emptySave();
  b.credits = 2500;
  b.ownedCars = ['kei_flatbed', 'tube_kart'];
  b.records = {
    city: { score: 12000, time: 0 },
    coast: { score: 5000, time: 38.25 },
    dock: { score: 3000, time: 60 },
  };
  b.modeBests = { free: 4000, timeAttack: 7000 };
  const copyA = structuredClone(a);
  const copyB = structuredClone(b);
  const merged = mergeSave(a, b);
  assert.deepEqual(a, copyA);
  assert.deepEqual(b, copyB);

  assert.equal(merged.version, CURRENT_VERSION);
  assert.equal(merged.credits, 9000); // a has more credits
  assert.deepEqual(merged.ownedCars, ['kei_flatbed', 'wedge_86', 'tube_kart']);
  assert.deepEqual(merged.records, {
    city: { score: 12000, time: 45.5 }, // b has the better score, a the only time
    coast: { score: 9000, time: 38.25 }, // a has the better score, b the better time
    dock: { score: 3000, time: 60 },
  });
  assert.deepEqual(merged.modeBests, { free: 5000, timeAttack: 7000, tandem: 1000 });
  assert.notEqual(merged.records.city, a.records.city);
  assert.notEqual(merged.records.city, b.records.city);
  assert.deepEqual(validateSave(merged), { valid: true, errors: [], fixed: merged });
});

test('mergeSave keeps the best parts and looks, and picks setup, settings and streaks by rule', () => {
  const a = emptySave();
  a.setup = { ...a.setup, camber: -4, downforce: 70 };
  a.parts = { ...a.parts, engine: 3, tyres: 1 };
  a.looks = {
    kei_flatbed: 'kei_flatbed|sunset-tide|stock|stock|stock',
    wedge_86: 'wedge_86|stock|deep-dish|stock|stock',
  };
  a.settings = { ...a.settings, masterVolume: 0.25, quality: 'high' };
  a.dailyStreak = { count: 5, last: '2026-12-20' };
  const b = emptySave();
  b.setup = { ...b.setup, camber: -8, diff: 10 };
  b.parts = { ...b.parts, engine: 1, tyres: 3, suspension: 2, weight: 1 };
  b.looks = {
    kei_flatbed: 'kei_flatbed|violet-haze|stock|stock|stock',
    boso_sedan: 'boso_sedan|stock|stock|stock|wide-body',
  };
  b.settings = { ...b.settings, masterVolume: 1, quality: 'low' };
  b.dailyStreak = { count: 3, last: '2026-12-29' };
  const merged = mergeSave(a, b);

  assert.deepEqual(merged.parts, { engine: 3, turbo: 0, tyres: 3, suspension: 2, weight: 1, brakes: 0, spoiler: 0 });
  // Setup and settings are personal choices, so the first save wins.
  assert.deepEqual(merged.setup, a.setup);
  assert.deepEqual(merged.settings, a.settings);
  assert.notEqual(merged.setup, a.setup);
  assert.notEqual(merged.settings, a.settings);
  // a's look wins for a shared car; b adds a look for a car a has none for.
  assert.deepEqual(merged.looks, {
    kei_flatbed: 'kei_flatbed|sunset-tide|stock|stock|stock',
    wedge_86: 'wedge_86|stock|deep-dish|stock|stock',
    boso_sedan: 'boso_sedan|stock|stock|stock|wide-body',
  });
  // Higher streak count wins.
  assert.deepEqual(merged.dailyStreak, { count: 5, last: '2026-12-20' });

  // On equal counts the later date wins.
  const early = { ...emptySave(), dailyStreak: { count: 4, last: '2026-12-20' } };
  const late = { ...emptySave(), dailyStreak: { count: 4, last: '2026-12-29' } };
  assert.deepEqual(mergeSave(early, late).dailyStreak, { count: 4, last: '2026-12-29' });
  assert.deepEqual(mergeSave(late, early).dailyStreak, { count: 4, last: '2026-12-29' });
  // A dated streak beats an equal count with no date.
  const noDate = { ...emptySave(), dailyStreak: { count: 4, last: '' } };
  assert.deepEqual(mergeSave(noDate, early).dailyStreak, { count: 4, last: '2026-12-20' });
  assert.deepEqual(mergeSave(early, noDate).dailyStreak, { count: 4, last: '2026-12-20' });
  assert.deepEqual(validateSave(merged), { valid: true, errors: [], fixed: merged });
});

test('mergeSave migrates old inputs and agrees in both orders for progress fields', () => {
  const v1 = { version: 1, credits: 500, owned: ['kei_flatbed', 'wedge_86'], records: { city: 700 }, parts: { engine: 1 } };
  const v2 = sampleSave();
  const first = mergeSave(v2, v1);
  const second = mergeSave(v1, v2);

  // v1 city 700 becomes 7000; v2 city 12500 stays the best score.
  assert.equal(first.credits, 4200);
  assert.deepEqual(first.ownedCars, ['kei_flatbed', 'wedge_86', 'boso_sedan']);
  assert.deepEqual(first.records, {
    city: { score: 12500, time: 42.5 },
    coast: { score: 8000, time: 0 },
  });
  assert.equal(first.parts.engine, 2);
  assert.equal(first.parts.tyres, 1);

  assert.equal(second.credits, first.credits);
  assert.deepEqual(second.ownedCars, first.ownedCars);
  assert.deepEqual(second.records, first.records);
  assert.deepEqual(second.modeBests, first.modeBests);
  assert.deepEqual(second.parts, first.parts);

  // Personal choices come from the first save.
  assert.deepEqual(first.setup, v2.setup);
  assert.deepEqual(first.settings, v2.settings);
  assert.deepEqual(first.looks, v2.looks);
  assert.deepEqual(second.setup, DEFAULT_SETUP);
  assert.deepEqual(second.settings, DEFAULT_SETTINGS);
  assert.deepEqual(second.looks, v2.looks); // v1 has no looks, so v2 fills them
  assert.deepEqual(validateSave(first), { valid: true, errors: [], fixed: first });
  assert.deepEqual(validateSave(second), { valid: true, errors: [], fixed: second });

  // An old save merged into an empty save is migrated, not multiplied twice.
  const fromOld = mergeSave(emptySave(), v1);
  assert.equal(fromOld.credits, 500);
  assert.equal(fromOld.records.city.score, 7000);
  assert.equal(fromOld.parts.engine, 1);
});

test('mergeSave with identical saves and empty saves', () => {
  const good = sampleSave();
  assert.deepEqual(mergeSave(good, good), good);
  assert.deepEqual(mergeSave(emptySave(), emptySave()), emptySave());
  assert.deepEqual(mergeSave(good, emptySave()), good);
  // Empty first: its setup and settings win, the rest comes from the save.
  assert.deepEqual(mergeSave(emptySave(), good), {
    ...good,
    setup: DEFAULT_SETUP,
    settings: DEFAULT_SETTINGS,
  });
  assert.deepEqual(mergeSave(null, good), {
    ...good,
    setup: DEFAULT_SETUP,
    settings: DEFAULT_SETTINGS,
  });
  assert.deepEqual(mergeSave(good, null), good);
});
