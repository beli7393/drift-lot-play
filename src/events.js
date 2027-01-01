// EVENT CARDS
// Pure rotating event cards for SLIDE CITY. No DOM, no three.js.
//
// Each event:
//   { id, name, rule, flags, class, reward, flavour, needsWork }
//   id        unique slug: lowercase words joined by single dashes
//   name      short display name
//   rule      one sentence: what the player must do and under which rule
//   flags     all eight modifier flags, each true or false:
//               rain, night, traffic, noNitro, tightCones, reverseGrid,
//               tandemOnly, oneClass
//             rain         wet track surface and rain look
//             night        night track look
//             traffic      traffic on track (traffic rush, traffic run)
//             noNitro      nitro switched off
//             tightCones   tight cone gates on track (needs a cone system)
//             reverseGrid  reverse starting order (needs a grid system)
//             tandemOnly   tandem battle only: lead, then follow
//             oneClass     only cars of this event's class may enter
//   class     the car class the card uses, one of CAR_CLASSES
//             (rookie, street, sport, muscle, drift, pro). It is the
//             featured class for the card and its rivals. When oneClass is
//             true, it is also the only class that may enter.
//   reward    credit reward for the event: a whole number from REWARD_MIN
//             to REWARD_MAX
//   flavour   two short flavour lines
//   needsWork true when the event uses tightCones or reverseGrid, because
//             those two flags need new systems. Every other flag can be
//             built from systems the game already has.
//
// EVENTS holds 12 frozen events. Three of them need work (needsWork: true)
// and nine can be built now. All eight flags are used at least once.
//
// eventForDay(dayNumber) -> event or null
//   Card 1 (EVENTS[0]) on day 1, card 2 on day 2, and so on. After the last
//   card the cycle starts again: day 13 is card 1, day 24 is card 12. Day
//   numbers below 1 wrap backwards (day 0 is card 12). A fractional day
//   rounds down. Bad input (not a finite number) returns null. Cards that
//   need work are still returned; check event.needsWork to hide or disable
//   them.
//
// validateEvent(event) -> { valid, errors }
//   valid is true when errors is empty. errors lists every problem found:
//   - event must be an object with the event fields
//   - id must be a lowercase slug (a-z, 0-9, single dashes)
//   - name and rule must be non-empty strings
//   - flags must hold all eight known flags as true or false; unknown flag
//     names are rejected
//   - class must be one of CAR_CLASSES
//   - reward must be a whole number from REWARD_MIN to REWARD_MAX
//   - flavour must be exactly two non-empty strings
//   - needsWork must be true exactly when tightCones or reverseGrid is true
//
// eventSummary(event) -> one short HUD string
//   "<NAME> | <active flags> | <class> class | <reward> cr", with
//   " | needs work" at the end when the event needs work. Active flags use
//   their labels from FLAG_LABELS in FLAGS order, e.g. "rain, night". With
//   no active flags the second part is "no modifiers". Bad input returns "".

// Car classes an event can use. Same six classes as the car roster.
export const CAR_CLASSES = Object.freeze(['rookie', 'street', 'sport', 'muscle', 'drift', 'pro']);

// The eight modifier flags, in the order used by eventSummary.
export const FLAGS = Object.freeze([
  'rain',
  'night',
  'traffic',
  'noNitro',
  'tightCones',
  'reverseGrid',
  'tandemOnly',
  'oneClass',
]);

// Short lowercase labels for each flag, for the HUD.
export const FLAG_LABELS = Object.freeze({
  rain: 'rain',
  night: 'night',
  traffic: 'traffic',
  noNitro: 'no nitro',
  tightCones: 'tight cones',
  reverseGrid: 'reverse grid',
  tandemOnly: 'tandem only',
  oneClass: 'one class',
});

// Flags the game cannot run yet. An event with either flag set needs work.
export const NEEDS_WORK_FLAGS = Object.freeze(['tightCones', 'reverseGrid']);

// Credit reward bounds for one event card.
export const REWARD_MIN = 150;
export const REWARD_MAX = 1000;

// ---------------------------------------------------------------- helpers

function isNum(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

// Turn a list of active flag names into a frozen object with all eight flags.
function makeFlags(active) {
  for (let i = 0; i < active.length; i += 1) {
    if (FLAGS.indexOf(active[i]) === -1) throw new Error('Unknown event flag: ' + active[i]);
  }
  const flags = {};
  for (let i = 0; i < FLAGS.length; i += 1) {
    flags[FLAGS[i]] = active.indexOf(FLAGS[i]) !== -1;
  }
  return Object.freeze(flags);
}

// Build one frozen event. needsWork comes from the two unsupported flags.
function makeEvent(id, name, rule, activeFlags, carClass, reward, flavour) {
  const flags = makeFlags(activeFlags);
  let needsWork = false;
  for (let i = 0; i < NEEDS_WORK_FLAGS.length; i += 1) {
    if (flags[NEEDS_WORK_FLAGS[i]]) needsWork = true;
  }
  return Object.freeze({
    id,
    name,
    rule,
    flags,
    class: carClass,
    reward,
    flavour: Object.freeze(flavour.slice()),
    needsWork,
  });
}

// ---------------------------------------------------------------- events

// 12 event cards in rotation order: EVENTS[0] is day 1.
export const EVENTS = Object.freeze([
  makeEvent(
    'rain-dance',
    'RAIN DANCE',
    'Set your best drift score in a wet run.',
    ['rain'],
    'street',
    300,
    ['The lot is slick and the wipers are slow.', 'Smooth hands beat big power today.'],
  ),
  makeEvent(
    'midnight-lot',
    'MIDNIGHT LOT',
    'Run the lot after dark in a rookie car.',
    ['night', 'oneClass'],
    'rookie',
    250,
    ['The floodlights hum over an empty lot.', 'Small car, long shadows, no traffic.'],
  ),
  makeEvent(
    'rush-hour-hero',
    'RUSH HOUR HERO',
    'Score close passes in heavy traffic.',
    ['traffic'],
    'street',
    400,
    ['Bumpers close, tempers short.', 'The gaps are there if you are brave.'],
  ),
  makeEvent(
    'quiet-knockout',
    'QUIET KNOCKOUT',
    'Win a sport-class knockout race with nitro off.',
    ['noNitro', 'oneClass'],
    'sport',
    500,
    ['No boost, no excuses.', 'Eight cars, one line, zero help.'],
  ),
  makeEvent(
    'neon-drizzle',
    'NEON DRIZZLE',
    'Hold one long drift on a wet, neon-lit night in a drift car.',
    ['rain', 'night', 'oneClass'],
    'drift',
    450,
    ['Wet tarmac, neon stripes, zero grip.', 'The city looks better through a side window.'],
  ),
  makeEvent(
    'twin-slide',
    'TWIN SLIDE',
    'Win a tandem battle: lead first, then follow in the box.',
    ['tandemOnly'],
    'drift',
    550,
    ['Two runs, one box, no room to hide.', 'Stay glued to the door and match the angle.'],
  ),
  makeEvent(
    'mirror-run',
    'MIRROR RUN',
    'Win a night tandem battle in a street car.',
    ['night', 'tandemOnly', 'oneClass'],
    'street',
    600,
    ['Follow the tail lights and hold your nerve.', 'The box is small when the shadows are long.'],
  ),
  makeEvent(
    'wet-rush',
    'WET RUSH',
    'Dodge slow traffic in the rain in a muscle car, with nitro off.',
    ['rain', 'traffic', 'noNitro', 'oneClass'],
    'muscle',
    650,
    ['Too much power, too little feel.', 'Every stop is a long, slow slide.'],
  ),
  makeEvent(
    'cone-corridor',
    'CONE CORRIDOR',
    'Thread a tight cone gate without clipping a cone.',
    ['tightCones'],
    'rookie',
    350,
    ['Millimetres on both sides.', 'One clipped cone and the run is gone.'],
  ),
  makeEvent(
    'back-marker',
    'BACK MARKER',
    'Start from the back of a reverse grid and drive through the pack.',
    ['reverseGrid'],
    'muscle',
    700,
    ['The quickest cars line up at the rear.', 'Overtaking is the whole plan.'],
  ),
  makeEvent(
    'grid-lock',
    'GRID LOCK',
    'Win a pro-class knockout race from the back of a reverse grid.',
    ['reverseGrid', 'oneClass'],
    'pro',
    900,
    ['Fastest starts last. Good luck.', 'The grid is upside down on purpose.'],
  ),
  makeEvent(
    'night-shift',
    'NIGHT SHIFT',
    'Score close passes in night traffic in a sport car.',
    ['night', 'traffic', 'oneClass'],
    'sport',
    550,
    ['Headlights in every mirror.', 'Pick a lane and commit.'],
  ),
]);

// ---------------------------------------------------------------- picker

// The card for one day number: card 1 on day 1, then it cycles every 12 days.
export function eventForDay(dayNumber) {
  if (!isNum(dayNumber)) return null;
  const day = Math.floor(dayNumber);
  const count = EVENTS.length;
  const index = (((day - 1) % count) + count) % count;
  return EVENTS[index];
}

// ---------------------------------------------------------------- checks

// Check one event. Returns { valid, errors }; errors is a list of problems.
export function validateEvent(event) {
  const errors = [];
  if (!event || typeof event !== 'object' || Array.isArray(event)) {
    return { valid: false, errors: ['event: must be an object'] };
  }
  if (typeof event.id !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(event.id)) {
    errors.push('id: must be a lowercase slug like rain-dance');
  }
  if (typeof event.name !== 'string' || !event.name.trim()) {
    errors.push('name: must be a non-empty string');
  }
  if (typeof event.rule !== 'string' || !event.rule.trim()) {
    errors.push('rule: must be a non-empty string');
  }

  const flags = event.flags;
  let flagsOk = true;
  if (!flags || typeof flags !== 'object' || Array.isArray(flags)) {
    errors.push('flags: must be an object with the eight flags');
    flagsOk = false;
  } else {
    const keys = Object.keys(flags);
    for (let i = 0; i < keys.length; i += 1) {
      if (FLAGS.indexOf(keys[i]) === -1) {
        errors.push('flags: unknown flag "' + keys[i] + '"');
        flagsOk = false;
      }
    }
    for (let i = 0; i < FLAGS.length; i += 1) {
      const name = FLAGS[i];
      if (typeof flags[name] !== 'boolean') {
        errors.push('flags.' + name + ': must be true or false');
        flagsOk = false;
      }
    }
  }

  if (typeof event.class !== 'string' || CAR_CLASSES.indexOf(event.class) === -1) {
    errors.push('class: must be one of ' + CAR_CLASSES.join(', '));
  }
  if (!Number.isInteger(event.reward) || event.reward < REWARD_MIN || event.reward > REWARD_MAX) {
    errors.push('reward: must be a whole number from ' + REWARD_MIN + ' to ' + REWARD_MAX);
  }
  const flavourOk =
    Array.isArray(event.flavour) &&
    event.flavour.length === 2 &&
    typeof event.flavour[0] === 'string' &&
    event.flavour[0].trim() !== '' &&
    typeof event.flavour[1] === 'string' &&
    event.flavour[1].trim() !== '';
  if (!flavourOk) {
    errors.push('flavour: must be exactly two non-empty strings');
  }

  if (typeof event.needsWork !== 'boolean') {
    errors.push('needsWork: must be true or false');
  } else if (flagsOk) {
    let needsWork = false;
    for (let i = 0; i < NEEDS_WORK_FLAGS.length; i += 1) {
      if (flags[NEEDS_WORK_FLAGS[i]] === true) needsWork = true;
    }
    if (event.needsWork !== needsWork) {
      errors.push(
        needsWork
          ? 'needsWork: must be true when tightCones or reverseGrid is set'
          : 'needsWork: must be false when tightCones and reverseGrid are off',
      );
    }
  }

  return { valid: errors.length === 0, errors };
}

// ---------------------------------------------------------------- HUD text

// One short string for the HUD, e.g. "RAIN DANCE | rain | street class | 300 cr".
export function eventSummary(event) {
  if (!event || typeof event !== 'object' || Array.isArray(event)) return '';
  const name = typeof event.name === 'string' && event.name.trim() ? event.name.trim() : 'EVENT';
  const flags = event.flags && typeof event.flags === 'object' && !Array.isArray(event.flags) ? event.flags : null;
  const labels = [];
  let needsWork = event.needsWork === true;
  if (flags) {
    for (let i = 0; i < FLAGS.length; i += 1) {
      if (flags[FLAGS[i]] === true) labels.push(FLAG_LABELS[FLAGS[i]]);
    }
    for (let i = 0; i < NEEDS_WORK_FLAGS.length; i += 1) {
      if (flags[NEEDS_WORK_FLAGS[i]] === true) needsWork = true;
    }
  }
  const carClass = typeof event.class === 'string' && event.class.trim() ? event.class.trim().toLowerCase() : '';
  const reward = isNum(event.reward) ? event.reward + ' cr' : 'no reward';
  const parts = [
    name,
    labels.length ? labels.join(', ') : 'no modifiers',
    carClass ? carClass + ' class' : 'any class',
    reward,
  ];
  if (needsWork) parts.push('needs work');
  return parts.join(' | ');
}
