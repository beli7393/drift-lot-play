import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCORE_MAX,
  STAR_MAX,
  STAR_ON,
  STAR_OFF,
  MIN_FONT,
  MAX_FONT,
  MAX_LINES,
  CONTRAST_MIN,
  TRACKS,
  MODES,
  CARS,
  MODE_FAMILY,
  PALETTES,
  cardLayout,
  cardText,
  cardTheme,
  wrapCardText,
} from '../src/sharecard.js';

const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 360, height: 640 },
  { width: 1280, height: 720 },
];

const BLOCK_KEYS = [
  'mode',
  'track',
  'car',
  'score',
  'best',
  'hasBest',
  'stars',
  'starCount',
  'line',
  'lineKind',
  'nextGoal',
  'rows',
  'text',
];

const THEME_KEYS = [
  'family',
  'background',
  'surface',
  'text',
  'muted',
  'accent',
  'onAccent',
  'line',
];

// Independent WCAG 2.x relative luminance for a 6-digit hex colour.
function luminance(hex) {
  const match = /^#([0-9a-fA-F]{6})$/.exec(hex);
  assert.ok(match, 'not a 6-digit hex colour: ' + hex);
  const value = parseInt(match[1], 16);
  const channels = [(value >> 16) & 255, (value >> 8) & 255, value & 255].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function inside(inner, outer) {
  return (
    inner.x >= outer.x &&
    inner.y >= outer.y &&
    inner.x + inner.width <= outer.x + outer.width &&
    inner.y + inner.height <= outer.y + outer.height
  );
}

function overlaps(a, b) {
  return (
    a.x < b.x + b.width &&
    b.x < a.x + a.width &&
    a.y < b.y + b.height &&
    b.y < a.y + a.height
  );
}

// Every wrapped line of a full text block in one layout.
function blockLines(card, layout) {
  const out = [];
  for (const row of card.rows) {
    for (const line of wrapCardText(row, layout.text.width, layout.minFont)) out.push(line);
  }
  return out;
}

const WORST_RUN = Object.freeze({
  mode: 'tandem',
  track: 'valley',
  car: 'rental_rocket',
  score: 999999999,
  best: 999999999,
  stars: 2,
  thresholds: [5000, 30000, 70000],
});

test('constants and tables: viewport, font and score limits plus game data', () => {
  assert.equal(SCORE_MAX, 999999999);
  assert.equal(STAR_MAX, 3);
  assert.equal(STAR_ON, '★');
  assert.equal(STAR_OFF, '☆');
  assert.equal(MIN_FONT, 16);
  assert.equal(MAX_FONT, 28);
  assert.equal(MAX_LINES, 3);
  assert.equal(CONTRAST_MIN, 4.5);
  assert.equal(Object.keys(TRACKS).length, 18);
  assert.equal(Object.keys(MODES).length, 8);
  assert.equal(Object.keys(CARS).length, 16);
  assert.ok(Object.isFrozen(TRACKS));
  assert.ok(Object.isFrozen(MODES));
  assert.ok(Object.isFrozen(CARS));
  assert.ok(Object.isFrozen(MODE_FAMILY));
  assert.ok(Object.isFrozen(PALETTES));
  // Spot checks against the v252 game data.
  assert.equal(TRACKS.city, 'NEON DISTRICT');
  assert.equal(TRACKS.valley, 'SUNRISE VALLEY');
  assert.equal(TRACKS.neondistrict, 'RAINLINE');
  assert.equal(TRACKS.seaboard, 'SEABOARD');
  assert.equal(MODES.free, 'Free run');
  assert.equal(MODES.timeAttack, 'Time attack');
  assert.equal(MODES.checkpointRush, 'Rush');
  assert.equal(MODES.rush, 'Traffic rush');
  assert.equal(MODES.trafficRun, 'TRAFFIC RUN');
  assert.equal(MODES.tandem, 'Tandem battle');
  assert.equal(CARS.kei_flatbed, 'KEI FLATBED');
  assert.equal(CARS.rental_rocket, 'RENTAL ROCKET');
  assert.equal(CARS.rig_18, 'GT3 APEX');
  assert.equal(CARS.torque_box, 'TORQUE BOX');
});

test('cardLayout: 390x844 portrait safe frame', () => {
  assert.deepEqual(cardLayout({ width: 390, height: 844 }), {
    width: 390,
    height: 844,
    orientation: 'portrait',
    margins: { top: 34, right: 20, bottom: 34, left: 20 },
    frame: { x: 20, y: 34, width: 350, height: 776 },
    logoCorner: 'top-left',
    logo: { x: 20, y: 34, width: 98, height: 33 },
    car: { x: 20, y: 91, width: 350, height: 264 },
    text: { x: 20, y: 382, width: 350, height: 428 },
    minFont: 17,
  });
});

test('cardLayout: 360x640 portrait safe frame', () => {
  assert.deepEqual(cardLayout({ width: 360, height: 640 }), {
    width: 360,
    height: 640,
    orientation: 'portrait',
    margins: { top: 26, right: 18, bottom: 26, left: 18 },
    frame: { x: 18, y: 26, width: 324, height: 588 },
    logoCorner: 'top-left',
    logo: { x: 18, y: 26, width: 91, height: 31 },
    car: { x: 18, y: 81, width: 324, height: 200 },
    text: { x: 18, y: 302, width: 324, height: 312 },
    minFont: 16,
  });
});

test('cardLayout: 1280x720 landscape safe frame', () => {
  assert.deepEqual(cardLayout({ width: 1280, height: 720 }), {
    width: 1280,
    height: 720,
    orientation: 'landscape',
    margins: { top: 40, right: 64, bottom: 40, left: 64 },
    frame: { x: 64, y: 40, width: 1152, height: 640 },
    logoCorner: 'top-right',
    logo: { x: 1055, y: 40, width: 161, height: 58 },
    car: { x: 680, y: 229, width: 536, height: 320 },
    text: { x: 64, y: 120, width: 576, height: 560 },
    minFont: 28,
  });
});

test('cardLayout: safe frame holds logo, car and text apart for all three viewports', () => {
  for (const viewport of VIEWPORTS) {
    const layout = cardLayout(viewport);
    const { frame, margins, logo, car, text } = layout;
    assert.ok(Object.isFrozen(layout));
    assert.ok(Object.isFrozen(margins));
    assert.ok(Object.isFrozen(frame));
    assert.ok(Object.isFrozen(logo));
    assert.ok(Object.isFrozen(car));
    assert.ok(Object.isFrozen(text));
    // The frame sits inside the viewport, with the margins around it.
    assert.equal(frame.x, margins.left);
    assert.equal(frame.y, margins.top);
    assert.equal(frame.x + frame.width + margins.right, layout.width);
    assert.equal(frame.y + frame.height + margins.bottom, layout.height);
    assert.ok(frame.x >= 0 && frame.y >= 0);
    assert.ok(frame.width > 0 && frame.height > 0);
    // Logo, car and text sit inside the safe frame.
    assert.ok(inside(logo, frame), 'logo outside frame');
    assert.ok(inside(car, frame), 'car outside frame');
    assert.ok(inside(text, frame), 'text outside frame');
    // They never overlap each other.
    assert.ok(!overlaps(logo, car), 'logo overlaps car');
    assert.ok(!overlaps(logo, text), 'logo overlaps text');
    assert.ok(!overlaps(car, text), 'car overlaps text');
    // Car and text keep a usable size.
    assert.ok(car.width >= 200 && car.height >= 100);
    assert.ok(text.width >= 200 && text.height >= 100);
    // The smallest font stays readable and inside the allowed range.
    assert.ok(layout.minFont >= MIN_FONT);
    assert.ok(layout.minFont <= MAX_FONT);
    // Whole pixel values only.
    for (const value of [
      layout.width,
      layout.height,
      frame.x, frame.y, frame.width, frame.height,
      logo.x, logo.y, logo.width, logo.height,
      car.x, car.y, car.width, car.height,
      text.x, text.y, text.width, text.height,
      layout.minFont,
    ]) {
      assert.ok(Number.isInteger(value), 'not a whole pixel value: ' + value);
    }
  }
});

test('cardLayout: w/h aliases, junk fallback, rounding and clamping', () => {
  const base390 = cardLayout({ width: 390, height: 844 });
  const base360 = cardLayout({ width: 360, height: 640 });
  assert.deepEqual(cardLayout({ w: 360, h: 640 }), base360);
  assert.deepEqual(cardLayout({ width: 390, h: 844 }), base390);
  // Missing or junk viewports use 390x844.
  assert.deepEqual(cardLayout(), base390);
  assert.deepEqual(cardLayout(null), base390);
  assert.deepEqual(cardLayout('390x844'), base390);
  assert.deepEqual(cardLayout([]), base390);
  assert.deepEqual(cardLayout({ width: NaN, height: '844' }), base390);
  // A bad width falls back to w when w is good; a bad side uses its default.
  assert.deepEqual(cardLayout({ width: 'x', w: 360, height: 640 }), base360);
  assert.equal(cardLayout({ width: 'x', height: 720 }).width, 390);
  // Sides round to whole pixels.
  assert.equal(cardLayout({ width: 390.6, height: 844.2 }).width, 391);
  assert.equal(cardLayout({ width: 390.6, height: 844.2 }).height, 844);
  // Sides clamp to 240..4096.
  const tiny = cardLayout({ width: -5, height: 0 });
  assert.equal(tiny.width, 240);
  assert.equal(tiny.height, 240);
  assert.equal(tiny.orientation, 'portrait');
  assert.ok(tiny.minFont >= MIN_FONT);
  const huge = cardLayout({ width: 99999, height: 50000 });
  assert.equal(huge.width, 4096);
  assert.equal(huge.height, 4096);
  assert.equal(huge.minFont, MAX_FONT);
  assert.ok(inside(huge.car, huge.frame));
  assert.ok(inside(huge.text, huge.frame));
  assert.ok(inside(huge.logo, huge.frame));
  // The viewport input is never changed.
  const input = { width: 390, height: 844 };
  cardLayout(input);
  assert.deepEqual(input, { width: 390, height: 844 });
  assert.equal(Object.isFrozen(input), false);
});

test('cardText: full block snapshot with labels, score, best, stars and rows', () => {
  const card = cardText({
    mode: 'trafficRun',
    track: 'city',
    car: 'kei_flatbed',
    score: 12450,
    best: 9800,
    stars: 2,
    nextGoal: 20000,
  });
  assert.deepEqual(Object.keys(card), BLOCK_KEYS);
  assert.equal(card.mode, 'TRAFFIC RUN');
  assert.equal(card.track, 'NEON DISTRICT');
  assert.equal(card.car, 'KEI FLATBED');
  assert.equal(card.score, '12,450');
  assert.equal(card.best, '9,800');
  assert.equal(card.hasBest, true);
  assert.equal(card.stars, '★★☆');
  assert.equal(card.starCount, 2);
  assert.equal(card.line, 'New best score!');
  assert.equal(card.lineKind, 'newBest');
  assert.equal(card.nextGoal, 20000);
  assert.deepEqual(card.rows, [
    'TRAFFIC RUN · NEON DISTRICT',
    '12,450 · Best 9,800 · ★★☆',
    'KEI FLATBED · New best score!',
  ]);
  assert.equal(
    card.text,
    'TRAFFIC RUN · NEON DISTRICT\n12,450 · Best 9,800 · ★★☆\nKEI FLATBED · New best score!'
  );
  assert.ok(Object.isFrozen(card));
  assert.ok(Object.isFrozen(card.rows));
});

test('cardText: win line beats new best and goal, with every win input', () => {
  const base = { score: 50000, best: 40000, stars: 3, nextGoal: 60000 };
  const winCard = cardText({ ...base, win: true });
  assert.equal(winCard.line, 'Win! 3 of 3 stars.');
  assert.equal(winCard.lineKind, 'win');
  // Best and score still show on a win.
  assert.equal(winCard.best, '40,000');
  assert.equal(winCard.score, '50,000');
  assert.equal(winCard.rows[2], 'KEI FLATBED · Win! 3 of 3 stars.');
  // Other win forms.
  assert.equal(cardText({ ...base, won: true }).lineKind, 'win');
  assert.equal(cardText({ ...base, place: 1 }).lineKind, 'win');
  assert.equal(cardText({ ...base, place: '1st' }).lineKind, 'win');
  assert.equal(cardText({ ...base, outcome: 'WIN' }).lineKind, 'win');
  assert.equal(cardText({ ...base, outcome: '  win ' }).lineKind, 'win');
  // A win with no stars still reads plain.
  assert.equal(cardText({ score: 5000, best: 9000, stars: 0, win: true }).line, 'Win! 0 of 3 stars.');
  // win: false or won: false blocks the win line.
  const blocked = cardText({ ...base, win: false, place: 1 });
  assert.equal(blocked.lineKind, 'newBest');
  assert.equal(blocked.line, 'New best score!');
  const blockedOutcome = cardText({ ...base, won: false, outcome: 'win' });
  assert.equal(blockedOutcome.lineKind, 'newBest');
  // No win, no new best: goal line wins over a place that is not first.
  const second = cardText({ score: 1000, best: 9000, stars: 1, place: 2, nextGoal: 15000 });
  assert.equal(second.line, 'Next goal: 15,000');
  assert.equal(second.lineKind, 'goal');
});

test('cardText: new best line when the score beats a known best', () => {
  const card = cardText({ score: 12450, best: 9800, stars: 2, nextGoal: 20000 });
  assert.equal(card.line, 'New best score!');
  assert.equal(card.lineKind, 'newBest');
  // A tied best is not a new best.
  const tied = cardText({ score: 9800, best: 9800, stars: 2, nextGoal: 12000 });
  assert.equal(tied.line, 'Next goal: 12,000');
  assert.equal(tied.lineKind, 'goal');
  // A lower score is not a new best.
  const lower = cardText({ score: 9000, best: 9800, stars: 2, nextGoal: 15000 });
  assert.equal(lower.line, 'Next goal: 15,000');
  assert.equal(lower.lineKind, 'goal');
  // newBest: true forces the line; newBest: false blocks it.
  assert.equal(cardText({ score: 100, best: 9000, newBest: true }).line, 'New best score!');
  assert.equal(cardText({ score: 100, best: 9000, newBest: true }).lineKind, 'newBest');
  const forcedOff = cardText({ score: 50000, best: 40000, newBest: false, nextGoal: 60000 });
  assert.equal(forcedOff.line, 'Next goal: 60,000');
  assert.equal(forcedOff.lineKind, 'goal');
  // Junk best is not a best, so it cannot be beaten.
  const junkBest = cardText({ score: 50000, best: '9800', nextGoal: 60000 });
  assert.equal(junkBest.hasBest, false);
  assert.equal(junkBest.lineKind, 'goal');
});

test('cardText: next star line from thresholds when stars are under three', () => {
  const thresholds = [5000, 30000, 70000];
  // Stars missing: counted from the thresholds.
  const counted = cardText({ score: 31000, thresholds });
  assert.equal(counted.starCount, 2);
  assert.equal(counted.stars, '★★☆');
  assert.equal(counted.nextGoal, 70000);
  assert.equal(counted.line, 'Next star at 70,000');
  assert.equal(counted.lineKind, 'goal');
  assert.equal(counted.rows[2], 'KEI FLATBED · Next star at 70,000');
  // Zero score: the first star is the goal.
  const start = cardText({ score: 0, thresholds });
  assert.equal(start.starCount, 0);
  assert.equal(start.nextGoal, 5000);
  assert.equal(start.line, 'Next star at 5,000');
  // Top rating: no next star, so the goal is one point over the best.
  const top = cardText({ score: 80000, best: 90000, thresholds });
  assert.equal(top.starCount, 3);
  assert.equal(top.nextGoal, 90001);
  assert.equal(top.line, 'Next goal: 90,001');
  assert.equal(top.lineKind, 'goal');
  // An explicit goal overrides the threshold goal.
  const explicit = cardText({ score: 1000, thresholds, nextGoal: 12000 });
  assert.equal(explicit.starCount, 0);
  assert.equal(explicit.nextGoal, 12000);
  assert.equal(explicit.line, 'Next goal: 12,000');
  assert.equal(explicit.lineKind, 'goal');
  // target is read when nextGoal is missing.
  const target = cardText({ score: 1000, thresholds, target: 12000 });
  assert.equal(target.nextGoal, 12000);
  assert.equal(target.line, 'Next goal: 12,000');
  // Bad thresholds are ignored: no stars, goal comes from nextGoal.
  const bad = cardText({ score: 10000, thresholds: [5000, 4000, 70000], nextGoal: 15000 });
  assert.equal(bad.starCount, 0);
  assert.equal(bad.line, 'Next goal: 15,000');
  const short = cardText({ score: 10000, thresholds: [5000, 30000], nextGoal: 15000 });
  assert.equal(short.starCount, 0);
  // awardsStars: false zeroes stars and ignores thresholds.
  const noStars = cardText({
    score: 40000,
    best: 50000,
    stars: 3,
    thresholds,
    awardsStars: false,
  });
  assert.equal(noStars.starCount, 0);
  assert.equal(noStars.stars, '☆☆☆');
  assert.equal(noStars.nextGoal, 50001);
  assert.equal(noStars.line, 'Next goal: 50,001');
});

test('cardText: a run with no best shows --, hasBest false and a goal line', () => {
  const card = cardText({ score: 8400, stars: 1, nextGoal: 15000 });
  assert.equal(card.score, '8,400');
  assert.equal(card.best, '--');
  assert.equal(card.hasBest, false);
  assert.equal(card.line, 'Next goal: 15,000');
  assert.equal(card.lineKind, 'goal');
  assert.equal(card.rows[1], '8,400 · Best -- · ★☆☆');
  assert.equal(card.rows[2], 'KEI FLATBED · Next goal: 15,000');
  // Zero, negative, junk and string bests all mean no best.
  for (const best of [0, -20, NaN, Infinity, '9800', null, undefined, '']) {
    const noBest = cardText({ score: 8400, best, nextGoal: 15000 });
    assert.equal(noBest.best, '--', 'best ' + String(best));
    assert.equal(noBest.hasBest, false, 'best ' + String(best));
    assert.equal(noBest.lineKind, 'goal', 'best ' + String(best));
    assert.equal(noBest.line, 'Next goal: 15,000', 'best ' + String(best));
  }
  // A zero-score first run still gets a positive goal.
  const fresh = cardText({ score: 0 });
  assert.equal(fresh.best, '--');
  assert.equal(fresh.hasBest, false);
  assert.equal(fresh.score, '0');
  assert.equal(fresh.nextGoal, 1);
  assert.equal(fresh.line, 'Next goal: 1');
  assert.equal(fresh.rows[1], '0 · Best -- · ☆☆☆');
  // bestScore is read when best is missing.
  const alias = cardText({ score: 8400, bestScore: 9800 });
  assert.equal(alias.best, '9,800');
  assert.equal(alias.hasBest, true);
  assert.equal(alias.lineKind, 'goal');
  // A score under a known best is not a new best.
  const under = cardText({ score: 9000, best: 9800 });
  assert.equal(under.best, '9,800');
  assert.equal(under.hasBest, true);
  assert.equal(under.lineKind, 'goal');
});

test('cardText: score rounds and caps, stars round and clamp', () => {
  assert.equal(cardText({ score: 12450.6 }).score, '12,451');
  assert.equal(cardText({ score: 999999999999 }).score, '999,999,999');
  assert.equal(cardText({ score: 999.5 }).score, '1,000');
  assert.equal(cardText({ score: 0.4 }).score, '0');
  assert.equal(cardText({ score: -50 }).score, '0');
  assert.equal(cardText({ score: 'abc' }).score, '0');
  assert.equal(cardText({ score: NaN }).score, '0');
  assert.equal(cardText({ score: Infinity }).score, '0');
  assert.equal(cardText({ score: null }).score, '0');
  // Stars round to a whole count and clamp to 0..3.
  const high = cardText({ stars: 2.6 });
  assert.equal(high.starCount, 3);
  assert.equal(high.stars, '★★★');
  assert.equal(cardText({ stars: 9 }).starCount, 3);
  const low = cardText({ stars: -2 });
  assert.equal(low.starCount, 0);
  assert.equal(low.stars, '☆☆☆');
  const one = cardText({ stars: 1.4 });
  assert.equal(one.starCount, 1);
  assert.equal(one.stars, '★☆☆');
  assert.equal(cardText({ stars: NaN }).starCount, 0);
  assert.equal(cardText({ stars: '2' }).starCount, 0);
  // Every star count uses the hud three glyph row.
  for (let n = 0; n <= STAR_MAX; n += 1) {
    const card = cardText({ stars: n });
    assert.equal(card.starCount, n);
    assert.equal(card.stars, STAR_ON.repeat(n) + STAR_OFF.repeat(STAR_MAX - n));
    assert.equal(card.stars.length, 3);
  }
});

test('cardText: aliases, label lookup, unknown labels cleaned and capped', () => {
  const aliased = cardText({ modeName: 'Traffic rush', trackId: 'seaboard', carId: 'rig_18' });
  assert.equal(aliased.mode, 'Traffic rush');
  assert.equal(aliased.track, 'SEABOARD');
  assert.equal(aliased.car, 'GT3 APEX');
  const labels = cardText({ mode: 'tandem battle', track: 'sunrise valley', car: 'rental rocket' });
  assert.equal(labels.mode, 'Tandem battle');
  assert.equal(labels.track, 'SUNRISE VALLEY');
  assert.equal(labels.car, 'RENTAL ROCKET');
  const spaced = cardText({ mode: '  Time   attack ', track: ' backstreet ', car: 'boso_sedan' });
  assert.equal(spaced.mode, 'Time attack');
  assert.equal(spaced.track, 'BACKSTREET');
  assert.equal(spaced.car, 'BOSO SEDAN');
  const ids = cardText({ modeId: 'checkpointRush', track: 'neondistrict', car: 'prism_zero' });
  assert.equal(ids.mode, 'Rush');
  assert.equal(ids.track, 'RAINLINE');
  assert.equal(ids.car, 'PRISM ZERO');
  // Unknown labels stay plain and are cut to fit the narrow card.
  const unknown = cardText({
    mode: 'Endurance mode special',
    track: 'my custom track name',
    car: 'my_custom-car name',
  });
  assert.equal(unknown.mode, 'Endurance m');
  assert.equal(unknown.track, 'MY CUSTOM T');
  assert.equal(unknown.car, 'MY CUSTOM');
  // Missing fields use the plain defaults.
  const defaults = cardText({ score: 100 });
  assert.equal(defaults.mode, 'Free run');
  assert.equal(defaults.track, 'NEON DISTRICT');
  assert.equal(defaults.car, 'KEI FLATBED');
});

test('cardText: junk and missing runs give the plain default block', () => {
  for (const input of [undefined, null, 42, 'abc', [], {}, { score: 'x', mode: 7 }]) {
    const card = cardText(input);
    assert.equal(card.mode, 'Free run');
    assert.equal(card.track, 'NEON DISTRICT');
    assert.equal(card.car, 'KEI FLATBED');
    assert.equal(card.score, '0');
    assert.equal(card.best, '--');
    assert.equal(card.hasBest, false);
    assert.equal(card.stars, '☆☆☆');
    assert.equal(card.starCount, 0);
    assert.equal(card.line, 'Next goal: 1');
    assert.equal(card.lineKind, 'goal');
    assert.equal(card.nextGoal, 1);
    assert.deepEqual(card.rows, [
      'Free run · NEON DISTRICT',
      '0 · Best -- · ☆☆☆',
      'KEI FLATBED · Next goal: 1',
    ]);
    assert.equal(
      card.text,
      'Free run · NEON DISTRICT\n0 · Best -- · ☆☆☆\nKEI FLATBED · Next goal: 1'
    );
    assert.ok(Object.isFrozen(card));
    assert.ok(Object.isFrozen(card.rows));
  }
  // A new frozen object each call, and the run is never changed.
  const run = { mode: 'rush', track: 'harbor', car: 'panel_van', score: 1234, best: 1000, stars: 1 };
  const copy = { ...run };
  const first = cardText(run);
  const second = cardText(run);
  assert.notEqual(first, second);
  assert.deepEqual(first, second);
  assert.deepEqual(run, copy);
  assert.equal(Object.isFrozen(run), false);
});

test('card text: rows never use more than 3 lines at the smallest size', () => {
  const smallest = cardLayout({ width: 360, height: 640 });
  assert.equal(smallest.minFont, MIN_FONT);
  const runs = [
    { mode: 'timeAttack', track: 'valley', car: 'rental_rocket', score: 50000, best: 40000, stars: 3, win: true },
    { mode: 'trafficRun', track: 'neondistrict', car: 'pocket_hatch', score: 12450, best: 9800, stars: 2, nextGoal: 20000 },
    WORST_RUN,
    { mode: 'rush', track: 'city', car: 'kei_flatbed', score: 8400, stars: 1, thresholds: [5000, 30000, 70000] },
    { mode: 'free', track: 'seaboard', car: 'torque_box', score: 0 },
    { ...WORST_RUN, nextGoal: 999999999 },
    {
      mode: 'w'.repeat(60),
      track: 'W'.repeat(60),
      car: 'W'.repeat(60),
      score: SCORE_MAX,
      best: SCORE_MAX,
      stars: 1,
      thresholds: [SCORE_MAX - 1, SCORE_MAX, SCORE_MAX],
    },
  ];
  for (const viewport of VIEWPORTS) {
    const layout = cardLayout(viewport);
    for (const run of runs) {
      const card = cardText(run);
      assert.equal(card.rows.length, 3);
      assert.ok(card.rows.length <= MAX_LINES);
      for (const row of card.rows) {
        assert.deepEqual(wrapCardText(row, layout.text.width, layout.minFont), [row], row);
      }
      const lines = blockLines(card, layout);
      assert.equal(lines.length, 3);
      assert.ok(lines.length <= MAX_LINES);
    }
  }
  // Every game mode, track and car at the largest values still fits in 3 lines.
  let checked = 0;
  for (const mode of Object.keys(MODES)) {
    for (const track of Object.keys(TRACKS)) {
      for (const car of Object.keys(CARS)) {
        const card = cardText({
          mode,
          track,
          car,
          score: SCORE_MAX,
          best: SCORE_MAX,
          stars: 2,
          thresholds: [SCORE_MAX - 1, SCORE_MAX, SCORE_MAX],
        });
        for (const row of card.rows) {
          assert.deepEqual(wrapCardText(row, smallest.text.width, smallest.minFont), [row], row);
        }
        assert.ok(blockLines(card, smallest).length <= MAX_LINES);
        checked += 1;
      }
    }
  }
  assert.equal(checked, 8 * 18 * 16);
});

test('wrapCardText: wraps words by width, splits long words and handles junk', () => {
  assert.deepEqual(wrapCardText('', 100, 16), []);
  assert.deepEqual(wrapCardText('   '), []);
  assert.deepEqual(wrapCardText(null, 100, 16), []);
  assert.deepEqual(wrapCardText(42, 100, 16), []);
  assert.deepEqual(wrapCardText('Win! 3 of 3 stars.', 324, 16), ['Win! 3 of 3 stars.']);
  assert.deepEqual(wrapCardText('  A   B  ', 500, 16), ['A B']);
  // A missing or bad width or font leaves one line.
  assert.deepEqual(wrapCardText('A B C', 0, 16), ['A B C']);
  assert.deepEqual(wrapCardText('A B C', -5, 16), ['A B C']);
  assert.deepEqual(wrapCardText('A B C', 100, 0), ['A B C']);
  assert.deepEqual(wrapCardText('A B C', 'x', 'y'), ['A B C']);
  // Narrow width wraps at spaces and keeps every word.
  const text = 'Next star at 30,000';
  const wrapped = wrapCardText(text, 70, 16);
  assert.ok(wrapped.length > 1);
  assert.equal(wrapped.join(' '), text);
  assert.ok(Object.isFrozen(wrapped));
  for (const line of wrapped) {
    assert.ok(line.length > 0);
    assert.equal(line, line.trim());
  }
  // A word wider than the line is split by characters, losing nothing.
  const long = 'W'.repeat(20);
  const split = wrapCardText(long, 64, 16);
  assert.ok(split.length > 1);
  assert.equal(split.join(''), long);
  for (const line of split) {
    assert.ok(line.length > 0);
    assert.ok(line.length < long.length);
  }
});

test('cardTheme: picks drift, traffic and tandem by mode family', () => {
  const expected = {
    free: 'drift',
    timeAttack: 'drift',
    checkpointRush: 'drift',
    elimination: 'drift',
    knockout: 'drift',
    rush: 'traffic',
    trafficRun: 'traffic',
    tandem: 'tandem',
  };
  assert.deepEqual({ ...MODE_FAMILY }, expected);
  for (const id of Object.keys(MODES)) {
    const family = expected[id];
    assert.equal(cardTheme({ mode: id }).family, family, id);
    assert.equal(cardTheme({ mode: MODES[id] }).family, family, id + ' label');
    assert.equal(cardTheme({ modeName: MODES[id] }).family, family, id + ' modeName');
    assert.equal(cardTheme({ modeId: id }).family, family, id + ' modeId');
    assert.equal(cardTheme(id).family, family, id + ' string');
    assert.equal(cardTheme({ mode: id }), PALETTES[family]);
  }
  // The family names pick the family too.
  assert.equal(cardTheme('drift').family, 'drift');
  assert.equal(cardTheme('traffic').family, 'traffic');
  assert.equal(cardTheme({ mode: 'TANDEM' }).family, 'tandem');
  assert.equal(cardTheme({ mode: 'Drift' }).family, 'drift');
  // Unknown or missing modes use drift.
  for (const input of [undefined, null, 42, [], {}, { mode: 'unknown mode' }, { mode: '' }]) {
    assert.equal(cardTheme(input).family, 'drift');
  }
  assert.ok(Object.isFrozen(cardTheme({ mode: 'tandem' })));
});

test('cardTheme: three distinct palettes with 6-digit hex values', () => {
  assert.deepEqual(Object.keys(PALETTES).sort(), ['drift', 'tandem', 'traffic']);
  const colorKeys = THEME_KEYS.filter((key) => key !== 'family');
  for (const family of Object.keys(PALETTES)) {
    const palette = PALETTES[family];
    assert.equal(palette.family, family);
    assert.deepEqual(Object.keys(palette), THEME_KEYS);
    assert.ok(Object.isFrozen(palette));
    for (const key of colorKeys) {
      assert.match(palette[key], /^#[0-9a-f]{6}$/, family + '.' + key);
    }
  }
  assert.notEqual(PALETTES.drift.background, PALETTES.traffic.background);
  assert.notEqual(PALETTES.drift.background, PALETTES.tandem.background);
  assert.notEqual(PALETTES.traffic.background, PALETTES.tandem.background);
  assert.notEqual(PALETTES.drift.accent, PALETTES.traffic.accent);
  assert.notEqual(PALETTES.drift.accent, PALETTES.tandem.accent);
  assert.notEqual(PALETTES.traffic.accent, PALETTES.tandem.accent);
  // The mode family table covers all 8 modes and only known families.
  assert.deepEqual(Object.keys(MODE_FAMILY).sort(), Object.keys(MODES).sort());
  for (const family of Object.values(MODE_FAMILY)) assert.ok(family in PALETTES);
});

test('cardTheme: every text pair passes 4.5 contrast in every palette', () => {
  const textKeys = ['text', 'muted', 'accent'];
  const backKeys = ['background', 'surface'];
  for (const family of Object.keys(PALETTES)) {
    const p = PALETTES[family];
    for (const fg of textKeys) {
      for (const bg of backKeys) {
        const ratio = contrast(p[fg], p[bg]);
        assert.ok(ratio >= 4.5, family + ' ' + fg + ' on ' + bg + ' is ' + ratio.toFixed(2));
        assert.ok(ratio >= CONTRAST_MIN);
      }
    }
    const onAccent = contrast(p.onAccent, p.accent);
    assert.ok(onAccent >= 4.5, family + ' onAccent on accent is ' + onAccent.toFixed(2));
    assert.ok(onAccent >= CONTRAST_MIN);
    // Main text is the strongest, and even muted text is far over 4.5.
    assert.ok(contrast(p.text, p.background) > contrast(p.muted, p.background));
    assert.ok(contrast(p.muted, p.background) >= 4.5);
    assert.ok(contrast(p.accent, p.surface) >= 4.5);
  }
});

test('cardText: strings are plain, short and single spaced', () => {
  const samples = [
    cardText({ mode: 'free', track: 'city', car: 'kei_flatbed', score: 12450, best: 9800, stars: 2 }),
    cardText({ mode: 'tandem', track: 'valley', car: 'rental_rocket', score: 50000, best: 40000, stars: 3, win: true }),
    cardText({ score: 8400, stars: 1, nextGoal: 15000 }),
    cardText(WORST_RUN),
  ];
  for (const card of samples) {
    assert.equal(card.text, card.rows.join('\n'));
    assert.equal(card.text.split('\n').length, 3);
    for (const key of ['mode', 'track', 'car', 'score', 'best', 'stars', 'line']) {
      const value = card[key];
      assert.equal(typeof value, 'string');
      assert.ok(value.length > 0, key);
      assert.equal(value, value.trim(), key);
      assert.equal(/\s{2,}/.test(value), false, key + ' has extra spaces');
      assert.equal(value.includes('\n'), false, key + ' has a newline');
    }
    assert.ok(card.line.length <= 28, card.line);
    for (const row of card.rows) assert.ok(row.length <= 40, row);
  }
  // The longest game labels still give short rows.
  const longest = cardText({
    mode: 'tandem',
    track: 'valley',
    car: 'rental_rocket',
    score: SCORE_MAX,
    best: SCORE_MAX,
    stars: 2,
    thresholds: [5000, 30000, SCORE_MAX],
  });
  assert.equal(longest.line, 'Next star at 999,999,999');
  for (const row of longest.rows) assert.ok(row.length <= 40, row);
});
