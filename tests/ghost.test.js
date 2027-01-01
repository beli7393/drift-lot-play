import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GHOST_PREFIX,
  SAMPLE_STEP,
  MAX_SAMPLES,
  MAX_BLOB_LENGTH,
  MAX_TIME,
  MAX_COORD,
  MAX_ANGLE,
  MAX_SPEED,
  createRecorder,
  createPlayer,
  encodeGhost,
  decodeGhost,
} from '../src/ghost.js';

const ZERO = { x: 0, z: 0, angle: 0, speed: 0 };

function near(actual, expected, message) {
  assert.ok(
    Math.abs(actual - expected) < 1e-9,
    (message || 'value') + ': ' + actual + ' is not near ' + expected,
  );
}

test('encodeGhost and decodeGhost survive a round trip with 2 decimals', () => {
  assert.equal(GHOST_PREFIX, 'g1~');
  // The example from the module header.
  assert.equal(encodeGhost([{ t: 0, x: 1.5, z: -2, angle: 0.5, speed: 10 }]), 'g1~0_46_-5k_1e_rs');
  assert.deepEqual(decodeGhost('g1~0_46_-5k_1e_rs'), [{ t: 0, x: 1.5, z: -2, angle: 0.5, speed: 10 }]);

  const samples = [
    { t: 0, x: 0, z: 0, angle: 0, speed: 0 },
    { t: 0.5, x: 12.34, z: -56.78, angle: 1.57, speed: 88.5 },
    { t: 1, x: 25.5, z: -100.01, angle: -3.1, speed: 101.25 },
    { t: 1.75, x: -0.07, z: 4.2, angle: 0.25, speed: 64 },
  ];
  const blob = encodeGhost(samples);
  assert.equal(typeof blob, 'string');
  assert.ok(blob.startsWith('g1~'));
  assert.ok(/^[A-Za-z0-9_.~-]+$/.test(blob), blob);
  const back = decodeGhost(blob);
  assert.deepEqual(back, samples);
  assert.notEqual(back, samples);
  assert.notEqual(back[1], samples[1]);
  // A second round trip gives the same blob and the same samples.
  assert.equal(encodeGhost(back), blob);
  assert.deepEqual(decodeGhost(encodeGhost(back)), back);

  // 2 decimals: more decimals are rounded with Math.round(value * 100) / 100.
  const precise = [{ t: 0.126, x: 1.234, z: -2.678, angle: 0.984, speed: 10.556 }];
  assert.deepEqual(decodeGhost(encodeGhost(precise)), [
    { t: 0.13, x: 1.23, z: -2.68, angle: 0.98, speed: 10.56 },
  ]);
});

test('empty run: empty recorder and empty encoder give g1~ and an empty player', () => {
  const recorder = createRecorder();
  const blob = recorder.finish();
  assert.equal(blob, 'g1~');
  assert.equal(recorder.finish(), blob);
  assert.equal(recorder.sample({ t: 0, x: 0, z: 0, angle: 0, speed: 0 }), false);
  assert.equal(recorder.finish(), blob);

  assert.equal(encodeGhost([]), 'g1~');
  assert.equal(encodeGhost(null), 'g1~');
  assert.equal(encodeGhost('junk'), 'g1~');
  assert.equal(encodeGhost({}), 'g1~');
  assert.deepEqual(decodeGhost('g1~'), []);
  assert.deepEqual(decodeGhost(blob), []);

  const player = createPlayer(blob);
  assert.equal(player.duration, 0);
  for (const t of [-1, 0, 0.5, 10, NaN, undefined]) {
    assert.deepEqual(player.at(t), ZERO);
  }
  assert.deepEqual(createPlayer(encodeGhost([])).at(1), ZERO);
});

test('recorder keeps samples and finish gives a blob the player reads', () => {
  const recorder = createRecorder();
  assert.equal(recorder.sample({ t: 0, x: 0, z: 0, angle: 0, speed: 0 }), true);
  assert.equal(recorder.sample({ t: 0.5, x: 10, z: 5, angle: 0.5, speed: 20 }), true);
  assert.equal(recorder.sample({ t: 1, x: 20, z: 10, angle: 1, speed: 30 }), true);
  const blob = recorder.finish();
  assert.ok(blob.startsWith('g1~'));
  assert.deepEqual(decodeGhost(blob), [
    { t: 0, x: 0, z: 0, angle: 0, speed: 0 },
    { t: 0.5, x: 10, z: 5, angle: 0.5, speed: 20 },
    { t: 1, x: 20, z: 10, angle: 1, speed: 30 },
  ]);

  const player = createPlayer(blob);
  assert.equal(player.duration, 1);
  assert.deepEqual(player.at(0), { x: 0, z: 0, angle: 0, speed: 0 });
  assert.deepEqual(player.at(1), { x: 20, z: 10, angle: 1, speed: 30 });
  near(player.at(0.5).x, 10);
  near(player.at(0.25).x, 5);
  near(player.at(0.25).z, 2.5);
  near(player.at(0.25).speed, 10);

  // finish is stable and the recorder takes no more samples after it.
  assert.equal(recorder.finish(), blob);
  assert.equal(recorder.sample({ t: 2, x: 1, z: 1, angle: 0, speed: 1 }), false);
  assert.equal(recorder.finish(), blob);
});

test('recorder ignores bad samples, bad times and time that does not go up', () => {
  const recorder = createRecorder();
  assert.equal(recorder.sample(null), false);
  assert.equal(recorder.sample(undefined), false);
  assert.equal(recorder.sample(5), false);
  assert.equal(recorder.sample({ t: 0, x: 0, z: 0, angle: 0 }), false);
  assert.equal(recorder.sample({ t: 0, x: NaN, z: 0, angle: 0, speed: 1 }), false);
  assert.equal(recorder.sample({ t: 0, x: 0, z: Infinity, angle: 0, speed: 1 }), false);
  assert.equal(recorder.sample({ t: 0, x: 'left', z: 0, angle: 0, speed: 1 }), false);
  assert.equal(recorder.sample({ t: -1, x: 0, z: 0, angle: 0, speed: 1 }), false);
  assert.equal(recorder.sample({ t: 1, x: 0, z: 0, angle: 0, speed: -3 }), false);
  assert.equal(recorder.sample({ t: 1, x: MAX_COORD + 1, z: 0, angle: 0, speed: 1 }), false);
  assert.equal(recorder.sample({ t: 1, x: 0, z: 0, angle: MAX_ANGLE + 1, speed: 1 }), false);
  assert.equal(recorder.sample({ t: 1, x: 0, z: 0, angle: 0, speed: MAX_SPEED + 1 }), false);
  assert.equal(recorder.sample({ t: MAX_TIME + 1, x: 0, z: 0, angle: 0, speed: 1 }), false);

  assert.equal(recorder.sample({ t: 1, x: 0, z: 0, angle: 0, speed: 1 }), true);
  assert.equal(recorder.sample({ t: 1, x: 5, z: 5, angle: 0, speed: 1 }), false);
  assert.equal(recorder.sample({ t: 0.5, x: 5, z: 5, angle: 0, speed: 1 }), false);
  // 1.004 rounds to 1.00, which is not after the last kept time.
  assert.equal(recorder.sample({ t: 1.004, x: 3, z: 3, angle: 0, speed: 1 }), false);
  assert.equal(recorder.sample({ t: 1.01, x: 3, z: 3, angle: 0, speed: 1 }), true);

  assert.deepEqual(decodeGhost(recorder.finish()), [
    { t: 1, x: 0, z: 0, angle: 0, speed: 1 },
    { t: 1.01, x: 3, z: 3, angle: 0, speed: 1 },
  ]);
});

test('createPlayer interpolates position, angle and speed between samples', () => {
  const player = createPlayer(encodeGhost([
    { t: 0, x: 0, z: 0, angle: 0, speed: 0 },
    { t: 1, x: 10, z: -20, angle: 1, speed: 40 },
    { t: 2, x: 30, z: -20, angle: 2, speed: 0 },
  ]));
  assert.equal(player.duration, 2);

  const mid = player.at(0.5);
  assert.deepEqual(Object.keys(mid).sort(), ['angle', 'speed', 'x', 'z']);
  near(mid.x, 5, 'x at 0.5');
  near(mid.z, -10, 'z at 0.5');
  near(mid.angle, 0.5, 'angle at 0.5');
  near(mid.speed, 20, 'speed at 0.5');

  const quarter = player.at(1.25);
  near(quarter.x, 15, 'x at 1.25');
  near(quarter.z, -20, 'z at 1.25');
  near(quarter.angle, 1.25, 'angle at 1.25');
  near(quarter.speed, 30, 'speed at 1.25');

  // Every call returns a new object.
  const again = player.at(0.5);
  assert.deepEqual(again, mid);
  assert.notEqual(again, mid);

  // Times at, before and after the run hold the first and last pose.
  assert.deepEqual(player.at(0), { x: 0, z: 0, angle: 0, speed: 0 });
  assert.deepEqual(player.at(-5), { x: 0, z: 0, angle: 0, speed: 0 });
  assert.deepEqual(player.at(2), { x: 30, z: -20, angle: 2, speed: 0 });
  assert.deepEqual(player.at(99), { x: 30, z: -20, angle: 2, speed: 0 });

  // A time that is not a finite number counts as 0.
  assert.deepEqual(player.at(NaN), { x: 0, z: 0, angle: 0, speed: 0 });
  assert.deepEqual(player.at(undefined), { x: 0, z: 0, angle: 0, speed: 0 });
  assert.deepEqual(player.at('0.5'), { x: 0, z: 0, angle: 0, speed: 0 });
});

test('createPlayer interpolates across a gap larger than SAMPLE_STEP', () => {
  assert.equal(SAMPLE_STEP, 0.1);
  const player = createPlayer(encodeGhost([
    { t: 0, x: 0, z: 0, angle: 0, speed: 10 },
    { t: 0.1, x: 2, z: 0, angle: 0, speed: 10 },
    { t: 0.2, x: 4, z: 0, angle: 0, speed: 10 },
    { t: 1.2, x: 24, z: -10, angle: 1.2, speed: 20 },
    { t: 1.3, x: 26, z: -10, angle: 1.3, speed: 20 },
  ]));
  assert.equal(player.duration, 1.3);

  // In the gap the motion is a straight line from the sample at 0.2 s to
  // the sample at 1.2 s. The gap is ten sample steps long.
  const mid = player.at(0.7);
  near(mid.x, 14, 'x in the gap');
  near(mid.z, -5, 'z in the gap');
  near(mid.angle, 0.6, 'angle in the gap');
  near(mid.speed, 15, 'speed in the gap');

  near(player.at(0.21).x, 4.2, 'x near the gap start');
  near(player.at(0.25).x, 5, 'x a little way into the gap');
  near(player.at(0.25).speed, 10.5, 'speed a little way into the gap');
  near(player.at(1.19).x, 23.8, 'x near the gap end');
  near(player.at(1.19).z, -9.9, 'z near the gap end');
  // Right after the gap the short step takes over again.
  near(player.at(1.25).x, 25, 'x after the gap');
  near(player.at(1.25).speed, 20, 'speed after the gap');
  // Before the gap the short steps still work.
  near(player.at(0.15).x, 3, 'x on the 0.1 to 0.2 step');
});

test('createPlayer turns the angle the short way around the circle', () => {
  const player = createPlayer(encodeGhost([
    { t: 0, x: 0, z: 0, angle: 3, speed: 10 },
    { t: 1, x: 0, z: 0, angle: -3, speed: 10 },
  ]));
  const half = (Math.PI - 3) / 2; // a quarter of the short turn, 0.0708 rad
  near(player.at(0).angle, 3, 'start angle');
  near(player.at(1).angle, -3, 'end angle');
  // The turn goes 3 -> PI -> -3, not 3 -> 0 -> -3.
  near(player.at(0.25).angle, 3 + half, 'quarter turn');
  near(player.at(0.5).angle, Math.PI, 'half turn');
  near(player.at(0.75).angle, -(3 + half), 'three quarter turn');

  // The same short turn the other way.
  const second = createPlayer(encodeGhost([
    { t: 0, x: 0, z: 0, angle: -3, speed: 10 },
    { t: 1, x: 0, z: 0, angle: 3, speed: 10 },
  ]));
  near(second.at(0.25).angle, -(3 + half), 'quarter turn the other way');
  near(second.at(0.5).angle, Math.PI, 'half turn the other way');
  near(second.at(0.75).angle, 3 + half, 'three quarter turn the other way');

  // A stored angle beyond PI is wrapped into (-PI, PI] on playback.
  const unwrapped = createPlayer([{ t: 0, x: 0, z: 0, angle: 4, speed: 0 }]);
  near(unwrapped.at(0).angle, 4 - 2 * Math.PI, 'wrapped end pose');
});

test('size cap: the recorder drops to every other sample above MAX_SAMPLES', () => {
  assert.equal(MAX_SAMPLES, 64);
  assert.equal(MAX_BLOB_LENGTH, 4096);
  const recorder = createRecorder();
  const total = 150;
  for (let i = 0; i < total; i += 1) {
    const kept = recorder.sample({ t: i / 10, x: i * 0.5, z: -i * 0.25, angle: (i % 10) / 10, speed: 30 + i });
    assert.equal(kept, true, 'sample ' + i);
  }
  const blob = recorder.finish();
  const samples = decodeGhost(blob);
  assert.ok(samples, 'blob decodes');
  assert.equal(samples.length, 39);
  assert.ok(samples.length <= MAX_SAMPLES);
  assert.ok(blob.length <= MAX_BLOB_LENGTH, 'blob length ' + blob.length);

  // The first and last samples are always kept.
  assert.deepEqual(samples[0], { t: 0, x: 0, z: 0, angle: 0, speed: 30 });
  assert.deepEqual(samples[samples.length - 1], { t: 14.9, x: 74.5, z: -37.25, angle: 0.9, speed: 179 });
  // After the cap the samples are twice as far apart, then twice as far
  // again: 0, 0.4, 0.8, ... seconds, with the last sample at 14.9 s.
  assert.equal(samples[1].t, 0.4);
  assert.equal(samples[2].t, 0.8);
  assert.equal(samples[37].t, 14.8);
  let last = -1;
  for (const sample of samples) {
    assert.ok(sample.t > last, 'times go up');
    last = sample.t;
  }

  // A player made from the capped blob uses the capped samples.
  const player = createPlayer(blob);
  assert.equal(player.duration, 14.9);
  near(player.at(0.2).x, 1, 'x at 0.2 is halfway from sample 0 to sample 1');
});

test('size cap: encodeGhost caps big lists and decodeGhost rejects oversize blobs', () => {
  const many = [];
  for (let i = 0; i < 300; i += 1) many.push({ t: i * 0.1, x: i, z: 0, angle: 0, speed: 10 });
  const blob = encodeGhost(many);
  const samples = decodeGhost(blob);
  assert.ok(samples);
  assert.ok(samples.length <= MAX_SAMPLES);
  // 300 -> 151 -> 77 -> 39 samples, keeping the first and the last.
  assert.equal(samples.length, 39);
  assert.equal(samples[0].t, 0);
  assert.equal(samples[0].x, 0);
  near(samples[samples.length - 1].t, 29.9, 'last time');
  assert.equal(samples[samples.length - 1].x, 299);

  // The decoder refuses a blob with more samples than the cap.
  const tooMany = 'g1~' + Array.from({ length: MAX_SAMPLES + 1 }, (_, i) => i + '_0_0_0_0').join('~');
  assert.equal(decodeGhost(tooMany), null);
  // A blob with exactly MAX_SAMPLES samples is fine.
  const justEnough = 'g1~' + Array.from({ length: MAX_SAMPLES }, (_, i) => i + '_0_0_0_0').join('~');
  const full = decodeGhost(justEnough);
  assert.ok(full);
  assert.equal(full.length, MAX_SAMPLES);

  // The decoder refuses a blob longer than the length limit.
  assert.equal(decodeGhost('g1~' + '0_0_0_0_0~'.repeat(500)), null);

  // The widest values at every sample still fit the length limit and decode.
  const wide = [];
  for (let i = 0; i < MAX_SAMPLES; i += 1) {
    wide.push({
      t: 3599.37 + i * 0.01,
      x: -MAX_COORD,
      z: MAX_COORD,
      angle: -MAX_ANGLE,
      speed: MAX_SPEED,
    });
  }
  const wideBlob = encodeGhost(wide);
  assert.ok(wideBlob.length <= MAX_BLOB_LENGTH, 'wide blob length ' + wideBlob.length);
  const wideBack = decodeGhost(wideBlob);
  assert.ok(wideBack);
  assert.equal(wideBack.length, MAX_SAMPLES);
  assert.deepEqual(wideBack[0], { t: 3599.37, x: -MAX_COORD, z: MAX_COORD, angle: -MAX_ANGLE, speed: MAX_SPEED });
  assert.deepEqual(wideBack[MAX_SAMPLES - 1], { t: 3600, x: -MAX_COORD, z: MAX_COORD, angle: -MAX_ANGLE, speed: MAX_SPEED });
});

test('decodeGhost rejects corrupt blobs safely', () => {
  const good = encodeGhost([
    { t: 0, x: 1.5, z: -2.5, angle: 0.5, speed: 12.5 },
    { t: 1, x: 3, z: -4, angle: 1, speed: 15 },
  ]);
  assert.ok(decodeGhost(good));
  const cut = good.slice(0, good.lastIndexOf('_'));
  assert.equal(decodeGhost(cut), null);
  assert.equal(decodeGhost(good + '~'), null);
  assert.equal(decodeGhost(' ' + good), null);
  assert.equal(decodeGhost(good.replace('_', '!')), null);

  const badBlobs = [
    undefined, null, 42, true, {}, [], () => {}, Symbol('ghost'),
    '', 'g', 'g1', 'g1!', 'g2~0_0_0_0_0', 'x1~0_0_0_0_0', 'G1~0_0_0_0_0',
    'g1~0_0_0_0',
    'g1~0_0_0_0_0_0',
    'g1~0_0_0_0_',
    'g1~0_0_0_0_Z',
    'g1~0_0_0_0_+1',
    'g1~00_0_0_0_0',
    'g1~-0_0_0_0_0',
    'g1~zzzzzz_0_0_0_0',
    'g1~0_999999999_0_0_0',
    'g1~0_0_-999999999_0_0',
    'g1~0_0_0_999999_0',
    'g1~0_0_0_0_-1',
    'g1~0_0_0_0_999999',
    'g1~10_0_0_0_0~10_5_0_0_0',
    'g1~20_0_0_0_0~10_5_0_0_0',
    'g1~0_0_0_0_0~',
    'g1~~0_0_0_0_0',
    'g1~0_0_0_0_0 ',
    good.slice(0, -2) + '##',
  ];
  for (const bad of badBlobs) {
    assert.equal(decodeGhost(bad), null, 'expected null for ' + String(bad));
    const player = createPlayer(bad);
    assert.equal(player.duration, 0, 'empty player for ' + String(bad));
    assert.deepEqual(player.at(0.5), ZERO);
  }
  // The good blob still decodes after all the junk.
  assert.deepEqual(decodeGhost(good), [
    { t: 0, x: 1.5, z: -2.5, angle: 0.5, speed: 12.5 },
    { t: 1, x: 3, z: -4, angle: 1, speed: 15 },
  ]);
});

test('createPlayer accepts arrays, copies them and cleans unsorted or junk samples', () => {
  const samples = [
    { t: 0, x: 0, z: 0, angle: 0, speed: 0 },
    { t: 2, x: 20, z: 4, angle: 0.4, speed: 10 },
  ];
  const fromArray = createPlayer(samples);
  const fromBlob = createPlayer(encodeGhost(samples));
  assert.equal(fromArray.duration, 2);
  assert.equal(fromBlob.duration, 2);
  assert.deepEqual(fromArray.at(1), fromBlob.at(1));
  near(fromArray.at(1).x, 10);
  near(fromArray.at(1).z, 2);
  near(fromArray.at(1).angle, 0.2);
  near(fromArray.at(1).speed, 5);

  // Changing the array after the player is made does not change the player.
  samples.push({ t: 3, x: 99, z: 99, angle: 0, speed: 0 });
  samples[1].x = 999;
  assert.equal(fromArray.duration, 2);
  near(fromArray.at(1).x, 10);

  // Out of order, repeated and junk samples are cleaned like encodeGhost.
  const messy = createPlayer([
    { t: 1, x: 10, z: 0, angle: 0, speed: 5 },
    { t: 0, x: 0, z: 0, angle: 0, speed: 5 },
    null,
    { t: 1, x: 20, z: 0, angle: 0, speed: 5 },
    { t: 2, x: 20, z: 0, angle: 0, speed: 5 },
  ]);
  assert.equal(messy.duration, 2);
  // Before its first sample at 1 s the ghost holds that first sample.
  near(messy.at(0).x, 10);
  near(messy.at(0.5).x, 10);
  near(messy.at(1.5).x, 15);
  near(messy.at(2).x, 20);
});

test('single sample and delayed start ghosts hold their pose', () => {
  const one = createPlayer(encodeGhost([{ t: 4.2, x: 7, z: -3, angle: 1.5, speed: 22.25 }]));
  assert.equal(one.duration, 4.2);
  assert.deepEqual(one.at(0), { x: 7, z: -3, angle: 1.5, speed: 22.25 });
  assert.deepEqual(one.at(4.2), { x: 7, z: -3, angle: 1.5, speed: 22.25 });
  assert.deepEqual(one.at(100), { x: 7, z: -3, angle: 1.5, speed: 22.25 });

  const delayed = createPlayer(encodeGhost([
    { t: 2, x: 0, z: 0, angle: 0, speed: 0 },
    { t: 4, x: 8, z: -4, angle: 0.2, speed: 8 },
  ]));
  assert.equal(delayed.duration, 4);
  assert.deepEqual(delayed.at(1), { x: 0, z: 0, angle: 0, speed: 0 });
  assert.deepEqual(delayed.at(2), { x: 0, z: 0, angle: 0, speed: 0 });
  near(delayed.at(3).x, 4);
  near(delayed.at(3).z, -2);
  near(delayed.at(3).speed, 4);
  assert.deepEqual(delayed.at(4), { x: 8, z: -4, angle: 0.2, speed: 8 });
  assert.deepEqual(delayed.at(50), { x: 8, z: -4, angle: 0.2, speed: 8 });
});

test('encodeGhost drops junk samples and enforces going-up time and ranges', () => {
  const samples = [
    null, 42, 'x', {},
    { t: 0, x: 1, z: 2, angle: 0.5, speed: 10 },
    { t: 0, x: 9, z: 9, angle: 0, speed: 0 },
    { t: 0.5, x: NaN, z: 0, angle: 0, speed: 0 },
    { t: 0.5, x: 0, z: 0, angle: 0, speed: -1 },
    { t: 0.5, x: 0, z: 0, angle: 0, speed: MAX_SPEED + 1 },
    { t: 0.5, x: MAX_COORD + 1, z: 0, angle: 0, speed: 1 },
    { t: MAX_TIME + 0.01, x: 0, z: 0, angle: 0, speed: 1 },
    { t: 0.5, x: 4, z: -6, angle: 1.25, speed: 20 },
    { t: 0.25, x: 1, z: 1, angle: 0, speed: 0 },
    { t: 0.75, x: 8, z: -12, angle: -1.25, speed: 40 },
  ];
  assert.deepEqual(decodeGhost(encodeGhost(samples)), [
    { t: 0, x: 1, z: 2, angle: 0.5, speed: 10 },
    { t: 0.5, x: 4, z: -6, angle: 1.25, speed: 20 },
    { t: 0.75, x: 8, z: -12, angle: -1.25, speed: 40 },
  ]);

  // encodeGhost never throws on junk.
  for (const junk of [null, undefined, 5, 'text', {}, () => {}, Symbol('x')]) {
    assert.equal(encodeGhost(junk), 'g1~');
  }
  // Holes in a sparse array are junk samples and are dropped.
  const sparse = [];
  sparse[0] = { t: 0, x: 0, z: 0, angle: 0, speed: 5 };
  sparse[2] = { t: 1, x: 5, z: 0, angle: 0, speed: 5 };
  assert.equal(decodeGhost(encodeGhost(sparse)).length, 2);
});

test('fixed-point rounding keeps 2 decimals, zero has no sign and limits round trip', () => {
  const blob = encodeGhost([
    { t: 0, x: -0.001, z: 0.004, angle: -0.004, speed: 0 },
    { t: 0.005, x: 1.239, z: -1.231, angle: 3.141, speed: 99.999 },
  ]);
  assert.ok(!blob.includes('-0'), blob);
  assert.deepEqual(decodeGhost(blob), [
    { t: 0, x: 0, z: 0, angle: 0, speed: 0 },
    { t: 0.01, x: 1.24, z: -1.23, angle: 3.14, speed: 100 },
  ]);

  // Values at the limits survive a round trip.
  const edge = encodeGhost([
    { t: 0, x: -MAX_COORD, z: MAX_COORD, angle: -MAX_ANGLE, speed: 0 },
    { t: MAX_TIME, x: MAX_COORD, z: -MAX_COORD, angle: MAX_ANGLE, speed: MAX_SPEED },
  ]);
  const back = decodeGhost(edge);
  assert.ok(back);
  assert.ok(edge.length <= MAX_BLOB_LENGTH);
  assert.deepEqual(back, [
    { t: 0, x: -MAX_COORD, z: MAX_COORD, angle: -MAX_ANGLE, speed: 0 },
    { t: MAX_TIME, x: MAX_COORD, z: -MAX_COORD, angle: MAX_ANGLE, speed: MAX_SPEED },
  ]);
  assert.equal(MAX_TIME, 3600);
  assert.equal(MAX_COORD, 100000);
  assert.equal(MAX_ANGLE, 1000);
  assert.equal(MAX_SPEED, 1000);
});

test('a full recorded run plays back its path and the blob needs no URL escaping', () => {
  const recorder = createRecorder();
  const path = [];
  for (let i = 0; i <= 40; i += 1) {
    const s = {
      t: Math.round(i * SAMPLE_STEP * 100) / 100,
      x: Math.round(Math.cos(i / 8) * 5000) / 100,
      z: Math.round(Math.sin(i / 8) * 5000) / 100,
      angle: Math.round(Math.sin(i / 5) * 200) / 100,
      speed: Math.round((40 + 10 * Math.sin(i / 3)) * 100) / 100,
    };
    path.push(s);
    assert.equal(recorder.sample(s), true, 'sample ' + i);
  }
  const blob = recorder.finish();
  assert.ok(/^[A-Za-z0-9_.~-]+$/.test(blob));
  assert.equal(encodeURIComponent(blob), blob);

  const player = createPlayer(blob);
  assert.equal(player.duration, 4);
  for (const s of path) {
    const pose = player.at(s.t);
    near(pose.x, s.x, 'x at ' + s.t);
    near(pose.z, s.z, 'z at ' + s.t);
    near(pose.angle, s.angle, 'angle at ' + s.t);
    near(pose.speed, s.speed, 'speed at ' + s.t);
  }
  // 41 samples is under the cap, so nothing was dropped.
  assert.equal(decodeGhost(blob).length, 41);

  // A time halfway between two samples sits halfway along the straight line.
  const a = path[1];
  const b = path[2];
  const mid = player.at((a.t + b.t) / 2);
  near(mid.x, (a.x + b.x) / 2, 'mid x');
  near(mid.z, (a.z + b.z) / 2, 'mid z');
  near(mid.speed, (a.speed + b.speed) / 2, 'mid speed');
});
