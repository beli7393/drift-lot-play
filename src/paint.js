// GARAGE LOOKS: PAINTS, RIMS, SPOILERS, KITS
// Pure garage look data and helpers for SLIDE CITY. No DOM, no three.js.
//
// PAINTS
//   Twelve original paint schemes. Each paint:
//     { id, name, colours: [primaryHex, secondaryHex], finish, price }
//   id        unique slug
//   name      original display name (no brand names)
//   colours   two hex colours, primary first, secondary second (#RRGGBB)
//   finish    one of FINISHES: 'gloss', 'matte', 'metallic', 'pearl'.
//             PAINTS is sorted by finish in that order, cheapest first, so
//             every matte paint costs more than every gloss paint, every
//             metallic paint more than every matte paint, and every pearl
//             paint more than every metallic paint.
//   price     credit price: a whole number from PAINT_PRICE_MIN to
//             PAINT_PRICE_MAX
//   Paints change the look only. They have no stat effect.
//
// RIMS, SPOILERS, KITS
//   Three rim styles, three spoiler styles and two body kits. Each item:
//     { id, name, price, effect: { weight, downforce } }
//   id        unique slug across every paint and look
//   name      display name
//   price     credit price: a whole number from LOOK_PRICE_MIN to
//             LOOK_PRICE_MAX
//   effect    small stat change as fractions: weight -0.01 means 1% lighter,
//             downforce +0.02 means 2% more downforce. Add these to a 0 to 1
//             stat sheet. Only weight and downforce are ever changed; power
//             and grip never change. Every single effect and every combined
//             total stays inside EFFECT_CAP (0.05 = 5%).
//   Rims change weight only (lighter wheels). Spoilers and kits add
//   downforce, and some add or remove a little weight.
//
// paintById(id) -> paint or null
//   Looks up one paint scheme by id. The id ignores case and outer spaces.
//   Unknown or bad ids return null. The paint object is frozen.
//
// buyLook(id, kind, credits, owned) -> {
//   bought, id, kind, item, price, cost, credits, owned, reason }
//   Tries to buy one look for the garage.
//   id       paint, rim, spoiler or kit id (same lookup as paintById)
//   kind     one of LOOK_KINDS: 'paint', 'rim', 'spoiler' or 'kit'
//   credits  credits on hand. Bad or negative credits count as 0.
//   owned    array of owned look ids. Look objects are accepted; the id is
//            read from .id. Junk entries are dropped and duplicates removed.
//            The input is not changed.
//   Returns:
//     bought   true only when this call bought the look
//     id       the look id when found, else the input when it is a string,
//              else null
//     kind     the kind when valid, else the input when it is a string,
//              else null
//     item     the look object, or null when the id or kind is unknown
//     price    the item price, or 0 when unknown
//     cost     credits charged by this call (the price when bought, else 0)
//     credits  credits after the call
//     owned    new array of owned ids, without duplicates
//     reason   'bought'  credits covered the price, the look is added
//              'owned'   the look was already owned, nothing is charged
//              'credits' not enough credits, nothing changes
//              'unknown' unknown id or kind, nothing changes
//
// lookStats(levels) -> { power, grip, weight, downforce }
//   levels maps kinds to equipped look ids: { paint, rim, spoiler, kit }.
//   Missing, empty, unknown or wrong-kind slots count as stock (no effect).
//   Paints have no effect. The total is the sum of the equipped rim,
//   spoiler and kit effects. power and grip are always 0. weight and
//   downforce are clamped to -EFFECT_CAP to +EFFECT_CAP and rounded to 4
//   decimals. The input is not changed.
//
// lookKey(carId, levels) -> stable save key string
//   One string for saving a car's looks:
//     "<carId>|<paint>|<rim>|<spoiler>|<kit>"
//   Each slot is the equipped look id, or "stock" when the slot is empty,
//   unknown or from the wrong kind. The key does not depend on the order of
//   the keys in levels, so the same car with the same looks always gives
//   the same key. carId ignores case and outer spaces; a missing or bad
//   carId counts as "car". The input is not changed.

// The four paint finishes, cheapest tier first.
export const FINISHES = Object.freeze(['gloss', 'matte', 'metallic', 'pearl']);

// The four look kinds, in the order used by lookKey.
export const LOOK_KINDS = Object.freeze(['paint', 'rim', 'spoiler', 'kit']);

// Largest stat effect a look can have, per stat: 0.05 = 5%.
export const EFFECT_CAP = 0.05;

// Credit price bounds for paints and for rims, spoilers and kits.
export const PAINT_PRICE_MIN = 500;
export const PAINT_PRICE_MAX = 2500;
export const LOOK_PRICE_MIN = 300;
export const LOOK_PRICE_MAX = 2500;

// ---------------------------------------------------------------- helpers

function isNum(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function round3(value) {
  return Math.round(value * 1000) / 1000;
}

function round4(value) {
  const rounded = Math.round(value * 10000) / 10000;
  return rounded === 0 ? 0 : rounded; // turn -0 into 0
}

function clampCap(value) {
  if (value > EFFECT_CAP) return EFFECT_CAP;
  if (value < -EFFECT_CAP) return -EFFECT_CAP;
  return value;
}

// Build one frozen paint scheme.
function makePaint(id, name, colours, finish, price) {
  return Object.freeze({
    id,
    name,
    colours: Object.freeze(colours.slice()),
    finish,
    price,
  });
}

// Build one frozen rim, spoiler or body kit.
function makeLook(id, name, price, weight, downforce) {
  return Object.freeze({
    id,
    name,
    price,
    effect: Object.freeze({
      weight: isNum(weight) ? weight : 0,
      downforce: isNum(downforce) ? downforce : 0,
    }),
  });
}

// ---------------------------------------------------------------- paints

// Twelve original paint schemes: gloss, matte, metallic, then pearl.
export const PAINTS = Object.freeze([
  // gloss
  makePaint('sunset-tide', 'Sunset Tide', ['#FF6B4A', '#2B3A67'], 'gloss', 600),
  makePaint('lime-punch', 'Lime Punch', ['#B8F23A', '#14213D'], 'gloss', 700),
  makePaint('cherry-glaze', 'Cherry Glaze', ['#D7263D', '#F5F1E3'], 'gloss', 800),
  // matte
  makePaint('dust-storm', 'Dust Storm', ['#C9A227', '#3B3A36'], 'matte', 850),
  makePaint('slate-fade', 'Slate Fade', ['#4A5568', '#1A202C'], 'matte', 950),
  makePaint('moss-tone', 'Moss Tone', ['#6B8F71', '#2F3E2E'], 'matte', 1000),
  // metallic
  makePaint('cobalt-frost', 'Cobalt Frost', ['#2F6FED', '#C9D6F5'], 'metallic', 1100),
  makePaint('copper-dusk', 'Copper Dusk', ['#B86B35', '#2A1B12'], 'metallic', 1250),
  makePaint('steel-aurora', 'Steel Aurora', ['#7E8FA3', '#1F6F78'], 'metallic', 1400),
  // pearl
  makePaint('pearl-bloom', 'Pearl Bloom', ['#F4E8F0', '#B58DB6'], 'pearl', 1800),
  makePaint('opaline-dream', 'Opaline Dream', ['#D9F0F5', '#7FC8D9'], 'pearl', 2100),
  makePaint('violet-haze', 'Violet Haze', ['#E6D9FF', '#6D4FC4'], 'pearl', 2400),
]);

// ---------------------------------------------------------------- rims

// Three rim styles. Rims make the car lighter: weight only.
export const RIMS = Object.freeze([
  makeLook('five-spoke', 'Five Spoke', 400, -0.01, 0),
  makeLook('deep-dish', 'Deep Dish', 700, -0.015, 0),
  makeLook('mesh-race', 'Mesh Race', 1100, -0.025, 0),
]);

// ---------------------------------------------------------------- spoilers

// Three spoiler styles. Spoilers add downforce, and the bigger ones add weight.
export const SPOILERS = Object.freeze([
  makeLook('lip', 'Lip', 500, 0, 0.015),
  makeLook('ducktail', 'Ducktail', 850, 0.005, 0.02),
  makeLook('big-wing', 'Big Wing', 1300, 0.01, 0.03),
]);

// ---------------------------------------------------------------- body kits

// Two body kits. Both add downforce; the aero kit is light, the wide body is heavier.
export const KITS = Object.freeze([
  makeLook('aero-kit', 'Aero Kit', 1400, -0.005, 0.015),
  makeLook('wide-body', 'Wide Body', 2200, 0.015, 0.02),
]);

// ---------------------------------------------------------------- lookups

// The list for one kind, or null for an unknown kind.
function listForKind(kind) {
  if (kind === 'paint') return PAINTS;
  if (kind === 'rim') return RIMS;
  if (kind === 'spoiler') return SPOILERS;
  if (kind === 'kit') return KITS;
  return null;
}

// One item of one kind by id. The id ignores case and outer spaces.
function lookInKind(kind, id) {
  const list = listForKind(kind);
  if (!list || typeof id !== 'string') return null;
  const key = id.trim().toLowerCase();
  if (!key) return null;
  for (let i = 0; i < list.length; i += 1) {
    if (list[i].id === key) return list[i];
  }
  return null;
}

// One item by id across every kind, or null.
function anyLookById(id) {
  for (let i = 0; i < LOOK_KINDS.length; i += 1) {
    const item = lookInKind(LOOK_KINDS[i], id);
    if (item) return item;
  }
  return null;
}

// One paint scheme by id, or null for an unknown or bad id.
export function paintById(id) {
  return lookInKind('paint', id);
}

// ---------------------------------------------------------------- buying

// Canonical id for one owned entry: known look ids are normalized, other
// strings are trimmed, junk returns null.
function ownedId(entry) {
  const raw =
    typeof entry === 'string'
      ? entry
      : entry && typeof entry === 'object' && typeof entry.id === 'string'
        ? entry.id
        : null;
  if (raw === null) return null;
  const known = anyLookById(raw);
  if (known) return known.id;
  const trimmed = raw.trim();
  return trimmed ? trimmed : null;
}

function normalizeOwned(owned) {
  const list = Array.isArray(owned) ? owned : [];
  const out = [];
  for (let i = 0; i < list.length; i += 1) {
    const id = ownedId(list[i]);
    if (id && out.indexOf(id) === -1) out.push(id);
  }
  return out;
}

// Try to buy one look (paint, rim, spoiler or kit) for the garage.
export function buyLook(id, kind, credits, owned) {
  const foundKind = typeof kind === 'string' ? kind.trim().toLowerCase() : '';
  const item = lookInKind(foundKind, id);
  const wallet = isNum(credits) && credits > 0 ? credits : 0;
  const held = normalizeOwned(owned);
  if (!item) {
    return {
      bought: false,
      id: typeof id === 'string' ? id : null,
      kind: typeof kind === 'string' ? kind : null,
      item: null,
      price: 0,
      cost: 0,
      credits: wallet,
      owned: held,
      reason: 'unknown',
    };
  }
  if (held.indexOf(item.id) !== -1) {
    return {
      bought: false,
      id: item.id,
      kind: foundKind,
      item,
      price: item.price,
      cost: 0,
      credits: wallet,
      owned: held,
      reason: 'owned',
    };
  }
  if (wallet < item.price) {
    return {
      bought: false,
      id: item.id,
      kind: foundKind,
      item,
      price: item.price,
      cost: 0,
      credits: wallet,
      owned: held,
      reason: 'credits',
    };
  }
  return {
    bought: true,
    id: item.id,
    kind: foundKind,
    item,
    price: item.price,
    cost: item.price,
    credits: round3(wallet - item.price),
    owned: held.concat(item.id),
    reason: 'bought',
  };
}

// ---------------------------------------------------------------- stats

// Combined stat effect of the equipped looks. Paints have no effect.
export function lookStats(levels) {
  const chosen = levels && typeof levels === 'object' && !Array.isArray(levels) ? levels : {};
  let weight = 0;
  let downforce = 0;
  for (let i = 0; i < LOOK_KINDS.length; i += 1) {
    const kind = LOOK_KINDS[i];
    if (kind === 'paint') continue;
    const item = lookInKind(kind, chosen[kind]);
    if (!item) continue;
    weight += item.effect.weight;
    downforce += item.effect.downforce;
  }
  return {
    power: 0,
    grip: 0,
    weight: round4(clampCap(weight)),
    downforce: round4(clampCap(downforce)),
  };
}

// ---------------------------------------------------------------- save key

// Stable save key for one car's looks: "<carId>|<paint>|<rim>|<spoiler>|<kit>".
export function lookKey(carId, levels) {
  const car = typeof carId === 'string' && carId.trim() ? carId.trim().toLowerCase() : 'car';
  const chosen = levels && typeof levels === 'object' && !Array.isArray(levels) ? levels : {};
  const slots = [];
  for (let i = 0; i < LOOK_KINDS.length; i += 1) {
    const item = lookInKind(LOOK_KINDS[i], chosen[LOOK_KINDS[i]]);
    slots.push(item ? item.id : 'stock');
  }
  return car + '|' + slots.join('|');
}
