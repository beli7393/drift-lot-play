# v241 WebKit (iPhone Safari engine) check — 2026-12-29

## Engine and setup
- Real WebKit engine: Playwright WebKit build 2413 (WebKit 27.2), headless, iPhone Safari user agent (`iPhone OS 18_6`).
- Sizes: 390x844 and 360x640, DPR 1, mobile + touch, quality High.
- Weak-phone profile: `deviceMemory = 4`, `hardwareConcurrency = 4`.
- No GPU: software EGL/WebGL through Mesa llvmpipe.
- WebKit in Playwright has no CDP CPU throttle, so the Chromium harness 4x CPU throttle was not available. Frame rate was already slow on this software renderer (44–57 ms mean frame).
- "Before" ran against the live GitHub Pages game at v240. "After" ran against the local built v241, then live Pages v241 was verified after merge.
- Modes at both sizes: free run, time attack, elimination, traffic run, forced bitmap fallback, plus a quick finish for HUD.

## What changed in v241
- The minimap/marker countdown hide rule used CSS `:has(.countdown:not(.hidden))`. Safari only supports `:has()` from iOS 15.4; older Safari would not hide the map, coach, tutorial card or marker from that rule alone.
- v241 replaces it with a plain body class, `countdown-on`, toggled in `showCountdown()`. The CSS rules are `body.countdown-on #minimap`, `body.countdown-on #coach`, `body.countdown-on #tutorialCard` and `body.countdown-on #minimapMarker`.
- The CSS marker layer, transform, z-index and the 20 Hz HUD are unchanged. No gameplay or rendering change. v241 carries the version/cache/What's New bump.

## Marker in WebKit
Before and after, at both sizes:
- Free run and time attack use the CSS marker layer (`.on`, display `block`). The map canvas is not redrawn for the marker. Extra-dot modes (elimination, traffic run) and the forced bitmap fallback keep the canvas marker (`.on` absent, marker display `none`; 31–46 canvas marker draws per run).
- Position: CSS marker fit on `city`:
  - v240 before: scale 0.58167–0.58170, offsetX 62.4015–62.4019, offsetZ 61.1525, residual 0.0077–0.0086 px.
  - v241 after: scale 0.58167–0.58168, offsetX 62.4019–62.4025, offsetZ 61.1520–61.1522, residual 0.0074–0.0084 px.
  - Canvas path (elimination, traffic run, fallback): scale 0.5816886, offsetX 62.4022, offsetZ 61.1524, residual ~1e-14 before and after.
- Rotation: CSS heading error 0.000050 rad before and after; canvas rotation error 0.
- Size and stacking: dot box 18.2 px, map 86x86, marker 86x86, z-index map 5 / marker 6, marker background image loaded from the sprite data URL.
- Hide/show: before, map and marker were hidden together under sweeping/startline/gatezone and shown together in racing. After, the observation also records `countdown-on` and both map and marker are `display: none` while `countdown-on` is set. Sequence at both sizes: sweep/start/gate hidden, countdown hidden, start/gate hidden, race visible.
- Layout: map rect, marker rect and HUD container rect moved 0 px during play (360 and 390). Numeric text boxes change width only when a digit is added (for example speed 2 to 3 digits, combo 1 to 2 digits).
- No page errors in any mode at either size.

Screenshots: `webkit-free-390x844.jpg`, `webkit-free-360x640.jpg`, `webkit-timeAttack-390x844.jpg`, `webkit-elimination-390x844.jpg`, `webkit-elimination-360x640.jpg`, `webkit-fallback-390x844.jpg`, `webkit-fallback-360x640.jpg`, `webkit-finish-390x844.jpg`.

## HUD in WebKit (free run drift, 390x844 / 360x640)

| Metric | v240 WebKit 390 | v241 WebKit 390 | v240 WebKit 360 | v241 WebKit 360 |
|---|---:|---:|---:|---:|
| Play frames | 230 | 204 | 220 | 248 |
| Mean frame ms | 72 | 57 | 50 | 44 |
| Max speed error km/h | 15 | 5 | 3 | 4 |
| Max combo error points | 53 | 1 | 3 | 18 |
| Max score error points | 53 | 0 | 0 | 18 |
| Max stale speed ms | 127 | 160 | 138 | 125 |
| Max stale combo ms | 58 | 62 | 57 | 59 |
| Max stale score ms | 53 | 0 | 0 | 50 |

- The larger before/after raw errors (speed 15 vs 5, combo/score 18) are single samples on the frame where the car braked or hit a wall or a drift banked its combo. In every case the readout matched on the next HUD update; the longest stale time is one 20 Hz tick or about two slow software frames (50–160 ms). No persistent stale value.
- HUD changes at 20 Hz limit while frame time allows: median speed change 74 ms (390) / 69 ms (360), combo 67 ms / 63 ms, timer about 1 s, lap tenths; nitro gauge changed 68 / 70 times and entered `active`; place stayed `1 of 4`.
- Quick finish: results `1,250`, time `1.33s` before / `1.24s` after at 390; `1.29s` before / `1.23s` after at 360. Final HUD values matched state; no page errors.
- Layout: no marker/map/HUD-panel rect drift; only text box widths change with digit count.

## Still not proven without a real phone
- Real iPhone Safari app and iOS WebKit with the device GPU; this is Linux WebKit in software rendering.
- Real 30–60 fps stepping of the 20 Hz HUD with CPU throttling; WebKit headless here ran at 13–24 fps and cannot set the Chromium 4x throttle.
- Old iOS versions below 15.4 on real hardware: the `:has()` rule is removed for the countdown hide, but this WebKit 27 test did not run an older engine.
- Touch feel, thermal behavior and safe-area insets on a notched iPhone.
