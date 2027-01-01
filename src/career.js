// CAREER LADDER AND FIVE ERAS
// Pure career data and helpers for SLIDE CITY. No DOM, no three.js, no imports.
//
// CAREER: eight events in order. Each event:
//   { id, name, track, mode, carClass, era, starTargets, next }
//   id           unique lowercase slug
//   name         display name
//   track        track id, one of TRACKS
//   mode         game mode, one of MODES
//   carClass     car class for the event, one of CAR_CLASSES
//   era          id of the era that unlocks the track, one of ERAS
//   starTargets  [one, two, three] score targets for 1, 2 and 3 stars,
//                whole numbers going up
//   next         id of the next event this event unlocks, null on the last
//
// ERAS: five eras from the 1980s to today. Each era:
//   { id, name, decade, starsNeeded, unlocks: { track, carClass, paintTier } }
//   starsNeeded  career stars needed to unlock the era
//   unlocks      one track (from TRACKS), one car class (from CAR_CLASSES)
//                and one paint tier (from PAINT_TIERS)
// The era ids, names and decades match the ERA data in fans.js. Rookie is
// the starting car class and belongs to no era; the five eras unlock the
// other five classes in price order.
//
// Unlock rules:
//   Era      unlocked when totalStars >= starsNeeded.
//   Event 1  unlocked when its era is unlocked.
//   Event i  unlocked when event i-1 is unlocked, event i-1 has at least
//            1 star, and the era of event i is unlocked.
//   Only unlocked events earn stars. A result for a locked event is ignored.
//
// eventById(id) -> event or null
//   Looks up one career event by id. The id ignores case and outer spaces.
//   Unknown or bad ids return null. The event object is frozen.
//
// starsFor(score, event) -> 0, 1, 2 or 3
//   event is a CAREER event or an event id (same lookup as eventById).
//   score is the player's best score for the event. A score at or above a
//   target earns that star. A score that is not a finite number, a negative
//   score or an unknown event gives 0 stars.
//
// careerProgress(results) -> summary
//   results maps event ids to the player's best score: a number, or an
//   object { score }. Unknown ids, junk values and results for locked events
//   count as 0. The input is never changed.
//   Returns:
//     events          eight entries in career order, one per event:
//                     { id, name, track, mode, carClass, era, starTargets,
//                       next, unlocked, score, stars }
//     starsByEvent    { "<eventId>": stars } for all eight events
//     totalStars      sum of stars of the unlocked events
//     maxStars        the most stars the career can give (24)
//     unlockedEvents  ids of the unlocked events, in career order
//     nextEvent       id of the first unlocked event with 0 stars, or null
//     currentEra      the highest unlocked ERA entry (always at least ERAS[0])
//     unlockedEras    ids of the unlocked eras, in era order
//     nextEra         the next locked ERA entry, or null at the top era
//     starsToNextEra  stars still needed for nextEra, 0 at the top era

// ---------------------------------------------------------------- helpers

function freeze(value) {
  if (value !== null && typeof value === 'object' && !Object.isFrozen(value)) {
    for (const key of Object.keys(value)) freeze(value[key]);
    Object.freeze(value);
  }
  return value;
}

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function makeEvent(id, name, track, mode, carClass, era, starTargets, next) {
  return freeze({
    id,
    name,
    track,
    mode,
    carClass,
    era,
    starTargets: starTargets.slice(),
    next,
  });
}

function makeEra(id, name, decade, starsNeeded, track, carClass, paintTier) {
  return freeze({
    id,
    name,
    decade,
    starsNeeded,
    unlocks: { track, carClass, paintTier },
  });
}

// ---------------------------------------------------------------- constants

// The six car classes, cheapest first. Same order as the car roster.
export const CAR_CLASSES = freeze(['rookie', 'street', 'sport', 'muscle', 'drift', 'pro']);

// The eight game modes that can hold a best score. Same names as the save.
export const MODES = freeze([
  'free',
  'timeAttack',
  'checkpointRush',
  'elimination',
  'knockout',
  'rush',
  'trafficRun',
  'tandem',
]);

// Tracks used by the career, with display names. Ids match the track files.
export const TRACKS = freeze({
  city: 'City',
  dock: 'Dock',
  coast: 'Coast',
  canyon: 'Canyon',
  neondistrict: 'Neon District',
});

// Paint tiers, cheapest first. The first four match the paint finishes;
// custom is the creator tier of the last era.
export const PAINT_TIERS = freeze(['gloss', 'matte', 'metallic', 'pearl', 'custom']);

// ---------------------------------------------------------------- data

// Eight career events in order. Each has a score target for 1, 2 and 3 stars.
export const CAREER = freeze([
  makeEvent('first-roll', 'FIRST ROLL', 'city', 'timeAttack', 'rookie', 'og-eighties', [3000, 6000, 10000], 'city-lights'),
  makeEvent('city-lights', 'CITY LIGHTS', 'city', 'free', 'street', 'og-eighties', [4000, 8000, 13000], 'dock-run'),
  makeEvent('dock-run', 'DOCK RUN', 'dock', 'checkpointRush', 'street', 'street-nineties', [5000, 10000, 16000], 'dock-duel'),
  makeEvent('dock-duel', 'DOCK DUEL', 'dock', 'elimination', 'sport', 'street-nineties', [6000, 12000, 20000], 'coast-rush'),
  makeEvent('coast-rush', 'COAST RUSH', 'coast', 'rush', 'sport', 'tuner-2000s', [8000, 16000, 26000], 'coast-heat'),
  makeEvent('coast-heat', 'COAST HEAT', 'coast', 'trafficRun', 'muscle', 'tuner-2000s', [10000, 20000, 32000], 'canyon-tandem'),
  makeEvent('canyon-tandem', 'CANYON TANDEM', 'canyon', 'tandem', 'drift', 'pro-2010s', [12000, 24000, 40000], 'neon-finale'),
  makeEvent('neon-finale', 'NEON FINALE', 'neondistrict', 'knockout', 'pro', 'now-2020s', [15000, 30000, 50000], null),
]);

// The most stars the whole career can give: 8 events times 3 stars.
export const MAX_STARS = CAREER.length * 3;

// Five eras from the 1980s to today, gated behind career stars.
export const ERAS = freeze([
  makeEra('og-eighties', 'OG Lot', '1980s', 0, 'city', 'street', 'gloss'),
  makeEra('street-nineties', 'Street Heat', '1990s', 4, 'dock', 'sport', 'matte'),
  makeEra('tuner-2000s', 'Tuner Boom', '2000s', 9, 'coast', 'muscle', 'metallic'),
  makeEra('pro-2010s', 'Pro Grid', '2010s', 15, 'canyon', 'drift', 'pearl'),
  makeEra('now-2020s', 'Today Lot', '2020s', 20, 'neondistrict', 'pro', 'custom'),
]);

// ---------------------------------------------------------------- helpers

function eraById(id) {
  for (const era of ERAS) {
    if (era.id === id) return era;
  }
  return null;
}

// Find a career event from an event object or an event id.
function resolveEvent(event) {
  if (typeof event === 'string') return eventById(event);
  if (isPlainObject(event) && typeof event.id === 'string') return eventById(event.id);
  return null;
}

// A best score from a number or a { score } result object. Junk counts as 0.
function cleanScore(value) {
  let raw = value;
  if (isPlainObject(value)) raw = value.score;
  if (typeof raw !== 'number' || !Number.isFinite(raw) || raw <= 0) return 0;
  return raw;
}

// ---------------------------------------------------------------- exports

// Look up one career event by id. The id ignores case and outer spaces.
export function eventById(id) {
  if (typeof id !== 'string') return null;
  const key = id.trim().toLowerCase();
  if (key === '') return null;
  for (const event of CAREER) {
    if (event.id === key) return event;
  }
  return null;
}

// Stars for one score on one career event: 0, 1, 2 or 3.
export function starsFor(score, event) {
  const item = resolveEvent(event);
  if (!item) return 0;
  if (typeof score !== 'number' || !Number.isFinite(score) || score <= 0) return 0;
  let stars = 0;
  for (const target of item.starTargets) {
    if (score >= target) stars += 1;
  }
  return stars;
}

// Stars per event, total stars, unlocked events and the current era.
export function careerProgress(results) {
  const source = isPlainObject(results) ? results : {};
  const events = [];
  const starsByEvent = {};
  const unlockedEvents = [];
  let totalStars = 0;
  let previous = null;

  for (let index = 0; index < CAREER.length; index += 1) {
    const event = CAREER[index];
    const era = eraById(event.era);
    const eraOpen = totalStars >= (era ? era.starsNeeded : 0);
    const chainOpen = index === 0 || (previous.unlocked && previous.stars >= 1);
    const unlocked = eraOpen && chainOpen;
    let score = 0;
    if (unlocked && Object.prototype.hasOwnProperty.call(source, event.id)) {
      score = cleanScore(source[event.id]);
    }
    const stars = unlocked ? starsFor(score, event) : 0;
    const entry = {
      id: event.id,
      name: event.name,
      track: event.track,
      mode: event.mode,
      carClass: event.carClass,
      era: event.era,
      starTargets: event.starTargets,
      next: event.next,
      unlocked,
      score,
      stars,
    };
    events.push(entry);
    starsByEvent[event.id] = stars;
    if (unlocked) unlockedEvents.push(event.id);
    totalStars += stars;
    previous = entry;
  }

  const unlockedEras = [];
  let currentEra = ERAS[0];
  for (const era of ERAS) {
    if (totalStars >= era.starsNeeded) {
      unlockedEras.push(era.id);
      currentEra = era;
    }
  }
  let nextEra = null;
  for (const era of ERAS) {
    if (totalStars < era.starsNeeded) {
      nextEra = era;
      break;
    }
  }
  const nextEventEntry = events.find((item) => item.unlocked && item.stars === 0) || null;
  const nextEvent = nextEventEntry ? nextEventEntry.id : null;
  return {
    events,
    starsByEvent,
    totalStars,
    maxStars: MAX_STARS,
    unlockedEvents,
    nextEvent,
    currentEra,
    unlockedEras,
    nextEra,
    starsToNextEra: nextEra ? nextEra.starsNeeded - totalStars : 0,
  };
}

