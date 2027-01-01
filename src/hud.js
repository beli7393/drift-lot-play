// HUD TEXT
// Pure HUD string formatters for SLIDE CITY. No DOM, no three.js, no imports.
//
// Every dynamic HUD string lives here so labels and counts cannot go stale.
// Speeds are m/s on input and km/h on output, gaps in metres, time in
// seconds, credits in credits. All functions take junk input safely and never
// throw. Inputs are never changed.
//
// formatScore(score) -> "1,250"
//   Whole points with thousands separators. Junk or negative scores count as
//   0. Rounds to the nearest point and caps at SCORE_MAX (999,999,999).
//
// formatCombo(multiplier) -> "x1.6"
//   Combo multiplier with at most one decimal, no trailing .0 ("x1", "x2",
//   "x1.6"). Junk or values under 1 count as 1. Rounds to one decimal and
//   caps at COMBO_MAX (99).
//
// formatSpeed(speed) -> "152 km/h"
//   speed is in m/s. Output is whole km/h (m/s * 3.6, rounded). Junk or a
//   negative speed counts as 0. Caps at SPEED_KMH_MAX (999 km/h).
//
// formatGap(gap) -> "LEAD +7 m" or "FOLLOW -5 m"
//   gap is metres ahead of the rival: positive means you lead, negative
//   means you follow. Rounds to the nearest whole metre, halves round away
//   from zero. Zero, and any value that rounds to zero, gives "LEAD +0 m".
//   Junk counts as 0. The size caps at GAP_MAX (99999 m).
//
// formatTime(seconds) -> "1:04.2"
//   Minutes, seconds and tenths: M:SS.d. Always shows at least one minute
//   digit and two second digits. Rounds to one decimal. Junk or negative
//   time counts as 0. Caps at TIME_MAX (36000 s, 10 hours).
//
// formatCredits(credits) -> "1,250 cr"
//   Whole credits with thousands separators, then " cr". Junk or negative
//   credits count as 0. Rounds to the nearest credit and caps at SCORE_MAX.
//
// formatStars(stars) -> "★★☆"
//   STAR_MAX (3) stars: filled stars first (STAR_ON), then empty stars
//   (STAR_OFF). Rounds to a whole star count and clamps to 0..3. Junk counts
//   as 0 stars.
//
// countLabel(n, word) -> "1 mode", "8 modes"
//   Whole count and a singular word, made plural when the count is not 1
//   (0 uses the plural). Junk or negative counts count as 0; counts cap at
//   COUNT_MAX (999,999,999). The word is trimmed; a missing or empty word
//   uses "item". Plural rules: words ending in s, x, z, ch or sh add "es";
//   a consonant and y changes to "ies"; other words add "s".
//
// modeBadge(count) -> "8 modes"
// trackBadge(count) -> "18 tracks"
//   Read the count passed in, never a hard-coded number. Same cleaning and
//   plural rules as countLabel.
//
// hudState(state) -> frozen object of HUD strings
//   state is the run state object. A missing or junk state counts as zeros:
//     score       running score in points
//     best        best score to beat in points
//     banked      banked score. When missing or not a finite number, the
//                 cleaned score is used, because modes without a banked
//                 total show the running score on the Banked line.
//     credits     credits owned
//     multiplier  combo multiplier. When not a finite number, state.combo is
//                 read instead.
//     speed       speed in m/s
//     gap         gap in metres ahead of the rival
//     time        time in seconds
//     stars       stars earned, 0 to 3
//   Returns the exact strings the HUD shows, in this key order:
//     { score, best, banked, credits, combo, speed, gap, time, stars }
//   score, best and banked use formatScore; credits uses formatCredits;
//   multiplier uses formatCombo; speed uses formatSpeed; gap uses formatGap;
//   time uses formatTime; stars uses formatStars.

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

// Insert commas every three digits of a whole, non-negative number string.
function groupThousands(text) {
  return text.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// ---------------------------------------------------------------- constants

// Largest score, credit total and count shown on the HUD.
export const SCORE_MAX = 999999999;

// Smallest and largest combo multiplier.
export const COMBO_MIN = 1;
export const COMBO_MAX = 99;

// km/h in one m/s, and the fastest speed shown.
export const KMH_PER_MS = 3.6;
export const SPEED_KMH_MAX = 999;

// Largest gap size shown, in metres.
export const GAP_MAX = 99999;

// Largest time shown, in seconds (10 hours).
export const TIME_MAX = 36000;

// Star row length and its two glyphs.
export const STAR_MAX = 3;
export const STAR_ON = '★';
export const STAR_OFF = '☆';

// Counts cap at the same value as scores.
const COUNT_MAX = 999999999;

// Word used when countLabel gets a missing or empty word.
const ITEM_WORD = 'item';

// ---------------------------------------------------------------- formatters

// Score in points with thousands separators: 12450 -> "12,450".
export function formatScore(score) {
  const value = isNum(score) ? score : 0;
  const whole = clamp(Math.round(value), 0, SCORE_MAX);
  return groupThousands(String(whole));
}

// Combo multiplier: 1.6 -> "x1.6", 2 -> "x2".
export function formatCombo(multiplier) {
  const value = isNum(multiplier) ? multiplier : COMBO_MIN;
  const rounded = Math.round(value * 10) / 10;
  return 'x' + clamp(rounded, COMBO_MIN, COMBO_MAX);
}

// Speed in m/s shown as whole km/h: 42.2 -> "152 km/h".
export function formatSpeed(speed) {
  const value = isNum(speed) && speed > 0 ? speed : 0;
  const kmh = Math.min(SPEED_KMH_MAX, Math.round(value * KMH_PER_MS));
  return kmh + ' km/h';
}

// Gap in metres ahead of the rival: 7 -> "LEAD +7 m", -5 -> "FOLLOW -5 m".
export function formatGap(gap) {
  const value = isNum(gap) ? gap : 0;
  const size = Math.min(Math.round(Math.abs(value)), GAP_MAX);
  if (size === 0) return 'LEAD +0 m';
  if (value > 0) return 'LEAD +' + size + ' m';
  return 'FOLLOW -' + size + ' m';
}

// Time in seconds as M:SS.d: 64.2 -> "1:04.2".
export function formatTime(seconds) {
  const value = isNum(seconds) && seconds > 0 ? seconds : 0;
  const tenths = Math.round(Math.min(value, TIME_MAX) * 10);
  const minutes = Math.floor(tenths / 600);
  const rest = tenths - minutes * 600;
  const secs = Math.floor(rest / 10);
  const tenth = rest % 10;
  return minutes + ':' + (secs < 10 ? '0' : '') + secs + '.' + tenth;
}

// Credits with thousands separators: 1250 -> "1,250 cr".
export function formatCredits(credits) {
  const value = isNum(credits) ? credits : 0;
  const whole = clamp(Math.round(value), 0, SCORE_MAX);
  return groupThousands(String(whole)) + ' cr';
}

// Star row out of STAR_MAX: 2 -> "★★☆".
export function formatStars(stars) {
  const value = isNum(stars) ? Math.round(stars) : 0;
  const on = clamp(value, 0, STAR_MAX);
  return STAR_ON.repeat(on) + STAR_OFF.repeat(STAR_MAX - on);
}

// ---------------------------------------------------------------- counts

// Trimmed word, or "item" when the word is missing or empty.
function cleanWord(word) {
  if (typeof word !== 'string') return ITEM_WORD;
  const trimmed = word.trim();
  return trimmed === '' ? ITEM_WORD : trimmed;
}

// Simple English plural for one singular word.
function pluralize(word) {
  if (/(?:s|x|z|ch|sh)$/i.test(word)) return word + 'es';
  if (/[^aeiou]y$/i.test(word)) return word.slice(0, -1) + 'ies';
  return word + 's';
}

// Whole count and word with the right singular or plural: (1, 'mode') ->
// "1 mode", (8, 'mode') -> "8 modes".
export function countLabel(n, word) {
  const value = isNum(n) ? Math.round(n) : 0;
  const count = clamp(value, 0, COUNT_MAX);
  const base = cleanWord(word);
  return count + ' ' + (count === 1 ? base : pluralize(base));
}

// Mode count badge: modeBadge(8) -> "8 modes", modeBadge(1) -> "1 mode".
export function modeBadge(count) {
  return countLabel(count, 'mode');
}

// Track count badge: trackBadge(18) -> "18 tracks", trackBadge(1) -> "1 track".
export function trackBadge(count) {
  return countLabel(count, 'track');
}

// ---------------------------------------------------------------- HUD state

// Exact HUD strings for one run state. Never changes the input.
export function hudState(state) {
  const run = isPlainObject(state) ? state : {};
  const score = isNum(run.score) ? run.score : 0;
  const best = isNum(run.best) ? run.best : 0;
  const banked = isNum(run.banked) ? run.banked : score;
  const credits = isNum(run.credits) ? run.credits : 0;
  const multiplier = isNum(run.multiplier) ? run.multiplier : run.combo;
  const speed = isNum(run.speed) ? run.speed : 0;
  const gap = isNum(run.gap) ? run.gap : 0;
  const time = isNum(run.time) ? run.time : 0;
  const stars = isNum(run.stars) ? run.stars : 0;
  return freeze({
    score: formatScore(score),
    best: formatScore(best),
    banked: formatScore(banked),
    credits: formatCredits(credits),
    combo: formatCombo(multiplier),
    speed: formatSpeed(speed),
    gap: formatGap(gap),
    time: formatTime(time),
    stars: formatStars(stars),
  });
}
