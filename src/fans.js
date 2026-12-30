// FANS AND SPONSORS
// Pure fan and sponsor layer for SLIDE CITY. No DOM, no three.js, no imports.
//
// Three tables:
//   ERAS        five eras from the 1980s to today: { id, name, decade, unlocks }
//   FAN_RANKS   six fan ranks in ascending order:
//               { id, name, pointsNeeded, perk }. The first rank starts at 0.
//   SPONSORS    three sponsor contracts: { id, name, tagline, tasks }.
//               Every contract has three tasks: { id, name, stat, target,
//               reward }. stat is one of races, wins, bestScore, erasDone.
//               reward is paid in credits.
//
// Fan points come only from the four progress fields:
//   races      10 points each
//   wins       40 points each
//   bestScore  1 point per full 100 points of best score
//   erasDone   150 points per finished era
// Values that are not finite numbers or are below 0 count as 0. Values above
// the caps count as the cap:
//   races, wins  cap 1000000
//   bestScore    cap 999999999
//   erasDone     cap 5 (the number of eras)
// Decimals are rounded down.
//
// fansFromProgress({ races, wins, bestScore, erasDone }) -> result
//   Returns { points, rank, rankIndex, nextRank, toNext }.
//   rank is a FAN_RANKS entry and rankIndex is 0 to 5.
//   nextRank is the next FAN_RANKS entry, or null at the top rank.
//   toNext is the points still needed for nextRank, or 0 at the top rank.
//   Missing or junk input counts as all zeros. The input is never changed.
//
// rankForPoints(points) -> { rank, rankIndex, nextRank, toNext }
//   The same rank part as fansFromProgress, but from a raw point total.
//   Junk points count as 0.
//
// sponsorProgress(contract, stats, claimed) -> result
//   contract is a sponsor id or a sponsor object with a known id.
//   stats has the same four fields as fansFromProgress.
//   claimed is the claim ledger: { "<contractId>:<taskId>": true }.
//   Returns:
//     { contractId, name, known, tasks, doneCount, paidCount, total,
//       claimableCount, claimableCredits, totalReward }
//   Every entry of tasks is:
//     { id, name, stat, target, reward, value, done, paid, claimable, key }
//     value      the cleaned stat value
//     done       value >= target
//     paid       the claim ledger has this task
//     claimable  done and not paid
//     key        "<contractId>:<taskId>", the claim ledger key
//   paidCount and claimableCount count tasks. claimableCredits is the sum of
//   rewards that can be claimed now. totalReward is the sum of all three
//   rewards. An unknown contract returns known: false, an empty tasks array
//   and zero totals. It never throws.
//
// claimSponsor(contract, taskId, stats, claimed) -> result
//   Claims one task. Pure: it returns a new ledger and never changes the
//   input. claimed can be left out (empty ledger).
//   Returns { status, paid, credits, contractId, taskId, key, claimed }:
//     paid     true only when this call pays credits
//     credits  credits paid by this call, 0 unless status is "paid"
//     claimed  the new claim ledger
//   status is one of:
//     "paid"              task done and not yet claimed; the reward is paid
//     "already-paid"      the ledger already has this task; pays 0
//     "not-done"          stat value is below target; pays 0
//     "unknown-task"      the contract has no such task; pays 0
//     "unknown-contract"  no sponsor with this id; pays 0
//   A claimed task stays paid, also when stats later drop. Only the known
//   claim keys are copied into the new ledger, so junk keys are dropped.

// ---------------------------------------------------------------- data helpers

function freeze(value) {
  if (value !== null && typeof value === 'object' && !Object.isFrozen(value)) {
    for (const key of Object.keys(value)) freeze(value[key]);
    Object.freeze(value);
  }
  return value;
}

// ---------------------------------------------------------------- constants

// Points earned per unit of progress.
export const FAN_POINT_RULES = freeze({
  perRace: 10,
  perWin: 40,
  scoreStep: 100,
  perEra: 150,
});

// Cap for races and wins.
export const COUNT_MAX = 1000000;

// Cap for bestScore, the same limit the save uses.
export const BEST_SCORE_MAX = 999999999;

// Five eras from the 1980s to today, in order.
export const ERAS = freeze([
  {
    id: 'og-eighties',
    name: 'OG Lot',
    decade: '1980s',
    unlocks: 'Boxy coupes, chrome bumpers and the first lot meets.',
  },
  {
    id: 'street-nineties',
    name: 'Street Heat',
    decade: '1990s',
    unlocks: 'Import icons, night meets and neon paints.',
  },
  {
    id: 'tuner-2000s',
    name: 'Tuner Boom',
    decade: '2000s',
    unlocks: 'Body kits, wide aero parts and highway runs.',
  },
  {
    id: 'pro-2010s',
    name: 'Pro Grid',
    decade: '2010s',
    unlocks: 'Pro drift grids, tandem lights and big-angle steering.',
  },
  {
    id: 'now-2020s',
    name: 'Today Lot',
    decade: '2020s',
    unlocks: 'Creator liveries, fan wall and the open show lot.',
  },
]);

// Six fan ranks, lowest first. pointsNeeded goes up.
export const FAN_RANKS = freeze([
  {
    id: 'curbside-kid',
    name: 'Curbside Kid',
    pointsNeeded: 0,
    perk: 'Name on the fan wall and shout-outs in the lot.',
  },
  {
    id: 'lot-regular',
    name: 'Lot Regular',
    pointsNeeded: 150,
    perk: '+10% fan points from wins.',
  },
  {
    id: 'crew-member',
    name: 'Crew Member',
    pointsNeeded: 400,
    perk: 'Crowd meter fills 15% faster.',
  },
  {
    id: 'show-carrier',
    name: 'Show Carrier',
    pointsNeeded: 900,
    perk: '+10% credits from events.',
  },
  {
    id: 'scene-maker',
    name: 'Scene Maker',
    pointsNeeded: 1800,
    perk: 'Retro sticker pack and a custom fan banner.',
  },
  {
    id: 'lot-legend',
    name: 'Lot Legend',
    pointsNeeded: 3200,
    perk: 'Top rank. Name painted on the lot wall.',
  },
]);

// Three sponsor contracts. Every task target uses a progress stat.
export const SPONSORS = freeze([
  {
    id: 'redline-fuel',
    name: 'Redline Fuel',
    tagline: 'Fuel and oil for the long nights.',
    tasks: [
      { id: 'first-tank', name: 'First Tank', stat: 'races', target: 5, reward: 200 },
      { id: 'clean-win', name: 'Clean Win', stat: 'wins', target: 1, reward: 300 },
      { id: 'hot-lap', name: 'Hot Lap', stat: 'bestScore', target: 5000, reward: 250 },
    ],
  },
  {
    id: 'chrome-alley',
    name: 'Chrome Alley',
    tagline: 'Parts, rims and bolt-on speed.',
    tasks: [
      { id: 'shop-regular', name: 'Shop Regular', stat: 'races', target: 15, reward: 400 },
      { id: 'first-era', name: 'First Era', stat: 'erasDone', target: 1, reward: 350 },
      { id: 'big-score', name: 'Big Score', stat: 'bestScore', target: 25000, reward: 550 },
    ],
  },
  {
    id: 'midnight-tire',
    name: 'Midnight Tire',
    tagline: 'Grip for the after-hours crowd.',
    tasks: [
      { id: 'win-streak', name: 'Win Streak', stat: 'wins', target: 10, reward: 800 },
      { id: 'top-score', name: 'Top Score', stat: 'bestScore', target: 60000, reward: 750 },
      { id: 'era-tour', name: 'Era Tour', stat: 'erasDone', target: 3, reward: 900 },
    ],
  },
]);

// ---------------------------------------------------------------- helpers

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

// Whole number from 0 to max. Junk and values below 0 count as 0.
function whole(value, max) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 0;
  const number = Math.floor(value);
  if (number <= 0) return 0;
  return Math.min(number, max);
}

// Clean the four progress fields. Anything else counts as 0.
function cleanStats(stats) {
  const source = isPlainObject(stats) ? stats : {};
  return {
    races: whole(source.races, COUNT_MAX),
    wins: whole(source.wins, COUNT_MAX),
    bestScore: whole(source.bestScore, BEST_SCORE_MAX),
    erasDone: whole(source.erasDone, ERAS.length),
  };
}

// Fan points for cleaned stats.
function pointsFor(clean) {
  return (
    clean.races * FAN_POINT_RULES.perRace +
    clean.wins * FAN_POINT_RULES.perWin +
    Math.floor(clean.bestScore / FAN_POINT_RULES.scoreStep) +
    clean.erasDone * FAN_POINT_RULES.perEra
  );
}

// Rank frame for a clean point total.
function rankAt(points) {
  let rankIndex = 0;
  for (let index = 0; index < FAN_RANKS.length; index += 1) {
    if (FAN_RANKS[index].pointsNeeded <= points) rankIndex = index;
  }
  const nextRank = rankIndex + 1 < FAN_RANKS.length ? FAN_RANKS[rankIndex + 1] : null;
  return {
    rank: FAN_RANKS[rankIndex],
    rankIndex,
    nextRank,
    toNext: nextRank ? nextRank.pointsNeeded - points : 0,
  };
}

// Find a known sponsor from an id or a sponsor object.
function findSponsor(contract) {
  let id = null;
  if (typeof contract === 'string') id = contract;
  else if (isPlainObject(contract) && typeof contract.id === 'string') id = contract.id;
  if (id === null) return null;
  for (const sponsor of SPONSORS) {
    if (sponsor.id === id) return sponsor;
  }
  return null;
}

// Copy only known claim keys with a truthy value into a new ledger.
function cleanLedger(claimed) {
  const out = {};
  if (!isPlainObject(claimed)) return out;
  for (const key of CLAIM_KEYS) {
    if (Object.prototype.hasOwnProperty.call(claimed, key) && claimed[key]) out[key] = true;
  }
  return out;
}

// ---------------------------------------------------------------- exports

// Claim ledger key for one sponsor task.
export function claimKey(contractId, taskId) {
  return String(contractId) + ':' + String(taskId);
}

// Every claim ledger key of the three contracts.
const CLAIM_KEYS = freeze(
  SPONSORS.flatMap((sponsor) => sponsor.tasks.map((task) => claimKey(sponsor.id, task.id))),
);

// Rank frame for a raw point total. Junk counts as 0.
export function rankForPoints(points) {
  return rankAt(whole(points, Number.MAX_SAFE_INTEGER));
}

// Fan points, rank, next rank and the gap to it for a player's progress.
export function fansFromProgress(progress) {
  const clean = cleanStats(progress);
  const points = pointsFor(clean);
  const frame = rankAt(points);
  return {
    points,
    rank: frame.rank,
    rankIndex: frame.rankIndex,
    nextRank: frame.nextRank,
    toNext: frame.toNext,
  };
}

// Per-task done and paid state for one sponsor contract.
export function sponsorProgress(contract, stats = {}, claimed = {}) {
  const sponsor = findSponsor(contract);
  if (!sponsor) {
    return {
      contractId: null,
      name: null,
      known: false,
      tasks: [],
      doneCount: 0,
      paidCount: 0,
      total: 0,
      claimableCount: 0,
      claimableCredits: 0,
      totalReward: 0,
    };
  }
  const clean = cleanStats(stats);
  const ledger = cleanLedger(claimed);
  const tasks = [];
  let doneCount = 0;
  let paidCount = 0;
  let claimableCount = 0;
  let claimableCredits = 0;
  let totalReward = 0;
  for (const task of sponsor.tasks) {
    const value = clean[task.stat];
    const done = value >= task.target;
    const key = claimKey(sponsor.id, task.id);
    const paid = ledger[key] === true;
    const claimable = done && !paid;
    if (done) doneCount += 1;
    if (paid) paidCount += 1;
    if (claimable) {
      claimableCount += 1;
      claimableCredits += task.reward;
    }
    totalReward += task.reward;
    tasks.push({
      id: task.id,
      name: task.name,
      stat: task.stat,
      target: task.target,
      reward: task.reward,
      value,
      done,
      paid,
      claimable,
      key,
    });
  }
  return {
    contractId: sponsor.id,
    name: sponsor.name,
    known: true,
    tasks,
    doneCount,
    paidCount,
    total: tasks.length,
    claimableCount,
    claimableCredits,
    totalReward,
  };
}

// Claim one sponsor task. Pays credits only once per task.
export function claimSponsor(contract, taskId, stats = {}, claimed = {}) {
  const sponsor = findSponsor(contract);
  const ledger = cleanLedger(claimed);
  const requestedTask = typeof taskId === 'string' ? taskId : null;
  if (!sponsor) {
    return {
      status: 'unknown-contract',
      paid: false,
      credits: 0,
      contractId: null,
      taskId: requestedTask,
      key: null,
      claimed: ledger,
    };
  }
  let task = null;
  for (const item of sponsor.tasks) {
    if (item.id === requestedTask) {
      task = item;
      break;
    }
  }
  if (!task) {
    return {
      status: 'unknown-task',
      paid: false,
      credits: 0,
      contractId: sponsor.id,
      taskId: requestedTask,
      key: null,
      claimed: ledger,
    };
  }
  const key = claimKey(sponsor.id, task.id);
  if (ledger[key] === true) {
    return {
      status: 'already-paid',
      paid: false,
      credits: 0,
      contractId: sponsor.id,
      taskId: task.id,
      key,
      claimed: ledger,
    };
  }
  const clean = cleanStats(stats);
  if (clean[task.stat] < task.target) {
    return {
      status: 'not-done',
      paid: false,
      credits: 0,
      contractId: sponsor.id,
      taskId: task.id,
      key,
      claimed: ledger,
    };
  }
  ledger[key] = true;
  return {
    status: 'paid',
    paid: true,
    credits: task.reward,
    contractId: sponsor.id,
    taskId: task.id,
    key,
    claimed: ledger,
  };
}

