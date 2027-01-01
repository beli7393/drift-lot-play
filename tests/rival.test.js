import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SKILL_LEVELS,
  SPEED_MIN,
  SPEED_MAX,
  SPEED_NEUTRAL_GAP,
  SPEED_GAP_SPAN,
  SPEED_MULT_MIN,
  SPEED_MULT_MAX,
  LINE_OFFSET,
  MAX_DT,
  MISTAKE_STEER,
  WIN_MARGIN,
  rivalSpeed,
  rivalLine,
  rivalSkill,
  rivalMistake,
  afterWin,
} from '../src/rival.js';

function close(actual, expected, message) {
  assert.ok(
    Math.abs(actual - expected) < 1e-9,
    (message || 'value') + ': ' + actual + ' is not near ' + expected,
  );
}

// Random source that returns the given values in order and repeats.
function queueRandom(values) {
  let index = 0;
  return () => {
    const value = values[index % values.length];
    index += 1;
    return value;
  };
}

// Small repeatable random source that returns 0 to under 1.
function lcg(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

test('constants: gap 5 is neutral and the speed multiplier limits are 0.75 and 1.25', () => {
  assert.equal(SPEED_NEUTRAL_GAP, 5);
  assert.equal(SPEED_GAP_SPAN, 15);
  assert.equal(SPEED_MULT_MIN, 0.75);
  assert.equal(SPEED_MULT_MAX, 1.25);
  assert.equal(SPEED_MIN, 0);
  assert.equal(SPEED_MAX, 80);
  assert.equal(LINE_OFFSET, 0.75);
  assert.equal(MAX_DT, 0.5);
  assert.equal(MISTAKE_STEER, 0.25);
  assert.equal(WIN_MARGIN, 15);
  // At gap 5 the multiplier is 1, so the rival matches the player speed.
  assert.equal(rivalSpeed(20, 5), 20);
  // The two ends of the multiplier clamp: 20 * 0.75 and 20 * 1.25.
  assert.equal(rivalSpeed(20, 8.75), 25);
  assert.equal(rivalSpeed(20, 1.25), 15);
});

test('rivalSpeed speeds up the rival when it is far behind the player', () => {
  // Positive gap: the player is ahead, so the rival is behind.
  assert.ok(rivalSpeed(20, 20) > 20);
  assert.ok(rivalSpeed(20, 50) > 20);
  assert.equal(rivalSpeed(20, 8.75), 25);
  assert.equal(rivalSpeed(20, 8), 24); // 1 + 3/15 = 1.2
  assert.equal(rivalSpeed(20, 7), 22.667); // 1 + 2/15
  assert.equal(rivalSpeed(20, 6), 21.333); // 1 + 1/15
  // A bigger gap never gives a lower speed in the open part of the curve.
  let last = 0;
  for (let gap = 1; gap <= 25; gap += 0.25) {
    const speed = rivalSpeed(20, gap);
    assert.ok(speed >= last, 'gap ' + gap + ': ' + speed + ' < ' + last);
    last = speed;
  }
  assert.equal(last, 25);
});

test('rivalSpeed eases off the rival when it is far ahead of the player', () => {
  // Negative gap: the rival is ahead of the player.
  assert.ok(rivalSpeed(20, -10) < 20);
  assert.equal(rivalSpeed(20, -10), 15);
  assert.equal(rivalSpeed(20, -50), 15);
  assert.equal(rivalSpeed(20, 1.25), 15);
  assert.equal(rivalSpeed(20, 2), 16); // 1 - 3/15 = 0.8
  assert.equal(rivalSpeed(20, 3.5), 18); // 1 - 1.5/15 = 0.9
  assert.equal(rivalSpeed(20, 4), 18.667); // 1 - 1/15
  assert.equal(rivalSpeed(20, 0), 15); // gap 0 sits on the lower clamp
  // More gap never gives a lower speed between 0 and 5 metres.
  let last = 15;
  for (let gap = 0; gap <= 5; gap += 0.25) {
    const speed = rivalSpeed(20, gap);
    assert.ok(speed >= last, 'gap ' + gap + ': ' + speed + ' < ' + last);
    last = speed;
  }
  assert.equal(last, 20);
});

test('rivalSpeed clamps the gap multiplier at -0.25 and +0.25', () => {
  // Upper clamp: any gap of 8.75 m or more behind gives the same 1.25x speed.
  for (const gap of [8.75, 9, 10, 20, 100, 10000]) {
    assert.equal(rivalSpeed(20, gap), 25, 'gap ' + gap);
  }
  // Lower clamp: any gap of 1.25 m or more ahead gives the same 0.75x speed.
  for (const gap of [1.25, 1, 0, -5, -10, -100, -10000]) {
    assert.equal(rivalSpeed(20, gap), 15, 'gap ' + gap);
  }
  // Just inside the clamps the formula still moves.
  assert.equal(rivalSpeed(20, 8.5), 24.667); // 1 + 3.5/15
  assert.equal(rivalSpeed(20, 1.5), 15.333); // 1 - 3.5/15
  // The multiplier is exactly 1 + clamp((gap - 5) / 15, -0.25, 0.25).
  for (const gap of [-30, -7, -2, 0, 2.5, 5, 7.5, 12, 40]) {
    const raw = (gap - 5) / 15;
    const mult = 1 + Math.max(-0.25, Math.min(0.25, raw));
    const expected = Math.round(20 * mult * 1000) / 1000;
    close(rivalSpeed(20, gap), expected, 'gap ' + gap);
  }
});

test('rivalSpeed clamps the result to sane speeds', () => {
  // Fast player: the rival never goes over SPEED_MAX.
  assert.equal(SPEED_MAX, 80);
  assert.equal(rivalSpeed(70, 20), 80); // 87.5 -> 80
  assert.equal(rivalSpeed(80, 20), 80); // 100 -> 80
  assert.equal(rivalSpeed(80, 5), 80);
  assert.equal(rivalSpeed(100, 5), 80);
  assert.equal(rivalSpeed(1000, -100), 80); // 750 -> 80
  // Zero or negative player speed: the rival stands still.
  assert.equal(SPEED_MIN, 0);
  assert.equal(rivalSpeed(0, 20), 0);
  assert.equal(rivalSpeed(0, -20), 0);
  assert.equal(rivalSpeed(-20, 20), 0);
  assert.equal(rivalSpeed(0.05, -50), 0.038); // 0.0375 rounds up to 0.038
  // The result stays in range for a spread of inputs.
  for (const speed of [0, 0.1, 1, 5, 13.5, 26, 40, 64, 79.9, 80, 200]) {
    for (const gap of [-100, -10, 0, 5, 10, 100]) {
      const out = rivalSpeed(speed, gap);
      assert.ok(out >= SPEED_MIN && out <= SPEED_MAX, speed + ' / ' + gap + ': ' + out);
      assert.ok(Number.isFinite(out));
    }
  }
});

test('rivalSpeed treats junk as 0 speed or gap 0', () => {
  assert.equal(rivalSpeed('20', 20), 0);
  assert.equal(rivalSpeed(null, 20), 0);
  assert.equal(rivalSpeed(undefined, 20), 0);
  assert.equal(rivalSpeed(NaN, 20), 0);
  assert.equal(rivalSpeed(Infinity, 20), 0);
  assert.equal(rivalSpeed(true, 20), 0);
  assert.equal(rivalSpeed({}, 20), 0);
  // Junk gap counts as gap 0, which gives the 0.75x floor.
  assert.equal(rivalSpeed(20, '20'), 15);
  assert.equal(rivalSpeed(20, NaN), 15);
  assert.equal(rivalSpeed(20, Infinity), 15);
  assert.equal(rivalSpeed(20), 15);
  assert.equal(rivalSpeed(20, null), 15);
  assert.equal(rivalSpeed(20, {}), 15);
  // Results are rounded to 3 decimals.
  assert.equal(rivalSpeed(7, 1), 5.25);
  assert.equal(rivalSpeed(1, 8), 1.2);
  assert.equal(rivalSpeed(1, 6), 1.067);
});

test('rivalLine follows the player line with a small offset, never the same place', () => {
  assert.equal(LINE_OFFSET, 0.75);
  assert.ok(LINE_OFFSET > 0 && LINE_OFFSET <= 1.5);
  const line = (progress) => 4 * Math.sin(progress);
  for (const progress of [0, 0.25, 0.5, 1, 2.5]) {
    const base = line(progress);
    const expected = Math.round((base + LINE_OFFSET) * 1000) / 1000;
    const target = rivalLine(progress, line);
    assert.equal(target, expected);
    assert.ok(Math.abs(target - base - LINE_OFFSET) <= 0.0005 + 1e-9);
    assert.notEqual(target, base);
  }
  // A straight line at x metres: the target sits LINE_OFFSET metres beside it.
  assert.equal(rivalLine(10, (p) => p * 0.5), 5.75);
  assert.equal(rivalLine(0, () => 0), 0.75);
  assert.equal(rivalLine(3, () => -2), -1.25);
  // An object with an at(progress) method works like a function.
  let seen = null;
  const curve = {
    at(progress) {
      seen = progress;
      return 2 * progress + 1;
    },
  };
  assert.equal(rivalLine(1.5, curve), 4.75); // 2 * 1.5 + 1 + 0.75
  assert.equal(seen, 1.5);
  // Different progress gives a different target on a real curve.
  assert.notEqual(rivalLine(0, line), rivalLine(1, line));
});

test('rivalLine treats junk progress as 0 and junk or missing curves as a flat line', () => {
  const line = (progress) => progress * 10;
  assert.equal(rivalLine(0.5, line), 5.75);
  // Junk progress counts as 0.
  for (const junk of [undefined, null, '0.5', NaN, Infinity, {}, [], true]) {
    assert.equal(rivalLine(junk, line), 0.75, 'progress ' + String(junk));
  }
  // Missing curve, wrong shape or junk curve value counts as line 0.
  assert.equal(rivalLine(2, null), 0.75);
  assert.equal(rivalLine(2, undefined), 0.75);
  assert.equal(rivalLine(2, 42), 0.75);
  assert.equal(rivalLine(2, {}), 0.75);
  assert.equal(rivalLine(2, () => NaN), 0.75);
  assert.equal(rivalLine(2, () => Infinity), 0.75);
  assert.equal(rivalLine(2, () => '5'), 0.75);
  assert.equal(rivalLine(2, { at: 42 }), 0.75);
  // The line value is rounded together with the offset to 3 decimals.
  assert.equal(rivalLine(1, { at: () => 1.23456 }), 1.985);
  // The curve gets the same progress value the caller passed in.
  const seen = [];
  rivalLine(-2.5, (progress) => {
    seen.push(progress);
    return 0;
  });
  assert.deepEqual(seen, [-2.5]);
});

test('rivalSkill: rookie, pro and ace lower mistake chance and reaction time in order', () => {
  assert.deepEqual(SKILL_LEVELS, ['rookie', 'pro', 'ace']);
  const skills = SKILL_LEVELS.map((level) => rivalSkill(level));
  assert.equal(skills.length, 3);
  for (let index = 0; index < skills.length; index += 1) {
    const skill = skills[index];
    assert.ok(skill);
    assert.deepEqual(Object.keys(skill).sort(), ['index', 'level', 'mistakeChance', 'reactionTime']);
    assert.equal(skill.level, SKILL_LEVELS[index]);
    assert.equal(skill.index, index);
    assert.ok(Number.isFinite(skill.mistakeChance) && skill.mistakeChance > 0 && skill.mistakeChance < 1);
    assert.ok(Number.isFinite(skill.reactionTime) && skill.reactionTime > 0);
    assert.ok(Object.isFrozen(skill));
    if (index > 0) {
      const before = skills[index - 1];
      assert.ok(skill.mistakeChance < before.mistakeChance, skill.level + ': mistake chance should drop');
      assert.ok(skill.reactionTime < before.reactionTime, skill.level + ': reaction time should drop');
    }
  }
  assert.deepEqual(skills.map((skill) => skill.mistakeChance), [0.4, 0.2, 0.1]);
  assert.deepEqual(skills.map((skill) => skill.reactionTime), [0.4, 0.25, 0.15]);
  // Every call gives the same frozen object.
  assert.equal(rivalSkill('pro'), rivalSkill('pro'));
  assert.equal(rivalSkill('rookie'), skills[0]);
});

test('rivalSkill ignores case and outer spaces and gives null for unknown levels', () => {
  assert.equal(rivalSkill('  PRO  ').level, 'pro');
  assert.equal(rivalSkill('\tAce\n').level, 'ace');
  assert.equal(rivalSkill('Rookie').index, 0);
  for (const junk of [
    'nope',
    '',
    '   ',
    'rookie-2',
    'rookie pro',
    'constructor',
    'toString',
    '__proto__',
    null,
    undefined,
    0,
    1,
    42,
    true,
    {},
    [],
    ['pro'],
    { level: 'pro' },
  ]) {
    assert.equal(rivalSkill(junk), null, 'level ' + String(junk));
  }
});

test('rivalMistake returns a short steer error with the level reaction time when it errs', () => {
  // First random is under the chance (0.4 * 0.5 = 0.2), second picks the sign.
  const negative = rivalMistake({ level: 'rookie', random: queueRandom([0.01, 0.1]) }, 0.5);
  assert.deepEqual(negative, { steer: -MISTAKE_STEER, duration: 0.4 });
  assert.equal(negative.steer, -0.25);

  const positive = rivalMistake({ level: 'rookie', random: queueRandom([0.01, 0.9]) }, 0.5);
  assert.deepEqual(positive, { steer: MISTAKE_STEER, duration: 0.4 });
  assert.ok(Math.abs(positive.steer) <= 0.5);
  assert.ok(positive.duration > 0 && positive.duration <= 0.5);

  // Sign boundary: 0.5 is positive, just under 0.5 is negative.
  assert.equal(rivalMistake({ level: 'rookie', random: queueRandom([0, 0.499]) }, 0.5).steer, -MISTAKE_STEER);
  assert.equal(rivalMistake({ level: 'rookie', random: queueRandom([0, 0.5]) }, 0.5).steer, MISTAKE_STEER);

  // Each level uses its own reaction time as the error length.
  for (const level of SKILL_LEVELS) {
    const miss = rivalMistake({ level, random: () => 0 }, 0.5);
    assert.equal(miss.duration, rivalSkill(level).reactionTime);
    assert.equal(Math.abs(miss.steer), MISTAKE_STEER);
  }

  // Each call gives a new result object and leaves the state alone.
  const state = Object.freeze({ level: 'pro', random: () => 0 });
  const a = rivalMistake(state, 0.5);
  const b = rivalMistake(state, 0.5);
  assert.notEqual(a, b);
  assert.deepEqual(a, b);
});

test('rivalMistake gives null when the roll is over the chance or the input is bad', () => {
  // A roll equal to or over the chance is not a mistake.
  // Rookie chance at dt 0.5 is 0.2, pro is 0.1, ace is 0.05.
  assert.equal(rivalMistake({ level: 'rookie', random: () => 0.2 }, 0.5), null);
  assert.equal(rivalMistake({ level: 'rookie', random: () => 0.21 }, 0.5), null);
  assert.equal(rivalMistake({ level: 'pro', random: () => 0.1 }, 0.5), null);
  assert.equal(rivalMistake({ level: 'ace', random: () => 0.05 }, 0.5), null);
  assert.equal(rivalMistake({ level: 'ace', random: () => 0.99 }, 0.5), null);

  // Bad dt: 0, negative or junk.
  for (const dt of [0, -1, -0.001, NaN, Infinity, '0.5', null, undefined, {}]) {
    assert.equal(rivalMistake({ level: 'rookie', random: () => 0 }, dt), null, 'dt ' + String(dt));
  }

  // Bad level or bad state.
  for (const state of [
    null,
    undefined,
    'rookie',
    42,
    [],
    {},
    { level: 'nope', random: () => 0 },
    { level: 'constructor', random: () => 0 },
  ]) {
    assert.equal(rivalMistake(state, 0.5), null, 'state ' + JSON.stringify(state));
  }

  // A junk random return counts as 1, so there is no mistake.
  for (const junk of [NaN, Infinity, -Infinity, '0', null, undefined, {}, 1, 2]) {
    assert.equal(rivalMistake({ level: 'rookie', random: () => junk }, 0.5), null, 'random ' + String(junk));
  }

  // Level lookup ignores case and outer spaces in the state too.
  assert.notEqual(rivalMistake({ level: '  ROOKIE  ', random: () => 0 }, 0.5), null);
});

test('rivalMistake clamps dt to MAX_DT and scales the chance with dt', () => {
  assert.equal(MAX_DT, 0.5);
  // Rookie chance is 0.4 * dt: 0.04 at 0.1 s, 0.1 at 0.25 s, 0.2 at 0.5 s.
  assert.notEqual(rivalMistake({ level: 'rookie', random: () => 0.03 }, 0.1), null);
  assert.equal(rivalMistake({ level: 'rookie', random: () => 0.05 }, 0.1), null);
  assert.equal(rivalMistake({ level: 'rookie', random: () => 0.15 }, 0.25), null);
  assert.notEqual(rivalMistake({ level: 'rookie', random: () => 0.15 }, 0.5), null);
  // A huge dt is cut to 0.5 s, so the chance is 0.2 and not 1.
  assert.equal(rivalMistake({ level: 'rookie', random: () => 0.25 }, 100), null);
  assert.equal(rivalMistake({ level: 'rookie', random: () => 0.25 }, 0.5), null);
  assert.notEqual(rivalMistake({ level: 'rookie', random: () => 0.19 }, 100), null);
});

test('rivalMistake mistake rate per level: the same roll errs more for rookie than pro and ace', () => {
  // At dt 0.5 the chances are 0.2 (rookie), 0.1 (pro) and 0.05 (ace).
  const at = (roll) => SKILL_LEVELS.map((level) => {
    const miss = rivalMistake({ level, random: () => roll }, 0.5);
    return miss === null ? null : miss.steer;
  });

  assert.deepEqual(at(0.15), [-MISTAKE_STEER, null, null]); // rookie only
  assert.deepEqual(at(0.07), [-MISTAKE_STEER, -MISTAKE_STEER, null]); // rookie and pro
  assert.deepEqual(at(0.04), [-MISTAKE_STEER, -MISTAKE_STEER, -MISTAKE_STEER]); // all three
  // The chance edges: 0.2, 0.1 and 0.05.
  assert.deepEqual(at(0.2), [null, null, null]);
  assert.deepEqual(at(0.1), [-MISTAKE_STEER, null, null]);
  assert.deepEqual(at(0.05), [-MISTAKE_STEER, -MISTAKE_STEER, null]);
});

test('rivalMistake: over many steps the mistake rate follows each level mistake chance', () => {
  const steps = 4000;
  const dt = 0.5;
  const seconds = steps * dt;
  const counts = {};
  for (const level of SKILL_LEVELS) {
    const state = { level, random: lcg(20261229) };
    let mistakes = 0;
    for (let step = 0; step < steps; step += 1) {
      if (rivalMistake(state, dt) !== null) mistakes += 1;
    }
    counts[level] = mistakes;
    const expected = rivalSkill(level).mistakeChance * seconds;
    assert.ok(
      mistakes > expected * 0.8 && mistakes < expected * 1.2,
      level + ': ' + mistakes + ' mistakes, expected about ' + expected,
    );
  }
  assert.ok(counts.rookie > counts.pro, 'rookie should err more than pro');
  assert.ok(counts.pro > counts.ace, 'pro should err more than ace');
  // About twice as many mistakes at each step down.
  assert.ok(counts.rookie > counts.pro * 1.5, 'rookie/pro ratio: ' + counts.rookie + '/' + counts.pro);
  assert.ok(counts.pro > counts.ace * 1.5, 'pro/ace ratio: ' + counts.pro + '/' + counts.ace);
});

test('afterWin returns the next level skill bumps after a win by 15 or more', () => {
  const rookieToPro = afterWin(15, 'rookie');
  assert.deepEqual(rookieToPro, {
    from: 'rookie',
    level: 'pro',
    index: 1,
    mistakeChance: 0.2,
    reactionTime: 0.25,
    mistakeChanceDelta: -0.2,
    reactionTimeDelta: -0.15,
  });
  assert.ok(Object.isFrozen(rookieToPro));

  const proToAce = afterWin(40, 'pro');
  assert.deepEqual(proToAce, {
    from: 'pro',
    level: 'ace',
    index: 2,
    mistakeChance: 0.1,
    reactionTime: 0.15,
    mistakeChanceDelta: -0.1,
    reactionTimeDelta: -0.1,
  });
  assert.ok(Object.isFrozen(proToAce));

  // Level lookup ignores case and outer spaces, and any margin over 15 works.
  assert.deepEqual(afterWin(15.5, '  ROOKIE  '), rookieToPro);
  assert.deepEqual(afterWin(1000, 'Pro'), proToAce);

  // Each bump matches the real skill of the next level.
  for (const from of ['rookie', 'pro']) {
    const bump = afterWin(WIN_MARGIN, from);
    const current = rivalSkill(from);
    const next = rivalSkill(bump.level);
    assert.equal(bump.level, SKILL_LEVELS[current.index + 1]);
    assert.equal(bump.mistakeChance, next.mistakeChance);
    assert.equal(bump.reactionTime, next.reactionTime);
    close(bump.mistakeChanceDelta, next.mistakeChance - current.mistakeChance, 'chance delta');
    close(bump.reactionTimeDelta, next.reactionTime - current.reactionTime, 'reaction delta');
    assert.ok(bump.mistakeChance < current.mistakeChance);
    assert.ok(bump.reactionTime < current.reactionTime);
  }
});

test('afterWin returns null for a small win, the top level, or bad input', () => {
  // Under 15 is not a big win.
  for (const margin of [14.999, 14, 10, 0, -5, -100]) {
    assert.equal(afterWin(margin, 'rookie'), null, 'margin ' + margin);
    assert.equal(afterWin(margin, 'pro'), null, 'margin ' + margin);
  }
  // Ace is already the top level: nothing to bump.
  assert.equal(afterWin(15, 'ace'), null);
  assert.equal(afterWin(100, 'ace'), null);
  // Bad margins.
  for (const margin of [undefined, null, '20', NaN, Infinity, -Infinity, true, {}, [], [20]]) {
    assert.equal(afterWin(margin, 'rookie'), null, 'margin ' + String(margin));
  }
  // Bad or unknown levels.
  for (const level of [undefined, null, '', 'nope', 'constructor', 0, 1, {}, [], 'ace-2']) {
    assert.equal(afterWin(30, level), null, 'level ' + String(level));
  }
  // Exactly 15 bumps; just under does not.
  assert.notEqual(afterWin(15, 'pro'), null);
  assert.equal(afterWin(14.999999, 'pro'), null);
});
