import test from 'node:test';
import assert from 'node:assert/strict';
import {
  scoreLead,
  scoreFollow,
  judgeBattle,
  DEFAULT_DT,
  MAX_DT,
} from '../src/tandem-judge.js';

// Build n copies of one sample.
function run(n, sample) {
  const out = [];
  for (let i = 0; i < n; i += 1) out.push({ ...sample });
  return out;
}

// Full marks in every lead part: angle 35 deg, 25 m/s, line 1.
const CLEAN_LEAD = { dt: 0.1, angle: 35, speed: 25, line: 1 };

// Full marks in every follow part: gap 5 m, same angle as the lead, in the drift zone.
const CLEAN_FOLLOW = { dt: 0.1, gap: 5, angle: 35, leadAngle: 35, speed: 20 };

// Lead score 45: full angle, no speed, no line.
const WEAK_LEAD = { dt: 0.1, angle: 25, speed: 8, line: 0 };

// Follow score 50: half gap, no angle match, full zone time (explicit inZone).
const WEAK_FOLLOW = { dt: 0.1, gap: 14, angle: 0, leadAngle: 35, speed: 20, inZone: 1 };

// Follow score 80: gap 14 m is half of the gap curve, full angle match, 5 s in the zone.
const CLOSE_A_FOLLOW = { dt: 0.1, gap: 14, angle: 35, leadAngle: 35, speed: 20 };

// Follow score 77: gap 14.9 m is 0.425 of the gap curve, full angle match, 5 s in the zone.
const CLOSE_B_FOLLOW = { dt: 0.1, gap: 14.9, angle: 35, leadAngle: 35, speed: 20 };

// ---------------------------------------------------------------- clean pass

test('clean pass: a clean lead run scores 100', () => {
  const result = scoreLead(run(30, CLEAN_LEAD));
  assert.equal(result.role, 'lead');
  assert.equal(result.score, 100);
  assert.equal(result.valid, true);
  assert.equal(result.crashed, false);
  assert.equal(result.crashAt, -1);
  assert.equal(result.samples, 30);
  assert.equal(result.ignored, 0);
  assert.equal(result.seconds, 3);
  assert.deepEqual(result.breakdown, { angle: 1, speed: 1, line: 1 });
});

test('clean pass: a clean follow run scores 100 and counts drift zone time', () => {
  const result = scoreFollow(run(60, CLEAN_FOLLOW));
  assert.equal(result.role, 'follow');
  assert.equal(result.score, 100);
  assert.equal(result.valid, true);
  assert.equal(result.crashed, false);
  assert.equal(result.samples, 60);
  assert.equal(result.ignored, 0);
  assert.equal(result.seconds, 6);
  assert.equal(result.zoneSeconds, 6);
  assert.deepEqual(result.breakdown, { gap: 1, angleMatch: 1, zoneTime: 1 });
});

test('clean pass: the clean driver wins the battle', () => {
  const battle = judgeBattle({
    aLead: run(30, CLEAN_LEAD),
    aFollow: run(50, CLEAN_FOLLOW),
    bLead: run(20, WEAK_LEAD),
    bFollow: run(50, WEAK_FOLLOW),
  });
  assert.equal(battle.winner, 'a');
  assert.equal(battle.margin, 52.5);
  assert.equal(battle.a.lead.score, 100);
  assert.equal(battle.a.follow.score, 100);
  assert.equal(battle.a.score, 100);
  assert.equal(battle.b.lead.score, 45);
  assert.equal(battle.b.follow.score, 50);
  assert.equal(battle.b.score, 47.5);
  assert.equal(battle.runs.length, 2);
  assert.equal(battle.runs[0].lead, 'a');
  assert.equal(battle.runs[0].follow, 'b');
  assert.equal(battle.runs[0].winner, 'lead');
  assert.equal(battle.runs[1].lead, 'b');
  assert.equal(battle.runs[1].follow, 'a');
  assert.equal(battle.runs[1].winner, 'follow');
});

test('follow score: angle match needs both cars drifting the same way', () => {
  const opposite = scoreFollow(run(50, { dt: 0.1, gap: 5, angle: -35, leadAngle: 35, speed: 20 }));
  assert.equal(opposite.breakdown.gap, 1);
  assert.equal(opposite.breakdown.angleMatch, 0);
  assert.equal(opposite.breakdown.zoneTime, 1);
  assert.equal(opposite.score, 70);

  const straight = scoreFollow(run(50, { dt: 0.1, gap: 5, angle: 0, leadAngle: 0, speed: 20, inZone: 1 }));
  assert.equal(straight.breakdown.angleMatch, 0);
  assert.equal(straight.score, 70);
});

// ---------------------------------------------------------------- close battle

test('close battle: 1.5 points separate the drivers', () => {
  const battle = judgeBattle({
    aLead: run(30, CLEAN_LEAD),
    aFollow: run(50, CLOSE_A_FOLLOW),
    bLead: run(30, CLEAN_LEAD),
    bFollow: run(50, CLOSE_B_FOLLOW),
  });
  assert.equal(battle.winner, 'a');
  assert.equal(battle.margin, 1.5);
  assert.equal(battle.a.lead.score, 100);
  assert.equal(battle.a.follow.score, 80);
  assert.equal(battle.a.score, 90);
  assert.equal(battle.b.lead.score, 100);
  assert.equal(battle.b.follow.score, 77);
  assert.equal(battle.b.score, 88.5);
  assert.equal(battle.runs[0].winner, 'lead');
  assert.equal(battle.runs[1].winner, 'lead');
});

test('close battle: swapping the drivers gives b the win by the same margin', () => {
  const battle = judgeBattle({
    aLead: run(30, CLEAN_LEAD),
    aFollow: run(50, CLOSE_B_FOLLOW),
    bLead: run(30, CLEAN_LEAD),
    bFollow: run(50, CLOSE_A_FOLLOW),
  });
  assert.equal(battle.winner, 'b');
  assert.equal(battle.margin, 1.5);
  assert.equal(battle.a.score, 88.5);
  assert.equal(battle.b.score, 90);
});

test('close battle: the judge accepts run results that are already scored', () => {
  const aLead = scoreLead(run(30, CLEAN_LEAD));
  const aFollow = scoreFollow(run(50, CLOSE_A_FOLLOW));
  const bLead = scoreLead(run(30, CLEAN_LEAD));
  const bFollow = scoreFollow(run(50, CLOSE_B_FOLLOW));
  const battle = judgeBattle({ aLead, aFollow, bLead, bFollow });
  assert.equal(battle.winner, 'a');
  assert.equal(battle.margin, 1.5);
  assert.equal(battle.a.lead, aLead);
  assert.equal(battle.b.follow, bFollow);
});

// ---------------------------------------------------------------- crash

test('crash: a lead crash scores 0 and ignores later samples', () => {
  const crash = { dt: 0.1, crashed: 1, angle: 35, speed: 25, line: 1 };
  const samples = [...run(20, CLEAN_LEAD), crash, ...run(20, CLEAN_LEAD)];
  const result = scoreLead(samples);
  assert.equal(result.score, 0);
  assert.equal(result.valid, false);
  assert.equal(result.crashed, true);
  assert.equal(result.crashAt, 20);
  assert.equal(result.samples, 20);
  assert.equal(result.ignored, 21);
  assert.equal(result.seconds, 2);
  assert.deepEqual(result.breakdown, { angle: 0, speed: 0, line: 0 });
});

test('crash: a follow crash scores 0', () => {
  const crash = { dt: 0.1, crashed: true };
  const samples = [...run(10, CLEAN_FOLLOW), crash, ...run(10, CLEAN_FOLLOW)];
  const result = scoreFollow(samples);
  assert.equal(result.score, 0);
  assert.equal(result.valid, false);
  assert.equal(result.crashed, true);
  assert.equal(result.crashAt, 10);
  assert.equal(result.samples, 10);
  assert.equal(result.ignored, 11);
  assert.equal(result.seconds, 1);
  assert.equal(result.zoneSeconds, 0);
  assert.deepEqual(result.breakdown, { gap: 0, angleMatch: 0, zoneTime: 0 });
});

test('crash: battle result counts the crashed run as zero', () => {
  const crash = [...run(10, CLEAN_LEAD), { crashed: 1 }, ...run(10, CLEAN_LEAD)];
  const battle = judgeBattle({
    aLead: run(30, CLEAN_LEAD),
    aFollow: run(50, CLEAN_FOLLOW),
    bLead: crash,
    bFollow: run(50, WEAK_FOLLOW),
  });
  assert.equal(battle.winner, 'a');
  assert.equal(battle.a.score, 100);
  assert.equal(battle.b.lead.score, 0);
  assert.equal(battle.b.lead.crashed, true);
  assert.equal(battle.b.follow.score, 50);
  assert.equal(battle.b.score, 25);
  assert.equal(battle.margin, 75);
  assert.equal(battle.runs[0].winner, 'lead');
  assert.equal(battle.runs[1].winner, 'follow');
});

test('crash: a crash on the first sample is safe and two crashed drivers tie', () => {
  const first = scoreLead([{ crashed: 1 }]);
  assert.equal(first.score, 0);
  assert.equal(first.samples, 0);
  assert.equal(first.ignored, 1);
  assert.equal(first.crashAt, 0);

  const battle = judgeBattle({
    aLead: [{ crashed: 1 }],
    aFollow: [{ crashed: 1 }],
    bLead: [{ crashed: 1 }],
    bFollow: [{ crashed: 1 }],
  });
  assert.equal(battle.winner, 'tie');
  assert.equal(battle.margin, 0);
  assert.equal(battle.a.score, 0);
  assert.equal(battle.b.score, 0);
});

// ---------------------------------------------------------------- missing samples

test('missing samples: bad lead entries are skipped and missing fields score 0', () => {
  const samples = [
    null,
    undefined,
    {},
    { dt: 0.1, angle: NaN, speed: 'fast', line: null },
    { dt: 0.1, angle: 35 },
    'bad',
  ];
  const result = scoreLead(samples);
  assert.equal(result.valid, true);
  assert.equal(result.samples, 1);
  assert.equal(result.ignored, 5);
  assert.equal(result.seconds, 0.1);
  assert.equal(result.score, 45);
  assert.equal(result.breakdown.angle, 1);
  assert.equal(result.breakdown.speed, 0);
  assert.equal(result.breakdown.line, 0);
});

test('missing samples: bad follow entries are skipped and a missing lead angle scores 0 match', () => {
  const good = { dt: 0.1, gap: 5, angle: 35, speed: 20, inZone: 1 };
  const samples = [null, ...run(50, good), undefined, 'bad', { dt: 0.1, gap: NaN }];
  const result = scoreFollow(samples);
  assert.equal(result.valid, true);
  assert.equal(result.samples, 50);
  assert.equal(result.ignored, 4);
  assert.equal(result.seconds, 5);
  assert.equal(result.zoneSeconds, 5);
  assert.equal(result.breakdown.gap, 1);
  assert.equal(result.breakdown.angleMatch, 0);
  assert.equal(result.breakdown.zoneTime, 1);
  assert.equal(result.score, 70);
});

test('missing samples: non-array input and missing runs never throw', () => {
  assert.equal(scoreLead(null).score, 0);
  assert.equal(scoreLead(undefined).valid, false);
  assert.equal(scoreLead({ length: 2 }).samples, 0);
  assert.equal(scoreFollow('nope').score, 0);
  assert.equal(scoreFollow().valid, false);

  const battle = judgeBattle({ aLead: run(30, CLEAN_LEAD) });
  assert.equal(battle.winner, 'a');
  assert.equal(battle.margin, 50);
  assert.equal(battle.a.lead.score, 100);
  assert.equal(battle.a.follow.valid, false);
  assert.equal(battle.a.follow.samples, 0);
  assert.equal(battle.a.score, 50);
  assert.equal(battle.b.score, 0);
});

test('missing samples: dt defaults, clamps and ignores bad values', () => {
  const noDt = [];
  for (let i = 0; i < 60; i += 1) noDt.push({ angle: 35, speed: 25, line: 1 });
  const withDefault = scoreLead(noDt);
  assert.equal(withDefault.seconds, 1);
  assert.equal(withDefault.score, 100);

  const capped = scoreLead([{ dt: 10, angle: 35, speed: 25, line: 1 }]);
  assert.equal(capped.seconds, MAX_DT);

  const negative = scoreLead([{ dt: -1, angle: 35, speed: 25, line: 1 }]);
  assert.equal(negative.seconds, Math.round(DEFAULT_DT * 100) / 100);
});

// ---------------------------------------------------------------- empty input

test('empty input: no samples gives zero scores and valid false', () => {
  const lead = scoreLead([]);
  assert.equal(lead.score, 0);
  assert.equal(lead.valid, false);
  assert.equal(lead.crashed, false);
  assert.equal(lead.crashAt, -1);
  assert.equal(lead.samples, 0);
  assert.equal(lead.ignored, 0);
  assert.equal(lead.seconds, 0);
  assert.deepEqual(lead.breakdown, { angle: 0, speed: 0, line: 0 });

  const follow = scoreFollow([]);
  assert.equal(follow.score, 0);
  assert.equal(follow.valid, false);
  assert.equal(follow.crashed, false);
  assert.equal(follow.samples, 0);
  assert.equal(follow.zoneSeconds, 0);
  assert.deepEqual(follow.breakdown, { gap: 0, angleMatch: 0, zoneTime: 0 });
});

test('empty input: a battle with no samples is a tie at 0', () => {
  const battles = [
    judgeBattle({}),
    judgeBattle(),
    judgeBattle(null),
    judgeBattle({ aLead: [], aFollow: [], bLead: [], bFollow: [] }),
  ];
  for (const battle of battles) {
    assert.equal(battle.winner, 'tie');
    assert.equal(battle.margin, 0);
    assert.equal(battle.a.score, 0);
    assert.equal(battle.b.score, 0);
    assert.equal(battle.a.lead.valid, false);
    assert.equal(battle.a.follow.valid, false);
    assert.equal(battle.runs[0].winner, 'tie');
    assert.equal(battle.runs[1].winner, 'tie');
  }
});
