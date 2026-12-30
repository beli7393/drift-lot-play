// GHOST RUNS
// Pure ghost recording and playback for SLIDE CITY. No DOM, no three.js, no
// imports.
//
// A ghost run is a list of samples in time order:
//   { t, x, z, angle, speed }
//   t      run time in seconds, 0 to MAX_TIME, strictly going up
//   x, z   position in metres, -MAX_COORD to MAX_COORD
//   angle  heading in radians, -MAX_ANGLE to MAX_ANGLE. Playback wraps it
//          to (-PI, PI].
//   speed  speed, 0 to MAX_SPEED
// Every stored value has 2 decimals: Math.round(value * 100) / 100.
//
// Blob format (version 1). It is safe in a URL without escaping:
//   g1~t_x_z_a_v~t_x_z_a_v~...
//   Each field is the value times 100, rounded, as a lowercase base36
//   integer ("-" for negative, no leading zeros). Samples are joined by "~"
//   and the five fields of a sample by "_". An empty run is just "g1~".
//   Example: one sample { t: 0, x: 1.5, z: -2, angle: 0.5, speed: 10 }
//   gives "g1~0_46_-5k_1e_rs".
//
// createRecorder() -> { sample, finish }
//   sample({ t, x, z, angle, speed }) -> true when kept, false when ignored.
//     A sample is ignored when the input is not an object, a value is not a
//     finite number or is out of range, or the rounded time is not after the
//     last kept time.
//   finish() -> compact blob string. It caps the run at MAX_SAMPLES samples:
//     while the run is longer, it keeps every other sample, always keeping
//     the first and the last sample. finish() can be called again and
//     returns the same blob. sample() returns false after finish().
//
// createPlayer(blob) -> { duration, at }
//   blob is a blob string or an array of samples. Junk gives an empty
//   player (duration 0 and at() returns zeros).
//   duration is the time of the last sample (0 for an empty ghost).
//   at(t) -> { x, z, angle, speed }, a new object each call.
//     Between two samples the values are interpolated in a straight line by
//     time, also across a gap longer than SAMPLE_STEP. The angle turns the
//     short way around the circle and comes out in (-PI, PI].
//     Before the first sample at(t) holds the first sample. After the last
//     sample it holds the last sample. A t that is not a finite number
//     counts as 0.
//
// encodeGhost(samples) -> string
//   Rounds to 2 decimals, drops samples that are not valid, drops samples
//   whose time is not after the previous kept time, applies the same
//   MAX_SAMPLES cap as the recorder and returns the blob. Junk gives "g1~".
//
// decodeGhost(blob) -> array of samples, or null
//   Checks the whole blob: prefix, field format, ranges, strictly going up
//   times, at most MAX_SAMPLES samples and at most MAX_BLOB_LENGTH
//   characters. A blob with any bad part is junk and gives null. It never
//   throws. "g1~" gives an empty array.

// ---------------------------------------------------------------- constants

// Header of every version 1 blob.
export const GHOST_PREFIX = 'g1~';

// Expected time between recorder samples in seconds (10 per second).
// Playback does not need this step: it interpolates across any gap.
export const SAMPLE_STEP = 0.1;

// Size cap: the most samples one ghost can hold.
export const MAX_SAMPLES = 64;

// The longest blob string decodeGhost accepts, in characters.
export const MAX_BLOB_LENGTH = 4096;

// Longest run in seconds.
export const MAX_TIME = 3600;

// Largest x and z in metres, with either sign.
export const MAX_COORD = 100000;

// Largest angle in radians, with either sign.
export const MAX_ANGLE = 1000;

// Largest speed.
export const MAX_SPEED = 1000;

// Fixed-point limits: value times 100, the integers kept in the blob.
const LIMIT_T = MAX_TIME * 100;
const LIMIT_COORD = MAX_COORD * 100;
const LIMIT_ANGLE = MAX_ANGLE * 100;
const LIMIT_SPEED = MAX_SPEED * 100;

const TAU = Math.PI * 2;

// ---------------------------------------------------------------- helpers

function isNum(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function isObj(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

// Round to 2 decimals and turn -0 into 0.
function round2(value) {
  const rounded = Math.round(value * 100) / 100;
  return rounded === 0 ? 0 : rounded;
}

// Wrap an angle in radians to (-PI, PI].
function wrapAngle(angle) {
  let wrapped = angle % TAU;
  if (wrapped > Math.PI) wrapped -= TAU;
  else if (wrapped <= -Math.PI) wrapped += TAU;
  return wrapped === 0 ? 0 : wrapped;
}

// One cleaned sample, or null when the input is not a valid sample.
function cleanSample(value) {
  if (!isObj(value)) return null;
  const t = value.t;
  const x = value.x;
  const z = value.z;
  const angle = value.angle;
  const speed = value.speed;
  if (!isNum(t) || !isNum(x) || !isNum(z) || !isNum(angle) || !isNum(speed)) return null;
  const sample = {
    t: round2(t),
    x: round2(x),
    z: round2(z),
    angle: round2(angle),
    speed: round2(speed),
  };
  if (sample.t < 0 || sample.t > MAX_TIME) return null;
  if (Math.abs(sample.x) > MAX_COORD || Math.abs(sample.z) > MAX_COORD) return null;
  if (Math.abs(sample.angle) > MAX_ANGLE) return null;
  if (sample.speed < 0 || sample.speed > MAX_SPEED) return null;
  return sample;
}

// Keep every other sample until the list fits, always keeping the first and
// the last sample.
function decimate(samples) {
  let out = samples;
  while (out.length > MAX_SAMPLES) {
    const next = [];
    for (let i = 0; i < out.length; i += 2) next.push(out[i]);
    if (next[next.length - 1] !== out[out.length - 1]) next.push(out[out.length - 1]);
    if (next.length >= out.length) break;
    out = next;
  }
  return out;
}

// Clean a list of samples: keep valid samples in strictly going up time
// order, then apply the size cap.
function cleanSamples(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (let i = 0; i < raw.length; i += 1) {
    const sample = cleanSample(raw[i]);
    if (!sample) continue;
    if (out.length > 0 && sample.t <= out[out.length - 1].t) continue;
    out.push(sample);
  }
  return decimate(out);
}

// ---------------------------------------------------------------- encode

// Value to fixed-point integer. -0 becomes 0.
function toInt(value) {
  return Math.round(value * 100) || 0;
}

function encodeSamples(samples) {
  if (samples.length === 0) return GHOST_PREFIX;
  const parts = [];
  for (let i = 0; i < samples.length; i += 1) {
    const s = samples[i];
    parts.push(
      toInt(s.t).toString(36) +
        '_' +
        toInt(s.x).toString(36) +
        '_' +
        toInt(s.z).toString(36) +
        '_' +
        toInt(s.angle).toString(36) +
        '_' +
        toInt(s.speed).toString(36),
    );
  }
  return GHOST_PREFIX + parts.join('~');
}

// Rounds to 2 decimals, drops bad samples, drops samples whose time is not
// after the previous kept time, applies the MAX_SAMPLES cap and returns the
// blob. Junk gives the empty run blob "g1~".
export function encodeGhost(samples) {
  return encodeSamples(cleanSamples(samples));
}

// ---------------------------------------------------------------- decode

// Canonical lowercase base36 integer: "0", or an optional "-" and digits
// with no leading zero.
const INT_PATTERN = /^(?:0|-?[1-9a-z][0-9a-z]*)$/;

// Returns the integer, or null when the text is not a canonical integer.
function decodeInt(text) {
  if (!INT_PATTERN.test(text)) return null;
  const negative = text.charAt(0) === '-';
  const digits = negative ? text.slice(1) : text;
  const value = parseInt(digits, 36);
  if (!Number.isSafeInteger(value)) return null;
  return negative ? -value : value;
}

// Decodes a blob string back to samples, or null when the blob is junk.
// Never throws. "g1~" gives an empty array.
export function decodeGhost(blob) {
  if (typeof blob !== 'string' || blob.length > MAX_BLOB_LENGTH) return null;
  if (blob.slice(0, GHOST_PREFIX.length) !== GHOST_PREFIX) return null;
  const body = blob.slice(GHOST_PREFIX.length);
  if (body === '') return [];
  const parts = body.split('~');
  if (parts.length > MAX_SAMPLES) return null;
  const samples = [];
  let lastT = -1;
  for (let i = 0; i < parts.length; i += 1) {
    const fields = parts[i].split('_');
    if (fields.length !== 5) return null;
    const ti = decodeInt(fields[0]);
    const xi = decodeInt(fields[1]);
    const zi = decodeInt(fields[2]);
    const ai = decodeInt(fields[3]);
    const vi = decodeInt(fields[4]);
    if (ti === null || xi === null || zi === null || ai === null || vi === null) return null;
    if (ti < 0 || ti > LIMIT_T || ti <= lastT) return null;
    if (Math.abs(xi) > LIMIT_COORD || Math.abs(zi) > LIMIT_COORD) return null;
    if (Math.abs(ai) > LIMIT_ANGLE) return null;
    if (vi < 0 || vi > LIMIT_SPEED) return null;
    lastT = ti;
    samples.push({
      t: ti / 100,
      x: xi / 100,
      z: zi / 100,
      angle: ai / 100,
      speed: vi / 100,
    });
  }
  return samples;
}

// ---------------------------------------------------------------- recorder

// Records a run and makes a compact blob from it.
// Returns { sample, finish }.
export function createRecorder() {
  let samples = [];
  let blob = null;
  return {
    sample(input) {
      if (blob !== null) return false;
      const sample = cleanSample(input);
      if (!sample) return false;
      if (samples.length > 0 && sample.t <= samples[samples.length - 1].t) return false;
      samples.push(sample);
      return true;
    },
    finish() {
      if (blob === null) {
        blob = encodeSamples(decimate(samples));
        samples = [];
      }
      return blob;
    },
  };
}

// ---------------------------------------------------------------- player

// Plays a ghost back. blob is a blob string or an array of samples. Junk
// gives an empty player: duration 0 and at() returns zeros.
// Returns { duration, at }.
export function createPlayer(blob) {
  let samples;
  if (typeof blob === 'string') samples = decodeGhost(blob) || [];
  else samples = cleanSamples(blob);

  const count = samples.length;
  const duration = count > 0 ? samples[count - 1].t : 0;
  const ts = [];
  const xs = [];
  const zs = [];
  const angles = [];
  const speeds = [];
  for (let i = 0; i < count; i += 1) {
    ts.push(samples[i].t);
    xs.push(samples[i].x);
    zs.push(samples[i].z);
    angles.push(samples[i].angle);
    speeds.push(samples[i].speed);
  }

  function pose(index) {
    return { x: xs[index], z: zs[index], angle: wrapAngle(angles[index]), speed: speeds[index] };
  }

  function at(t) {
    if (count === 0) return { x: 0, z: 0, angle: 0, speed: 0 };
    const time = isNum(t) ? t : 0;
    if (time <= ts[0]) return pose(0);
    if (time >= ts[count - 1]) return pose(count - 1);
    // Find the last sample at or before time. Here ts[0] < time < ts[last].
    let lo = 0;
    let hi = count - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (ts[mid] <= time) lo = mid;
      else hi = mid;
    }
    const span = ts[hi] - ts[lo];
    const u = span > 0 ? (time - ts[lo]) / span : 0;
    const turn = wrapAngle(angles[hi] - angles[lo]);
    return {
      x: xs[lo] + (xs[hi] - xs[lo]) * u,
      z: zs[lo] + (zs[hi] - zs[lo]) * u,
      angle: wrapAngle(angles[lo] + turn * u),
      speed: speeds[lo] + (speeds[hi] - speeds[lo]) * u,
    };
  }

  return { duration, at };
}
