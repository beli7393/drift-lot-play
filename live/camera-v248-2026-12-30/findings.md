# v248 CarX camera pass + dynamic title badge (2026-12-30)

Headless WebKit, software GL (llvmpipe), mobile 390x844 and 360x640. v247 baseline came from the previous deploy build (`dist/deploy`, `game-v247*`), tested in the same session with the same script and free-run CITY harness.

## Camera checks (v248, both viewports pass)

| Check | 390x844 | 360x640 |
|---|---|---|
| FOV at low speed (<= 5 m/s) | 62.0 | 62.0 |
| FOV at high speed (~30 m/s) | 78.0 | 78.0 |
| Max chase lag behind drift angle | 0.105 rad | 0.107 rad |
| Lag after straightening (settled) | 0.000 rad | 0.000 rad |
| Look-back via C key: held / released camera dot ahead of car | +8.96 / -12.25 | +9.74 / -12.76 |
| Look-back via LOOK touch button: held / released dot | +9.71 / -12.91 | +9.77 / -13.36 |
| LOOK button in viewport, no NITRO overlap | yes | yes |
| Hard wall hit shake fires | yes | yes |
| Hood selected in Settings, saved `cameraMode:"hood"`, survives reload | yes | yes |
| Title badge text / mode cards | "8 modes" / 8 | "8 modes" / 8 |
| Page errors | 0 | 0 |

Look-back dot is `(camera - car) · carForward`; positive means the camera is in front of the car, negative means chase behind it.

## Frame numbers (60-frame sample, same CITY free-run harness, paired run)

| Viewport | v247 mean / median / p95 / fps | v248 mean / median / p95 / fps |
|---|---|---|
| 390x844 | 31.37 / 29 / 50 ms / 31.9 fps | 33.18 / 31 / 52 ms / 30.1 fps |
| 360x640 | 28.87 / 24 / 47 ms / 34.6 fps | 30.55 / 30 / 49 ms / 32.7 fps |

Second paired run in the same session; software WebKit varies by several ms between runs (single-run ranges: 390x844 31.4-40.6 ms before, 33.2-35.3 ms after; 360x640 28.9-34.7 ms before, 30.6-48.9 ms after). This is not a real-phone 60 fps measurement.

Draw load did not grow: draw calls 22 before and 22 after in both viewports, triangles 22,346 before and 22,346 after, scene meshes 161 before and 161 after. No new heavy draws.

Screenshots: `camera-title-badge-*.png`, `camera-settings-hood-*.png`, `camera-chase-*.png`, `camera-lookback-key-*.png`, `camera-lookback-touch-*.png`.

## Tests

`npm test`: 727 tests, 727 pass, 0 fail. Build `bash build.sh`: OK, deploy asset check 63 referenced assets present. Cache/bundle `driftlot-v248` / `game-v248*`.
