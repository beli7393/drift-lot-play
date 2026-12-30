# v254 light first load, one-pass cache and paint module — proof

Date: 2026-12-30. Build: `driftlot-v254` (cache `driftlot-v254`).
Headless WebKit 27.2 (Playwright `webkit`, iPhone UA, touch, DPR 2).
Static servers: v253 = `dist/deploy` (v253 archive), v254 = built workspace. No compression, so transfer bytes equal body bytes.
Proof script: `.tmp-prof/v254-proof.mjs` (runner `.tmp-prof/run-v254-proof.sh`).
Raw results: `v254-webkit-proof.json`. Screenshots: `paint-*.png`.

## First-race transfer (fresh context, title → garage → race → green light → starter GLB ready)

| Viewport | v253 first race | v254 first race | Saved |
|---|---:|---:|---:|
| 390x844 | 4,111,090 B (4,014.7 KB) | 3,646,712 B (3,561.2 KB) | **464,378 B (453.5 KB)** |
| 360x640 | 4,082,876 B (3,987.2 KB) | 3,646,712 B (3,561.2 KB) | **436,164 B (425.9 KB)** |

- v253 loaded `assets/cars/suzuki-carry-pickup.glb` (946,376 B) and `assets/hdri/qwantani_puresky_512.hdr` (307,861 B).
- v254 loaded `assets/cars/suzuki-carry-pickup-lite.glb` (787,616 B) and `assets/sky/qwantani_puresky_256.hdr` (83,790 B).
- Both sizes saved more than 300 KB.

## Checks: pass at 390x844 and 360x640, 0 page errors, 0 console errors, 0 status 404

- **Starter model after green light:** `window.__driftlotCarGlbModel` is `{ carId: "kei_flatbed", status: "ready", active: true }` after `play` (green light). GLB request is the lite file, status 200.
- **Paint survives reload:** fresh save with 5,000 credits. First tap on Sunset Tide arms the chip and leaves paint `null` and 5,000 credits. Second tap buys the paint: save has `paint: "sunset-tide"`, `ownedPaints: ["sunset-tide"]`, 4,400 credits and the chip is selected. After a full page reload, the chip is still selected and the save still has `sunset-tide` and 4,400 credits.
- **One-pass cache fill:** all caches cleared, then one `cache-all` message to the active worker. Worker returns `cache-done` with total 82, cached 82, complete true, missing []. Server log has exactly 82 requests for the 82 entries in `sw.js` FILES, each path once, every status 200, no 404, no duplicates. Includes `assets/cars/suzuki-carry-pickup-lite.glb` and `assets/sky/qwantani_puresky_256.hdr`; excludes old `suzuki-carry-pickup.glb` and `qwantani_puresky_512.hdr`. Fill total 4,414,096 B.

## Tests

`npm test`: 871 pass, 0 fail. Includes `tests/paint.test.js` copied from PR #44 (16 tests), `tests/v254-light-paint.test.js` (4 tests), and the HUD tests (25 tests).
