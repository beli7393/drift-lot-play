// FRIEND CHALLENGE LINK
// Pure challenge link helpers for SLIDE CITY. No DOM, no three.js, no imports.
//
// A challenge is one daily run score to share with a friend:
//   { date, track, car, mode, score, name }
//   date   "YYYY-MM-DD", a real calendar date
//   track  track id, one of TRACKS (the 18 game tracks)
//   car    car id, one of CARS (the 16 game cars), or any safe id of 1 to
//          CAR_MAX (24) characters from A-Z, a-z, 0-9, "_" and "-"
//   mode   mode id, one of MODES (the 8 game modes)
//   score  whole points, 0 to SCORE_MAX (999,999,999)
//   name   optional player name, cleaned to letters, numbers and spaces
//          and capped at NAME_MAX (12) characters; "" when missing
//
// Track, mode and known car ids ignore case and outer spaces. Unknown
// tracks or modes make a challenge invalid. Names keep ASCII letters A-Z
// and a-z, digits 0-9 and single spaces: other characters are dropped,
// runs of spaces become one space, outer spaces are trimmed, then the name
// is cut to NAME_MAX characters and trimmed again.
//
// Link format (version 1):
//   sc1.<date>.<track>.<car>.<mode>.<score>[.<name>]
// The link uses only URL-safe characters: A-Z, a-z, 0-9, ".", "_" and "-".
// Spaces in the name are written as "_". The name part is left out when
// the name is empty. Every link is at most CHALLENGE_MAX (119) characters,
// so it stays under 120 characters.
//
// makeChallenge(source) -> link string or null
//   Builds the link from a challenge object. Returns null when source is
//   not a plain object, the date is bad, the track or mode is unknown, the
//   car is missing or not a safe id, or the score is not a finite number
//   of 0 or more. The score is rounded to whole points and capped at
//   SCORE_MAX. The input is never changed.
//
// parseChallenge(string) -> frozen challenge object or null
//   Reads a link back and returns { date, track, car, mode, score, name }
//   with canonical track, mode and known car ids. Outer spaces are
//   ignored. Returns null for junk, a bad date, an unknown track or mode,
//   a bad car, a bad score, a bad name part, or a string of more than
//   CHALLENGE_MAX characters. Never throws.
//
// challengeText(challenge) -> message body string, or "" for junk
//   challenge is a challenge object or a link string. Returns the share
//   text: one line with the car, track, mode, score and a nudge, then the
//   link on the next line:
//     KEI FLATBED · NEON DISTRICT · Free run · 12,450 pts. Can you beat it?
//     sc1.2026-12-29.city.kei_flatbed.free.12450
//   With a name, the line starts with the name and a colon:
//     Big Bob: KEI FLATBED · NEON DISTRICT · Free run · 12,450 pts. Can you beat it?
//   Car, track and mode use their display names from CARS, TRACKS and
//   MODES. An unknown car id is shown in capitals with spaces. The whole
//   body is at most TEXT_MAX (199) characters, so it stays under 200
//   characters. Returns "" when the challenge is not valid. Never throws.

// ---------------------------------------------------------------- helpers

function freeze(value) {
  if (value !== null && typeof value === 'object' && !Object.isFrozen(value)) {
    for (const key of Object.keys(value)) freeze(value[key]);
    Object.freeze(value);
  }
  return value;
}

function isNum(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function hasOwn(object, key) {
  return Object.prototype.hasOwnProperty.call(object, key);
}

// Map the lowercased form of every table key to the canonical key.
function lowerKeys(table) {
  const out = {};
  for (const key of Object.keys(table)) out[key.toLowerCase()] = key;
  return freeze(out);
}

// Canonical table key for a string, ignoring case and outer spaces.
function canonical(keys, value) {
  if (typeof value !== 'string') return null;
  const key = value.trim().toLowerCase();
  if (key === '' || !hasOwn(keys, key)) return null;
  return keys[key];
}

// Real calendar date as "YYYY-MM-DD", or "" for a bad date.
function cleanDate(value) {
  if (typeof value !== 'string') return '';
  const text = value.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) return '';
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 100 || month < 1 || month > 12 || day < 1 || day > 31) return '';
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return '';
  }
  return text;
}

// Clean player name: letters, numbers and spaces only, at most NAME_MAX.
function cleanName(value) {
  if (typeof value !== 'string') return '';
  let text = value.replace(/[^A-Za-z0-9 ]/g, '');
  text = text.replace(/ +/g, ' ').trim();
  if (text.length > NAME_MAX) text = text.slice(0, NAME_MAX).trim();
  return text;
}

// Decode the name part of a link. Only canonical names are accepted.
function parseNamePart(part) {
  if (!/^[A-Za-z0-9_]{1,12}$/.test(part)) return null;
  const name = part.replace(/_/g, ' ');
  return cleanName(name) === name ? name : null;
}

// Clean car id, or "" when it is missing or not a safe id.
function cleanCar(value) {
  if (typeof value !== 'string') return '';
  const text = value.trim();
  if (text.length === 0 || text.length > CAR_MAX) return '';
  if (!/^[A-Za-z0-9_-]+$/.test(text)) return '';
  const lower = text.toLowerCase();
  return hasOwn(CAR_KEYS, lower) ? CAR_KEYS[lower] : text;
}

// Whole score in 0..SCORE_MAX, or null for junk or a negative score.
function cleanScore(value) {
  if (!isNum(value) || value < 0) return null;
  const whole = Math.round(value);
  if (whole <= 0) return 0;
  return Math.min(whole, SCORE_MAX);
}

// Score part of a link: decimal digits, no leading zeros.
function parseScorePart(part) {
  if (!/^(?:0|[1-9][0-9]{0,8})$/.test(part)) return null;
  const value = Number(part);
  return value <= SCORE_MAX ? value : null;
}

// Whole points with thousands separators: 12450 -> "12,450".
function formatScore(value) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Display label for a car id that is not in CARS.
function displayCar(car) {
  return car.replace(/[_-]+/g, ' ').replace(/ +/g, ' ').trim().toUpperCase();
}

// ---------------------------------------------------------------- constants

// Link prefix and largest link length allowed (stays under 120 characters).
export const CHALLENGE_PREFIX = 'sc1';
export const CHALLENGE_MAX = 119;

// Largest share message length allowed (stays under 200 characters).
export const TEXT_MAX = 199;

// Longest player name kept, in characters.
export const NAME_MAX = 12;

// Largest score kept, in points.
export const SCORE_MAX = 999999999;

// Longest car id kept, in characters.
export const CAR_MAX = 24;

// The 18 game tracks: id -> display name.
export const TRACKS = freeze({
  city: 'NEON DISTRICT',
  coast: 'SUNSET COAST',
  mountain: 'RIDGE PASS',
  dock: 'DOCKYARD RUN',
  desert: 'DUST HIGHWAY',
  harbor: 'RAIN HARBOR',
  snow: 'FROST PASS',
  motorway: 'NIGHT RING',
  oldtown: 'OLD TOWN',
  valley: 'SUNRISE VALLEY',
  canyon: 'RED CANYON',
  quarry: 'STONE QUARRY',
  greenhell: 'GREEN HELL',
  midnightbay: 'MIDNIGHT BAY',
  firegorge: 'FIRE GORGE',
  neondistrict: 'RAINLINE',
  backstreet: 'BACKSTREET',
  seaboard: 'SEABOARD',
});

// The 8 game modes: id -> display label.
export const MODES = freeze({
  free: 'Free run',
  timeAttack: 'Time attack',
  checkpointRush: 'Rush',
  elimination: 'Elimination',
  knockout: 'Knockout',
  rush: 'Traffic rush',
  trafficRun: 'TRAFFIC RUN',
  tandem: 'Tandem battle',
});

// The 16 game cars: id -> display name.
export const CARS = freeze({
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
  pocket_hatch: 'POCKET HATCH',
  rental_rocket: 'RENTAL ROCKET',
  panel_van: 'PANEL VAN',
  sunday_coupe: 'SUNDAY COUPE',
  track_hatch: 'TRACK HATCH',
  torque_box: 'TORQUE BOX',
});

// Lowercase lookup maps for tracks, modes and cars.
const TRACK_KEYS = lowerKeys(TRACKS);
const MODE_KEYS = lowerKeys(MODES);
const CAR_KEYS = lowerKeys(CARS);

// ---------------------------------------------------------------- challenge

// Clean one challenge source object, or null when it is not valid.
function normalizeChallenge(source) {
  if (!isPlainObject(source)) return null;
  const date = cleanDate(source.date);
  if (!date) return null;
  const track = canonical(TRACK_KEYS, source.track);
  if (!track) return null;
  const car = cleanCar(source.car);
  if (!car) return null;
  const mode = canonical(MODE_KEYS, source.mode);
  if (!mode) return null;
  const score = cleanScore(source.score);
  if (score === null) return null;
  const name = cleanName(source.name);
  return freeze({ date, track, car, mode, score, name });
}

// Build the share link for a challenge object, or null when it is not valid.
export function makeChallenge(source) {
  const data = normalizeChallenge(source);
  if (!data) return null;
  const parts = [
    CHALLENGE_PREFIX,
    data.date,
    data.track,
    data.car,
    data.mode,
    String(data.score),
  ];
  if (data.name !== '') parts.push(data.name.replace(/ /g, '_'));
  const link = parts.join('.');
  return link.length <= CHALLENGE_MAX ? link : null;
}

// Read a share link back into a challenge object, or null for junk.
export function parseChallenge(value) {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  if (text.length === 0 || text.length > CHALLENGE_MAX) return null;
  const parts = text.split('.');
  if (parts.length !== 6 && parts.length !== 7) return null;
  if (parts[0] !== CHALLENGE_PREFIX) return null;
  const date = cleanDate(parts[1]);
  if (!date) return null;
  const track = canonical(TRACK_KEYS, parts[2]);
  if (!track) return null;
  const car = cleanCar(parts[3]);
  if (!car) return null;
  const mode = canonical(MODE_KEYS, parts[4]);
  if (!mode) return null;
  const score = parseScorePart(parts[5]);
  if (score === null) return null;
  let name = '';
  if (parts.length === 7) {
    name = parseNamePart(parts[6]);
    if (name === null) return null;
  }
  return freeze({ date, track, car, mode, score, name });
}

// Share message body: one line with the car, track, mode, score and a nudge,
// then the link. Returns "" when the challenge is not valid.
export function challengeText(challenge) {
  const data = typeof challenge === 'string'
    ? parseChallenge(challenge)
    : normalizeChallenge(challenge);
  if (!data) return '';
  const link = makeChallenge(data);
  if (!link) return '';
  const carLabel = hasOwn(CARS, data.car) ? CARS[data.car] : displayCar(data.car);
  const trackLabel = TRACKS[data.track];
  const modeLabel = MODES[data.mode];
  const scoreLabel = formatScore(data.score) + ' pts';
  let line = carLabel +
    ' \xB7 ' + trackLabel +
    ' \xB7 ' + modeLabel +
    ' \xB7 ' + scoreLabel +
    '. Can you beat it?';
  if (data.name !== '') line = data.name + ': ' + line;
  const body = line + '\n' + link;
  if (body.length <= TEXT_MAX) return body;
  // Defensive cut: the link always stays whole and the body stays under 200.
  const room = TEXT_MAX - link.length - 1;
  if (room <= 3) return '';
  const cut = line.slice(0, room - 3).trim() + '...';
  return cut + '\n' + link;
}
