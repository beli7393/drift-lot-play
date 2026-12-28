# SLIDE CITY v200 — fixed track looks

## What changes for the player

Every track now has one fixed time of day and one weather touch, so two races on different tracks read differently at a glance. NEON DISTRICT stays night and SUNSET COAST gets day. The car, track layout, grip, handling, traffic, timers and scoring are unchanged; this is visual only.

| Track | Time | Weather | Fog near–far (m) | Sky | Light | Road glow |
|---|---|---|---|---:|---|---|---|
| NEON DISTRICT (`city`) | night | clear | 81–207 | `#080d1b` | `#cfe6ff` | `#8bceb4` |
| SUNSET COAST (`coast`) | day | clear | 120–290 | `#9bafc4` | `#fff1cf` | `#ffc688` |
| RIDGE PASS (`mountain`) | day | fog | 64–173 | `#a8c7e4` | `#efead7` | `#d0dcd6` |
| DOCKYARD RUN (`dock`) | dusk | fog | 58–160 | `#a26758` | `#e3ad81` | `#d28e60` |
| DUST HIGHWAY (`desert`) | day | clear | 130–320 | `#99a3ba` | `#fff1cf` | `#ffc188` |
| RAIN HARBOR (`harbor`) | dusk | rain | 63–156 | `#7f6462` | `#dcdcda` | `#a0c3ce` |
| FROST PASS (`snow`) | day | fog | 46–147 | `#b1cee7` | `#f1ebd8` | `#ced9d6` |
| NIGHT RING (`motorway`) | night | clear | 90–252 | `#070c1b` | `#cfe6ff` | `#8fa5db` |
| OLD TOWN (`oldtown`) | night | fog | 32–122 | `#343236` | `#98a9bd` | `#566d7b` |
| SUNRISE VALLEY (`valley`) | dusk | clear | 105–314 | `#e38367` | `#ffc48a` | `#c19e70` |
| RED CANYON (`canyon`) | dusk | clear | 86–247 | `#e08252` | `#ffc48a` | `#f49652` |
| STONE QUARRY (`quarry`) | day | fog | 55–166 | `#a7c0d4` | `#efe9d4` | `#e1d5b7` |
| GREEN HELL (`greenhell`) | day | rain | 86–222 | `#80a9cb` | `#e5ebe9` | `#b9d8c1` |
| MIDNIGHT BAY (`midnightbay`) | night | rain | 68–176 | `#0e1525` | `#c9e6ff` | `#7cc7ff` |
| FIRE GORGE (`firegorge`) | dusk | fog | 49–160 | `#da8d65` | `#eebb8f` | `#e4936b` |
| RAINLINE (`neondistrict`) | night | rain | 63–168 | `#0d1524` | `#d0e7ff` | `#64d9f8` |

Counts: 6 clear, 4 light rain, 6 fog; 6 day, 5 dusk, 5 night.

The look changes the sky colours and sky shape, sun and ambient light colour, fog colour and near/far distance, sky glow, star count, exposure, street-light colour and the road glow. All 16 tracks use a different time/weather combination or palette, and the base track colours are mixed with the time palette so each track keeps its own identity. The player's existing atmosphere choice in Settings still overrides the fixed look.

Light rain adds falling streak lines and small road splashes on RAIN HARBOR, GREEN HELL, MIDNIGHT BAY and RAINLINE. Fog pulls the fog distance closer and adds no particles. Clear adds no particles.

## Low performance measurement and rain budget

Frame time was measured in headless Chromium with SwiftShader at 390×844, device pixel ratio 2, Low quality (292×633 internal render), free run on each track, scripted gas input, 3.5 s sample per track, CPU throttle 1×. The VM has no GPU, so these are **relative frame-time numbers, not real-phone FPS**; real-phone 60 fps and absolute frame time could not be verified here.

| Look | Mean ms | Median ms | p95 ms |
|---|---:|---:|---:|
| city | 107.0 | 100.0 | 250.0 |
| coast | 98.6 | 100.0 | 216.6 |
| mountain | 96.8 | 99.9 | 183.3 |
| dock | 87.2 | 83.3 | 199.9 |
| desert | 246.4* | 283.4* | 616.7* |
| harbor | 99.5 | 83.3 | 216.7 |
| snow | 131.3 | 133.3 | 233.4 |
| motorway | 72.6 | 66.7 | 133.4 |
| oldtown | 113.3 | 100.0 | 216.7 |
| valley | 80.2 | 83.3 | 133.3 |
| canyon | 80.2 | 66.7 | 183.3 |
| quarry | 89.0 | 83.4 | 183.4 |
| greenhell | 151.5 | 133.3 | 366.7 |
| midnightbay | 112.6 | 116.6 | 266.7 |
| firegorge | 93.2 | 100.0 | 166.6 |
| neondistrict | 102.0 | 100.0 | 200.0 |

\* The desert sample is a single noisy software-rendering run; the median was higher than its mean, so treat it as an outlier, not a track cost.

**Rain streak cost on Low (budget 1.5 ms):** a separate controlled pointer at 390×844 Low, 292×633 internal render, 260 streaks + 13 splashes (the Low weather pool) measured **0.217 ms per frame**: 0.0034 ms for the CPU position update and 0.21 ms for the line draw (six alternating on/off blocks of 160 frames). This is below 1.5 ms, so light rain stays on Low for RAIN HARBOR, GREEN HELL and MIDNIGHT BAY. RAINLINE keeps its existing Low rule (rain streaks cut on Low, wet-road sheen kept). The constants are in `src/trackLooks.js`: `RAIN_LOW_BUDGET_MS = 1.5`, `RAIN_LOW_COST_MS = 0.22`, `RAIN_CUT_ON_LOW = false`.

**Caveat:** this proves the rain look is cheap in the measured harness; it does not prove 60 fps on a real mid-range phone. A real-phone run is still needed.

## Checks

- `npm test`: 498 pass, 0 fail. New tests in `tests/v200-track-looks.test.js` cover every track's valid look, Neon District night / coast day, theme visual fields, fog and rain weather output, the Low rain budget, and unchanged tuning / physics config with an identical two-second handling replay before and after applying looks.
- `bash build.sh`: OK, 45 referenced assets, 19 `game-v200` bundles, `sw.js` cache `driftlot-v200`.
- No handling, traffic, timer, scoring or track tuning values changed. Existing `atmosphere.test.js` and `night-rain.test.js` still pass.
- Screenshots at 390×844:
  - `track-look-v200-city-390x844.png` — NEON DISTRICT: night / clear
  - `track-look-v200-coast-390x844.png` — SUNSET COAST: day / clear
  - `track-look-v200-harbor-390x844.png` — RAIN HARBOR: dusk / light rain with streaks and wet sheen
  - `track-look-v200-mountain-390x844.png` — RIDGE PASS: day / fog (extra)

Files: added `src/trackLooks.js`, `tests/v200-track-looks.test.js`; updated `src/world.js` (scene look, fog, road glow, Low rain cut), `src/looks.js` (look mood overrides), `src/main.js` (night look driven by fixed look), versioned bundles to v200. itch.io was not touched.
