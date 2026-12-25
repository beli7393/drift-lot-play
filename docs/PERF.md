# SLIDE CITY phone frame rate notes

## Quiet-window check, 390x844, Low (2026-12-23)

Target: Low quality frame rate at 390x844 on all four bench tracks, with the
MintPanel GPU queue held so no other job uses the GPU.

Method:

- Tool: `node tools/lowend-perf.js --quality low --viewports 390x844`.
- Browser: headless Chromium with ANGLE OpenGL, mobile emulation with touch,
  CPU throttle 4x, driving line on.
- Each row is a 7 s rAF window while scripted touch input drives the real race.
  Frame time is the gap between frames.
- Build: commit f95c580 (ten CC-BY GLB cars, no code change for this check).
- Hold: `POST http://127.0.0.1:8787/api/gpu-queue` with
  `{"action":"hold","minutes":20,"reason":"quiet perf run","requestedBy":"role4"}`
  at 06:55:53 UTC.
- Queue idle: no running job at 06:56:10 UTC. Run started 06:57:04 UTC.
- Resume: `POST http://127.0.0.1:8787/api/gpu-queue` with
  `{"action":"resume","requestedBy":"role4"}` at 06:58:07 UTC.

### Before and after

Before = under GPU queue load (job `driftlot-preview-renders-53` running, 9
queued, load average 5.6 on 4 cores, 05:49 UTC).
After = queue held (06:57 UTC).

| Track | Before FPS | Before p95 ms | After FPS | After p95 ms | 56 fps target |
|---|---:|---:|---:|---:|---|
| daily | 50.5 | 33.4 | 57.7 | 16.8 | pass |
| greenhell | 53.7 | 33.3 | 59.4 | 16.7 | pass |
| midnightbay | 49.9 | 33.4 | 57.6 | 16.8 | pass |
| firegorge | 50.9 | 33.4 | 58.0 | 16.8 | pass |

### After: full rows

| Track | Mean ms | Median ms | p95 ms | p99 ms | Worst ms | FPS | Steady 30 | 50 fps floor | 56 fps target | Mean speed |
|---|---:|---:|---:|---:|---:|---:|---|---|---|---:|
| daily | 17.32 | 16.7 | 16.8 | 33.4 | 33.5 | 57.7 | yes | yes | yes | 156.7 km/h |
| greenhell | 16.83 | 16.7 | 16.7 | 16.8 | 33.4 | 59.4 | yes | yes | yes | 68.4 km/h |
| midnightbay | 17.37 | 16.7 | 16.8 | 33.4 | 33.4 | 57.6 | yes | yes | yes | 80.4 km/h |
| firegorge | 17.24 | 16.7 | 16.8 | 33.4 | 33.4 | 58.0 | yes | yes | yes | 51.6 km/h |

All four tracks clear 56 fps, the 50 fps floor and steady 30 in the quiet
window, with zero page errors. No optimisation was needed and no game code
changed. The under-load numbers above show the size of the GPU queue effect.

Raw runs: `live/qa/v83/perf/before-390.json`, `live/qa/v83/perf/after-390.json`
(local notes, not tracked; `live/` is gitignored).

## NEON DISTRICT night rain, 390x844, High and Low (2026-12-24)

Measured with the `tools/perf.js` harness in headless Chromium (Playwright),
viewport 390x844 CSS px, device pixel ratio 1.5, software WebGL / SwiftShader.
NEON DISTRICT only, fresh starter car, real world, car and physics. Draw calls,
triangles, points and lines are read from three.js `renderer.info` after a real
`render()` call at race start and mid-race. CPU is the JS game logic time per
frame over 600 driving frames (scripted driver, two 120 Hz physics steps, chase
camera, car view); render time is not in that number. Low is quality `low`,
effects level 2. High is quality `high`, effects level 0.

| Quality | Phase | Draw calls | Triangles | Lines | Points | Shader programs | Render pixels | JS mean (ms) | JS max (ms) |
|---|---|---:|---:|---:|---:|---:|---|---:|---:|
| High | start | 100 | 18,234 | 546 | 204 | 30 | 1.25x (488x1055) | 0.090 | 5.0 |
| High | mid-race | 113 | 21,034 | 546 | 204 | 33 | 1.25x (488x1055) | 0.090 | 5.0 |
| Low | start | 94 | 14,394 | 0 | 108 | 42 | 1x (390x844) | 0.064 | 5.1 |
| Low | mid-race | 107 | 16,064 | 0 | 108 | 45 | 1x (390x844) | 0.064 | 5.1 |

The High row draws the 520 light rain streaks plus 26 splashes in one line draw
(546 line segments, one draw call). The Low row reports 0 lines: Low keeps the
dark sky, street lamps, lamp pools, neon signs, wet road sheen, puddles, wet-road
reflections and car headlights, and cuts the rain lines and tyre spray. The High
screen rain is a static 2D canvas painted once per resize, so it adds no WebGL
draw calls and no per-frame canvas work. Software WebGL is slow on this VM, so
these are not real phone FPS figures; no real phone GPU frame time was measured.

Screenshots and raw JSON: `docs/night-rain-2026-12-24/`.

## Sound samples and audio cost, 390x844, Low (2026-12-24)

Target: add four small CC BY 4.0 vinish.dev samples (engine loop, tyre
screech, crash and menu click) under the generated Web Audio sound, keep total
audio weight under 1.5 MB, and keep the audio update cost under 1 ms per frame.

Method:

- `node tools/sound-check.js --local`: headless Chromium at 390x844 with mobile
  touch emulation and `--mute-audio` (the Web Audio graph still runs and
  updates). It checks the first tap builds one AudioContext, then drives the
  race and reads `window.__driftAudioQa()`.
- Custom Playwright check of the same build: no `assets/sfx` request before the
  first tap; after the first tap four OGG requests return 200 and decode
  (`sampleReady: true`, `sampleFormat: "ogg"`, `sampleError: null`); sample
  load took 93 ms; 0 page errors.
- `node tools/sound-perf.js --minutes 1 --sample 10 --local` could not finish a
  valid A/B on this VM: software SwiftShader gives about 4.5 fps at 390x844, so
  its own 30 fps low-end floor fails before the sound-off run. This is the VM
  software renderer, not a sound result. No 50 fps phone figure was measured
  here.

### Results

| Check | Result |
|---|---:|
| Audio files, total raw | 208,267 bytes (203 KB) |
| Audio files, OGG only (the first choice) | 112,819 bytes (110 KB) |
| Audio files, MP3 fallback only | 95,448 bytes (93 KB) |
| First load raw (index.html + style.css + game-v113.js) | 787,873 bytes (+10,752 vs v112) |
| First load gzip | 189,766 bytes (+3,053 vs v112) |
| Core script gzip | 118,661 bytes |
| Audio update cost, sound-check race | 0.0412 ms/frame average, 1.3 ms max |
| Audio update cost, custom race read after sample load | 0.095 ms/frame average, 3.5 ms max over 60 frames |
| AudioContext builds | 1 / 1 |
| Samples fetched before first tap | 0 |
| Samples decoded after first tap | 4 of 4 (OGG, 93 ms) |

Guard: the first tap builds one AudioContext and loads the four samples once.
Frame updates only set loop playback rate and gain. At auto quality step 3 (the
top frame-guard step, used only when frames stay over budget for 1.5 s), the
audio object drops both sample loops and one-shot samples, keeping the cheap
generated engine and tyre sound. The 50 fps target on a real phone was not
measured on this VM.

Raw run: `/tmp/driftlot-sound-perf2/soak-sound-on.json` (failed only on the
VM low-end fps floor, 0 page errors, 1 AudioContext, drift active).

## Speed and slide feel, 390x844 (2026-12-24)

Target: skid marks under sliding tyres that fade out and stay small, speed
lines that grow with speed, and a small camera kick on each drift chain step.
Keep drift score, sound and the frame budget. Low quality cuts effects first.
No new downloads.

Changes:

- Skid marks live 5.2 s and fade over the last 1.6 s (`SKID_LIFE_SECONDS`,
  `SKID_FADE_SECONDS`). Drop interval is 0.06 s sliding and 0.075 s braking.
  The pool is fixed at 180 marks (`EFFECT_CAPS.skidMarks`), so memory does
  not grow with run length.
- Speed lines count grows with speed (existing `streakCount` in `src/looks.js`).
  High full speed draws 28 streaks, nitro draws 35, Low quality draws 8 and
  frame-guard step 3 draws 19.
- Drift chain step kick: `driftKick(multiplier)` adds a 0.09 s camera pulse of
  0.06 + 0.022 * (step - 1) power; step 1 has no kick, ×5 tops out at 0.148.
  It calls `world.shake` once per `multiplier` event, only when camera shake
  is allowed (not Low, not reduced motion, and not frame-guard level 0).
- Low quality: effects level 2, speed line count x 0.35, smoke and camera
  shake off, no chain kick.

Method:

- Node 24 benchmark: Three `Scene`, `createCarView` + `createEffects` with a
  stubbed 2D canvas, 60 fps steps. Baseline with no skids ran 3,000 frames;
  High sliding ran 6,000 frames; Low effects level 2 ran 3,000 frames.
- Headless Chromium (SwiftShader) at 390x844: `createSpeedLines().draw` on a
  390x844 canvas for 1,200 frames per case after 60 warm-up frames.
- Real game in headless Chromium at 390x844 with a signed High-quality save,
  drifting with W + D + Shift, reading `window.__driftFxQa()`.
- This VM uses software WebGL at about 4.5 fps at 390x844, so the frame guard
  dropped camera shake (`quality.level = 0`) and the kick stayed suppressed in
  the headless run. A real-phone 50 fps figure was not measured here.

### Results

| Check | Result |
|---|---:|
| Skid marks + car update, High sliding (pool 152/180 active) | 0.0238 ms/frame |
| Same baseline with no skids | 0.0043 ms/frame |
| Skid added cost, High sliding | 0.0194 ms/frame |
| Skid marks + car update, Low level sliding (pool 76/180 active) | 0.0119 ms/frame |
| Skid added cost, Low level | 0.0076 ms/frame |
| Speed lines, High full speed (28 streaks) | 0.0534 ms/frame |
| Speed lines, High mid speed (16 streaks) | 0.0297 ms/frame |
| Speed lines, High nitro (35 streaks) | 0.0661 ms/frame |
| Speed lines, Low quality (8 streaks) | 0.0059 ms/frame |
| Speed lines, frame-guard level 3 (19 streaks) | 0.0339 ms/frame |
| Combined skids + speed lines, High | 0.077 ms/frame (about 0.46% of 16.7 ms) |
| Combined skids + speed lines, Low | 0.018 ms/frame (about 0.11% of 16.7 ms) |
| Camera kick cost | one `world.shake` call per chain step, no frame loop |
| Skid pool memory | fixed 180 marks; 2,396 drops over 6,000 frames kept 152/180 active |
| First load raw (index.html + style.css + game-v112.js) | 773,139 bytes (+15,637 vs v106) |
| First load gzip | 185,434 bytes (+3,985 vs v106) |
| Core script gzip | 115,265 bytes (+3,143 vs v106) |
| Page errors in headless drift run | 0 |

Headless run details: High speed lines grew from 11 streaks at 0.27 intensity
to 13 at 0.39 while drifting; Low quality capped them at 3 streaks
(`low: true`, effects level 2). Skid marks were active 14 at 1.5 s into a
slide and 30 at the ×2 chain step. The ×2 `multiplier` event produced the
expected kick values (0.09 s, power 0.082), and the frame guard suppressed it
on the slow VM (`applied: false`, `shake: false`), as designed.

## Phone FPS readout and report, 390x844 (2026-12-24)

Checked with the built v113 files in headless Chromium at 390x844, device
pixel ratio 1.5, mobile touch user agent. The FPS readout is off by default.
When turned on from Settings > Phone or the pause menu it shows in the
top-left corner, fixed above the HUD, with `pointer-events: none` so it never
takes taps. Measured box at 390x844: x 6, y 6, width 95.7 px, height 19.2 px
(plus the phone safe-area insets on a real device). On the race screen it sits
over the top-left edge of the score HUD.

The report is local only. In the headless run, Send phone report opened a panel
with the device, screen, quality, FPS last 10s, track and mode text. Copy put
the same text on the clipboard. Share passed the same text to the share sheet
when present. The Email report link was `mailto:mizeandmagic@outlook.com` with
the subject and body filled in. Escape closed the report and kept the pause menu
open. Page errors: 0. Failed requests: 0. External requests: 0.

The headless VM uses software WebGL at about 1 to 4 fps, so its report FPS
numbers are not phone numbers. The real phone frame rate is what Dave's report
measures. Evidence: `docs/phone-report-2026-12-24/browser-check.json` and the
three PNGs in the same folder.

## Daily Challenge, 390x844 (2026-12-24)

The Daily Challenge now picks one track, one mode and one car from the local
date. The seed is FNV-1a 32-bit over the local `YYYY-MM-DD` date key, then a
Murmur3 finalizer (xor shift 16, multiply 2246822507, xor shift 13). Mulberry32
seeds from that value and draws track, car, then mode from `MODES` so the old
track and car order stays stable. Daily modes are Free run, Time attack and
Rush; the daily event starts in the chosen mode and steps its rules.

Best daily score and best chain are saved per local date in the career save
(`dailyBests`, last 60 dates, today's copy in `daily`), on the device only. The
title panel shows the chosen mode, today's best score and chain, yesterday's
result and the countdown to local midnight. No server, accounts, upload or new
network request is used.

- First load raw (index.html + style.css + game-v116.js): 790,844 bytes
  (index.html 49,035, style.css 371,874, game-v116.js 369,935).
- First load gzip: 190,465 bytes.
- Core script gzip: 119,105 bytes with zlib level 9, the test pin; the
  build.sh `gzip -9 -n` CLI reports 118,464 bytes for the same file.
- Caps: raw 795,000, gzip 192,000, core gzip 120,000.
- Daily mode, best score, best chain, yesterday line and countdown checked in
  headless Chromium at 390x844; evidence: `docs/daily-challenge-2026-12-24/`.

## Graphics pass G1/G2, 390x844 (2026-12-25)

G1 design pass and G2 car lineup are in v116. One workshop look now runs across
the title, mode pick, track pick, garage, HUD, pause, results and settings:
carbon panels, a yellow and black hazard strip, yellow signals, red accents,
cream ink and steel secondary text. The shared old screen tokens (`--u-*`,
`--ink`, `--paper`, `--dim`, `--secondary`) are remapped to that palette once so
every flow screen, toggle, karaoke bar, card and button matches. Phone 390x844
first: title daily card wraps to two lines, garage arrows are 48 px wide, the
settings Keyboard/Game pad/Vibration selected states are yellow, and the
results header kicker no longer overlaps the result title. Evidence:
`docs/ui-design-2026-12-25/` (title, modes, tracks, garage, settings, HUD,
pause, result) and `docs/car-audit-2026-12-25/`.

G2 covers all ten cars until Dave says to cut. All ten GLBs and all ten garage
photos are the real-model renders from Hive main, so the garage photo is the
same model that loads in the garage showroom and the race. The old procedural
plates (`assets/plates/`) are deleted out of the garage path, `sw.js` FILES,
`serve-game.py` and `pack.sh`; the worker cache is `driftlot-v116`. `wantsGlb()`
returns `!!glbDef` and catalog cars hide the procedural body
(`procGroup.visible = !glbDef && !use`), so Low and Medium/Auto show the real
model body too. Low still drops extras (shadows, env map, clearcoat, smoke),
not the body. Audit: `docs/car-audit-2026-12-25.md` and
`docs/car-audit-2026-12-25/garage-audit.json` (all ten cars active GLB with
matching photo on 390x844; Low, Auto/Medium and High garage; Low race).

- First load raw (index.html + style.css + game-v116.js): 794,992 bytes
  (index.html 49,035, style.css 376,022, game-v116.js 369,935).
- First load gzip: 191,329 bytes with zlib level 9, the test pin.
- Core script gzip: 119,105 bytes with zlib level 9, the test pin; build.sh
  `gzip -9 -n` reports 118,465 bytes. The v113 budget is 118,661 bytes gzip;
  this stays near it and under the 120,000 byte cap.
- Caps: raw 795,000, gzip 192,000, core gzip 120,000.
- 390x844 checks: no sideways scroll (`over: 0` on title, modes, tracks,
  garage, settings, pause, result), no under-44 px button, no page errors.

## Mechanics M1/M2, 390x844 (2026-12-25)

M1 handling and M2 drift feel are in v117. `src/physics.js` adds front/rear load
transfer (`car.loadLong`, `car.loadLat`), a soft anti-spin guard that starts
above the held drift angle, and a faster wall turn-around. With driver steering
help on (the default for touch and keyboard), weight transfer also trims rear
grip; a fair sim run without driver help keeps the old balance numbers. The
touch and keyboard controls share one steering-assist switch. Touch brake alone
is now a brake, not a handbrake; brake with steering still starts a drift.
Raw numbers for the same first load:

- First load raw (index.html + style.css + game-v117.js): 790,656 bytes
  (index.html 49,035, style.css 370,949, game-v117.js 370,672).
- First load gzip: 189,125 bytes with zlib level 9, the test pin.
- Core script gzip: 119,381 bytes with zlib level 9, the test pin; build.sh
  `gzip -9 -n` reports 118,771 bytes.
- Caps: raw 795,000, gzip 192,000, core gzip 120,000.
- Headless phone check 390x844: PASS, `docs/phone-check-2026-12-25-m1m2-final/`.
- Accessibility check: PASS (0 failures), `docs/a11y-2026-12-25-m1m2/`.

## M3 race rules and garage row fix, 390x844 (2026-12-25)

v118 adds one race rules source for all six modes and fixes the live garage
layout from Dave's phone screenshot. `src/raceRules.js` holds the shared core
constants and helpers (`STAR_RULE`, `TRACK_UNLOCK_RULE`, `modeStarsRule`,
`trackUnlockedByEntry`). `src/raceRulesTable.js` holds the `RACE_RULES` table
for free run, time attack, rush, checkpoint rush, knockout and traffic rush.
`src/modesMeta.js` re-exports the small core file so the first-load bundle does
not carry the full table. `recordRun` now saves stars for every mode, including
checkpoint rush; `applyUnlocks` uses the table unlock rule; `modeWon` rejects
eliminated or non-first knockout runs. A stationary car scores zero and cannot
win in any mode (`tests/race-rules.test.js`, 8 tests).

Garage fix at 390x844: `.garage-picker` is a three-column grid with both 48x96
arrows visible and `#carRail` as a real horizontal row. All 10 `.car-chip`
cards render at 104 px on phones (132 px above 480 px), so the selected card,
the next card and a scroll peek show. Pager uses separate flex items with a
258 to 263 px gap at `7 of 10` and `10 of 10`. The price chip sits in
`.garage-price-row` on its own line, 6 px below the name on phone. Landscape
844x390 shows 6 chips, both 48x84 arrows, 308 px pager gap and a 4 px price
gap. Screenshots and measured values: `docs/garage-2026-12-25/`.

- First load raw (index.html + style.css + game-v118.js): 793,901 bytes
  (index.html 49,178, style.css 373,741, game-v118.js 370,982).
- First load gzip: 189,730 bytes with zlib level 9, the test pin.
- Core script gzip: 119,521 bytes with zlib level 9, the test pin.
- Caps: raw 795,000, gzip 192,000, core gzip 120,000.
- Checks: `npm test` 448/448 pass; headless phone check 390x844 PASS
  (`docs/phone-check-2026-12-25-m3/`); accessibility PASS 0 failures
  (`docs/a11y-2026-12-25-m3/`); live repo `beli7393/drift-lot-play` v118,
  cache `driftlot-v118`. Source repo `beli7393/drift-lot` stayed private.

## M4 daily challenge, 390x844 (2026-12-25)

v119 adds the daily challenge summary for Hive T-011. The main-menu daily
button shows `Daily seed YYYY-MM-DD` in small text. The mode screen shows the
same local date seed, best today, best yesterday and the countdown to local
midnight (`Next in HH:MM:SS`); the countdown updates every second and the card
refreshes at local midnight. All values come from the local calendar date and
local saves: no server, no account and no network call. `src/raceRules.js` stays
the rules source for every daily mode, and a stationary car still scores zero
(`tests/v119-daily.test.js`, `tests/race-rules.test.js`).

- First load raw (index.html + style.css + game-v119.js): 794,911 bytes
  (index.html 49,447, style.css 374,196, game-v119.js 371,268).
- First load gzip: 190,026 bytes with zlib level 9, the test pin.
- Core script gzip: 119,637 bytes with zlib level 9, the test pin.
- Caps: raw 795,000, gzip 192,000, core gzip 120,000.
- Checks: `npm test` 454/454 pass; headless phone check 390x844 PASS
  (`docs/phone-check-2026-12-25-m4/`); accessibility PASS 0 failures
  (`docs/a11y-2026-12-25-m4/`); title and mode screenshots
  (`docs/daily-m4-390x844/`); live repo `beli7393/drift-lot-play` v119,
  cache `driftlot-v119`. Source repo `beli7393/drift-lot` stayed private.

## v120 first-load room and size guard, 390x844 (2026-12-25)

v120 makes room under the load caps with no visible change. `style.css` is now
minified with esbuild 0.28.2 (`npx --yes esbuild@0.28.2 style.css --minify`).
No selectors, rules, cars, tracks or modes were removed. The same rules are
only written in shorter form. All other first-load files are unchanged. Tests
that checked CSS source spelling were updated to the minified spelling of the
same rules.

| First load part | v119 | v120 |
| --- | ---: | ---: |
| index.html | 49,447 B | 49,447 B |
| style.css | 374,196 B | 316,268 B |
| core game-vNN.js | 371,268 B | 371,268 B |
| raw total | 794,911 B | 736,983 B |
| gzip total (zlib level 9) | 190,026 B | 183,680 B |
| core gzip (zlib level 9) | 119,637 B | 119,636 B |

- Cut: 57,928 B raw and 6,346 B gzip. Raw cap 795,000 B and gzip cap 192,000 B
  still pass, with much more room.
- New guard thresholds: first load must stay at or under 770,000 B raw and
  186,000 B gzip. The guard is `tests/v120-size-guard.test.js`; it runs as part
  of `npm test` (`node --test tests/*.test.js`). It fails the test run when
  index.html + style.css + core bundle goes over either limit.
- Checks: `npm test` 455/455 pass, including the new guard; accessibility PASS
  0 failures (`docs/a11y-2026-12-25-v120/`); headless 390x844 phone check PASS
  (`docs/phone-check-2026-12-25-v120/`); live repo `beli7393/drift-lot-play`
  v120, cache `driftlot-v120`. Source repo `beli7393/drift-lot` stayed private.

## v121 new-player first minute, 390x844 (2026-12-25)

v121 makes the first minute clear to a brand-new player without changing any
of the 6 modes. `src/raceRules.js` stays the only source for scoring and wins.

- First launch: a skippable two-step intro. Step 1 says `Tap to start`. Step 2
  `How to drive` shows Steer, Throttle and Drift. `Start race` goes straight
  into the starter car and first track; `Skip intro` dismisses to the title.
  No account and no network. Device flag: `driftlot.firstLaunchIntro`.
- First race only: one small hint at a time. `Brake to slow for the corner`
  when moving, `Brake + steer to drift` when moving and steering, and one
  prompt the first time a drift scores. Each shows once and stores a device
  flag (`driftlot.firstHint.brake`, `.drift`, `.score`). Old tutorial card
  and old first hint are hidden during this flow.
- Race end: the results panel shows `Credits earned` and `Stars` then one
  button for the best next step. It picks the cheapest affordable upgrade on
  the selected car, else the next track, else the garage. The button opens
  the garage at the upgrade row (highlighted) or the track screen at the next
  track (highlighted).
- New runtime lives in precached `first-race-coach.js` and `results-goal.js`,
  outside the first-load size sum, so index/style/core do not grow.

| First load part | v120 | v121 |
| --- | ---: | ---: |
| index.html | 49,447 B | 49,447 B |
| style.css | 316,268 B | 316,268 B |
| core game-vNN.js | 371,268 B | 371,395 B |
| raw total | 736,983 B | 737,110 B |
| gzip total (zlib level 9) | 183,680 B | 183,717 B |
| core gzip (zlib level 9) | 119,636 B | 119,673 B |

- Guard: 770,000 B raw and 186,000 B gzip. v121 leaves 32,890 B raw and
  2,283 B gzip of room. Guard test `tests/v120-size-guard.test.js` checks the
  v121 first load.
- Checks: `npm test` 459/459 pass, including `tests/v121-new-player.test.js`
  and the size guard; accessibility PASS 0 failures
  (`docs/a11y-2026-12-25-v121/`); headless 390x844 phone check PASS
  (`docs/phone-check-2026-12-25-v121/`); live repo `beli7393/drift-lot-play`
  v121, cache `driftlot-v121`. Source repo `beli7393/drift-lot` stayed private.
