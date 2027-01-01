// SAVE DATA AND MIGRATION
// Pure versioned save data for SLIDE CITY. No DOM, no three.js, no imports.
//
// CURRENT_VERSION is 2. A current save has this shape, in this order:
//   version      CURRENT_VERSION (2)
//   credits      whole credits, 0 to CREDITS_MAX
//   ownedCars    car ids from CAR_IDS, no duplicates, always includes the
//                starter car kei_flatbed, kept in CAR_IDS order
//   records      { [key]: { score, time } }. key is a lowercase slug (a
//                track or event id). score is the best drift score on the
//                current score scale, whole 0 to SCORE_MAX. time is the best
//                lap time in seconds, 0 to TIME_MAX, 0 means no time yet,
//                rounded to 2 decimals.
//   modeBests    { [mode]: score }. mode is one of MODES. score is whole
//                1 to SCORE_MAX. A score of 0 means no best yet and is left
//                out of the save.
//   setup        tuning sheet: camber, toe, gearing, pressure, diff, steer,
//                ackermann, suspension, downforce. Each value is clamped to
//                SETUP_RANGES; missing or bad values use DEFAULT_SETUP.
//   parts        { engine, turbo, tyres, suspension, weight, brakes,
//                spoiler }: upgrade level 0 to MAX_PART_LEVEL per part.
//   looks        { [carId]: lookKey }. lookKey is the paint.js save key
//                "<carId>|<paint>|<rim>|<spoiler>|<kit>" where each slot is
//                an id from LOOK_IDS or "stock".
//   dailyStreak  { count, last }: count is whole 0 to STREAK_MAX, last is
//                "YYYY-MM-DD" or "" when the last day is unknown. When
//                count is 0, last is "".
//   settings     { soundOn, masterVolume, musicVolume, sfxVolume, quality,
//                assistSteer, assistBrake, drivingLine, reduceMotion,
//                highContrast }. Volumes are 0 to 1, rounded to 2 decimals.
//                quality is one of QUALITIES: auto, low, high.
//
// emptySave() -> new save
//   A complete save for a new player: 0 credits, only the starter car, empty
//   records, modeBests and looks, default setup, stock parts, streak 0 and
//   default settings. Every call returns new objects.
//
// migrate(raw) -> complete valid save
//   Takes any older shape and returns a complete save at CURRENT_VERSION.
//   - raw may be an object or a JSON string. Junk gives emptySave().
//   - A save with no version or version below 2 is the old v1 shape. Its
//     scores (records, modeBests) are on the old scale, ten times smaller
//     than the current scale, and are multiplied by OLD_SCORE_FACTOR (10).
//     Version 2 and higher keep their score scale.
//   - Missing fields are filled with emptySave() values.
//   - Old field names are read: owned for ownedCars; tracks for records
//     (entries { bestScore, bestTime } or a number); tuning for setup; a
//     flat upgrades map for parts (a per-car upgrades map is ignored);
//     dailyRunStreak or streak for dailyStreak (a number is a count with no
//     last date); and settings keys at the top level of the save.
//   - records and modeBests entries may be numbers, { score, time } or
//     { bestScore, bestTime }.
//   - looks may hold look keys or { paint, rim, spoiler, kit } objects.
//   - Every value is cleaned the same way validateSave repairs a save, so
//     the result always passes validateSave. raw is not changed.
//
// validateSave(save) -> { valid, errors, fixed }
//   Checks a save at CURRENT_VERSION and repairs what it can.
//   valid    true when nothing had to be repaired or dropped
//   errors   list of short strings, one per problem found
//   fixed    complete repaired save in canonical form: missing fields
//            filled, ownedCars and looks in CAR_IDS order, modeBests in
//            MODES order, records keys sorted, score entries { score, time }
//   Repairs:
//   - version other than CURRENT_VERSION: fixed.version is CURRENT_VERSION
//   - credits: negative, fractional or too large values clamped to
//     0 to CREDITS_MAX and made whole
//   - ownedCars: unknown ids, duplicates and non-strings dropped; the
//     starter car is added if missing. Order is not an error.
//   - records: bad keys dropped; score and time clamped and made whole (time
//     to 2 decimals); a plain number counts as the score; entries without a
//     number score are dropped
//   - modeBests: unknown modes and bad scores repaired to whole 0 to
//     SCORE_MAX; a score of 0 is left out without an error
//   - setup: out-of-range values clamped; missing or non-numbers use the
//     default; unknown controls dropped
//   - parts: levels clamped to whole 0 to MAX_PART_LEVEL; unknown parts
//     dropped; missing parts set to 0
//   - looks: unknown car ids and junk entries dropped; a slot with an id of
//     the wrong kind or an unknown id becomes "stock"; { paint, rim,
//     spoiler, kit } objects become look keys
//   - dailyStreak: count clamped to whole 0 to STREAK_MAX; a bad date
//     becomes ""; last is "" when count is 0
//   - settings: volumes clamped to 0 to 1 and rounded; bad types and
//     unknown quality values use the default; unknown settings dropped
//   Unknown top-level fields are ignored, not copied into fixed and not an
//   error. save is not changed. validateSave does not convert old score
//   scales; run migrate(raw) first for old saves.
//
// mergeSave(a, b) -> new save
//   Keeps the better of two saves per field. Both inputs are migrated
//   first, so current, partial and old saves can be merged. Inputs are not
//   changed.
//   - credits       higher value
//   - ownedCars     both lists together, in CAR_IDS order
//   - records       every key from both; higher score; lower positive time
//                   (0 means no time, so the other time wins)
//   - modeBests     higher score per mode
//   - parts         higher level per part
//   - dailyStreak   higher count; on a tie the later date wins
//   - setup         from a
//   - settings      from a
//   - looks         a's look for each car, plus b's look for cars a has no
//                   look for
//   Progress fields (credits, ownedCars, records, modeBests, parts,
//   dailyStreak) merge the same way in either order. Personal choices
//   (setup, settings and looks for the same car) come from the first save.

// ---------------------------------------------------------------- constants

// Version of the save shape this module writes.
export const CURRENT_VERSION = 2;

// v1 scores were ten times smaller than the current score scale.
// migrate multiplies v1 scores by this factor.
export const OLD_SCORE_FACTOR = 10;

// Largest credit balance.
export const CREDITS_MAX = 9999999;

// Largest record score or mode best.
export const SCORE_MAX = 999999999;

// Largest record time in seconds (24 hours).
export const TIME_MAX = 86400;

// Largest daily streak count.
export const STREAK_MAX = 100000;

// The free starter car. Every save owns it.
export const STARTER_CAR = 'kei_flatbed';

// Highest upgrade level for one part.
export const MAX_PART_LEVEL = 3;

// Car ids from roster.js, in roster order.
export const CAR_IDS = Object.freeze([
  'kei_flatbed',
  'pocket_hatch',
  'rental_rocket',
  'wedge_86',
  'panel_van',
  'sunday_coupe',
  'tube_kart',
  'group_b',
  'track_hatch',
  'blower_rod',
  'torque_box',
  'tire_wagon',
  'boso_sedan',
  'whale_tail',
  'rig_18',
  'prism_zero',
]);

// Part ids from parts.js, in parts.js order.
export const PART_IDS = Object.freeze([
  'engine',
  'turbo',
  'tyres',
  'suspension',
  'weight',
  'brakes',
  'spoiler',
]);

// Game modes that can hold a best score.
export const MODES = Object.freeze([
  'free',
  'timeAttack',
  'checkpointRush',
  'elimination',
  'knockout',
  'rush',
  'trafficRun',
  'tandem',
]);

// Look item ids from paint.js, by slot. "stock" is always allowed as a slot.
export const LOOK_IDS = Object.freeze({
  paint: Object.freeze([
    'sunset-tide',
    'lime-punch',
    'cherry-glaze',
    'dust-storm',
    'slate-fade',
    'moss-tone',
    'cobalt-frost',
    'copper-dusk',
    'steel-aurora',
    'pearl-bloom',
    'opaline-dream',
    'violet-haze',
  ]),
  rim: Object.freeze(['five-spoke', 'deep-dish', 'mesh-race']),
  spoiler: Object.freeze(['lip', 'ducktail', 'big-wing']),
  kit: Object.freeze(['aero-kit', 'wide-body']),
});

// The look key slots, in look key order.
const LOOK_SLOTS = Object.freeze(['paint', 'rim', 'spoiler', 'kit']);

// The nine tuning controls, in tuning.js order.
export const SETUP_KEYS = Object.freeze([
  'camber',
  'toe',
  'gearing',
  'pressure',
  'diff',
  'steer',
  'ackermann',
  'suspension',
  'downforce',
]);

// Range and default for each tuning control, same as tuning.js.
export const SETUP_RANGES = Object.freeze({
  camber: Object.freeze({ min: -8, max: -1.5, default: -3 }),
  toe: Object.freeze({ min: -1, max: 1, default: 0.2 }),
  gearing: Object.freeze({ min: 3.2, max: 4.8, default: 4.0 }),
  pressure: Object.freeze({ min: 26, max: 40, default: 33 }),
  diff: Object.freeze({ min: 0, max: 100, default: 90 }),
  steer: Object.freeze({ min: 48, max: 64, default: 56 }),
  ackermann: Object.freeze({ min: 0, max: 20, default: 10 }),
  suspension: Object.freeze({ min: 1.0, max: 4.5, default: 2.75 }),
  downforce: Object.freeze({ min: 0, max: 100, default: 40 }),
});

// The default tuning sheet.
export const DEFAULT_SETUP = Object.freeze({
  camber: -3,
  toe: 0.2,
  gearing: 4.0,
  pressure: 33,
  diff: 90,
  steer: 56,
  ackermann: 10,
  suspension: 2.75,
  downforce: 40,
});

// Graphics quality values.
export const QUALITIES = Object.freeze(['auto', 'low', 'high']);

// Setting names, in the order emptySave writes them.
export const SETTING_KEYS = Object.freeze([
  'soundOn',
  'masterVolume',
  'musicVolume',
  'sfxVolume',
  'quality',
  'assistSteer',
  'assistBrake',
  'drivingLine',
  'reduceMotion',
  'highContrast',
]);

// Default settings for a new player.
export const DEFAULT_SETTINGS = Object.freeze({
  soundOn: true,
  masterVolume: 0.8,
  musicVolume: 0.7,
  sfxVolume: 0.9,
  quality: 'auto',
  assistSteer: true,
  assistBrake: true,
  drivingLine: false,
  reduceMotion: false,
  highContrast: false,
});

// ---------------------------------------------------------------- helpers

function isNum(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function isObj(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function hasOwn(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function clamp(value, lo, hi) {
  return value < lo ? lo : value > hi ? hi : value;
}

// Round to 2 decimals and turn -0 into 0.
function round2(value) {
  const rounded = Math.round(value * 100) / 100;
  return rounded === 0 ? 0 : rounded;
}

// Shorten a bad key for an error message.
function showKey(key) {
  const text = String(key);
  return text.length > 24 ? text.slice(0, 24) + '...' : text;
}

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function isRecordKey(key) {
  return typeof key === 'string' && key.length <= 40 && SLUG.test(key);
}

// "YYYY-MM-DD" with a real month and a day from 1 to 31.
function isDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const month = Number(value.slice(5, 7));
  const day = Number(value.slice(8, 10));
  return month >= 1 && month <= 12 && day >= 1 && day <= 31;
}

// ---------------------------------------------------------------- empty save

// A complete save for a new player. Every call returns new objects.
export function emptySave() {
  return {
    version: CURRENT_VERSION,
    credits: 0,
    ownedCars: [STARTER_CAR],
    records: {},
    modeBests: {},
    setup: { ...DEFAULT_SETUP },
    parts: { engine: 0, turbo: 0, tyres: 0, suspension: 0, weight: 0, brakes: 0, spoiler: 0 },
    looks: {},
    dailyStreak: { count: 0, last: '' },
    settings: { ...DEFAULT_SETTINGS },
  };
}

// ---------------------------------------------------------------- field repair

function fixCredits(raw, errors) {
  const rule = 'credits: must be a whole number from 0 to ' + CREDITS_MAX;
  if (!isNum(raw)) {
    errors.push(rule);
    return 0;
  }
  const fixed = clamp(Math.floor(raw), 0, CREDITS_MAX);
  if (fixed !== raw) errors.push(rule);
  return fixed;
}

function fixOwnedCars(raw, errors) {
  if (!Array.isArray(raw)) {
    errors.push('ownedCars: must be an array of car ids');
    return [STARTER_CAR];
  }
  const have = new Set();
  for (let i = 0; i < raw.length; i += 1) {
    const id = raw[i];
    if (typeof id !== 'string') {
      errors.push('ownedCars: bad car id');
    } else if (CAR_IDS.indexOf(id) === -1) {
      errors.push('ownedCars: unknown car id "' + showKey(id) + '"');
    } else if (have.has(id)) {
      errors.push('ownedCars: duplicate car id "' + id + '"');
    } else {
      have.add(id);
    }
  }
  if (!have.has(STARTER_CAR)) {
    errors.push('ownedCars: must include the starter car ' + STARTER_CAR);
    have.add(STARTER_CAR);
  }
  return CAR_IDS.filter((id) => have.has(id));
}

const RECORD_RULE = 'must be { score, time } with score 0 to ' + SCORE_MAX + ' and time 0 to ' + TIME_MAX;

function fixRecords(raw, errors) {
  const out = {};
  if (!isObj(raw)) {
    errors.push('records: must be an object');
    return out;
  }
  const keys = Object.keys(raw).sort();
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    if (!isRecordKey(key)) {
      errors.push('records: bad key "' + showKey(key) + '"');
      continue;
    }
    const value = raw[key];
    let score = null;
    let time = 0;
    if (isNum(value)) {
      score = value;
    } else if (isObj(value)) {
      if (isNum(value.score)) score = value.score;
      else if (isNum(value.bestScore)) score = value.bestScore;
      if (isNum(value.time)) time = value.time;
      else if (isNum(value.bestTime)) time = value.bestTime;
    }
    if (score === null) {
      errors.push('records.' + key + ': ' + RECORD_RULE);
      continue;
    }
    const fixed = {
      score: clamp(Math.floor(score), 0, SCORE_MAX),
      time: round2(clamp(time, 0, TIME_MAX)),
    };
    out[key] = fixed;
    const exact =
      isObj(value) &&
      Object.keys(value).length === 2 &&
      value.score === fixed.score &&
      value.time === fixed.time;
    if (!exact) errors.push('records.' + key + ': ' + RECORD_RULE);
  }
  return out;
}

const MODE_RULE = 'must be a whole number from 0 to ' + SCORE_MAX;

function fixModeBests(raw, errors) {
  const out = {};
  if (!isObj(raw)) {
    errors.push('modeBests: must be an object');
    return out;
  }
  const best = Object.create(null);
  const keys = Object.keys(raw);
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    if (MODES.indexOf(key) === -1) {
      errors.push('modeBests: unknown mode "' + showKey(key) + '"');
      continue;
    }
    const value = raw[key];
    let score = null;
    if (isNum(value)) score = value;
    else if (isObj(value)) {
      if (isNum(value.score)) score = value.score;
      else if (isNum(value.bestScore)) score = value.bestScore;
    }
    if (score === null) {
      errors.push('modeBests.' + key + ': ' + MODE_RULE);
      continue;
    }
    const fixed = clamp(Math.floor(score), 0, SCORE_MAX);
    if (value !== fixed) errors.push('modeBests.' + key + ': ' + MODE_RULE);
    best[key] = fixed;
  }
  for (let i = 0; i < MODES.length; i += 1) {
    const mode = MODES[i];
    if (best[mode] > 0) out[mode] = best[mode];
  }
  return out;
}

function fixSetup(raw, errors) {
  const out = {};
  const source = isObj(raw) ? raw : null;
  if (!source) errors.push('setup: must be an object');
  for (let i = 0; i < SETUP_KEYS.length; i += 1) {
    const key = SETUP_KEYS[i];
    const range = SETUP_RANGES[key];
    const rule = 'setup.' + key + ': must be a number from ' + range.min + ' to ' + range.max;
    const value = source ? source[key] : undefined;
    let fixed;
    if (!isNum(value)) {
      fixed = range.default;
      if (source) errors.push(rule);
    } else {
      fixed = round2(clamp(value, range.min, range.max));
      if (fixed !== value) errors.push(rule);
    }
    out[key] = fixed;
  }
  if (source) {
    const keys = Object.keys(source);
    for (let i = 0; i < keys.length; i += 1) {
      if (SETUP_KEYS.indexOf(keys[i]) === -1) errors.push('setup: unknown control "' + showKey(keys[i]) + '"');
    }
  }
  return out;
}

function fixParts(raw, errors) {
  const out = {};
  const source = isObj(raw) ? raw : null;
  if (!source) errors.push('parts: must be an object');
  for (let i = 0; i < PART_IDS.length; i += 1) {
    const key = PART_IDS[i];
    const value = source ? source[key] : undefined;
    let fixed = 0;
    if (isNum(value)) fixed = clamp(Math.floor(value), 0, MAX_PART_LEVEL);
    if (source && value !== fixed) {
      errors.push('parts.' + key + ': must be a whole number from 0 to ' + MAX_PART_LEVEL);
    }
    out[key] = fixed;
  }
  if (source) {
    const keys = Object.keys(source);
    for (let i = 0; i < keys.length; i += 1) {
      if (PART_IDS.indexOf(keys[i]) === -1) errors.push('parts: unknown part "' + showKey(keys[i]) + '"');
    }
  }
  return out;
}

const LOOK_MESSAGE = 'must be a look key like <car>|paint|rim|spoiler|kit';

// Returns the 4 slot values of a look key string or a levels object, or null.
function lookSlotsOf(value) {
  if (typeof value === 'string') {
    const parts = value.split('|');
    if (parts.length === 5) return [parts[1], parts[2], parts[3], parts[4]];
    return null;
  }
  if (isObj(value)) return [value.paint, value.rim, value.spoiler, value.kit];
  return null;
}

function fixLooks(raw, errors) {
  const out = {};
  if (!isObj(raw)) {
    errors.push('looks: must be an object');
    return out;
  }
  const keys = Object.keys(raw);
  for (let i = 0; i < keys.length; i += 1) {
    if (CAR_IDS.indexOf(keys[i]) === -1) errors.push('looks: unknown car id "' + showKey(keys[i]) + '"');
  }
  for (let i = 0; i < CAR_IDS.length; i += 1) {
    const carId = CAR_IDS[i];
    if (!hasOwn(raw, carId)) continue;
    const value = raw[carId];
    const slots = lookSlotsOf(value);
    if (!slots) {
      errors.push('looks.' + carId + ': ' + LOOK_MESSAGE);
      continue;
    }
    const fixedSlots = [];
    for (let s = 0; s < LOOK_SLOTS.length; s += 1) {
      const kind = LOOK_SLOTS[s];
      const candidate = typeof slots[s] === 'string' ? slots[s].trim().toLowerCase() : '';
      fixedSlots.push(LOOK_IDS[kind].indexOf(candidate) !== -1 ? candidate : 'stock');
    }
    const lookKey = carId + '|' + fixedSlots.join('|');
    out[carId] = lookKey;
    if (value !== lookKey) errors.push('looks.' + carId + ': ' + LOOK_MESSAGE);
  }
  return out;
}

function fixStreak(raw, errors) {
  const source = isObj(raw) ? raw : null;
  if (!source) {
    errors.push('dailyStreak: must be an object');
    if (isNum(raw)) return { count: clamp(Math.floor(raw), 0, STREAK_MAX), last: '' };
    return { count: 0, last: '' };
  }
  let count = 0;
  if (isNum(raw.count)) count = clamp(Math.floor(raw.count), 0, STREAK_MAX);
  if (count !== raw.count) {
    errors.push('dailyStreak.count: must be a whole number from 0 to ' + STREAK_MAX);
  }
  let last = isDate(raw.last) ? raw.last : '';
  if (last !== raw.last) errors.push('dailyStreak.last: must be a date like 2026-12-29 or ""');
  if (count === 0 && last !== '') {
    errors.push('dailyStreak.last: must be "" when count is 0');
    last = '';
  }
  return { count, last };
}

function settingRule(key) {
  const fallback = DEFAULT_SETTINGS[key];
  if (typeof fallback === 'boolean') return 'must be true or false';
  if (typeof fallback === 'number') return 'must be a number from 0 to 1';
  return 'must be one of ' + QUALITIES.join(', ');
}

function fixSettings(raw, errors) {
  const out = {};
  const source = isObj(raw) ? raw : null;
  if (!source) errors.push('settings: must be an object');
  for (let i = 0; i < SETTING_KEYS.length; i += 1) {
    const key = SETTING_KEYS[i];
    const fallback = DEFAULT_SETTINGS[key];
    const value = source ? source[key] : undefined;
    let fixed;
    if (typeof fallback === 'boolean') fixed = typeof value === 'boolean' ? value : fallback;
    else if (typeof fallback === 'number') fixed = isNum(value) ? round2(clamp(value, 0, 1)) : fallback;
    else fixed = typeof value === 'string' && QUALITIES.indexOf(value) !== -1 ? value : fallback;
    if (source && value !== fixed) {
      errors.push('settings.' + key + ': ' + settingRule(key));
    }
    out[key] = fixed;
  }
  if (source) {
    const keys = Object.keys(source);
    for (let i = 0; i < keys.length; i += 1) {
      if (SETTING_KEYS.indexOf(keys[i]) === -1) {
        errors.push('settings: unknown setting "' + showKey(keys[i]) + '"');
      }
    }
  }
  return out;
}

function fixSave(save) {
  const errors = [];
  if (!isObj(save)) {
    return { valid: false, errors: ['save: must be an object'], fixed: emptySave() };
  }
  if (save.version !== CURRENT_VERSION) errors.push('version: must be ' + CURRENT_VERSION);
  const fixed = {
    version: CURRENT_VERSION,
    credits: fixCredits(save.credits, errors),
    ownedCars: fixOwnedCars(save.ownedCars, errors),
    records: fixRecords(save.records, errors),
    modeBests: fixModeBests(save.modeBests, errors),
    setup: fixSetup(save.setup, errors),
    parts: fixParts(save.parts, errors),
    looks: fixLooks(save.looks, errors),
    dailyStreak: fixStreak(save.dailyStreak, errors),
    settings: fixSettings(save.settings, errors),
  };
  return { valid: errors.length === 0, errors, fixed };
}

// Checks a save at CURRENT_VERSION and repairs what it can.
// Returns { valid, errors, fixed }. save is not changed.
export function validateSave(save) {
  return fixSave(save);
}

// ---------------------------------------------------------------- migrate

// An object save, or a JSON string that holds one. Anything else is null.
function readSource(raw) {
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return isObj(parsed) ? parsed : null;
    } catch (error) {
      return null;
    }
  }
  return isObj(raw) ? raw : null;
}

// Missing or bad version means the old v1 shape.
function versionOf(src) {
  if (isNum(src.version) && src.version >= 1) return Math.floor(src.version);
  return 1;
}

function pickOwned(src) {
  if (Array.isArray(src.ownedCars)) return src.ownedCars;
  if (Array.isArray(src.owned)) return src.owned;
  return undefined;
}

// A score from a number, { score } or { bestScore }, or null.
function readScore(value) {
  if (isNum(value)) return value;
  if (isObj(value)) {
    if (isNum(value.score)) return value.score;
    if (isNum(value.bestScore)) return value.bestScore;
  }
  return null;
}

// records or old tracks, scaled by factor. Entries that do not read are
// passed on unchanged so the field repair drops them.
function convertRecords(src, factor) {
  let raw = src.records;
  if (raw === undefined) raw = src.tracks;
  if (!isObj(raw)) return raw;
  const out = {};
  const keys = Object.keys(raw);
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    const value = raw[key];
    const score = readScore(value);
    if (score === null) {
      out[key] = value;
      continue;
    }
    let time = 0;
    if (isObj(value)) {
      if (isNum(value.time)) time = value.time;
      else if (isNum(value.bestTime)) time = value.bestTime;
    }
    out[key] = { score: score * factor, time };
  }
  return out;
}

function convertModeBests(src, factor) {
  const raw = src.modeBests;
  if (!isObj(raw)) return raw;
  const out = {};
  const keys = Object.keys(raw);
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    const value = raw[key];
    const score = readScore(value);
    out[key] = score === null ? value : score * factor;
  }
  return out;
}

// parts, or an old flat upgrades map. A per-car upgrades map is ignored.
function pickParts(src) {
  if (src.parts !== undefined) return src.parts;
  const upgrades = src.upgrades;
  if (!isObj(upgrades)) return undefined;
  const keys = Object.keys(upgrades);
  for (let i = 0; i < keys.length; i += 1) {
    if (isObj(upgrades[keys[i]])) return undefined;
  }
  return upgrades;
}

function pickSetup(src) {
  if (src.setup !== undefined) return src.setup;
  return src.tuning;
}

function pickStreak(src) {
  if (src.dailyStreak !== undefined) return src.dailyStreak;
  if (src.dailyRunStreak !== undefined) return src.dailyRunStreak;
  return src.streak;
}

// settings object, with top-level setting keys (old flat saves) as fallback.
function pickSettings(src) {
  const top = {};
  let any = false;
  for (let i = 0; i < SETTING_KEYS.length; i += 1) {
    const key = SETTING_KEYS[i];
    if (src[key] !== undefined) {
      top[key] = src[key];
      any = true;
    }
  }
  if (isObj(src.settings)) return { ...top, ...src.settings };
  if (src.settings !== undefined) return src.settings;
  return any ? top : undefined;
}

// Takes any older shape and returns a complete valid save at CURRENT_VERSION.
// raw may be an object or a JSON string. raw is not changed.
export function migrate(raw) {
  const src = readSource(raw);
  if (!src) return emptySave();
  const old = versionOf(src) < CURRENT_VERSION;
  const factor = old ? OLD_SCORE_FACTOR : 1;
  const candidate = {
    version: CURRENT_VERSION,
    credits: src.credits,
    ownedCars: pickOwned(src),
    records: convertRecords(src, factor),
    modeBests: convertModeBests(src, factor),
    setup: pickSetup(src),
    parts: pickParts(src),
    looks: src.looks,
    dailyStreak: pickStreak(src),
    settings: pickSettings(src),
  };
  return fixSave(candidate).fixed;
}

// ---------------------------------------------------------------- merge

// Higher count wins. On a tie the later date wins.
function betterStreak(a, b) {
  if (a.count !== b.count) return a.count > b.count ? a : b;
  if (a.last !== b.last) return a.last > b.last ? a : b;
  return a;
}

// Higher score wins. Lower positive time wins. Time 0 means no time yet.
function betterRecord(a, b) {
  if (!a) return { score: b.score, time: b.time };
  if (!b) return { score: a.score, time: a.time };
  let time = 0;
  if (a.time > 0 && b.time > 0) time = Math.min(a.time, b.time);
  else time = Math.max(a.time, b.time);
  return { score: Math.max(a.score, b.score), time };
}

// Keeps the better of two saves per field and returns a new save.
// Both inputs are migrated first. Inputs are not changed.
export function mergeSave(a, b) {
  const left = migrate(a);
  const right = migrate(b);
  const out = emptySave();

  out.credits = Math.max(left.credits, right.credits);

  const have = new Set(left.ownedCars.concat(right.ownedCars));
  out.ownedCars = CAR_IDS.filter((id) => have.has(id));

  const recordKeys = Object.keys(left.records).concat(Object.keys(right.records)).sort();
  for (let i = 0; i < recordKeys.length; i += 1) {
    const key = recordKeys[i];
    if (i > 0 && key === recordKeys[i - 1]) continue;
    out.records[key] = betterRecord(left.records[key], right.records[key]);
  }

  for (let i = 0; i < MODES.length; i += 1) {
    const mode = MODES[i];
    const best = Math.max(left.modeBests[mode] || 0, right.modeBests[mode] || 0);
    if (best > 0) out.modeBests[mode] = best;
  }

  // Personal choices come from the first save.
  out.setup = { ...left.setup };

  for (let i = 0; i < PART_IDS.length; i += 1) {
    const part = PART_IDS[i];
    out.parts[part] = Math.max(left.parts[part], right.parts[part]);
  }

  // a's look for each car, plus b's look for cars a has no look for.
  for (let i = 0; i < CAR_IDS.length; i += 1) {
    const carId = CAR_IDS[i];
    if (hasOwn(left.looks, carId)) out.looks[carId] = left.looks[carId];
    else if (hasOwn(right.looks, carId)) out.looks[carId] = right.looks[carId];
  }

  const streak = betterStreak(left.dailyStreak, right.dailyStreak);
  out.dailyStreak = { count: streak.count, last: streak.last };

  out.settings = { ...left.settings };

  return out;
}
