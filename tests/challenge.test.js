import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHALLENGE_PREFIX,
  CHALLENGE_MAX,
  TEXT_MAX,
  NAME_MAX,
  SCORE_MAX,
  CAR_MAX,
  TRACKS,
  MODES,
  CARS,
  makeChallenge,
  parseChallenge,
  challengeText,
} from '../src/challenge.js';

const BASE = Object.freeze({
  date: '2026-12-29',
  track: 'city',
  car: 'kei_flatbed',
  mode: 'free',
  score: 12450,
  name: 'Big Bob',
});

const BASE_LINK = 'sc1.2026-12-29.city.kei_flatbed.free.12450.Big_Bob';
const BASE_NO_NAME_LINK = 'sc1.2026-12-29.city.kei_flatbed.free.12450';

// Build a link from parts, with optional overrides by index.
function linkWith(overrides, extra) {
  const parts = ['sc1', '2026-12-29', 'city', 'kei_flatbed', 'free', '12450'];
  for (const key of Object.keys(overrides || {})) parts[Number(key)] = overrides[key];
  if (extra !== undefined) parts.push(extra);
  return parts.join('.');
}

test('constants and tables: 18 tracks, 8 modes and 16 cars from the game', () => {
  assert.equal(CHALLENGE_PREFIX, 'sc1');
  assert.equal(CHALLENGE_MAX, 119);
  assert.equal(TEXT_MAX, 199);
  assert.equal(NAME_MAX, 12);
  assert.equal(SCORE_MAX, 999999999);
  assert.equal(CAR_MAX, 24);
  assert.equal(Object.keys(TRACKS).length, 18);
  assert.equal(Object.keys(MODES).length, 8);
  assert.equal(Object.keys(CARS).length, 16);
  assert.ok(Object.isFrozen(TRACKS));
  assert.ok(Object.isFrozen(MODES));
  assert.ok(Object.isFrozen(CARS));
  // Spot checks against the game data.
  assert.equal(TRACKS.city, 'NEON DISTRICT');
  assert.equal(TRACKS.neondistrict, 'RAINLINE');
  assert.equal(TRACKS.seaboard, 'SEABOARD');
  assert.equal(TRACKS.midnightbay, 'MIDNIGHT BAY');
  assert.equal(MODES.free, 'Free run');
  assert.equal(MODES.timeAttack, 'Time attack');
  assert.equal(MODES.checkpointRush, 'Rush');
  assert.equal(MODES.elimination, 'Elimination');
  assert.equal(MODES.knockout, 'Knockout');
  assert.equal(MODES.rush, 'Traffic rush');
  assert.equal(MODES.trafficRun, 'TRAFFIC RUN');
  assert.equal(MODES.tandem, 'Tandem battle');
  assert.equal(CARS.kei_flatbed, 'KEI FLATBED');
  assert.equal(CARS.wedge_86, 'WEDGE 86');
  assert.equal(CARS.rig_18, 'GT3 APEX');
  assert.equal(CARS.rental_rocket, 'RENTAL ROCKET');
  assert.equal(CARS.torque_box, 'TORQUE BOX');
  for (const table of [TRACKS, MODES, CARS]) {
    for (const key of Object.keys(table)) {
      assert.equal(typeof table[key], 'string');
      assert.ok(table[key].length > 0, key);
    }
  }
  for (const key of Object.keys(TRACKS)) {
    assert.match(key, /^[a-z0-9]+$/);
  }
  for (const key of Object.keys(MODES)) {
    assert.match(key, /^[A-Za-z0-9]+$/);
  }
  for (const key of Object.keys(CARS)) {
    assert.match(key, /^[a-z0-9_]+$/);
  }
});

test('round trip: makeChallenge and parseChallenge give every field back', () => {
  const link = makeChallenge(BASE);
  assert.equal(link, BASE_LINK);
  assert.equal(link.length, 50);
  const parsed = parseChallenge(link);
  assert.deepEqual(parsed, {
    date: '2026-12-29',
    track: 'city',
    car: 'kei_flatbed',
    mode: 'free',
    score: 12450,
    name: 'Big Bob',
  });
  assert.deepEqual(Object.keys(parsed), ['date', 'track', 'car', 'mode', 'score', 'name']);
  assert.ok(Object.isFrozen(parsed));
  // The frozen input object is not changed.
  assert.ok(Object.isFrozen(BASE));
  assert.equal(BASE.name, 'Big Bob');
});

test('round trip: every track, mode and car gives the same fields back', () => {
  const names = Object.keys(TRACKS);
  const modes = Object.keys(MODES);
  const cars = Object.keys(CARS);
  const seen = new Set();
  for (const track of names) {
    for (const mode of modes) {
      for (const car of cars) {
        const source = { date: '2026-12-29', track, car, mode, score: 12345, name: 'Racer 1' };
        const link = makeChallenge(source);
        assert.ok(link, track + ' / ' + mode + ' / ' + car);
        assert.ok(link.length < 120, 'link too long: ' + link);
        assert.match(link, /^[A-Za-z0-9._-]+$/, 'not URL-safe: ' + link);
        assert.equal(seen.has(link), false, 'duplicate link: ' + link);
        seen.add(link);
        const parsed = parseChallenge(link);
        assert.deepEqual(parsed, source, link);
      }
    }
  }
  assert.equal(seen.size, 18 * 8 * 16);
});

test('makeChallenge: versioned URL-safe link with dot-separated fields', () => {
  const link = makeChallenge(BASE);
  assert.ok(link.startsWith('sc1.'));
  const parts = link.split('.');
  assert.deepEqual(parts, ['sc1', '2026-12-29', 'city', 'kei_flatbed', 'free', '12450', 'Big_Bob']);
  // Only unreserved URL characters, no spaces or query punctuation.
  assert.match(link, /^[A-Za-z0-9._-]+$/);
  for (const bad of [' ', '%', '?', '&', '=', '#', '/', '+', ':', '@']) {
    assert.equal(link.includes(bad), false, 'link includes ' + bad);
  }
  // Spaces in the name are written as underscores.
  assert.ok(link.endsWith('.Big_Bob'));
  // Without a name the name part is left out.
  const plain = makeChallenge({ ...BASE, name: undefined });
  assert.equal(plain, BASE_NO_NAME_LINK);
  assert.equal(plain.split('.').length, 6);
  assert.match(plain, /^[A-Za-z0-9._-]+$/);
});

test('round trip: zero, max score, score rounding and name lengths', () => {
  // Score 0 is a valid challenge.
  const zeroLink = makeChallenge({ ...BASE, score: 0, name: '' });
  assert.equal(zeroLink, 'sc1.2026-12-29.city.kei_flatbed.free.0');
  assert.equal(parseChallenge(zeroLink).score, 0);
  // Max score round trips.
  const maxLink = makeChallenge({ ...BASE, score: SCORE_MAX });
  assert.equal(maxLink, 'sc1.2026-12-29.city.kei_flatbed.free.999999999.Big_Bob');
  assert.equal(parseChallenge(maxLink).score, 999999999);
  // Scores round to whole points and cap at SCORE_MAX.
  assert.equal(parseChallenge(makeChallenge({ ...BASE, score: 12450.4 })).score, 12450);
  assert.equal(parseChallenge(makeChallenge({ ...BASE, score: 12450.6 })).score, 12451);
  assert.equal(parseChallenge(makeChallenge({ ...BASE, score: 1e12 })).score, 999999999);
  assert.equal(parseChallenge(makeChallenge({ ...BASE, score: -0 })).score, 0);
  // A 12-character name fits whole.
  const longName = 'ABCDEFGHIJKL';
  assert.equal(longName.length, NAME_MAX);
  const named = parseChallenge(makeChallenge({ ...BASE, name: longName }));
  assert.equal(named.name, longName);
  // Missing, empty or junk names come back as an empty name.
  for (const junk of [undefined, null, '', '   ', 42, {}, []]) {
    const parsed = parseChallenge(makeChallenge({ ...BASE, name: junk }));
    assert.equal(parsed.name, '', 'name ' + String(junk));
    assert.equal(makeChallenge({ ...BASE, name: junk }), BASE_NO_NAME_LINK);
  }
});

test('name: keeps only letters, numbers and spaces', () => {
  const clean = (name) => parseChallenge(makeChallenge({ ...BASE, name })).name;
  assert.equal(clean('Big Bob'), 'Big Bob');
  assert.equal(clean('  Bob!! 42 @@Racer  '), 'Bob 42 Racer');
  assert.equal(clean('A_B-C!'), 'ABC');
  assert.equal(clean('Racer_42'), 'Racer42');
  assert.equal(clean('Big   Bob'), 'Big Bob');
  assert.equal(clean('Big\tBob\n'), 'BigBob');
  assert.equal(clean('Émile 99'), 'mile 99');
  assert.equal(clean('...'), '');
  assert.equal(clean('  '), '');
  // The encoded link holds no punctuation from the raw name.
  const link = makeChallenge({ ...BASE, name: '  Bob!! 42 @@Racer  ' });
  assert.equal(link, 'sc1.2026-12-29.city.kei_flatbed.free.12450.Bob_42_Racer');
  assert.match(link, /^[A-Za-z0-9._-]+$/);
});

test('name: long names are cut to NAME_MAX (12) characters', () => {
  const clean = (name) => parseChallenge(makeChallenge({ ...BASE, name })).name;
  assert.equal(clean('ABCDEFGHIJKLMNOPQRST'), 'ABCDEFGHIJKL');
  assert.equal(clean('Long Name Here 12345'), 'Long Name He');
  assert.equal(clean('A Very Long Racer Name'), 'A Very Long');
  assert.equal(clean('ABCDEFGHIJK LMNOP'), 'ABCDEFGHIJK');
  assert.equal(clean('X'.repeat(200)), 'X'.repeat(12));
  // Every long name gives a name of at most NAME_MAX characters.
  for (const raw of [
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    'The Quick Brown Fox Jumps',
    '12345678901234567890',
    'Big Bob The Racer',
    '  lots   of   spaces   here  ',
  ]) {
    const parsed = parseChallenge(makeChallenge({ ...BASE, name: raw }));
    assert.ok(parsed.name.length <= NAME_MAX, raw + ' -> ' + parsed.name);
    assert.ok(parsed.name.length > 0, raw);
    assert.equal(parsed.name, parsed.name.trim());
    assert.equal(parsed.name.includes('  '), false, raw);
  }
  // A 200-character name still gives a short link and short message.
  const link = makeChallenge({ ...BASE, name: 'Y'.repeat(200) });
  assert.ok(link.length < 120);
  assert.equal(parseChallenge(link).name, 'Y'.repeat(12));
  const text = challengeText({ ...BASE, name: 'Y'.repeat(200) });
  assert.ok(text.length < 200);
  assert.ok(text.startsWith('Y'.repeat(12) + ': KEI FLATBED'));
});

test('junk: parseChallenge returns null for non-strings and random text', () => {
  for (const junk of [
    undefined,
    null,
    42,
    0,
    true,
    false,
    {},
    [],
    ['sc1.2026-12-29.city.kei_flatbed.free.12450'],
    () => BASE_LINK,
    Symbol('link'),
  ]) {
    assert.equal(parseChallenge(junk), null, 'junk ' + String(junk));
  }
  for (const junk of [
    '',
    '   ',
    'hello',
    'sc1',
    'sc1.',
    'sc1.2026-12-29',
    'sc1.2026-12-29.city.kei_flatbed.free',
    'sc1.2026-12-29.city.kei_flatbed.free.12450.extra.more',
    'sc1.2026-12-29.city.kei_flatbed.free.12450.',
    '.sc1.2026-12-29.city.kei_flatbed.free.12450',
    'sc1..city.kei_flatbed.free.12450',
    'sc2.2026-12-29.city.kei_flatbed.free.12450',
    'SC1.2026-12-29.city.kei_flatbed.free.12450',
    'sc1.2026-12-29.city.kei_flatbed.free.12450!',
    'sc1.2026-12-29.city.kei_flatbed.free.12 450',
    'sc1.2026-12-29.city.kei flatbed.free.12450',
    'sc1.2026-12-29.city.kei_flatbed..12450',
    'sc1.2026-12-29.city.kei_flatbed.free.12450.Bad__Name',
    'sc1.2026-12-29.city.kei_flatbed.free.12450._Bob',
    'sc1.2026-12-29.city.kei_flatbed.free.12450.Bob_',
    'sc1.2026-12-29.city.kei_flatbed.free.12450.Name_Too_Long',
    'sc1.2026-12-29.city.kei_flatbed.free.12450.Bad!Name',
    'https://example.com/?c=sc1.2026-12-29.city.kei_flatbed.free.12450',
    'not-a-link',
    '{"date":"2026-12-29"}',
    'sc1-2026-12-29-city-kei_flatbed-free-12450',
  ]) {
    assert.equal(parseChallenge(junk), null, 'junk ' + JSON.stringify(junk));
  }
});

test('bad date: parseChallenge and makeChallenge reject impossible or malformed dates', () => {
  const badDates = [
    '2026-02-30',
    '2026-02-29',
    '2025-02-29',
    '1900-02-29',
    '2026-04-31',
    '2026-06-31',
    '2026-09-31',
    '2026-11-31',
    '2026-13-01',
    '2026-00-10',
    '2026-12-00',
    '2026-12-32',
    '2026-1-1',
    '2026-1-01',
    '26-12-29',
    '2026/12/29',
    '20261229',
    '2026-12-29T00:00:00Z',
    '2026-12-29 12:00',
    'today',
    '',
    '   ',
    '0000-01-01',
    '0099-12-31',
    20261229,
    null,
    undefined,
    true,
    {},
    [],
    new Date(2026, 11, 29),
  ];
  for (const date of badDates) {
    const shown = typeof date === 'string' ? JSON.stringify(date) : String(date);
    assert.equal(makeChallenge({ ...BASE, date }), null, 'make date ' + shown);
    if (typeof date === 'string') {
      assert.equal(parseChallenge(linkWith({ 1: date })), null, 'parse date ' + shown);
    }
  }
  // Real leap days work; outer spaces are trimmed to the canonical date.
  assert.equal(parseChallenge(makeChallenge({ ...BASE, date: '2024-02-29' })).date, '2024-02-29');
  assert.equal(parseChallenge(linkWith({ 1: '2024-02-29' })).date, '2024-02-29');
  assert.equal(makeChallenge({ ...BASE, date: ' 2026-12-29 ' }), BASE_LINK);
  assert.equal(parseChallenge('  ' + BASE_LINK + '  ').date, '2026-12-29');
});

test('unknown track: rejected, while known track ids ignore case and outer spaces', () => {
  for (const track of ['moon', 'city2', 'neon district', 'neon-district', 'cityx', '', '   ', 42, null, undefined, {}, []]) {
    assert.equal(makeChallenge({ ...BASE, track }), null, 'make track ' + String(track));
  }
  for (const track of ['moon', 'city2', 'neon district', 'neon-district', 'cityx', '', 'city!']) {
    assert.equal(parseChallenge(linkWith({ 2: track })), null, 'parse track ' + JSON.stringify(track));
  }
  // Outer spaces and case are cleaned to the canonical id.
  assert.equal(makeChallenge({ ...BASE, track: 'CITY' }), BASE_LINK);
  assert.equal(makeChallenge({ ...BASE, track: '  COAST  ' }).split('.')[2], 'coast');
  assert.equal(makeChallenge({ ...BASE, track: 'NEONdistrict' }).split('.')[2], 'neondistrict');
  assert.equal(parseChallenge(linkWith({ 2: 'CITY' })).track, 'city');
  assert.equal(parseChallenge(linkWith({ 2: 'MidnightBay' })).track, 'midnightbay');
  // Every known track id works and returns the same id.
  for (const track of Object.keys(TRACKS)) {
    const parsed = parseChallenge(makeChallenge({ ...BASE, track }));
    assert.equal(parsed.track, track);
  }
});

test('unknown mode: rejected, while known mode ids ignore case and outer spaces', () => {
  for (const mode of ['drift', 'freestyle', 'timeattack2', 'sprint', 'free run', '', '   ', 42, null, undefined, {}, []]) {
    assert.equal(makeChallenge({ ...BASE, mode }), null, 'make mode ' + String(mode));
  }
  for (const mode of ['drift', 'freestyle', 'timeattack2', 'sprint', 'free run', '', 'free!']) {
    assert.equal(parseChallenge(linkWith({ 4: mode })), null, 'parse mode ' + JSON.stringify(mode));
  }
  // Case and outer spaces clean up to the canonical camelCase id.
  assert.equal(makeChallenge({ ...BASE, mode: 'TIMEATTACK' }).split('.')[4], 'timeAttack');
  assert.equal(makeChallenge({ ...BASE, mode: ' checkpointrush ' }).split('.')[4], 'checkpointRush');
  assert.equal(makeChallenge({ ...BASE, mode: 'TrafficRun' }).split('.')[4], 'trafficRun');
  assert.equal(makeChallenge({ ...BASE, mode: 'TANDEM' }), 'sc1.2026-12-29.city.kei_flatbed.tandem.12450.Big_Bob');
  assert.equal(parseChallenge(linkWith({ 4: 'timeattack' })).mode, 'timeAttack');
  assert.equal(parseChallenge(linkWith({ 4: 'CHECKPOINTRUSH' })).mode, 'checkpointRush');
  assert.equal(parseChallenge(linkWith({ 4: 'trafficrun' })).mode, 'trafficRun');
  // Every known mode id works and returns the same id.
  for (const mode of Object.keys(MODES)) {
    const parsed = parseChallenge(makeChallenge({ ...BASE, mode }));
    assert.equal(parsed.mode, mode);
  }
});

test('car ids: known cars ignore case, unknown safe ids round trip, bad cars are rejected', () => {
  // Known cars normalize to the canonical id.
  assert.equal(makeChallenge({ ...BASE, car: 'KEI_FLATBED' }), BASE_LINK);
  assert.equal(makeChallenge({ ...BASE, car: 'Wedge_86' }).split('.')[3], 'wedge_86');
  assert.equal(parseChallenge(linkWith({ 3: 'RIG_18' })).car, 'rig_18');
  // Unknown but safe car ids are kept and round trip.
  for (const car of ['custom_car', 'my-car-2', 'Car9', 'x', 'A_b-1']) {
    const parsed = parseChallenge(makeChallenge({ ...BASE, car }));
    assert.equal(parsed.car, car);
  }
  // Bad or missing cars do not make a challenge.
  const badCars = ['', '   ', 'bad car', 'bad.car', 'bad$', 'bad/car', 'bad+car', 'a'.repeat(CAR_MAX + 1), 42, null, undefined, {}, []];
  for (const car of badCars) {
    assert.equal(makeChallenge({ ...BASE, car }), null, 'make car ' + String(car));
  }
  for (const car of ['', '   ', 'bad car', 'bad$', 'a'.repeat(CAR_MAX + 1)]) {
    assert.equal(parseChallenge(linkWith({ 3: car })), null, 'parse car ' + JSON.stringify(car));
  }
  // The longest allowed car id still works.
  const longCar = 'a'.repeat(CAR_MAX);
  const parsed = parseChallenge(makeChallenge({ ...BASE, car: longCar }));
  assert.equal(parsed.car, longCar);
});

test('score: makeChallenge rejects junk and negative; parseChallenge rejects bad score parts', () => {
  for (const score of [-1, -0.01, -100, NaN, Infinity, -Infinity, '12450', null, undefined, {}, [], true]) {
    assert.equal(makeChallenge({ ...BASE, score }), null, 'make score ' + String(score));
  }
  for (const part of ['012450', '00', '-5', '+5', '1e3', '12a', '12 450', '', '1000000000', '9999999999', 'NaN', 'Infinity']) {
    assert.equal(parseChallenge(linkWith({ 5: part })), null, 'parse score ' + JSON.stringify(part));
  }
  // Valid score parts.
  assert.equal(parseChallenge(linkWith({ 5: '0' })).score, 0);
  assert.equal(parseChallenge(linkWith({ 5: '7' })).score, 7);
  assert.equal(parseChallenge(linkWith({ 5: '999999999' })).score, 999999999);
  assert.equal(parseChallenge(BASE_LINK).score, 12450);
});

test('length limits: every link stays under 120 characters', () => {
  let longest = 0;
  let longestLink = '';
  for (const track of Object.keys(TRACKS)) {
    for (const mode of Object.keys(MODES)) {
      for (const car of Object.keys(CARS)) {
        const source = { date: '2026-12-29', track, car, mode, score: SCORE_MAX, name: 'W'.repeat(NAME_MAX) };
        const link = makeChallenge(source);
        assert.ok(link, 'no link for ' + track + ' / ' + mode + ' / ' + car);
        assert.ok(link.length < 120, link.length + ': ' + link);
        assert.ok(link.length <= CHALLENGE_MAX, link.length + ': ' + link);
        assert.match(link, /^[A-Za-z0-9._-]+$/);
        if (link.length > longest) {
          longest = link.length;
          longestLink = link;
        }
      }
    }
  }
  assert.ok(longest < 120, 'longest link ' + longest + ': ' + longestLink);
  assert.equal(parseChallenge(longestLink).name, 'W'.repeat(NAME_MAX));
  // Worst case with the longest date, track, mode, score, name and car id.
  const wild = {
    date: '2026-12-29',
    track: 'neondistrict',
    car: 'c'.repeat(CAR_MAX),
    mode: 'checkpointRush',
    score: SCORE_MAX,
    name: 'Z'.repeat(NAME_MAX),
  };
  const wildLink = makeChallenge(wild);
  assert.ok(wildLink.length <= CHALLENGE_MAX, wildLink.length + ': ' + wildLink);
  assert.ok(wildLink.length < 120);
  assert.equal(parseChallenge(wildLink).car, 'c'.repeat(CAR_MAX));
});

test('length limits: parseChallenge rejects strings of 120 characters or more', () => {
  assert.equal(CHALLENGE_MAX, 119);
  const over = 'sc1.' + 'A'.repeat(116);
  assert.equal(over.length, 120);
  assert.equal(parseChallenge(over), null);
  assert.equal(parseChallenge(BASE_LINK + 'A'.repeat(120)), null);
  assert.equal(parseChallenge('A'.repeat(1000)), null);
  // Outer spaces are ignored, so padded links still parse.
  const padded = ' '.repeat(60) + BASE_LINK + ' '.repeat(60);
  assert.ok(padded.length > CHALLENGE_MAX);
  assert.deepEqual(parseChallenge(padded), parseChallenge(BASE_LINK));
  assert.equal(challengeText(padded), challengeText(BASE));
});

test('length limits: every message body stays under 200 characters', () => {
  assert.equal(TEXT_MAX, 199);
  let longest = 0;
  for (const track of Object.keys(TRACKS)) {
    for (const mode of Object.keys(MODES)) {
      for (const car of Object.keys(CARS)) {
        const source = { date: '2026-12-29', track, car, mode, score: SCORE_MAX, name: 'W'.repeat(NAME_MAX) };
        const body = challengeText(source);
        assert.ok(body.length < 200, body.length + ': ' + body);
        assert.ok(body.length <= TEXT_MAX, body.length + ': ' + body);
        const lines = body.split('\n');
        assert.equal(lines.length, 2, 'body must be a line plus the link: ' + body);
        assert.equal(lines[1], makeChallenge(source));
        assert.deepEqual(parseChallenge(lines[1]), source);
        if (body.length > longest) longest = body.length;
      }
    }
  }
  assert.ok(longest < 200, 'longest body ' + longest);
  // Worst case with an unknown 24-character car id.
  const wild = {
    date: '2026-12-29',
    track: 'neondistrict',
    car: 'c'.repeat(CAR_MAX),
    mode: 'checkpointRush',
    score: SCORE_MAX,
    name: 'Z'.repeat(NAME_MAX),
  };
  const wildBody = challengeText(wild);
  assert.ok(wildBody.length <= TEXT_MAX, wildBody.length + ': ' + wildBody);
  assert.ok(wildBody.length < 200);
  assert.equal(wildBody.split('\n').length, 2);
  assert.ok(wildBody.endsWith(makeChallenge(wild)));
  assert.ok(wildBody.startsWith('Z'.repeat(NAME_MAX) + ': ' + 'C'.repeat(CAR_MAX) + ' \xB7 '));
});

test('challengeText: exact message without a name', () => {
  const source = { date: '2026-12-29', track: 'city', car: 'kei_flatbed', mode: 'free', score: 12450 };
  const expected =
    'KEI FLATBED \xB7 NEON DISTRICT \xB7 Free run \xB7 12,450 pts. Can you beat it?\n' +
    BASE_NO_NAME_LINK;
  const body = challengeText(source);
  assert.equal(body, expected);
  assert.equal(body.length, 112);
  assert.ok(body.length < 200);
  const lines = body.split('\n');
  assert.equal(lines.length, 2);
  // The first line has the car, track, mode, score and nudge; the second is the link.
  assert.ok(lines[0].includes('KEI FLATBED'));
  assert.ok(lines[0].includes('NEON DISTRICT'));
  assert.ok(lines[0].includes('Free run'));
  assert.ok(lines[0].includes('12,450'));
  assert.ok(lines[0].includes('Can you beat it?'));
  assert.equal(lines[1], BASE_NO_NAME_LINK);
  assert.equal(lines[1].includes(' '), false);
  assert.deepEqual(parseChallenge(lines[1]), { ...source, name: '' });
});

test('challengeText: exact message with a name', () => {
  const expected =
    'Big Bob: KEI FLATBED \xB7 NEON DISTRICT \xB7 Free run \xB7 12,450 pts. Can you beat it?\n' +
    BASE_LINK;
  const body = challengeText(BASE);
  assert.equal(body, expected);
  assert.equal(body.length, 129);
  assert.ok(body.length < 200);
  const lines = body.split('\n');
  assert.equal(lines.length, 2);
  assert.ok(lines[0].startsWith('Big Bob: '));
  assert.ok(lines[0].includes('KEI FLATBED'));
  assert.ok(lines[0].includes('NEON DISTRICT'));
  assert.ok(lines[0].includes('Free run'));
  assert.ok(lines[0].includes('12,450'));
  assert.ok(lines[0].includes('Can you beat it?'));
  assert.equal(lines[1], BASE_LINK);
  assert.deepEqual(parseChallenge(lines[1]), BASE);
  // A 200-character raw name is cleaned and cut before it goes in the message.
  const longBody = challengeText({ ...BASE, name: 'Q'.repeat(200) });
  assert.ok(longBody.startsWith('Q'.repeat(12) + ': KEI FLATBED'));
  assert.ok(longBody.length < 200);
});

test('challengeText: takes a link string, a parsed object or a raw object', () => {
  const link = makeChallenge(BASE);
  const parsed = parseChallenge(link);
  const fromObject = challengeText(BASE);
  assert.equal(challengeText(link), fromObject);
  assert.equal(challengeText(parsed), fromObject);
  assert.equal(challengeText('  ' + link + '  '), fromObject);
  // A field mix with a leap day, another track, car and mode.
  const other = {
    date: '2024-02-29',
    track: 'neondistrict',
    car: 'rig_18',
    mode: 'trafficRun',
    score: 999,
    name: 'Ace',
  };
  assert.equal(
    challengeText(other),
    'Ace: GT3 APEX \xB7 RAINLINE \xB7 TRAFFIC RUN \xB7 999 pts. Can you beat it?\n' +
      'sc1.2024-02-29.neondistrict.rig_18.trafficRun.999.Ace',
  );
  // A zero score still makes a message with 0 pts.
  const zero = { date: '2026-01-01', track: 'seaboard', car: 'torque_box', mode: 'tandem', score: 0, name: '' };
  assert.equal(
    challengeText(zero),
    'TORQUE BOX \xB7 SEABOARD \xB7 Tandem battle \xB7 0 pts. Can you beat it?\n' +
      'sc1.2026-01-01.seaboard.torque_box.tandem.0',
  );
  // The link line of every message parses back to the same challenge.
  for (const source of [BASE, other, zero]) {
    const body = challengeText(source);
    const linkLine = body.slice(body.indexOf('\n') + 1);
    assert.deepEqual(parseChallenge(linkLine), parseChallenge(makeChallenge(source)));
  }
});

test('challengeText: every track, mode and car uses its display label', () => {
  for (const track of Object.keys(TRACKS)) {
    const source = { date: '2026-12-29', track, car: 'kei_flatbed', mode: 'free', score: 100, name: '' };
    const line = challengeText(source).split('\n')[0];
    assert.equal(line, 'KEI FLATBED \xB7 ' + TRACKS[track] + ' \xB7 Free run \xB7 100 pts. Can you beat it?', track);
  }
  for (const mode of Object.keys(MODES)) {
    const source = { date: '2026-12-29', track: 'city', car: 'kei_flatbed', mode, score: 100, name: '' };
    const line = challengeText(source).split('\n')[0];
    assert.equal(line, 'KEI FLATBED \xB7 NEON DISTRICT \xB7 ' + MODES[mode] + ' \xB7 100 pts. Can you beat it?', mode);
  }
  for (const car of Object.keys(CARS)) {
    const source = { date: '2026-12-29', track: 'city', car, mode: 'free', score: 100, name: '' };
    const line = challengeText(source).split('\n')[0];
    assert.equal(line, CARS[car] + ' \xB7 NEON DISTRICT \xB7 Free run \xB7 100 pts. Can you beat it?', car);
  }
});

test('challengeText: an unknown car id is shown in capitals with spaces', () => {
  let body = challengeText({ ...BASE, car: 'custom_car', name: '' });
  assert.equal(
    body,
    'CUSTOM CAR \xB7 NEON DISTRICT \xB7 Free run \xB7 12,450 pts. Can you beat it?\n' +
      'sc1.2026-12-29.city.custom_car.free.12450',
  );
  body = challengeText({ ...BASE, car: 'my-car', name: '' });
  assert.ok(body.startsWith('MY CAR \xB7 NEON DISTRICT \xB7 Free run'));
  assert.ok(body.endsWith('\nsc1.2026-12-29.city.my-car.free.12450'));
});

test('challengeText: junk gives an empty string and never throws', () => {
  const junks = [
    undefined,
    null,
    0,
    42,
    true,
    '',
    '   ',
    'nope',
    'sc1.2026-02-30.city.kei_flatbed.free.12450',
    'sc1.2026-12-29.moon.kei_flatbed.free.12450',
    'sc1.2026-12-29.city.kei_flatbed.drift.12450',
    {},
    [],
    { ...BASE, date: '2026-02-30' },
    { ...BASE, track: 'moon' },
    { ...BASE, mode: 'drift' },
    { ...BASE, car: 'bad car' },
    { ...BASE, score: -1 },
    { ...BASE, score: NaN },
    { ...BASE, date: undefined, track: undefined },
  ];
  for (const junk of junks) {
    assert.equal(challengeText(junk), '', 'junk ' + String(junk));
  }
});

test('parseChallenge: never throws on broken links and rejects one-character changes', () => {
  // Every prefix shorter than the score field is junk.
  const scoreStart = BASE_LINK.indexOf('.12450') + 1;
  assert.equal(scoreStart, 37);
  for (let length = 0; length < scoreStart; length += 1) {
    assert.equal(parseChallenge(BASE_LINK.slice(0, length)), null, 'prefix length ' + length);
  }
  // A shorter score is a valid link with that score.
  assert.equal(parseChallenge(BASE_LINK.slice(0, scoreStart + 1)).score, 1);
  assert.equal(parseChallenge(BASE_LINK.slice(0, scoreStart + 5)).score, 12450);
  assert.equal(parseChallenge(BASE_LINK.slice(0, scoreStart + 5)).name, '');
  assert.deepEqual(parseChallenge(BASE_LINK), BASE);
  // Changing any one character of a good link to "!" makes it junk.
  for (let index = 0; index < BASE_LINK.length; index += 1) {
    const broken = BASE_LINK.slice(0, index) + '!' + BASE_LINK.slice(index + 1);
    assert.equal(parseChallenge(broken), null, 'broken at ' + index + ': ' + broken);
  }
  // Truncated and doubled links are junk too.
  assert.equal(parseChallenge(BASE_LINK + BASE_LINK), null);
  assert.equal(parseChallenge(BASE_LINK + '.' + BASE_LINK), null);
  assert.deepEqual(parseChallenge(BASE_LINK + ' '), BASE);
});

test('results are frozen, new on each parse, and inputs are never changed', () => {
  const source = { ...BASE };
  const copy = { ...source };
  const link = makeChallenge(source);
  const body = challengeText(source);
  assert.deepEqual(source, copy);
  assert.equal(link, BASE_LINK);
  assert.equal(body, challengeText(BASE));
  const first = parseChallenge(link);
  const second = parseChallenge(link);
  assert.notEqual(first, second);
  assert.deepEqual(first, second);
  assert.ok(Object.isFrozen(first));
  assert.ok(Object.isFrozen(second));
  // Object with no prototype still works.
  const bare = Object.create(null);
  for (const key of Object.keys(BASE)) bare[key] = BASE[key];
  assert.equal(makeChallenge(bare), BASE_LINK);
  assert.equal(challengeText(bare), challengeText(BASE));
  assert.deepEqual(parseChallenge(makeChallenge(bare)), BASE);
});
