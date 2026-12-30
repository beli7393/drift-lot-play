// RIVAL PACE
// Pure rival drifter pace helpers for SLIDE CITY. No DOM, no three.js, no
// imports.
//
// Speeds are in m/s, gaps and lateral positions in metres, time in seconds
// and steering angles in radians.
//
// rivalSpeed(playerSpeed, gap) -> m/s
//   gap is how far the player is ahead of the rival:
//     positive  the rival is behind the player
//     5         the rival sits at its neutral pace
//     negative  the rival is ahead of the player
//   multiplier = 1 + clamp((gap - 5) / 15, -0.25, 0.25)
//   So the rival speeds up to 1.25x when 8.75 m or more behind, and eases
//   off to 0.75x when 1.25 m or more ahead. The result playerSpeed *
//   multiplier is clamped to SPEED_MIN..SPEED_MAX and rounded to 3 decimals.
//   A playerSpeed that is not a finite number, or is 0 or less, counts as 0.
//   A gap that is not a finite number counts as 0.
//
// rivalLine(progress, trackCurve) -> lateral target in metres
//   trackCurve is the player's line: a function (progress) => metres, or an
//   object with an at(progress) method that returns metres. progress is
//   passed straight to the curve (a track distance or a lap fraction; the
//   curve decides). A progress that is not a finite number counts as 0.
//   The target is the line value plus LINE_OFFSET (0.75 m), rounded to 3
//   decimals, so the rival holds the player's line but does not sit in the
//   same place. A missing curve or a curve value that is not a finite
//   number counts as 0, so the target is LINE_OFFSET.
//
// rivalSkill(level) -> skill object or null
//   level is 'rookie', 'pro' or 'ace' (case and outer spaces ignored):
//     { level, index, mistakeChance, reactionTime }
//   index          0, 1 or 2
//   mistakeChance  chance of a mistake per second (0.4, 0.2, 0.1)
//   reactionTime   seconds the rival needs to correct a mistake (0.4, 0.25,
//                  0.15)
//   Unknown or bad levels give null. Skill objects are frozen.
//
// rivalMistake(state, dt) -> { steer, duration } or null
//   One step of dt seconds of the rival's attention. dt is clamped to at
//   most MAX_DT (0.5 s). A dt that is not a finite number or is 0 or less
//   gives null.
//   state.level is the rival level (same lookup as rivalSkill). Unknown or
//   missing levels give null.
//   state.random is optional: a function returning a number from 0 to under
//   1. It defaults to Math.random. Pass a seeded function to make tests and
//   replays repeatable. A junk return counts as 1.
//   The mistake chance for the step is mistakeChance * dt, capped at 1.
//   When the first random number is under that chance, the rival errs and
//   the result is:
//     steer     -MISTAKE_STEER or +MISTAKE_STEER radians (0.25). The sign
//               comes from a second random number: under 0.5 is negative.
//     duration  skill.reactionTime seconds, how long the error lasts
//   Otherwise the result is null. The state object is never changed.
//
// afterWin(margin, level) -> skill bump object or null
//   After a race, a player win by WIN_MARGIN (15) or more moves the rival
//   up one level: rookie to pro, pro to ace. margin is the player's winning
//   margin, a finite number of 15 or more.
//   Returns null when margin is under 15 or not a number, when the level is
//   unknown, or when the level is already 'ace'.
//   Otherwise returns a frozen object:
//     { from, level, index, mistakeChance, reactionTime,
//       mistakeChanceDelta, reactionTimeDelta }
//   level, index, mistakeChance and reactionTime are the next level's skill
//   values. The two deltas are next minus current. Both are negative: fewer
//   mistakes and a faster reaction.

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

function clamp(value, min, max) {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

// Round to 3 decimals and turn -0 into 0.
function round3(value) {
  const rounded = Math.round(value * 1000) / 1000;
  return rounded === 0 ? 0 : rounded;
}

// Random number from 0 to under 1. Junk counts as 1 (no mistake).
function unit(value) {
  if (!isNum(value)) return 1;
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

// ---------------------------------------------------------------- constants

// Rival skill levels, lowest first.
export const SKILL_LEVELS = freeze(['rookie', 'pro', 'ace']);

// Speed bounds for the rival in m/s (80 m/s = 288 km/h).
export const SPEED_MIN = 0;
export const SPEED_MAX = 80;

// Gap in metres where the rival matches the player speed, and the gap span
// over which the multiplier moves.
export const SPEED_NEUTRAL_GAP = 5;
export const SPEED_GAP_SPAN = 15;

// Smallest and largest gap multiplier.
export const SPEED_MULT_MIN = 0.75;
export const SPEED_MULT_MAX = 1.25;

// Side offset in metres so the rival does not sit on the player's line.
export const LINE_OFFSET = 0.75;

// Largest dt in seconds one rival mistake step accepts.
export const MAX_DT = 0.5;

// Size of one steer error in radians (about 14 degrees).
export const MISTAKE_STEER = 0.25;

// Winning margin in a race that bumps the rival up one level.
export const WIN_MARGIN = 15;

// The three skill levels. Frozen.
const SKILLS = freeze({
  rookie: { level: 'rookie', index: 0, mistakeChance: 0.4, reactionTime: 0.4 },
  pro: { level: 'pro', index: 1, mistakeChance: 0.2, reactionTime: 0.25 },
  ace: { level: 'ace', index: 2, mistakeChance: 0.1, reactionTime: 0.15 },
});

// ---------------------------------------------------------------- speed

// Rival speed in m/s for the player speed and the gap in metres ahead.
export function rivalSpeed(playerSpeed, gap) {
  const speed = isNum(playerSpeed) && playerSpeed > 0 ? playerSpeed : 0;
  if (speed === 0) return 0;
  const metres = isNum(gap) ? gap : 0;
  const raw = (metres - SPEED_NEUTRAL_GAP) / SPEED_GAP_SPAN;
  const mult = 1 + clamp(raw, SPEED_MULT_MIN - 1, SPEED_MULT_MAX - 1);
  return round3(clamp(speed * mult, SPEED_MIN, SPEED_MAX));
}

// ---------------------------------------------------------------- line

// Lateral steering target in metres: the player's line plus a small offset.
export function rivalLine(progress, trackCurve) {
  const at = isNum(progress) ? progress : 0;
  let raw = null;
  if (typeof trackCurve === 'function') {
    raw = trackCurve(at);
  } else if (trackCurve !== null && typeof trackCurve === 'object' && typeof trackCurve.at === 'function') {
    raw = trackCurve.at(at);
  }
  const line = isNum(raw) ? raw : 0;
  return round3(line + LINE_OFFSET);
}

// ---------------------------------------------------------------- skill

// Skill entry for one level: rookie, pro or ace. Case and outer spaces are
// ignored. Unknown or bad levels give null.
export function rivalSkill(level) {
  if (typeof level !== 'string') return null;
  const key = level.trim().toLowerCase();
  if (key === '') return null;
  return Object.prototype.hasOwnProperty.call(SKILLS, key) ? SKILLS[key] : null;
}

// One step of dt seconds. Returns { steer, duration } when the rival errs,
// else null. state: { level, random? }. The state object is not changed.
export function rivalMistake(state, dt) {
  if (!isPlainObject(state)) return null;
  const skill = rivalSkill(state.level);
  if (!skill) return null;
  if (!isNum(dt) || dt <= 0) return null;
  const step = Math.min(dt, MAX_DT);
  const chance = Math.min(1, skill.mistakeChance * step);
  const random = typeof state.random === 'function' ? state.random : Math.random;
  const roll = unit(random());
  if (roll >= chance) return null;
  const signRoll = unit(random());
  const steer = signRoll < 0.5 ? -MISTAKE_STEER : MISTAKE_STEER;
  return { steer, duration: skill.reactionTime };
}

// Next level skill bump after the player wins by WIN_MARGIN or more.
export function afterWin(margin, level) {
  const skill = rivalSkill(level);
  if (!skill) return null;
  if (!isNum(margin) || margin < WIN_MARGIN) return null;
  if (skill.index >= SKILL_LEVELS.length - 1) return null;
  const next = SKILLS[SKILL_LEVELS[skill.index + 1]];
  return freeze({
    from: skill.level,
    level: next.level,
    index: next.index,
    mistakeChance: next.mistakeChance,
    reactionTime: next.reactionTime,
    mistakeChanceDelta: round3(next.mistakeChance - skill.mistakeChance),
    reactionTimeDelta: round3(next.reactionTime - skill.reactionTime),
  });
}
