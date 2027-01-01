// CAR ROSTER
// Pure car roster for SLIDE CITY. No DOM, no three.js.
//
// CLASSES
//   Six classes in price order: rookie, street, sport, muscle, drift, pro.
//   Every car in a later class costs more credits than every car in an
//   earlier class.
//
// CARS
//   Frozen array of 16 frozen cars, in price order. Each car:
//     { id, name, class, price, stats: { power, grip, drift, stability, weight } }
//   id     unique lowercase key, used by saves and lookups
//   name   unique display name. The 10 cars from the v248 game roster keep
//          their in-game names and ids. The other 6 cars are new.
//   class  one of CLASSES
//   price  credit price of the car (0 for the free starter car)
//   stats  power, grip, drift, stability and weight, each a 0 to 1 number.
//          Weight 1 is the heaviest. Class profiles:
//            rookie  low power, cheap, easy to learn
//            street  balanced, mid grip and stability
//            sport   high grip and stability, low drift, light
//            muscle  high power, heavy, lowest grip, loose stability
//            drift   highest drift, low grip, loose stability
//            pro     highest power, grip and stability
//
// carById(id) -> car or null
//   Looks up one car by id. The id ignores case and outer spaces. Unknown
//   or bad ids return null. The car object is frozen.
//
// carsByClass(carClass) -> array of cars
//   New array with every car of that class, in price order. The class name
//   ignores case and outer spaces. Unknown classes return [].
//
// starterCars() -> array of cars
//   New array with the cars a new player already owns: every car with
//   price 0.
//
// unlockCar(id, credits, owned) -> {
//   unlocked, id, car, price, cost, credits, owned, reason }
//   Tries to unlock one car for the player.
//   id       car id (same lookup as carById)
//   credits  credits on hand. Bad or negative credits count as 0.
//   owned    array of owned car ids. Car objects are accepted; the id is
//            read from .id. Junk entries are dropped and duplicates removed.
//   Returns:
//     unlocked  true when the car is owned after the call: bought now or
//               already owned
//     id        the car id when found, else the input when it is a string,
//               else null
//     car       the car object, or null for an unknown id
//     price     the car price, or 0 for an unknown id
//     cost      credits charged by this call (the price when bought, else 0)
//     credits   credits after the call
//     owned     new array of owned car ids, without duplicates
//     reason    'bought'  credits covered the price, the car is added
//               'owned'   the car was already owned, nothing is charged
//               'credits' not enough credits, nothing changes
//               'unknown' no car with that id, nothing changes
//   The inputs are not changed.

// The six car classes, cheapest first. Cars of a later class always cost more.
export const CLASSES = Object.freeze(['rookie', 'street', 'sport', 'muscle', 'drift', 'pro']);

// ---------------------------------------------------------------- helpers

function isNum(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function round3(value) {
  return Math.round(value * 1000) / 1000;
}

// Build one frozen car. The stats object is frozen too.
function makeCar(id, name, carClass, price, stats) {
  const sheet = Object.freeze({
    power: stats.power,
    grip: stats.grip,
    drift: stats.drift,
    stability: stats.stability,
    weight: stats.weight,
  });
  return Object.freeze({ id, name, class: carClass, price, stats: sheet });
}

// ---------------------------------------------------------------- roster

// 16 cars in price order: rookie, street, sport, muscle, drift, pro.
export const CARS = Object.freeze([
  // rookie: cheap, low power, easy to learn
  makeCar('kei_flatbed', 'KEI FLATBED', 'rookie', 0, { power: 0.2, grip: 0.44, drift: 0.42, stability: 0.44, weight: 0.3 }),
  makeCar('pocket_hatch', 'POCKET HATCH', 'rookie', 1200, { power: 0.22, grip: 0.46, drift: 0.38, stability: 0.46, weight: 0.32 }),
  makeCar('rental_rocket', 'RENTAL ROCKET', 'rookie', 1800, { power: 0.28, grip: 0.4, drift: 0.42, stability: 0.42, weight: 0.4 }),
  // street: balanced, mid grip and stability
  makeCar('wedge_86', 'WEDGE 86', 'street', 6500, { power: 0.4, grip: 0.5, drift: 0.55, stability: 0.52, weight: 0.46 }),
  makeCar('panel_van', 'PANEL VAN', 'street', 9000, { power: 0.38, grip: 0.44, drift: 0.5, stability: 0.56, weight: 0.64 }),
  makeCar('sunday_coupe', 'SUNDAY COUPE', 'street', 12000, { power: 0.48, grip: 0.56, drift: 0.46, stability: 0.62, weight: 0.44 }),
  // sport: high grip and stability, low drift, light
  makeCar('tube_kart', 'TUBE KART', 'sport', 22000, { power: 0.58, grip: 0.84, drift: 0.46, stability: 0.72, weight: 0.24 }),
  makeCar('group_b', 'GROUP B', 'sport', 26000, { power: 0.68, grip: 0.8, drift: 0.36, stability: 0.8, weight: 0.5 }),
  makeCar('track_hatch', 'TRACK HATCH', 'sport', 30000, { power: 0.64, grip: 0.76, drift: 0.4, stability: 0.76, weight: 0.46 }),
  // muscle: high power, heavy, lowest grip, loose stability
  makeCar('blower_rod', 'BLOWER ROD', 'muscle', 38000, { power: 0.8, grip: 0.36, drift: 0.6, stability: 0.44, weight: 0.74 }),
  makeCar('torque_box', 'TORQUE BOX', 'muscle', 42000, { power: 0.86, grip: 0.4, drift: 0.54, stability: 0.48, weight: 0.84 }),
  // drift: highest drift, low grip, loose stability
  makeCar('tire_wagon', 'TIRE WAGON', 'drift', 50000, { power: 0.54, grip: 0.56, drift: 0.9, stability: 0.56, weight: 0.66 }),
  makeCar('boso_sedan', 'BOSO SEDAN', 'drift', 54000, { power: 0.58, grip: 0.5, drift: 0.88, stability: 0.5, weight: 0.7 }),
  makeCar('whale_tail', 'WHALE TAIL', 'drift', 58000, { power: 0.62, grip: 0.54, drift: 0.86, stability: 0.54, weight: 0.52 }),
  // pro: highest power, grip and stability
  makeCar('rig_18', 'GT3 APEX', 'pro', 90000, { power: 0.9, grip: 0.86, drift: 0.44, stability: 0.88, weight: 0.8 }),
  makeCar('prism_zero', 'PRISM ZERO', 'pro', 130000, { power: 0.96, grip: 0.92, drift: 0.58, stability: 0.9, weight: 0.56 }),
]);

const BY_ID = Object.create(null);
for (let i = 0; i < CARS.length; i += 1) {
  BY_ID[CARS[i].id] = CARS[i];
}

// ---------------------------------------------------------------- lookups

function lookupCar(id) {
  if (typeof id !== 'string') return null;
  const key = id.trim().toLowerCase();
  return key && BY_ID[key] ? BY_ID[key] : null;
}

// One car by id, or null for an unknown or bad id.
export function carById(id) {
  return lookupCar(id);
}

// Every car of one class in price order. Unknown classes return [].
export function carsByClass(carClass) {
  const key = typeof carClass === 'string' ? carClass.trim().toLowerCase() : '';
  const out = [];
  if (!key) return out;
  for (let i = 0; i < CARS.length; i += 1) {
    if (CARS[i].class === key) out.push(CARS[i]);
  }
  return out;
}

// The cars a new player owns at the start: every car with price 0.
export function starterCars() {
  const out = [];
  for (let i = 0; i < CARS.length; i += 1) {
    if (CARS[i].price === 0) out.push(CARS[i]);
  }
  return out;
}

// ---------------------------------------------------------------- unlocking

// Canonical id for one owned entry: car ids are normalized, other strings
// are trimmed, junk returns null.
function ownedId(entry) {
  const raw =
    typeof entry === 'string'
      ? entry
      : entry && typeof entry === 'object' && typeof entry.id === 'string'
        ? entry.id
        : null;
  if (raw === null) return null;
  const car = lookupCar(raw);
  if (car) return car.id;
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

// Try to unlock one car for the player.
export function unlockCar(id, credits, owned) {
  const car = lookupCar(id);
  const wallet = isNum(credits) && credits > 0 ? credits : 0;
  const held = normalizeOwned(owned);
  if (!car) {
    return {
      unlocked: false,
      id: typeof id === 'string' ? id : null,
      car: null,
      price: 0,
      cost: 0,
      credits: wallet,
      owned: held,
      reason: 'unknown',
    };
  }
  if (held.indexOf(car.id) !== -1) {
    return {
      unlocked: true,
      id: car.id,
      car,
      price: car.price,
      cost: 0,
      credits: wallet,
      owned: held,
      reason: 'owned',
    };
  }
  if (wallet < car.price) {
    return {
      unlocked: false,
      id: car.id,
      car,
      price: car.price,
      cost: 0,
      credits: wallet,
      owned: held,
      reason: 'credits',
    };
  }
  return {
    unlocked: true,
    id: car.id,
    car,
    price: car.price,
    cost: car.price,
    credits: round3(wallet - car.price),
    owned: held.concat(car.id),
    reason: 'bought',
  };
}
