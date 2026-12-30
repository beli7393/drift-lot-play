import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCORE_MAX,
  COMBO_MIN,
  COMBO_MAX,
  KMH_PER_MS,
  SPEED_KMH_MAX,
  GAP_MAX,
  TIME_MAX,
  STAR_MAX,
  STAR_ON,
  STAR_OFF,
  formatScore,
  formatCombo,
  formatSpeed,
  formatGap,
  formatTime,
  formatCredits,
  formatStars,
  countLabel,
  modeBadge,
  trackBadge,
  hudState,
} from '../src/hud.js';

const NEUTRAL = {
  score: '0',
  best: '0',
  banked: '0',
  credits: '0 cr',
  combo: 'x1',
  speed: '0 km/h',
  gap: 'LEAD +0 m',
  time: '0:00.0',
  stars: '☆☆☆',
};

test('constants: ranges, km/h factor and star glyphs', () => {
  assert.equal(SCORE_MAX, 999999999);
  assert.equal(COMBO_MIN, 1);
  assert.equal(COMBO_MAX, 99);
  assert.equal(KMH_PER_MS, 3.6);
  assert.equal(SPEED_KMH_MAX, 999);
  assert.equal(GAP_MAX, 99999);
  assert.equal(TIME_MAX, 36000);
  assert.equal(STAR_MAX, 3);
  assert.equal(STAR_ON, '★');
  assert.equal(STAR_OFF, '☆');
  assert.equal(STAR_ON.length, 1);
  assert.equal(STAR_OFF.length, 1);
});

test('formatScore: thousands separators and whole-point rounding', () => {
  assert.equal(formatScore(0), '0');
  assert.equal(formatScore(7), '7');
  assert.equal(formatScore(999), '999');
  assert.equal(formatScore(1000), '1,000');
  assert.equal(formatScore(12450), '12,450');
  assert.equal(formatScore(999999), '999,999');
  assert.equal(formatScore(1234567), '1,234,567');
  assert.equal(formatScore(1249.4), '1,249');
  assert.equal(formatScore(1249.6), '1,250');
  assert.equal(formatScore(999999999), '999,999,999');
  // One point over the cap stays at the cap.
  assert.equal(formatScore(1000000000), '999,999,999');
  assert.equal(formatScore(1e15), '999,999,999');
  // Negative and -0 scores show as 0.
  assert.equal(formatScore(-1), '0');
  assert.equal(formatScore(-0.4), '0');
  assert.equal(formatScore(-0), '0');
  // Separators appear every three digits.
  for (const score of [0, 5, 42, 999, 1000, 15000, 999999, 2500000]) {
    assert.match(formatScore(score), /^\d{1,3}(,\d{3})*$/);
    assert.equal(formatScore(score).replace(/,/g, ''), String(score));
  }
});

test('formatScore: junk input counts as 0', () => {
  for (const junk of [undefined, null, NaN, Infinity, -Infinity, '1250', {}, [], [1250], true, false, () => 1250]) {
    assert.equal(formatScore(junk), '0', 'score ' + String(junk));
  }
});

test('formatCombo: x prefix with one decimal at most', () => {
  assert.equal(formatCombo(1), 'x1');
  assert.equal(formatCombo(1.6), 'x1.6');
  assert.equal(formatCombo(2), 'x2');
  assert.equal(formatCombo(5), 'x5');
  // Rounding to one decimal.
  assert.equal(formatCombo(1.64), 'x1.6');
  assert.equal(formatCombo(1.66), 'x1.7');
  assert.equal(formatCombo(1.25), 'x1.3');
  assert.equal(formatCombo(2.44), 'x2.4');
  assert.equal(formatCombo(2.46), 'x2.5');
  assert.equal(formatCombo(4.96), 'x5');
  // Values under 1 count as 1, and the result caps at COMBO_MAX.
  assert.equal(formatCombo(0.5), 'x1');
  assert.equal(formatCombo(0), 'x1');
  assert.equal(formatCombo(-3), 'x1');
  assert.equal(formatCombo(99.4), 'x99');
  assert.equal(formatCombo(1000), 'x99');
  // No trailing .0 on whole multipliers.
  assert.equal(formatCombo(1.04), 'x1');
  assert.equal(formatCombo(3.0), 'x3');
});

test('formatCombo: junk input counts as x1', () => {
  for (const junk of [undefined, null, NaN, Infinity, -Infinity, '1.6', {}, [], true]) {
    assert.equal(formatCombo(junk), 'x1', 'combo ' + String(junk));
  }
});

test('formatSpeed: m/s converts to whole km/h and rounds', () => {
  assert.equal(formatSpeed(0), '0 km/h');
  assert.equal(formatSpeed(10), '36 km/h');
  assert.equal(formatSpeed(20), '72 km/h');
  assert.equal(formatSpeed(27.78), '100 km/h'); // 100.008 km/h
  assert.equal(formatSpeed(42.2), '152 km/h'); // 151.92 km/h
  assert.equal(formatSpeed(55.5), '200 km/h'); // 199.8 km/h
  assert.equal(formatSpeed(10.1), '36 km/h'); // 36.36 km/h
  assert.equal(formatSpeed(10.2), '37 km/h'); // 36.72 km/h
  assert.equal(formatSpeed(83.333), '300 km/h'); // 299.9988 km/h
  // Negative, junk and over-limit speeds.
  assert.equal(formatSpeed(-10), '0 km/h');
  assert.equal(formatSpeed(1000), '999 km/h');
  assert.equal(formatSpeed(300), '999 km/h'); // 1080 km/h capped
  for (const junk of [undefined, null, NaN, Infinity, -Infinity, '42', {}, [], true]) {
    assert.equal(formatSpeed(junk), '0 km/h', 'speed ' + String(junk));
  }
});

test('formatGap: positive gaps show LEAD with a plus sign', () => {
  assert.equal(formatGap(7), 'LEAD +7 m');
  assert.equal(formatGap(1), 'LEAD +1 m');
  assert.equal(formatGap(12), 'LEAD +12 m');
  assert.equal(formatGap(100), 'LEAD +100 m');
  // Zero gap and values that round to zero show LEAD +0 m.
  assert.equal(formatGap(0), 'LEAD +0 m');
  assert.equal(formatGap(-0), 'LEAD +0 m');
  assert.equal(formatGap(0.4), 'LEAD +0 m');
  assert.equal(formatGap(0.5), 'LEAD +1 m');
  // Rounding to the nearest whole metre, halves round up in size.
  assert.equal(formatGap(7.4), 'LEAD +7 m');
  assert.equal(formatGap(7.5), 'LEAD +8 m');
  assert.equal(formatGap(7.6), 'LEAD +8 m');
  // Size caps at GAP_MAX.
  assert.equal(formatGap(1000000), 'LEAD +99999 m');
});

test('formatGap: negative gaps show FOLLOW with a minus sign', () => {
  assert.equal(formatGap(-1), 'FOLLOW -1 m');
  assert.equal(formatGap(-5), 'FOLLOW -5 m');
  assert.equal(formatGap(-100), 'FOLLOW -100 m');
  // Rounding to the nearest whole metre, halves round away from zero.
  assert.equal(formatGap(-5.4), 'FOLLOW -5 m');
  assert.equal(formatGap(-5.5), 'FOLLOW -6 m');
  assert.equal(formatGap(-5.6), 'FOLLOW -6 m');
  // Small negatives that round to zero are not FOLLOW -0 m.
  assert.equal(formatGap(-0.4), 'LEAD +0 m');
  assert.equal(formatGap(-0.5), 'FOLLOW -1 m');
  assert.equal(formatGap(-1000000), 'FOLLOW -99999 m');
  // Junk counts as a zero gap.
  for (const junk of [undefined, null, NaN, Infinity, -Infinity, '7', '-5', {}, [], true]) {
    assert.equal(formatGap(junk), 'LEAD +0 m', 'gap ' + String(junk));
  }
});

test('formatTime: minutes, seconds and tenths as 1:04.2', () => {
  assert.equal(formatTime(64.2), '1:04.2');
  assert.equal(formatTime(64), '1:04.0');
  assert.equal(formatTime(0), '0:00.0');
  assert.equal(formatTime(9.04), '0:09.0');
  assert.equal(formatTime(60), '1:00.0');
  assert.equal(formatTime(59.9), '0:59.9');
  assert.equal(formatTime(125.06), '2:05.1');
  assert.equal(formatTime(64.26), '1:04.3');
  assert.equal(formatTime(600), '10:00.0');
  assert.equal(formatTime(3599.9), '59:59.9');
  // Rounding carries into the next minute or second.
  assert.equal(formatTime(59.96), '1:00.0');
  assert.equal(formatTime(59.99), '1:00.0');
  assert.equal(formatTime(0.05), '0:00.1');
  assert.equal(formatTime(0.04), '0:00.0');
  // Negative, junk and over-limit times.
  assert.equal(formatTime(-3), '0:00.0');
  assert.equal(formatTime(36000), '600:00.0');
  assert.equal(formatTime(999999), '600:00.0');
  for (const junk of [undefined, null, NaN, Infinity, -Infinity, '64.2', {}, [], true]) {
    assert.equal(formatTime(junk), '0:00.0', 'time ' + String(junk));
  }
});

test('formatCredits: thousands separators with cr suffix', () => {
  assert.equal(formatCredits(0), '0 cr');
  assert.equal(formatCredits(500), '500 cr');
  assert.equal(formatCredits(999), '999 cr');
  assert.equal(formatCredits(1000), '1,000 cr');
  assert.equal(formatCredits(1250), '1,250 cr');
  assert.equal(formatCredits(1250000), '1,250,000 cr');
  // Rounding to whole credits.
  assert.equal(formatCredits(1249.4), '1,249 cr');
  assert.equal(formatCredits(1249.6), '1,250 cr');
  assert.equal(formatCredits(12.4), '12 cr');
  assert.equal(formatCredits(12.5), '13 cr');
  // Negative, junk and over-limit credits.
  assert.equal(formatCredits(-10), '0 cr');
  assert.equal(formatCredits(1000000000), '999,999,999 cr');
  for (const junk of [undefined, null, NaN, Infinity, -Infinity, '1250', {}, [], true]) {
    assert.equal(formatCredits(junk), '0 cr', 'credits ' + String(junk));
  }
});

test('formatStars: a three-star row of filled and empty stars', () => {
  assert.equal(formatStars(0), '☆☆☆');
  assert.equal(formatStars(1), '★☆☆');
  assert.equal(formatStars(2), '★★☆');
  assert.equal(formatStars(3), '★★★');
  // Rounds to a whole star count and clamps to 0..STAR_MAX.
  assert.equal(formatStars(2.4), '★★☆');
  assert.equal(formatStars(2.6), '★★★');
  assert.equal(formatStars(1.5), '★★☆');
  assert.equal(formatStars(0.4), '☆☆☆');
  assert.equal(formatStars(4), '★★★');
  assert.equal(formatStars(100), '★★★');
  assert.equal(formatStars(-1), '☆☆☆');
  // Every row has STAR_MAX glyphs, filled first then empty.
  for (const stars of [0, 1, 2, 3, 4, -2, 1.4, 2.5]) {
    const row = formatStars(stars);
    assert.equal(Array.from(row).length, STAR_MAX, 'stars ' + stars);
    assert.match(row, /^★*☆*$/);
  }
  for (const junk of [undefined, null, NaN, Infinity, -Infinity, '2', {}, [], true]) {
    assert.equal(formatStars(junk), '☆☆☆', 'stars ' + String(junk));
  }
});

test('countLabel: singular for 1 and plural for other counts', () => {
  assert.equal(countLabel(1, 'mode'), '1 mode');
  assert.equal(countLabel(1, 'track'), '1 track');
  assert.equal(countLabel(1, 'class'), '1 class');
  assert.equal(countLabel(1, 'entry'), '1 entry');
  assert.equal(countLabel(1, 'day'), '1 day');
  assert.equal(countLabel(1, 'box'), '1 box');
  assert.equal(countLabel(1, 'race'), '1 race');
  assert.equal(countLabel(1, 'bus'), '1 bus');
  assert.equal(countLabel(0, 'mode'), '0 modes');
  assert.equal(countLabel(2, 'mode'), '2 modes');
  assert.equal(countLabel(8, 'mode'), '8 modes');
  assert.equal(countLabel(18, 'track'), '18 tracks');
});

test('countLabel: English plural rules for es, ies and s', () => {
  // Words ending in s, x, z, ch or sh add es.
  assert.equal(countLabel(2, 'class'), '2 classes');
  assert.equal(countLabel(2, 'bus'), '2 buses');
  assert.equal(countLabel(2, 'tax'), '2 taxes');
  assert.equal(countLabel(2, 'box'), '2 boxes');
  assert.equal(countLabel(2, 'match'), '2 matches');
  assert.equal(countLabel(2, 'dish'), '2 dishes');
  assert.equal(countLabel(2, 'wish'), '2 wishes');
  // A consonant and y changes to ies; a vowel and y keeps ys.
  assert.equal(countLabel(2, 'entry'), '2 entries');
  assert.equal(countLabel(2, 'city'), '2 cities');
  assert.equal(countLabel(2, 'day'), '2 days');
  assert.equal(countLabel(2, 'key'), '2 keys');
  // Other words add s.
  assert.equal(countLabel(2, 'race'), '2 races');
  assert.equal(countLabel(2, 'wheel'), '2 wheels');
  assert.equal(countLabel(3, 'lap'), '3 laps');
});

test('countLabel: case, spaces, rounding, junk counts and word fallback', () => {
  // Case is kept; outer spaces are trimmed.
  assert.equal(countLabel(2, 'Mode'), '2 Modes');
  assert.equal(countLabel(2, ' track '), '2 tracks');
  assert.equal(countLabel(1, '  CLASS '), '1 CLASS');
  // Counts round to whole numbers and never go under 0.
  assert.equal(countLabel(1.4, 'mode'), '1 mode');
  assert.equal(countLabel(1.5, 'mode'), '2 modes');
  assert.equal(countLabel(0.4, 'mode'), '0 modes');
  // Negative, junk and over-limit counts.
  for (const junk of [-3, NaN, Infinity, -Infinity, '2', null, undefined, {}, [], true]) {
    assert.equal(countLabel(junk, 'mode'), '0 modes', 'count ' + String(junk));
  }
  assert.equal(countLabel(-0, 'mode'), '0 modes');
  assert.equal(countLabel(2e9, 'mode'), '999999999 modes');
  // Missing or empty words fall back to item and items.
  assert.equal(countLabel(2, ''), '2 items');
  assert.equal(countLabel(2, '   '), '2 items');
  assert.equal(countLabel(2, null), '2 items');
  assert.equal(countLabel(2, 42), '2 items');
  assert.equal(countLabel(1, ''), '1 item');
  assert.equal(countLabel(0, undefined), '0 items');
  // No extra spaces in the result.
  assert.match(countLabel(3, '  track  '), /^3 tracks$/);
});

test('modeBadge reads the count: 1 mode, 8 modes, 18 modes', () => {
  assert.equal(modeBadge(1), '1 mode');
  assert.equal(modeBadge(2), '2 modes');
  assert.equal(modeBadge(8), '8 modes');
  assert.equal(modeBadge(18), '18 modes');
  assert.equal(modeBadge(0), '0 modes');
  // Rounding, junk and bad counts.
  assert.equal(modeBadge(1.4), '1 mode');
  assert.equal(modeBadge(1.5), '2 modes');
  for (const junk of [-4, NaN, Infinity, '8', null, undefined, {}, [], true]) {
    assert.equal(modeBadge(junk), '0 modes', 'count ' + String(junk));
  }
  // The badge follows any count; no count is hard-coded.
  for (let count = 0; count <= 30; count += 1) {
    assert.equal(modeBadge(count), count + (count === 1 ? ' mode' : ' modes'));
    assert.equal(modeBadge(count), countLabel(count, 'mode'));
  }
});

test('trackBadge reads the count: 1 track, 18 tracks', () => {
  assert.equal(trackBadge(1), '1 track');
  assert.equal(trackBadge(2), '2 tracks');
  assert.equal(trackBadge(18), '18 tracks');
  assert.equal(trackBadge(0), '0 tracks');
  // Rounding, junk and bad counts.
  assert.equal(trackBadge(1.4), '1 track');
  assert.equal(trackBadge(1.5), '2 tracks');
  for (const junk of [-1, NaN, Infinity, '18', null, undefined, {}, [], true]) {
    assert.equal(trackBadge(junk), '0 tracks', 'count ' + String(junk));
  }
  // The badge follows any count; no count is hard-coded.
  for (let count = 0; count <= 30; count += 1) {
    assert.equal(trackBadge(count), count + (count === 1 ? ' track' : ' tracks'));
    assert.equal(trackBadge(count), countLabel(count, 'track'));
  }
});

test('hudState: full snapshot of the exact HUD strings', () => {
  const run = Object.freeze({
    score: 12450,
    best: 15000,
    banked: 3200,
    credits: 1250,
    multiplier: 1.6,
    speed: 42.2,
    gap: 7,
    time: 64.2,
    stars: 2,
  });
  const hud = hudState(run);
  assert.deepEqual(hud, {
    score: '12,450',
    best: '15,000',
    banked: '3,200',
    credits: '1,250 cr',
    combo: 'x1.6',
    speed: '152 km/h',
    gap: 'LEAD +7 m',
    time: '1:04.2',
    stars: '★★☆',
  });
  assert.deepEqual(Object.keys(hud), [
    'score',
    'best',
    'banked',
    'credits',
    'combo',
    'speed',
    'gap',
    'time',
    'stars',
  ]);
  assert.ok(Object.isFrozen(hud));
  // The input object was not changed and is still frozen.
  assert.ok(Object.isFrozen(run));
  assert.equal(run.score, 12450);
});

test('hudState: zero run snapshot with a negative gap shows FOLLOW', () => {
  const hud = hudState({
    score: 0,
    best: 0,
    banked: 0,
    credits: 0,
    multiplier: 1,
    speed: 0,
    gap: -5,
    time: 0,
    stars: 0,
  });
  assert.deepEqual(hud, {
    score: '0',
    best: '0',
    banked: '0',
    credits: '0 cr',
    combo: 'x1',
    speed: '0 km/h',
    gap: 'FOLLOW -5 m',
    time: '0:00.0',
    stars: '☆☆☆',
  });
  assert.ok(Object.isFrozen(hud));
});

test('hudState: mixed snapshot rounds every field', () => {
  const hud = hudState({
    score: 1234567.6,
    banked: 999.4,
    credits: 1249.6,
    multiplier: 2.46,
    speed: 10.2,
    gap: -0.5,
    time: 125.06,
    stars: 3,
  });
  assert.deepEqual(hud, {
    score: '1,234,568',
    best: '0',
    banked: '999',
    credits: '1,250 cr',
    combo: 'x2.5',
    speed: '37 km/h',
    gap: 'FOLLOW -1 m',
    time: '2:05.1',
    stars: '★★★',
  });
});

test('hudState: missing or junk state and junk fields give the neutral strings', () => {
  for (const state of [undefined, null, 'run', 42, true, false, [], [1], () => {}, Symbol('run')]) {
    assert.deepEqual(hudState(state), NEUTRAL, 'state ' + String(state));
  }
  const junkState = {
    score: '12450',
    best: NaN,
    banked: Infinity,
    credits: '1250',
    multiplier: 'x2',
    speed: null,
    gap: '7',
    time: {},
    stars: [],
  };
  assert.deepEqual(hudState(junkState), NEUTRAL);
  // A state object with no prototype still works.
  const bare = Object.create(null);
  bare.score = 1500;
  bare.credits = 250;
  const hud = hudState(bare);
  assert.equal(hud.score, '1,500');
  assert.equal(hud.banked, '1,500');
  assert.equal(hud.credits, '250 cr');
});

test('hudState: banked uses the banked value, or the score when banked is missing', () => {
  // Missing or junk banked falls back to the score.
  let hud = hudState({ score: 1200, best: 500 });
  assert.equal(hud.score, '1,200');
  assert.equal(hud.best, '500');
  assert.equal(hud.banked, '1,200');
  assert.equal(hudState({ score: 1200, banked: 'oops' }).banked, '1,200');
  assert.equal(hudState({ score: 1200, banked: NaN }).banked, '1,200');
  assert.equal(hudState({ score: 1200, banked: null }).banked, '1,200');
  // A finite banked value wins, including zero.
  assert.equal(hudState({ score: 1200, banked: 300 }).banked, '300');
  assert.equal(hudState({ score: 1200, banked: 0 }).banked, '0');
  assert.equal(hudState({ banked: 2500 }).banked, '2,500');
  // A negative banked value shows 0 and does not fall back.
  assert.equal(hudState({ score: 1200, banked: -5 }).banked, '0');
  assert.equal(hudState({ banked: -5 }).score, '0');
  // Banked rounds to whole points with separators.
  assert.equal(hudState({ banked: 12345.6 }).banked, '12,346');
});

test('hudState: reads the combo multiplier from multiplier, or combo as a fallback', () => {
  assert.equal(hudState({ combo: 1.6 }).combo, 'x1.6');
  assert.equal(hudState({ multiplier: 1.6 }).combo, 'x1.6');
  // multiplier wins when it is a finite number.
  assert.equal(hudState({ multiplier: 2, combo: 1.6 }).combo, 'x2');
  // combo is used when multiplier is missing or not a finite number.
  assert.equal(hudState({ multiplier: 'bad', combo: 1.6 }).combo, 'x1.6');
  assert.equal(hudState({ multiplier: NaN, combo: 4 }).combo, 'x4');
  // Junk in both gives the neutral x1.
  assert.equal(hudState({ combo: 'x' }).combo, 'x1');
  assert.equal(hudState({ multiplier: Infinity, combo: null }).combo, 'x1');
  // Zero or negative multipliers still show at least x1.
  assert.equal(hudState({ multiplier: 0 }).combo, 'x1');
  assert.equal(hudState({ multiplier: -2 }).combo, 'x1');
});

test('hudState: every field matches the single formatter for the same value', () => {
  const samples = [
    { score: 0, best: 0, banked: 0, credits: 0, multiplier: 1, speed: 0, gap: 0, time: 0, stars: 0 },
    { score: 12450, best: 15000, banked: 3200, credits: 1250, multiplier: 1.6, speed: 42.2, gap: 7, time: 64.2, stars: 2 },
    { score: 999.6, best: 999999, banked: 1200000, credits: 999.4, multiplier: 5, speed: 83.333, gap: -5, time: 59.99, stars: 3 },
    { score: 7, best: 15, banked: 7, credits: 12.5, multiplier: 1.25, speed: 10.2, gap: -0.5, time: 3599.9, stars: 1 },
    { score: 999999999, best: 1000000000, banked: 88888888.8, credits: 5000000, multiplier: 2.46, speed: 1000, gap: 1000000, time: 999999, stars: 4 },
  ];
  for (const state of samples) {
    const hud = hudState(state);
    assert.equal(hud.score, formatScore(state.score), 'score ' + state.score);
    assert.equal(hud.best, formatScore(state.best), 'best ' + state.best);
    assert.equal(hud.banked, formatScore(state.banked), 'banked ' + state.banked);
    assert.equal(hud.credits, formatCredits(state.credits), 'credits ' + state.credits);
    assert.equal(hud.combo, formatCombo(state.multiplier), 'combo ' + state.multiplier);
    assert.equal(hud.speed, formatSpeed(state.speed), 'speed ' + state.speed);
    assert.equal(hud.gap, formatGap(state.gap), 'gap ' + state.gap);
    assert.equal(hud.time, formatTime(state.time), 'time ' + state.time);
    assert.equal(hud.stars, formatStars(state.stars), 'stars ' + state.stars);
  }
});

test('hudState: returns a new frozen object each call and never changes the state', () => {
  const state = {
    score: 12450,
    best: 15000,
    banked: 3200,
    credits: 1250,
    multiplier: 1.6,
    speed: 42.2,
    gap: 7,
    time: 64.2,
    stars: 2,
  };
  const copy = { ...state };
  const first = hudState(state);
  const second = hudState(state);
  assert.notEqual(first, second);
  assert.deepEqual(first, second);
  assert.ok(Object.isFrozen(first));
  assert.ok(Object.isFrozen(second));
  assert.deepEqual(state, copy);
  // A frozen nested state does not throw in strict mode.
  const frozen = Object.freeze({ score: 1500, credits: 10, gap: 2, stars: 1 });
  assert.equal(hudState(frozen).score, '1,500');
});

test('hudState: stars clamp to the three-star row', () => {
  assert.equal(hudState({ stars: 5 }).stars, '★★★');
  assert.equal(hudState({ stars: -2 }).stars, '☆☆☆');
  assert.equal(hudState({ stars: 2.6 }).stars, '★★★');
  assert.equal(hudState({ stars: 2.4 }).stars, '★★☆');
  assert.equal(hudState({ stars: '2' }).stars, '☆☆☆');
});
