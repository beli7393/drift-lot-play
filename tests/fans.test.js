import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ERAS,
  FAN_RANKS,
  SPONSORS,
  FAN_POINT_RULES,
  COUNT_MAX,
  BEST_SCORE_MAX,
  fansFromProgress,
  rankForPoints,
  sponsorProgress,
  claimSponsor,
  claimKey,
} from '../src/fans.js';

test('data: five eras run from the 1980s to today and each says what unlocks', () => {
  assert.equal(ERAS.length, 5);
  assert.deepEqual(ERAS.map((era) => era.decade), ['1980s', '1990s', '2000s', '2010s', '2020s']);
  assert.deepEqual(ERAS.map((era) => era.id), [
    'og-eighties',
    'street-nineties',
    'tuner-2000s',
    'pro-2010s',
    'now-2020s',
  ]);
  assert.equal(new Set(ERAS.map((era) => era.id)).size, 5);
  for (const era of ERAS) {
    assert.deepEqual(Object.keys(era).sort(), ['decade', 'id', 'name', 'unlocks']);
    assert.equal(typeof era.name, 'string');
    assert.ok(era.name.length > 0);
    assert.equal(typeof era.unlocks, 'string');
    assert.ok(era.unlocks.length > 0);
    assert.ok(Object.isFrozen(era));
  }
  assert.ok(Object.isFrozen(ERAS));
});

test('data: six fan ranks rise in points and each has a name and a perk', () => {
  assert.equal(FAN_RANKS.length, 6);
  assert.deepEqual(FAN_RANKS.map((rank) => rank.pointsNeeded), [0, 150, 400, 900, 1800, 3200]);
  assert.equal(new Set(FAN_RANKS.map((rank) => rank.id)).size, 6);
  assert.deepEqual(Object.keys(FAN_RANKS[0]).sort(), ['id', 'name', 'perk', 'pointsNeeded']);
  for (let index = 0; index < FAN_RANKS.length; index += 1) {
    const rank = FAN_RANKS[index];
    assert.equal(typeof rank.name, 'string');
    assert.ok(rank.name.length > 0);
    assert.equal(typeof rank.perk, 'string');
    assert.ok(rank.perk.length > 0);
    assert.ok(Number.isInteger(rank.pointsNeeded) && rank.pointsNeeded >= 0);
    if (index > 0) assert.ok(rank.pointsNeeded > FAN_RANKS[index - 1].pointsNeeded);
    assert.ok(Object.isFrozen(rank));
  }
  assert.ok(Object.isFrozen(FAN_RANKS));
  assert.deepEqual(FAN_POINT_RULES, { perRace: 10, perWin: 40, scoreStep: 100, perEra: 150 });
  assert.ok(Object.isFrozen(FAN_POINT_RULES));
});

test('data: three sponsor contracts each have three tasks with a target and a credit reward', () => {
  assert.equal(SPONSORS.length, 3);
  assert.deepEqual(SPONSORS.map((sponsor) => sponsor.id), [
    'redline-fuel',
    'chrome-alley',
    'midnight-tire',
  ]);
  assert.ok(Object.isFrozen(SPONSORS));
  const statNames = ['races', 'wins', 'bestScore', 'erasDone'];
  const taskIds = [];
  for (const sponsor of SPONSORS) {
    assert.deepEqual(Object.keys(sponsor).sort(), ['id', 'name', 'tagline', 'tasks']);
    assert.equal(typeof sponsor.name, 'string');
    assert.ok(sponsor.name.length > 0);
    assert.ok(Number.isInteger(sponsor.tasks.length) && sponsor.tasks.length === 3);
    assert.ok(Object.isFrozen(sponsor) && Object.isFrozen(sponsor.tasks));
    for (const task of sponsor.tasks) {
      assert.deepEqual(Object.keys(task).sort(), ['id', 'name', 'reward', 'stat', 'target']);
      assert.ok(Object.isFrozen(task));
      assert.ok(statNames.includes(task.stat), task.stat);
      assert.ok(Number.isInteger(task.target) && task.target > 0);
      assert.ok(Number.isInteger(task.reward) && task.reward > 0);
      assert.equal(typeof task.name, 'string');
      assert.ok(task.name.length > 0);
      taskIds.push(task.id);
    }
  }
  assert.equal(taskIds.length, 9);
  assert.equal(new Set(taskIds).size, 9);
});

test('points from progress: races, wins, best score and eras done add up', () => {
  assert.equal(fansFromProgress({ races: 1 }).points, 10);
  assert.equal(fansFromProgress({ wins: 1 }).points, 40);
  assert.equal(fansFromProgress({ bestScore: 100 }).points, 1);
  assert.equal(fansFromProgress({ erasDone: 1 }).points, 150);
  assert.equal(fansFromProgress({ bestScore: 99 }).points, 0);
  assert.equal(fansFromProgress({ bestScore: 199 }).points, 1);

  // 12 races = 120, 3 wins = 120, 2540 score = 25, 2 eras = 300.
  const result = fansFromProgress({ races: 12, wins: 3, bestScore: 2540, erasDone: 2 });
  assert.equal(result.points, 565);
  assert.equal(result.rank.id, 'crew-member');
  assert.equal(result.rankIndex, 2);
  assert.equal(result.nextRank.id, 'show-carrier');
  assert.equal(result.toNext, 335);
  // Extra fields do not add points.
  const extra = { races: 12, wins: 3, bestScore: 2540, erasDone: 2, credits: 99999, fans: 5000 };
  assert.equal(fansFromProgress(extra).points, 565);
});

test('points from progress round down and ignore junk, negatives and wrong types', () => {
  // 2 races = 20, 1 win = 40, 199.9 score floors to 199 then to 1 point, 1 era = 150.
  const mixed = fansFromProgress({ races: 2.9, wins: 1.9, bestScore: 199.9, erasDone: 1.9 });
  assert.equal(mixed.points, 211);
  assert.equal(mixed.rank.id, 'lot-regular');
  assert.equal(mixed.nextRank.id, 'crew-member');
  assert.equal(mixed.toNext, 189);

  const junk = fansFromProgress({
    races: -5,
    wins: '10',
    bestScore: NaN,
    erasDone: null,
    extra: 999,
  });
  assert.equal(junk.points, 0);
  assert.equal(junk.rank.id, 'curbside-kid');

  const wrongTypes = fansFromProgress({
    races: true,
    wins: [5],
    bestScore: {},
    erasDone: Infinity,
  });
  assert.equal(wrongTypes.points, 0);
  const missing = fansFromProgress({
    races: undefined,
    wins: undefined,
    bestScore: undefined,
    erasDone: undefined,
  });
  assert.equal(missing.points, 0);
});

test('points from progress cap huge input and count at most five eras done', () => {
  assert.equal(COUNT_MAX, 1000000);
  assert.equal(BEST_SCORE_MAX, 999999999);
  // 1000000 races = 10000000, 1000000 wins = 40000000,
  // 999999999 score = 9999999, 5 eras = 750.
  const result = fansFromProgress({ races: 1e9, wins: 5e6, bestScore: 2e9, erasDone: 99 });
  assert.equal(result.points, 60000749);
  assert.equal(result.rank.id, 'lot-legend');
  assert.equal(result.rankIndex, 5);
  assert.equal(result.nextRank, null);
  assert.equal(result.toNext, 0);

  // Exactly at the caps gives the same points.
  const capped = fansFromProgress({
    races: 1000000,
    wins: 1000000,
    bestScore: 999999999,
    erasDone: 5,
  });
  assert.equal(capped.points, 60000749);
  // Five eras count, so a sixth era adds nothing.
  assert.equal(fansFromProgress({ erasDone: 5 }).points - fansFromProgress({ erasDone: 4 }).points, 150);
  assert.equal(fansFromProgress({ erasDone: 6 }).points, fansFromProgress({ erasDone: 5 }).points);
});

test('rank thresholds: each rank starts at its points needed and holds until the next one', () => {
  assert.deepEqual(FAN_RANKS.map((rank) => rank.pointsNeeded), [0, 150, 400, 900, 1800, 3200]);
  for (let index = 0; index < FAN_RANKS.length; index += 1) {
    const rank = FAN_RANKS[index];
    const at = rankForPoints(rank.pointsNeeded);
    assert.equal(at.rank.id, rank.id);
    assert.equal(at.rank, rank);
    assert.equal(at.rankIndex, index);
    const next = FAN_RANKS[index + 1] || null;
    assert.equal(at.nextRank, next);
    assert.equal(at.toNext, next ? next.pointsNeeded - rank.pointsNeeded : 0);
    if (index > 0) {
      const below = rankForPoints(rank.pointsNeeded - 1);
      assert.equal(below.rank.id, FAN_RANKS[index - 1].id);
      assert.equal(below.rankIndex, index - 1);
      assert.equal(below.nextRank.id, rank.id);
      assert.equal(below.toNext, 1);
    }
  }
});

test('rankForPoints: 0 starts at the first rank, values between ranks round down, junk is 0', () => {
  const start = rankForPoints(0);
  assert.equal(start.rank.id, 'curbside-kid');
  assert.equal(start.rankIndex, 0);
  assert.equal(start.nextRank.id, 'lot-regular');
  assert.equal(start.toNext, 150);
  assert.equal(rankForPoints(149).rank.id, 'curbside-kid');
  assert.equal(rankForPoints(149).toNext, 1);
  assert.equal(rankForPoints(150).rank.id, 'lot-regular');
  assert.equal(rankForPoints(150).toNext, 250);
  assert.equal(rankForPoints(399).rank.id, 'lot-regular');
  assert.equal(rankForPoints(399).toNext, 1);
  assert.equal(rankForPoints(400).rank.id, 'crew-member');
  assert.equal(rankForPoints(899.9).rank.id, 'crew-member');
  assert.equal(rankForPoints(900).rank.id, 'show-carrier');
  assert.equal(rankForPoints(1799).rank.id, 'show-carrier');
  assert.equal(rankForPoints(1799).toNext, 1);
  assert.equal(rankForPoints(1800).rank.id, 'scene-maker');
  assert.equal(rankForPoints(3199).rank.id, 'scene-maker');
  assert.equal(rankForPoints(3199).nextRank.id, 'lot-legend');
  assert.equal(rankForPoints(3199).toNext, 1);
  const top = rankForPoints(3200);
  assert.equal(top.rank.id, 'lot-legend');
  assert.equal(top.rankIndex, 5);
  assert.equal(top.nextRank, null);
  assert.equal(top.toNext, 0);
  assert.equal(rankForPoints(999999).nextRank, null);
  assert.equal(rankForPoints(999999).toNext, 0);

  // Junk points count as 0.
  for (const junk of [undefined, null, -50, NaN, Infinity, '400', {}, []]) {
    const result = rankForPoints(junk);
    assert.equal(result.rank.id, 'curbside-kid');
    assert.equal(result.rankIndex, 0);
    assert.equal(result.toNext, 150);
  }
});

test('fansFromProgress returns points, rank, next rank and how far to it', () => {
  const result = fansFromProgress({ races: 30, wins: 8, bestScore: 40000, erasDone: 3 });
  // 300 + 320 + 400 + 450 = 1470.
  assert.equal(result.points, 1470);
  assert.deepEqual(Object.keys(result).sort(), ['nextRank', 'points', 'rank', 'rankIndex', 'toNext']);
  assert.equal(result.rank, FAN_RANKS[3]);
  assert.equal(result.rank.name, 'Show Carrier');
  assert.equal(result.rankIndex, 3);
  assert.equal(result.nextRank, FAN_RANKS[4]);
  assert.equal(result.nextRank.name, 'Scene Maker');
  assert.equal(result.toNext, 330);
  // Each call gives a new result object.
  assert.notEqual(fansFromProgress({}), fansFromProgress({}));
});

test('fansFromProgress treats empty and junk progress as zero and never changes input', () => {
  const empty = fansFromProgress({});
  assert.deepEqual(empty, {
    points: 0,
    rank: FAN_RANKS[0],
    rankIndex: 0,
    nextRank: FAN_RANKS[1],
    toNext: 150,
  });
  assert.deepEqual(fansFromProgress(), empty);
  assert.deepEqual(fansFromProgress(null), empty);
  assert.deepEqual(fansFromProgress(undefined), empty);
  assert.deepEqual(fansFromProgress('junk'), empty);
  assert.deepEqual(fansFromProgress(42), empty);
  assert.deepEqual(fansFromProgress([]), empty);
  assert.deepEqual(fansFromProgress([100, 5]), empty);

  const progress = Object.freeze({ races: 4, wins: 1, bestScore: 800, erasDone: 0, note: 'keep' });
  const before = { ...progress };
  const result = fansFromProgress(progress);
  // 40 + 40 + 8 = 88.
  assert.equal(result.points, 88);
  assert.deepEqual(progress, before);
  assert.equal(result.rank.id, 'curbside-kid');
  assert.equal(result.toNext, 62);
});

test('next rank gap shrinks with progress, hits 0 on a new rank and stays 0 at the top', () => {
  const near = fansFromProgress({ races: 14 });
  assert.equal(near.points, 140);
  assert.equal(near.rank.id, 'curbside-kid');
  assert.equal(near.nextRank.id, 'lot-regular');
  assert.equal(near.toNext, 10);

  const up = fansFromProgress({ races: 15, wins: 0, bestScore: 0, erasDone: 0 });
  assert.equal(up.points, 150);
  assert.equal(up.rank.id, 'lot-regular');
  assert.equal(up.nextRank.id, 'crew-member');
  assert.equal(up.toNext, 250);

  const more = fansFromProgress({ races: 15, wins: 1 });
  assert.equal(more.points, 190);
  assert.equal(more.toNext, 210);

  // More progress gives the same rank or a higher one, never a lower one.
  let previous = 0;
  for (let points = 0; points <= 3300; points += 1) {
    const frame = rankForPoints(points);
    assert.ok(frame.rankIndex >= previous);
    previous = frame.rankIndex;
    const next = frame.nextRank;
    if (next) {
      assert.equal(next.pointsNeeded - points, frame.toNext);
      assert.ok(frame.toNext > 0);
    } else {
      assert.equal(points >= FAN_RANKS[FAN_RANKS.length - 1].pointsNeeded, true);
      assert.equal(frame.toNext, 0);
    }
  }
});

test('sponsorProgress shows which tasks are done and which are not', () => {
  const result = sponsorProgress('redline-fuel', { races: 5, wins: 0, bestScore: 4999, erasDone: 0 });
  assert.equal(result.known, true);
  assert.equal(result.contractId, 'redline-fuel');
  assert.equal(result.name, 'Redline Fuel');
  assert.equal(result.total, 3);
  assert.equal(result.tasks.length, 3);
  assert.deepEqual(result.tasks.map((task) => task.id), ['first-tank', 'clean-win', 'hot-lap']);
  const [firstTank, cleanWin, hotLap] = result.tasks;
  assert.deepEqual(firstTank, {
    id: 'first-tank',
    name: 'First Tank',
    stat: 'races',
    target: 5,
    reward: 200,
    value: 5,
    done: true,
    paid: false,
    claimable: true,
    key: 'redline-fuel:first-tank',
  });
  assert.equal(cleanWin.value, 0);
  assert.equal(cleanWin.done, false);
  assert.equal(cleanWin.paid, false);
  assert.equal(cleanWin.claimable, false);
  assert.equal(cleanWin.key, 'redline-fuel:clean-win');
  assert.equal(hotLap.value, 4999);
  assert.equal(hotLap.done, false);
  assert.equal(hotLap.claimable, false);
  assert.equal(result.doneCount, 1);
  assert.equal(result.paidCount, 0);
  assert.equal(result.claimableCount, 1);
  assert.equal(result.claimableCredits, 200);
  assert.equal(result.totalReward, 750);

  const all = sponsorProgress('redline-fuel', { races: 5, wins: 1, bestScore: 5000, erasDone: 0 });
  assert.equal(all.doneCount, 3);
  assert.equal(all.claimableCount, 3);
  assert.equal(all.claimableCredits, 750);
  assert.ok(all.tasks.every((task) => task.done && task.claimable && !task.paid));

  const none = sponsorProgress('redline-fuel', {});
  assert.equal(none.doneCount, 0);
  assert.equal(none.claimableCount, 0);
  assert.equal(none.claimableCredits, 0);
  assert.ok(none.tasks.every((task) => !task.done && !task.paid && !task.claimable));
});

test('sponsorProgress marks paid tasks from the claim ledger and counts credits left', () => {
  const stats = { races: 5, wins: 1, bestScore: 5000, erasDone: 0 };
  const none = sponsorProgress('redline-fuel', stats, {});
  assert.equal(none.paidCount, 0);
  assert.equal(none.claimableCredits, 750);

  const ledger = { 'redline-fuel:first-tank': true };
  const one = sponsorProgress('redline-fuel', stats, ledger);
  assert.equal(one.doneCount, 3);
  assert.equal(one.paidCount, 1);
  assert.equal(one.claimableCount, 2);
  assert.equal(one.claimableCredits, 550);
  const [firstTank, cleanWin, hotLap] = one.tasks;
  assert.equal(firstTank.done, true);
  assert.equal(firstTank.paid, true);
  assert.equal(firstTank.claimable, false);
  assert.equal(cleanWin.paid, false);
  assert.equal(cleanWin.claimable, true);
  assert.equal(hotLap.paid, false);
  assert.equal(hotLap.claimable, true);
  // The ledger passed in is not changed.
  assert.deepEqual(ledger, { 'redline-fuel:first-tank': true });

  const all = sponsorProgress('redline-fuel', stats, {
    'redline-fuel:first-tank': true,
    'redline-fuel:clean-win': true,
    'redline-fuel:hot-lap': true,
  });
  assert.equal(all.paidCount, 3);
  assert.equal(all.claimableCount, 0);
  assert.equal(all.claimableCredits, 0);
  assert.ok(all.tasks.every((task) => task.done && task.paid && !task.claimable));

  // Claims for other contracts do not count here, and false or junk entries do not either.
  const other = sponsorProgress('redline-fuel', stats, {
    'chrome-alley:shop-regular': true,
    'redline-fuel:first-tank': false,
    junk: true,
  });
  assert.equal(other.paidCount, 0);
  assert.equal(other.claimableCredits, 750);
});

test('sponsorProgress accepts a contract object and cleans the stats it shows', () => {
  const chrome = SPONSORS[1];
  const done = sponsorProgress(chrome, { races: 15, wins: 0, bestScore: 25000, erasDone: 1 });
  assert.equal(done.known, true);
  assert.equal(done.contractId, 'chrome-alley');
  assert.equal(done.name, 'Chrome Alley');
  assert.deepEqual(done.tasks.map((task) => task.id), ['shop-regular', 'first-era', 'big-score']);
  assert.deepEqual(done.tasks.map((task) => task.done), [true, true, true]);
  assert.equal(done.doneCount, 3);
  assert.equal(done.claimableCredits, 1300);
  assert.equal(done.totalReward, 1300);

  const partial = sponsorProgress('chrome-alley', { races: 14, bestScore: 24999, erasDone: 0 });
  assert.deepEqual(partial.tasks.map((task) => task.done), [false, false, false]);
  assert.deepEqual(partial.tasks.map((task) => task.value), [14, 0, 24999]);
  assert.equal(partial.claimableCredits, 0);

  // Values are cleaned the same way as fan points: floor, zero for junk, cap for big input.
  const cleaned = sponsorProgress('redline-fuel', {
    races: -1,
    wins: '1',
    bestScore: 1234567890,
    erasDone: 99,
  });
  assert.deepEqual(cleaned.tasks.map((task) => task.value), [0, 0, 999999999]);
  assert.deepEqual(cleaned.tasks.map((task) => task.done), [false, false, true]);
  assert.equal(cleaned.claimableCredits, 250);
  assert.equal(cleaned.totalReward, 750);

  const junk = sponsorProgress('redline-fuel', null, null);
  assert.equal(junk.known, true);
  assert.equal(junk.doneCount, 0);
  assert.equal(junk.paidCount, 0);
  assert.equal(junk.claimableCredits, 0);
  assert.ok(junk.tasks.every((task) => task.value === 0 && !task.done && !task.paid));
});

test('sponsorProgress gives a safe empty result for an unknown contract', () => {
  const empty = {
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
  const stats = { races: 100, wins: 100, bestScore: 100000, erasDone: 5 };
  assert.deepEqual(sponsorProgress('no-such-sponsor', stats), empty);
  assert.deepEqual(sponsorProgress('', stats), empty);
  assert.deepEqual(sponsorProgress('REDLINE-FUEL', stats), empty);
  assert.deepEqual(sponsorProgress(null, stats), empty);
  assert.deepEqual(sponsorProgress(undefined, stats), empty);
  assert.deepEqual(sponsorProgress(42, stats), empty);
  assert.deepEqual(sponsorProgress({ id: 'no-such-sponsor', tasks: [] }, stats), empty);
  assert.deepEqual(sponsorProgress({ name: 'Redline Fuel' }, stats), empty);
  assert.deepEqual(sponsorProgress([], stats), empty);
  // Each call gives a new result with a new tasks array.
  const a = sponsorProgress('nope');
  const b = sponsorProgress('nope');
  assert.notEqual(a, b);
  assert.notEqual(a.tasks, b.tasks);
});

test('claimSponsor pays a done task its credit reward and records the claim', () => {
  const stats = Object.freeze({ races: 5, wins: 0, bestScore: 0, erasDone: 0 });
  const first = claimSponsor('redline-fuel', 'first-tank', stats, {});
  assert.deepEqual(first, {
    status: 'paid',
    paid: true,
    credits: 200,
    contractId: 'redline-fuel',
    taskId: 'first-tank',
    key: 'redline-fuel:first-tank',
    claimed: { 'redline-fuel:first-tank': true },
  });
  assert.ok(Object.isFrozen(stats));

  // The same works with a contract object and with stats that just meet the target.
  const second = claimSponsor(SPONSORS[0], 'clean-win', { races: 10, wins: 1 }, {});
  assert.equal(second.status, 'paid');
  assert.equal(second.paid, true);
  assert.equal(second.credits, 300);
  assert.deepEqual(second.claimed, { 'redline-fuel:clean-win': true });

  const third = claimSponsor('redline-fuel', 'hot-lap', { bestScore: 5000 }, {});
  assert.equal(third.status, 'paid');
  assert.equal(third.credits, 250);
});

test('claimSponsor pays only once per task: a second claim gives 0 credits', () => {
  const stats = { races: 5, wins: 1, bestScore: 5000 };
  const first = claimSponsor('redline-fuel', 'clean-win', stats, {});
  assert.equal(first.status, 'paid');
  assert.equal(first.paid, true);
  assert.equal(first.credits, 300);

  const again = claimSponsor('redline-fuel', 'clean-win', stats, first.claimed);
  assert.equal(again.status, 'already-paid');
  assert.equal(again.paid, false);
  assert.equal(again.credits, 0);
  assert.equal(again.key, 'redline-fuel:clean-win');
  assert.deepEqual(again.claimed, first.claimed);
  assert.notEqual(again.claimed, first.claimed);

  // A third claim also pays nothing.
  const third = claimSponsor('redline-fuel', 'clean-win', stats, again.claimed);
  assert.equal(third.status, 'already-paid');
  assert.equal(third.credits, 0);
  assert.deepEqual(third.claimed, { 'redline-fuel:clean-win': true });

  // Other tasks of the same contract still pay once each.
  const hot = claimSponsor('redline-fuel', 'hot-lap', stats, third.claimed);
  assert.equal(hot.status, 'paid');
  assert.equal(hot.credits, 250);
  assert.deepEqual(hot.claimed, {
    'redline-fuel:clean-win': true,
    'redline-fuel:hot-lap': true,
  });
  const hotAgain = claimSponsor('redline-fuel', 'hot-lap', stats, hot.claimed);
  assert.equal(hotAgain.status, 'already-paid');
  assert.equal(hotAgain.credits, 0);
});

test('claimSponsor does not pay a task that is not done', () => {
  const stats = { races: 4, wins: 0, bestScore: 4999, erasDone: 0 };
  for (const taskId of ['first-tank', 'clean-win', 'hot-lap']) {
    const result = claimSponsor('redline-fuel', taskId, stats, {});
    assert.equal(result.status, 'not-done');
    assert.equal(result.paid, false);
    assert.equal(result.credits, 0);
    assert.equal(result.contractId, 'redline-fuel');
    assert.equal(result.taskId, taskId);
    assert.equal(result.key, 'redline-fuel:' + taskId);
    assert.deepEqual(result.claimed, {});
  }
  const empty = claimSponsor('redline-fuel', 'first-tank');
  assert.equal(empty.status, 'not-done');
  assert.equal(empty.credits, 0);
  const junk = claimSponsor('redline-fuel', 'first-tank', 'junk', null);
  assert.equal(junk.status, 'not-done');
  assert.equal(junk.credits, 0);
  assert.deepEqual(junk.claimed, {});

  // One more race makes the target and the same claim now pays.
  const paid = claimSponsor('redline-fuel', 'first-tank', { races: 5 });
  assert.equal(paid.status, 'paid');
  assert.equal(paid.credits, 200);
});

test('claimSponsor keeps a claimed task paid when stats later drop', () => {
  const first = claimSponsor('redline-fuel', 'first-tank', { races: 5 }, {});
  assert.equal(first.status, 'paid');
  const again = claimSponsor('redline-fuel', 'first-tank', {}, first.claimed);
  assert.equal(again.status, 'already-paid');
  assert.equal(again.paid, false);
  assert.equal(again.credits, 0);
  assert.deepEqual(again.claimed, { 'redline-fuel:first-tank': true });

  const view = sponsorProgress('redline-fuel', {}, first.claimed);
  const task = view.tasks.find((item) => item.id === 'first-tank');
  assert.equal(task.value, 0);
  assert.equal(task.done, false);
  assert.equal(task.paid, true);
  assert.equal(task.claimable, false);
  assert.equal(view.doneCount, 0);
  assert.equal(view.paidCount, 1);
  assert.equal(view.claimableCount, 0);
  assert.equal(view.claimableCredits, 0);
});

test('claimSponsor refuses an unknown task or a task of another contract', () => {
  const stats = { races: 99, wins: 99, bestScore: 999999, erasDone: 5 };
  // shop-regular is a real task, but of chrome-alley, not redline-fuel.
  const wrongContract = claimSponsor('redline-fuel', 'shop-regular', stats, {});
  assert.deepEqual(wrongContract, {
    status: 'unknown-task',
    paid: false,
    credits: 0,
    contractId: 'redline-fuel',
    taskId: 'shop-regular',
    key: null,
    claimed: {},
  });
  const noTask = claimSponsor('redline-fuel', 'nope', stats, {});
  assert.equal(noTask.status, 'unknown-task');
  assert.equal(noTask.credits, 0);
  assert.equal(noTask.key, null);
  assert.equal(Object.keys(noTask.claimed).length, 0);
  for (const junk of [undefined, null, 42, {}, []]) {
    const result = claimSponsor('redline-fuel', junk, stats, {});
    assert.equal(result.status, 'unknown-task');
    assert.equal(result.paid, false);
    assert.equal(result.credits, 0);
    assert.equal(result.taskId, null);
    assert.equal(result.key, null);
  }
  // A contract object with an unknown id is an unknown contract.
  const unknownObject = claimSponsor({ id: 'redline-fuel-2' }, 'first-tank', stats, {});
  assert.equal(unknownObject.status, 'unknown-contract');
  assert.equal(unknownObject.credits, 0);
});

test('claimSponsor handles an unknown contract safely for every input shape', () => {
  const ledger = { 'redline-fuel:first-tank': true, junk: true };
  for (const contract of ['no-such-sponsor', '', 'REDLINE-FUEL', null, undefined, 42, {}, [], { id: 'nope' }]) {
    const result = claimSponsor(contract, 'first-tank', { races: 99 }, ledger);
    assert.equal(result.status, 'unknown-contract');
    assert.equal(result.paid, false);
    assert.equal(result.credits, 0);
    assert.equal(result.contractId, null);
    assert.equal(result.key, null);
    // Known claim keys are kept in the new ledger and junk keys are dropped.
    assert.deepEqual(result.claimed, { 'redline-fuel:first-tank': true });
    assert.notEqual(result.claimed, ledger);
  }
  // Nothing is paid and the input ledger is unchanged.
  assert.deepEqual(ledger, { 'redline-fuel:first-tank': true, junk: true });
  const bare = claimSponsor('nope', 'first-tank', { races: 99 });
  assert.equal(bare.status, 'unknown-contract');
  assert.deepEqual(bare.claimed, {});
});

test('claimSponsor returns a new ledger, keeps known claims and drops junk keys', () => {
  const stats = { races: 15, wins: 0, bestScore: 0, erasDone: 0 };
  const claimed = Object.freeze({
    'redline-fuel:first-tank': true,
    'chrome-alley:shop-regular': false,
    'midnight-tire:era-tour': true,
    'not-a-real-key': true,
    'redline-fuel:not-a-task': true,
  });
  const result = claimSponsor('chrome-alley', 'shop-regular', stats, claimed);
  assert.equal(result.status, 'paid');
  assert.equal(result.paid, true);
  assert.equal(result.credits, 400);
  assert.deepEqual(result.claimed, {
    'redline-fuel:first-tank': true,
    'midnight-tire:era-tour': true,
    'chrome-alley:shop-regular': true,
  });
  assert.notEqual(result.claimed, claimed);
  // The frozen input object is unchanged.
  assert.equal(claimed['chrome-alley:shop-regular'], false);
  assert.equal(claimed['not-a-real-key'], true);

  // Junk ledgers count as an empty ledger.
  for (const junk of [null, undefined, 'junk', 42, ['chrome-alley:shop-regular']]) {
    const fresh = claimSponsor('chrome-alley', 'shop-regular', stats, junk);
    assert.equal(fresh.status, 'paid');
    assert.equal(fresh.credits, 400);
    assert.deepEqual(fresh.claimed, { 'chrome-alley:shop-regular': true });
  }
});

test('claimSponsor never changes the stats or ledger objects passed in', () => {
  const stats = Object.freeze({ races: 20, wins: 5, bestScore: 30000, erasDone: 2 });
  const claimed = Object.freeze({ 'redline-fuel:first-tank': true });
  const beforeStats = { ...stats };
  const beforeClaimed = { ...claimed };
  const result = claimSponsor('chrome-alley', 'first-era', stats, claimed);
  assert.equal(result.status, 'paid');
  assert.equal(result.credits, 350);
  assert.deepEqual(stats, beforeStats);
  assert.deepEqual(claimed, beforeClaimed);
  assert.deepEqual(result.claimed, {
    'redline-fuel:first-tank': true,
    'chrome-alley:first-era': true,
  });
  // A second call with the result ledger works the same and leaves it alone too.
  const copy = { ...result.claimed };
  const next = claimSponsor('chrome-alley', 'big-score', stats, result.claimed);
  assert.equal(next.status, 'paid');
  assert.equal(next.credits, 550);
  assert.deepEqual(result.claimed, copy);
});

test('full season: all nine sponsor tasks pay once for 4500 credits in total', () => {
  const stats = { races: 15, wins: 10, bestScore: 60000, erasDone: 3 };
  const expected = {
    'redline-fuel': 750,
    'chrome-alley': 1300,
    'midnight-tire': 2450,
  };
  let ledger = {};
  let earned = 0;
  let claimedTasks = 0;
  for (const sponsor of SPONSORS) {
    const view = sponsorProgress(sponsor, stats, ledger);
    assert.equal(view.doneCount, 3);
    assert.equal(view.claimableCount, 3);
    assert.equal(view.claimableCredits, expected[sponsor.id]);
    assert.equal(view.totalReward, expected[sponsor.id]);
    for (const task of view.tasks) {
      assert.equal(task.key, claimKey(sponsor.id, task.id));
      const result = claimSponsor(sponsor.id, task.id, stats, ledger);
      assert.equal(result.status, 'paid');
      assert.equal(result.paid, true);
      assert.equal(result.credits, task.reward);
      assert.equal(result.claimed[task.key], true);
      ledger = result.claimed;
      earned += result.credits;
      claimedTasks += 1;
    }
  }
  assert.equal(claimedTasks, 9);
  assert.equal(earned, 4500);
  assert.equal(Object.keys(ledger).length, 9);
  assert.deepEqual(ledger, {
    'redline-fuel:first-tank': true,
    'redline-fuel:clean-win': true,
    'redline-fuel:hot-lap': true,
    'chrome-alley:shop-regular': true,
    'chrome-alley:first-era': true,
    'chrome-alley:big-score': true,
    'midnight-tire:win-streak': true,
    'midnight-tire:top-score': true,
    'midnight-tire:era-tour': true,
  });
  // Second pass over all nine tasks pays nothing more.
  let again = 0;
  for (const sponsor of SPONSORS) {
    for (const task of sponsor.tasks) {
      const result = claimSponsor(sponsor.id, task.id, stats, ledger);
      assert.equal(result.status, 'already-paid');
      assert.equal(result.paid, false);
      again += result.credits;
    }
  }
  assert.equal(again, 0);
  // With everything claimed no credits are left to claim.
  for (const sponsor of SPONSORS) {
    const view = sponsorProgress(sponsor.id, stats, ledger);
    assert.equal(view.doneCount, 3);
    assert.equal(view.paidCount, 3);
    assert.equal(view.claimableCount, 0);
    assert.equal(view.claimableCredits, 0);
  }
});

test('claimKey builds one unique ledger key for every sponsor task', () => {
  assert.equal(claimKey('redline-fuel', 'first-tank'), 'redline-fuel:first-tank');
  assert.equal(claimKey('chrome-alley', 'shop-regular'), 'chrome-alley:shop-regular');
  assert.equal(claimKey('midnight-tire', 'era-tour'), 'midnight-tire:era-tour');
  const keys = [];
  for (const sponsor of SPONSORS) {
    assert.equal(sponsor.tasks.length, 3);
    for (const task of sponsor.tasks) keys.push(claimKey(sponsor.id, task.id));
  }
  assert.equal(keys.length, 9);
  assert.equal(new Set(keys).size, 9);
  for (const key of keys) {
    assert.equal(typeof key, 'string');
    assert.ok(key.includes(':'));
  }
});

