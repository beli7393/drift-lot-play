// PARTS AND DAMAGE
// Pure parts, upgrade and impact damage rules for SLIDE CITY. No DOM, no three.js.
//
// PARTS
//   Seven parts: engine, turbo, tyres, suspension, weight, brakes, spoiler.
//   Every part has three upgrade levels (level 0 is stock, levels 1 to 3 are
//   bought). PARTS[key].costs[i] is the credit price to go from level i to
//   level i + 1. PARTS[key].deltas[i] is the stat change for that step, for
//   power, grip, drift and stability. Each stat is a 0 to 1 number.
//
// buyPart(level, credits, part) -> { bought, level, credits, cost, reason }
//   part is a PARTS key or a part object from PARTS.
//   bought   true when the next level was bought
//   level    level after the call (0 to 3)
//   credits  credits after the call
//   cost     price of the next level, or 0 at max level or for an unknown part
//   reason   'bought', 'credits' (not enough), 'max' (level 3), 'unknown' (bad part)
//   A level outside 0 to 3 is clamped and rounded down. Bad or negative credits
//   count as 0. The inputs are not changed.
//
// applyParts(base, levels) -> { power, grip, drift, stability }
//   base is { power, grip, drift, stability } with values 0 to 1 (missing or
//   bad values count as 0). levels maps part keys to levels 0 to 3 (missing or
//   bad levels count as 0). Each bought level adds its stat delta. Every total
//   is clamped to 0 to 1 and rounded to 3 decimals. The inputs are not changed.
//
// detachFromImpact(impactN, partName) -> true or false
//   true when impactN is a finite number strictly above DETACH_IMPACT_N
//   (7500 N). Every part uses the same threshold. The part name is accepted so
//   the caller names the part that detaches.
//
// applyDetached(stats, detached, dt) -> {
//   power, grip, drift, stability, downforce, centerOfMass, active, culled }
//   stats: { power, grip, drift, stability, downforce, centerOfMass }. Missing
//     or bad values use the defaults: power 0, grip 1, drift 0, stability 0,
//     downforce 1, centerOfMass 0.5. centerOfMass is the 0 to 1 share of the
//     wheelbase measured from the front axle.
//   detached: one part name, or an array of names or { name, time } records.
//     time is seconds since the part detached (default 0). Names ignore case,
//     spaces and dashes: 'rearWing', 'rear wing' and 'wing' all mean the rear
//     wing. The name 'spoiler' means the spoiler.
//   dt: seconds since the last call (default 0; negative or bad counts as 0).
//   Effects of every part in the list:
//     spoiler   grip * (1 - SPOILER_GRIP_LOSS), downforce * (1 - SPOILER_DOWNFORCE_LOSS)
//     rearWing  centerOfMass + REAR_WING_COM_SHIFT (back 4% of the wheelbase)
//     other names detach with no stat change. An effect applies once per part.
//   A detached part stays active for DETACH_SECONDS (3 s) after detach. When a
//   record crosses 3 s it is reported in culled once and left out of active.
//   A part in the input list is still off the car. Keep a culled part in the
//   list for its stat loss to stay; drop it from the list to repair.
//   active: [{ name, time }] records under 3 s, with time updated.
//   culled: names that reached 3 s on this call.
//   Stats are clamped to 0 to 1 and rounded to 3 decimals. Inputs are not changed.

// ---------------------------------------------------------------- constants

// Top upgrade level for every part. Level 0 is the stock part.
export const MAX_LEVEL = 3;

// Impact force in newtons above which a part detaches. 7500 N itself does not detach.
export const DETACH_IMPACT_N = 7500;

// Seconds a detached part stays active before it is culled.
export const DETACH_SECONDS = 3;

// Share of grip lost when the spoiler detaches (0.12 = 12%).
export const SPOILER_GRIP_LOSS = 0.12;

// Share of downforce lost when the spoiler detaches (0.15 = 15%).
export const SPOILER_DOWNFORCE_LOSS = 0.15;

// Centre of mass shift to the rear when the rear wing detaches (0.04 = 4% of the wheelbase).
export const REAR_WING_COM_SHIFT = 0.04;

// ---------------------------------------------------------------- helpers

function isNum(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function round3(value) {
  return Math.round(value * 1000) / 1000;
}

function clamp01(value) {
  if (!isNum(value)) return 0;
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

function clampLevel(level) {
  if (!isNum(level)) return 0;
  const whole = Math.floor(level);
  if (whole < 0) return 0;
  if (whole > MAX_LEVEL) return MAX_LEVEL;
  return whole;
}

// Build one frozen part: three levels, one cost and one stat delta per level.
function makePart(label, costs, delta) {
  const step = Object.freeze({
    power: isNum(delta.power) ? delta.power : 0,
    grip: isNum(delta.grip) ? delta.grip : 0,
    drift: isNum(delta.drift) ? delta.drift : 0,
    stability: isNum(delta.stability) ? delta.stability : 0,
  });
  return Object.freeze({
    label,
    costs: Object.freeze(costs.slice()),
    deltas: Object.freeze([step, step, step]),
  });
}

// A PARTS key or a part object from PARTS, or null for anything else.
function resolvePart(part) {
  if (typeof part === 'string') {
    return Object.prototype.hasOwnProperty.call(PARTS, part) ? PARTS[part] : null;
  }
  if (part && typeof part === 'object' && Array.isArray(part.costs) && Array.isArray(part.deltas)) {
    return part;
  }
  return null;
}

// Canonical part name for damage: 'spoiler', 'rearWing', or a plain lowercase
// name for any other part. Null for a missing or empty name.
function partKey(name) {
  if (typeof name !== 'string') return null;
  const key = name.trim().toLowerCase().replace(/[\s_-]+/g, '');
  if (!key) return null;
  if (key === 'rearwing' || key === 'wing') return 'rearWing';
  return key;
}

// ---------------------------------------------------------------- parts

// The seven upgrade parts. costs[i] is the price for level i + 1; deltas[i] is
// the stat change for level i + 1. Every part adds the same delta per level.
export const PARTS = Object.freeze({
  engine: makePart('Engine', [300, 650, 1100], { power: 0.04, grip: 0, drift: 0.01, stability: 0 }),
  turbo: makePart('Turbo', [400, 800, 1300], { power: 0.05, grip: 0, drift: 0.01, stability: -0.01 }),
  tyres: makePart('Tyres', [250, 550, 950], { power: 0, grip: 0.04, drift: 0.02, stability: 0.01 }),
  suspension: makePart('Suspension', [300, 600, 1000], { power: 0, grip: 0.03, drift: 0.01, stability: 0.03 }),
  weight: makePart('Weight', [350, 700, 1150], { power: 0.01, grip: 0.02, drift: 0.02, stability: 0.01 }),
  brakes: makePart('Brakes', [200, 450, 800], { power: 0, grip: 0.02, drift: 0.01, stability: 0.03 }),
  spoiler: makePart('Spoiler', [250, 500, 900], { power: 0, grip: 0.03, drift: -0.02, stability: 0.03 }),
});

// ---------------------------------------------------------------- buying

// Buy the next level of one part with the credits on hand.
export function buyPart(level, credits, part) {
  const currentLevel = clampLevel(level);
  const wallet = isNum(credits) && credits > 0 ? credits : 0;
  const entry = resolvePart(part);
  if (!entry) {
    return { bought: false, level: currentLevel, credits: wallet, cost: 0, reason: 'unknown' };
  }
  if (currentLevel >= MAX_LEVEL) {
    return { bought: false, level: MAX_LEVEL, credits: wallet, cost: 0, reason: 'max' };
  }
  const cost = isNum(entry.costs[currentLevel]) ? entry.costs[currentLevel] : 0;
  if (wallet < cost) {
    return { bought: false, level: currentLevel, credits: wallet, cost, reason: 'credits' };
  }
  return {
    bought: true,
    level: currentLevel + 1,
    credits: round3(wallet - cost),
    cost,
    reason: 'bought',
  };
}

// ---------------------------------------------------------------- stats

// Add the stat deltas of every bought part level to a base stat sheet.
export function applyParts(base, levels) {
  const data = base !== null && typeof base === 'object' ? base : null;
  let power = data ? clamp01(data.power) : 0;
  let grip = data ? clamp01(data.grip) : 0;
  let drift = data ? clamp01(data.drift) : 0;
  let stability = data ? clamp01(data.stability) : 0;
  const tuned = levels !== null && typeof levels === 'object' ? levels : null;
  const keys = Object.keys(PARTS);
  for (let k = 0; k < keys.length; k += 1) {
    const part = PARTS[keys[k]];
    const level = clampLevel(tuned ? tuned[keys[k]] : 0);
    for (let i = 0; i < level; i += 1) {
      const delta = part.deltas[i];
      if (!delta) continue;
      power += isNum(delta.power) ? delta.power : 0;
      grip += isNum(delta.grip) ? delta.grip : 0;
      drift += isNum(delta.drift) ? delta.drift : 0;
      stability += isNum(delta.stability) ? delta.stability : 0;
    }
  }
  return {
    power: round3(clamp01(power)),
    grip: round3(clamp01(grip)),
    drift: round3(clamp01(drift)),
    stability: round3(clamp01(stability)),
  };
}

// ---------------------------------------------------------------- damage

// True when an impact is strictly above 7500 N, so the named part detaches.
export function detachFromImpact(impactN, partName) {
  return isNum(impactN) && impactN > DETACH_IMPACT_N;
}

// Apply the effects of detached parts to a stat sheet and advance their timers.
export function applyDetached(stats, detached, dt) {
  const data = stats !== null && typeof stats === 'object' ? stats : null;
  const power = data ? clamp01(data.power) : 0;
  let grip = data ? (isNum(data.grip) ? clamp01(data.grip) : 1) : 1;
  const drift = data ? clamp01(data.drift) : 0;
  const stability = data ? clamp01(data.stability) : 0;
  let downforce = data ? (isNum(data.downforce) ? clamp01(data.downforce) : 1) : 1;
  let centerOfMass = data ? (isNum(data.centerOfMass) ? clamp01(data.centerOfMass) : 0.5) : 0.5;

  const list = typeof detached === 'string' ? [detached] : Array.isArray(detached) ? detached : [];
  const step = isNum(dt) && dt > 0 ? dt : 0;
  const active = [];
  const culled = [];
  let sawSpoiler = false;
  let sawRearWing = false;

  for (let i = 0; i < list.length; i += 1) {
    const item = list[i];
    const rawName = typeof item === 'string' ? item : item && typeof item === 'object' ? item.name : null;
    const name = partKey(rawName);
    if (!name) continue;
    if (name === 'spoiler') sawSpoiler = true;
    else if (name === 'rearWing') sawRearWing = true;
    const rawTime = item && typeof item === 'object' ? item.time : 0;
    const before = isNum(rawTime) && rawTime > 0 ? rawTime : 0;
    const after = before + step;
    if (after < DETACH_SECONDS) {
      active.push({ name, time: round3(after) });
    } else if (before < DETACH_SECONDS) {
      if (culled.indexOf(name) === -1) culled.push(name);
    }
  }

  if (sawSpoiler) {
    grip *= 1 - SPOILER_GRIP_LOSS;
    downforce *= 1 - SPOILER_DOWNFORCE_LOSS;
  }
  if (sawRearWing) {
    centerOfMass += REAR_WING_COM_SHIFT;
  }

  return {
    power: round3(clamp01(power)),
    grip: round3(clamp01(grip)),
    drift: round3(clamp01(drift)),
    stability: round3(clamp01(stability)),
    downforce: round3(clamp01(downforce)),
    centerOfMass: round3(clamp01(centerOfMass)),
    active,
    culled,
  };
}
