# v239 minimap marker and HUD browser check — 2026-12-29

## Setup
- Chromium (Playwright) headless, SwiftShader software WebGL.
- Phone viewports: 360x640 and 390x844, DPR 1, mobile/touch.
- Weak-phone profile: `deviceMemory = 4`, `hardwareConcurrency = 4`, quality High, start guard 0.
- CPU throttle 4x on every page.
- Same fixed drive input as the frame harness, plus nitro/handbrake pulses.
- QA probes: `?fxqa=1&recoverqa=1&stats=1`; bitmap-fallback run forced `canvas.toDataURL()` to return empty.

## Result
No real defect found in the CSS minimap marker or the 20 Hz HUD. No code fix was needed. v240 is the version/cache bump and this report. Look, feel, physics, shadows, bloom, materials and track drawing did not change.

## Minimap marker

Modes checked at both sizes: free run, time attack (time trial), rush, elimination, knockout, traffic run, cup race, plus the bitmap fallback.

- Free run, Time attack, Rush and Cup race on a weak phone use the CSS marker layer (`.on`, display `block`). The map canvas is not redrawn for the marker.
- Elimination, Knockout, Traffic run and the forced bitmap fallback keep the old canvas path (`.on` absent, marker display `none`). The canvas marker was drawn 19–25 times per run. Extra-dot map dots stayed on the canvas.
- Position: CSS marker records and canvas marker draw records give the same map transform on `city`:
  - CSS marker: scale 0.5817 px/unit, offsetX 62.406, offsetZ 61.155, max residual 0.008 px.
  - Canvas marker: scale 0.581689 px/unit, offsetX 62.402, offsetZ 61.152, residual 1e-14 px.
  - The 0.008 px residual is the two-decimal rounding of the CSS translate string.
- Rotation: CSS marker angle matches the car heading to within 0.00005 rad. Canvas marker rotation error 0.
- Size and stacking: CSS dot box is 18.1875 px (Chrome rounds 18.2 px to 1/64 px); old canvas marker size is 26 x 84/120 = 18.2 px, a 0.0125 px difference. Marker z-index 6 sits over map z-index 5, and marker and map rectangles match exactly.
- Hide/show: every mode showed the same sequence. Countdown/sweeping, start line and gate zone hide both map and marker (`display: none`). At race start both show together. No marker-only or map-only state was seen.
- Errors: none in any mode at either size.

Screenshots: `marker-free-360x640.jpg`, `marker-free-390x844.jpg`, `marker-trafficRun-360x640.jpg`, `marker-elimination-390x844.jpg`, `marker-fallback-390x844.jpg`, `marker-cup-390x844.jpg`.

## HUD at 20 Hz

Free run, 4x CPU throttle, city track:

| Size | Play frames | Avg frame | Drift max combo | Combo text changes | Max combo text error | Max speed text error | Score error | Nitro gauge |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| 360x640 | 176 | 82.7 ms | 65.2 | 38 | 4 points (4 samples >1, 2 >2) | 5 km/h (1 sample >3) | 0 | 60→100, state active |
| 390x844 | 116 | 138.1 ms | 56.6 | 27 | 0 | 1 km/h | 0 | 60→86, state ready |

- Place stayed `1 of 4`; timer updated once per second; lap time updated at tenths (about 10 Hz steps); score matched state.
- During the ~10 s drift the combo readout advanced with the live chain, with at most one 20 Hz tick of lag. At the throttled VM frame rate (5–12 fps) the HUD updated every frame, so 20 Hz rarely skipped a frame.
- Finish (QA quick): 360x640 results screen showed score `1,250`, time `1.31s`; 390x844 showed `1,250`, `1.58s`. HUD values before finish matched the final frame; no stale readout or page error.
- No page errors at either size.

Screenshots: `hud-drift-360x640.jpg`, `hud-drift-390x844.jpg`, `hud-finish-360x640.jpg`, `hud-finish-390x844.jpg`.

## Probe re-measure (same harness, v238 before vs v240 after)

360x640 and 390x844, weak-phone High, `city`, `harbor`, `seaboard`, `neondistrict`, 1 run x 4 s each.

| Section | v238 mean ms | v240 mean ms | v238 p95 ms | v240 p95 ms |
|---|---:|---:|---:|---:|
| Minimap | 1.914 | 0.009 | 9.050 | 0.088 |
| HUD | 0.377 | 0.137 | 1.775 | 0.225 |
| HUD + minimap | 2.292 | 0.146 | 9.050 | 0.225 |

- Minimap mean ratio: 0.0047x (213x lower); p95 ratio: 0.0097x (103x lower).
- HUD mean ratio: 0.36x; p95 ratio: 0.13x. The VM was much faster during the v240 sweep (mean frame 172.7 → 70.6 ms, p95 347.9 → 116.7 ms), so the HUD-only ratio includes VM speed. The minimap drop is from removing the canvas redraw.
- HUD + minimap mean ratio: 0.064x (15.7x lower); p95 ratio 0.025x (40x lower).
- v240 has no gameplay or rendering code change from v239; the full-frame difference is VM load, not a code change.

## Still needs Dave's real phone
- Visual stepping of the 20 Hz HUD at a steady 30–60 fps. The throttled VM ran at 5–12 fps, so it could not show the 20 Hz limiter in normal play.
- Touch feel and input lag during a drift on a real GPU/CPU, and thermal/battery behavior.
- iOS Safari CSS layer compositing and `:has()` behavior for the marker and its hide/show rules.
