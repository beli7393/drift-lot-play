// SHARE CARD
// Pure share card data for SLIDE CITY. No DOM, no three.js, no imports.
//
// Data behind the end-of-run share card: where things sit on the card, the
// words in the text block and the colour palette. Nothing is drawn here.
// Every function takes junk input safely and never throws. Inputs are never
// changed.
//
// cardLayout(viewport) -> frozen layout object
//   viewport is { width, height } in CSS pixels. w and h are read when
//   width or height is missing or junk. A missing or junk side uses 390 for
//   width and 844 for height. Sides round to whole pixels and clamp to
//   240..4096. Portrait when height >= width, else landscape.
//   Returns:
//     width, height      cleaned viewport size, px
//     orientation        "portrait" or "landscape"
//     margins            { top, right, bottom, left } safe frame margins, px
//     frame              { x, y, width, height } safe frame inside margins
//     logoCorner         "top-left" in portrait, "top-right" in landscape
//     logo               { x, y, width, height } logo box, inside the frame
//     car                { x, y, width, height } where the car art sits
//     text               { x, y, width, height } where the text block goes
//     minFont            smallest font size allowed on this card, px.
//                        MIN_FONT (16) or more, so text stays readable.
//   Every rect is whole pixels and sits inside frame. Logo, car and text
//   never overlap.
//
// cardText(run) -> frozen text block object
//   run is a run result object. Every field is optional; junk counts as
//   missing:
//     mode         mode id or label, one of MODES. Reads modeId and
//                  modeName when mode is missing. Case is ignored, but the
//                  label "Rush" is checkpointRush and the id "rush" is
//                  Traffic rush. Unknown labels stay as plain trimmed text,
//                  cut to 11 characters. Default "Free run".
//     track        track id or display name, one of TRACKS. Reads
//                  trackName and trackId when track is missing. Unknown
//                  labels become upper case text, cut to 11 characters.
//                  Default "NEON DISTRICT".
//     car          car id or display name, one of CARS. Reads carName and
//                  carId when car is missing. Unknown labels become upper
//                  case text with "_" and "-" turned into spaces, cut to
//                  10 characters. Default "KEI FLATBED".
//     score        whole points, 0 to SCORE_MAX (999,999,999). Rounds.
//     best         best score to beat before this run, whole points. Reads
//                  bestScore when best is missing. 0, junk or missing
//                  means no best yet.
//     stars        stars earned, 0 to 3. Rounds and clamps. When missing
//                  and thresholds are valid, stars are counted from score.
//     thresholds   three rising star targets for the track. They count
//                  stars when stars is missing, and set the next star goal.
//     awardsStars  false means the mode gives no stars: stars become 0 and
//                  thresholds are ignored.
//     newBest      true forces the new best line, false blocks it. When
//                  missing, a new best is a score higher than a known best.
//     win, won, outcome, place   a win is win === true, won === true,
//                  outcome "win" (any case), or place 1 / "1st", unless win
//                  or won is false.
//     nextGoal     next score goal in points. Reads target when nextGoal
//                  is missing. A positive goal wins over a threshold goal.
//   Returns, in this key order:
//     mode         display label, e.g. "Traffic rush"
//     track        display name, e.g. "NEON DISTRICT"
//     car          display name, e.g. "KEI FLATBED"
//     score        whole points with commas, e.g. "12,450"
//     best         best to beat with commas, or "--" when there is no best
//     hasBest      true when a best score exists
//     stars        three glyphs, e.g. "★★☆" (hud formatStars style)
//     starCount    0 to 3
//     line         one short line, first match wins:
//                    win       "Win! 3 of 3 stars."
//                    new best  "New best score!"
//                    goal      "Next star at 30,000" or "Next goal: 30,000"
//     lineKind     "win", "newBest" or "goal"
//     nextGoal     whole points of the goal used (at least 1)
//     rows         three display rows that hold every field:
//                    [ "mode · track", "score · Best best · stars",
//                      "car · line" ]
//     text         the three rows joined with "\n"
//   The goal is nextGoal when given, else the next star target above the
//   stars earned, else the smallest score that beats the best (or score)
//   by 1 point. Each row fits the smallest layout text box at MIN_FONT
//   with wrapCardText, so the block never needs more than MAX_LINES (3)
//   lines at the smallest size.
//
// cardTheme(run) -> frozen palette object
//   run is a run object (reads mode, modeId, modeName) or a mode string.
//   Mode family: drift for free, timeAttack, checkpointRush, elimination
//   and knockout; traffic for rush and trafficRun; tandem for tandem. The
//   family names "drift", "traffic" and "tandem" pick that family too.
//   Unknown or missing modes use drift.
//   Returns the palette with keys in this order:
//     family, background, surface, text, muted, accent, onAccent, line
//   Values are 6-digit hex colours. text, muted and accent each keep a
//   contrast of CONTRAST_MIN (4.5) or better on background and surface,
//   and onAccent keeps 4.5 or better on accent. line is a divider colour.
//
// wrapCardText(text, width, fontSize) -> frozen array of lines
//   Word wrap for card copy. width is the text box in px and fontSize is
//   the font size in px. It uses the narrow display font widths plus a
//   safety margin, so real rendered text is no wider than the estimate.
//   Empty or junk text gives []. A missing or bad width or fontSize leaves
//   the cleaned text on one line. A word that cannot fit a line alone is
//   split by characters.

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

function clamp(value, min, max) {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

// Insert commas every three digits of a whole, non-negative number string.
function groupThousands(text) {
  return text.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Whole points with thousands separators: 12450 -> "12,450".
function formatScore(value) {
  const whole = clamp(Math.round(isNum(value) ? value : 0), 0, SCORE_MAX);
  return groupThousands(String(whole));
}

// Map the lowercased form of every table key to the canonical key.
function lowerKeys(table) {
  const out = {};
  for (const key of Object.keys(table)) out[key.toLowerCase()] = key;
  return out;
}

// Map the lowercased form of every table value to the canonical key.
function valueKeys(table) {
  const out = {};
  for (const key of Object.keys(table)) out[table[key].toLowerCase()] = key;
  return out;
}

// Collapse runs of spaces and trim: "  A  B " -> "A B".
function cleanText(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim();
}

// Cut plain text to a maximum length, then trim again.
function cutText(text, max) {
  return text.length > max ? text.slice(0, max).trim() : text;
}

// First field that is not undefined or null.
function firstDefined(source, names) {
  for (const name of names) {
    if (source[name] !== undefined && source[name] !== null) return source[name];
  }
  return undefined;
}

// ---------------------------------------------------------------- constants

// Largest score shown, in points.
export const SCORE_MAX = 999999999;

// Star row length and its two glyphs, the same as the hud module.
export const STAR_MAX = 3;
export const STAR_ON = '★';
export const STAR_OFF = '☆';

// Smallest and largest font size a layout may allow, in px.
export const MIN_FONT = 16;
export const MAX_FONT = 28;

// Most lines a text block row may use at the smallest size.
export const MAX_LINES = 3;

// Lowest text contrast allowed for every palette, WCAG ratio.
export const CONTRAST_MIN = 4.5;

// Viewport, margin and text limits.
const DEFAULT_WIDTH = 390;
const DEFAULT_HEIGHT = 844;
const MIN_SIDE = 240;
const MAX_SIDE = 4096;
const MODE_TEXT_MAX = 11;
const TRACK_TEXT_MAX = 11;
const CAR_TEXT_MAX = 10;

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

// Mode id -> share card family.
export const MODE_FAMILY = freeze({
  free: 'drift',
  timeAttack: 'drift',
  checkpointRush: 'drift',
  elimination: 'drift',
  knockout: 'drift',
  rush: 'traffic',
  trafficRun: 'traffic',
  tandem: 'tandem',
});

// Three mode family palettes. Every text colour is 4.5:1 or better on
// background and surface, and onAccent is 4.5:1 or better on accent.
export const PALETTES = freeze({
  drift: {
    family: 'drift',
    background: '#0d0828',
    surface: '#1a1248',
    text: '#fff7e6',
    muted: '#cfc7ee',
    accent: '#ffd400',
    onAccent: '#140c36',
    line: '#4a3f86',
  },
  traffic: {
    family: 'traffic',
    background: '#07041a',
    surface: '#11122e',
    text: '#fff7e6',
    muted: '#b8b5d6',
    accent: '#5fe1ff',
    onAccent: '#07041a',
    line: '#34406e',
  },
  tandem: {
    family: 'tandem',
    background: '#1c0722',
    surface: '#331038',
    text: '#fff7e6',
    muted: '#e6c7dc',
    accent: '#ff8fb3',
    onAccent: '#2a0a24',
    line: '#6a3a66',
  },
});

// Lowercase lookup maps for tracks, modes and cars.
const TRACK_KEYS = lowerKeys(TRACKS);
const TRACK_NAMES = valueKeys(TRACKS);
const MODE_KEYS = lowerKeys(MODES);
const MODE_NAMES = valueKeys(MODES);
const MODE_LABELS = {};
for (const key of Object.keys(MODES)) MODE_LABELS[MODES[key]] = key;
const CAR_KEYS = lowerKeys(CARS);
const CAR_NAMES = valueKeys(CARS);

// ---------------------------------------------------------------- layout

// Whole pixel side, clamped to the supported range, or the fallback.
function cleanSide(value, fallback) {
  if (!isNum(value)) return fallback;
  return clamp(Math.round(value), MIN_SIDE, MAX_SIDE);
}

function frameOf(width, height, margins) {
  return {
    x: margins.left,
    y: margins.top,
    width: width - margins.left - margins.right,
    height: height - margins.top - margins.bottom,
  };
}

// Layout for one viewport. Never changes the viewport object.
export function cardLayout(viewport) {
  const raw = isPlainObject(viewport) ? viewport : {};
  const width = cleanSide(isNum(raw.width) ? raw.width : raw.w, DEFAULT_WIDTH);
  const height = cleanSide(isNum(raw.height) ? raw.height : raw.h, DEFAULT_HEIGHT);
  const portrait = height >= width;
  let margins;
  let logoCorner;
  let logo;
  let car;
  let text;
  if (portrait) {
    const side = clamp(Math.round(width * 0.05), 16, 32);
    const edge = clamp(Math.round(height * 0.04), 24, 48);
    margins = { top: edge, right: side, bottom: edge, left: side };
  } else {
    const side = clamp(Math.round(width * 0.05), 28, 64);
    const edge = clamp(Math.round(height * 0.055), 20, 48);
    margins = { top: edge, right: side, bottom: edge, left: side };
  }
  const frame = frameOf(width, height, margins);
  if (portrait) {
    // Logo at the top left, car below it, then the text block to the bottom.
    const logoW = clamp(Math.round(frame.width * 0.28), 84, 120);
    const logoH = Math.round(logoW * 0.34);
    logoCorner = 'top-left';
    logo = { x: frame.x, y: frame.y, width: logoW, height: logoH };
    const carY = frame.y + logoH + 14 + 10;
    const carH = Math.round(frame.height * 0.34);
    car = { x: frame.x, y: carY, width: frame.width, height: carH };
    const gap = clamp(Math.round(frame.height * 0.035), 16, 32);
    const textY = car.y + car.height + gap;
    text = {
      x: frame.x,
      y: textY,
      width: frame.width,
      height: frame.y + frame.height - textY,
    };
  } else {
    // Text column on the left, car on the right, logo in the top right.
    const logoW = clamp(Math.round(frame.width * 0.14), 120, 180);
    const logoH = Math.round(logoW * 0.36);
    logoCorner = 'top-right';
    logo = { x: frame.x + frame.width - logoW, y: frame.y, width: logoW, height: logoH };
    const padY = clamp(Math.round(frame.height * 0.125), 24, 96);
    const textW = Math.round(frame.width * 0.5);
    text = { x: frame.x, y: frame.y + padY, width: textW, height: frame.height - padY };
    const gap = Math.round(frame.width * 0.035);
    const carX = frame.x + textW + gap;
    const carW = frame.x + frame.width - carX;
    const carH = Math.round(frame.height * 0.5);
    const carY = frame.y + logoH + Math.round((frame.height - logoH - carH) / 2);
    car = { x: carX, y: carY, width: carW, height: carH };
  }
  const minFont = clamp(Math.floor(Math.min(width, height) / 22), MIN_FONT, MAX_FONT);
  return freeze({
    width,
    height,
    orientation: portrait ? 'portrait' : 'landscape',
    margins,
    frame,
    logoCorner,
    logo,
    car,
    text,
    minFont,
  });
}

// ---------------------------------------------------------------- text widths

// Glyph widths in em for the narrow card display font, with a safety margin.
const NARROW_CHARS = 'ilj.,:;!|\'`';

function charEm(ch) {
  if (ch === ' ') return 0.26;
  if (ch === '·') return 0.36;
  if (ch === STAR_ON || ch === STAR_OFF) return 1;
  if (NARROW_CHARS.indexOf(ch) >= 0) return 0.3;
  if (ch === 'f' || ch === 'r' || ch === 't' || ch === 'I' || ch === '-') return 0.34;
  if (ch === 'm' || ch === 'w' || ch === 'M' || ch === 'W') return 0.82;
  if (ch >= '0' && ch <= '9') return 0.56;
  if (ch >= 'A' && ch <= 'Z') return 0.6;
  if (ch >= 'a' && ch <= 'z') return 0.5;
  return 0.62;
}

// Estimated width of one line of text, in px.
function measureText(text, fontSize) {
  let em = 0;
  for (const ch of text) em += charEm(ch);
  return em * fontSize;
}

// Word wrap for card copy. Never changes the inputs. Returns a frozen array.
export function wrapCardText(text, width, fontSize) {
  const clean = cleanText(text);
  if (clean === '') return freeze([]);
  const maxWidth = isNum(width) && width > 0 ? width : 0;
  const size = isNum(fontSize) && fontSize > 0 ? fontSize : 0;
  if (maxWidth <= 0 || size <= 0) return freeze([clean]);
  const lines = [];
  let line = '';
  for (const word of clean.split(' ')) {
    const next = line === '' ? word : line + ' ' + word;
    if (measureText(next, size) <= maxWidth) {
      line = next;
      continue;
    }
    if (line !== '') {
      lines.push(line);
      line = '';
    }
    if (measureText(word, size) <= maxWidth) {
      line = word;
      continue;
    }
    // One word is wider than the line: split it by characters.
    let part = '';
    for (const ch of word) {
      if (part !== '' && measureText(part + ch, size) > maxWidth) {
        lines.push(part);
        part = ch;
      } else {
        part += ch;
      }
    }
    line = part;
  }
  if (line !== '') lines.push(line);
  return freeze(lines);
}

// ---------------------------------------------------------------- text

// Mode id and plain display label, with unknown labels cut to length.
// Exact labels and ids win, because the label "Rush" (checkpointRush) and
// the id "rush" (Traffic rush) differ only by case.
function cleanMode(value) {
  const text = cleanText(value);
  if (text === '') return { id: '', label: MODES.free };
  if (hasOwn(MODE_LABELS, text)) {
    const id = MODE_LABELS[text];
    return { id, label: MODES[id] };
  }
  if (hasOwn(MODES, text)) return { id: text, label: MODES[text] };
  const key = text.toLowerCase();
  if (hasOwn(MODE_KEYS, key)) {
    const id = MODE_KEYS[key];
    return { id, label: MODES[id] };
  }
  if (hasOwn(MODE_NAMES, key)) {
    const id = MODE_NAMES[key];
    return { id, label: MODES[id] };
  }
  return { id: '', label: cutText(text, MODE_TEXT_MAX) };
}

// Track display name, or upper case plain text for an unknown label.
function cleanTrack(value) {
  const text = cleanText(value);
  if (text === '') return TRACKS.city;
  const key = text.toLowerCase();
  if (hasOwn(TRACK_KEYS, key)) return TRACKS[TRACK_KEYS[key]];
  if (hasOwn(TRACK_NAMES, key)) return TRACKS[TRACK_NAMES[key]];
  return cutText(text.toUpperCase(), TRACK_TEXT_MAX);
}

// Car display name, or upper case plain text for an unknown label.
function cleanCar(value) {
  const text = cleanText(value);
  if (text === '') return CARS.kei_flatbed;
  const key = text.toLowerCase();
  if (hasOwn(CAR_KEYS, key)) return CARS[CAR_KEYS[key]];
  if (hasOwn(CAR_NAMES, key)) return CARS[CAR_NAMES[key]];
  const upper = text.replace(/[_-]+/g, ' ').replace(/ +/g, ' ').trim().toUpperCase();
  return cutText(upper, CAR_TEXT_MAX) || CARS.kei_flatbed;
}

// Three rising positive star targets, or null for bad or missing data.
function cleanThresholds(value) {
  if (!Array.isArray(value) || value.length < 3) return null;
  const out = [];
  for (let i = 0; i < 3; i += 1) {
    const n = value[i];
    if (!isNum(n) || n <= 0) return null;
    const whole = Math.min(SCORE_MAX, Math.round(n));
    if (whole <= 0) return null;
    if (i > 0 && whole < out[i - 1]) return null;
    out.push(whole);
  }
  return out;
}

// Stars earned for a score against three targets.
function starsFor(score, thresholds) {
  let count = 0;
  for (const target of thresholds) {
    if (score >= target) count += 1;
  }
  return count;
}

// True when the run was won, and win/won were not set to false.
function wonRun(run) {
  if (run.win === false || run.won === false) return false;
  if (run.win === true || run.won === true) return true;
  if (typeof run.outcome === 'string' && run.outcome.trim().toLowerCase() === 'win') return true;
  if (run.place === 1) return true;
  if (typeof run.place === 'string' && run.place.trim() === '1st') return true;
  return false;
}

// Text block for one run. Never changes the run object.
export function cardText(run) {
  const raw = isPlainObject(run) ? run : {};
  const modeInfo = cleanMode(firstDefined(raw, ['mode', 'modeId', 'modeName']));
  const track = cleanTrack(firstDefined(raw, ['track', 'trackName', 'trackId']));
  const car = cleanCar(firstDefined(raw, ['car', 'carName', 'carId']));
  const score = clamp(Math.round(isNum(raw.score) ? raw.score : 0), 0, SCORE_MAX);
  const rawBest = firstDefined(raw, ['best', 'bestScore']);
  const best = isNum(rawBest) && rawBest > 0
    ? clamp(Math.round(rawBest), 0, SCORE_MAX)
    : 0;
  const hasBest = best > 0;
  const awardsStars = raw.awardsStars !== false;
  const thresholds = awardsStars ? cleanThresholds(raw.thresholds) : null;
  let starCount;
  if (!awardsStars) starCount = 0;
  else if (isNum(raw.stars)) starCount = clamp(Math.round(raw.stars), 0, STAR_MAX);
  else if (thresholds) starCount = starsFor(score, thresholds);
  else starCount = 0;
  const stars = STAR_ON.repeat(starCount) + STAR_OFF.repeat(STAR_MAX - starCount);
  const won = wonRun(raw);
  let newBest;
  if (raw.newBest === true) newBest = true;
  else if (raw.newBest === false) newBest = false;
  else newBest = hasBest && score > best;

  const rawGoal = firstDefined(raw, ['nextGoal', 'target']);
  const explicitGoal = isNum(rawGoal) && rawGoal > 0
    ? clamp(Math.round(rawGoal), 1, SCORE_MAX)
    : 0;
  let nextGoal;
  let starGoal = false;
  if (explicitGoal > 0) {
    nextGoal = explicitGoal;
  } else if (thresholds && starCount < STAR_MAX) {
    nextGoal = thresholds[starCount];
    starGoal = true;
  } else {
    nextGoal = Math.min(Math.max(best, score) + 1, SCORE_MAX);
  }

  let line;
  let lineKind;
  if (won) {
    line = 'Win! ' + starCount + ' of 3 stars.';
    lineKind = 'win';
  } else if (newBest) {
    line = 'New best score!';
    lineKind = 'newBest';
  } else {
    line = starGoal
      ? 'Next star at ' + formatScore(nextGoal)
      : 'Next goal: ' + formatScore(nextGoal);
    lineKind = 'goal';
  }

  const scoreText = formatScore(score);
  const bestText = hasBest ? formatScore(best) : '--';
  const rows = [
    modeInfo.label + ' · ' + track,
    scoreText + ' · Best ' + bestText + ' · ' + stars,
    car + ' · ' + line,
  ];
  return freeze({
    mode: modeInfo.label,
    track,
    car,
    score: scoreText,
    best: bestText,
    hasBest,
    stars,
    starCount,
    line,
    lineKind,
    nextGoal,
    rows,
    text: rows.join('\n'),
  });
}

// ---------------------------------------------------------------- theme

// Palette for the run's mode family. Never changes the run object.
export function cardTheme(run) {
  const source = isPlainObject(run) ? firstDefined(run, ['mode', 'modeId', 'modeName']) : run;
  const key = typeof source === 'string' ? source.trim().toLowerCase() : '';
  if (key !== '' && hasOwn(PALETTES, key)) return PALETTES[key];
  const info = cleanMode(source);
  const family = hasOwn(MODE_FAMILY, info.id) ? MODE_FAMILY[info.id] : 'drift';
  return PALETTES[family];
}
