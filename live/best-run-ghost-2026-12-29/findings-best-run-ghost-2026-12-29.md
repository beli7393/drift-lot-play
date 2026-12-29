# SLIDE CITY best-run ghost check — v245 (2026-12-29)

## Method

- Headless WebKit 27.2 (Playwright), iPhone Safari UA, 390x844, `isMobile` and `hasTouch` on, service workers blocked.
- Fresh save with touch controls, Low quality, no stored ghost keys. Races were started through the real menus: Start → Free → City → Garage → Race.
- A QA drive helper kept the car on the road and filled drift score; the run was then ended through the normal timer flow (`__driftFinishRunQa(0.05)`) so `endRun()` opened the finish screen.
- Read-only probe `window.__driftGhostQa` reported the translucent ghost scene group visibility, position, heading and source. No collision or physics code was changed.
- Raw data: `ghost-browser-v245.json`. App page reported `What's new in v245` and loaded `game-v245.js`.

## Race finish and stored ghost

- Mode / track: Free / CITY. Score before finish: 134; stored best run score: 145.
- Keys: `driftlot.bestrun.v1.m.city.free` and `driftlot.bestrun.v1.m.index`.
- Stored trace: rate 1.3333 Hz (below 10 Hz), 7 samples for the short test run; a 90 s run gives about 121 samples from the unit test.
- Encoded ghost: 180 JSON characters; rounded base36 samples, first `-4om,-2ci,1so`, last `2cu,-2rq,17k`.
- Save size: `driftlot.save` 10,778 chars + ghost and index 215 chars = 10,993 chars (limit 20,000).
- Finish screen hint shown: `New best run saved · ghost ready` (row visible, clear button visible).
- Page errors: 0.

## Replay, ghost movement and Settings switch

| Check | Result |
|---|---|
| Same mode and track again | Ghost visible, source `best-run`, `hasPlayback: true` |
| Ghost pose at 0.784 s | x −59.07, z −31.81, heading 2.222 |
| Ghost pose at 1.950 s | x −41.39, z −40.21, heading 1.497 |
| Movement between samples | 19.58 m, visible in the same scene |
| Settings switch default | On / `aria-pressed="true"`, saved `ghostOn: true` on a fresh save |
| Switch click | Off / `aria-pressed="false"`, saved `ghostOn: false` |
| After reload | Still Off / `false`, saved `ghostOn: false` |
| Same race with switch Off | Playback loaded (`source: best-run`) but ghost `visible: false`; scene group stays hidden |
| Empty save (no ghost keys) | No stored keys, `hasPlayback: false`, `visible: false`, switch still On by default |
| Corrupt ghost (`{broken`) and corrupt index | No page error, `hasPlayback: false`, `visible: false` |

Page errors in all runs: 0.

## Frame time with and without the ghost

Same race, seed, track, mode, QA drive input and viewport; two back-to-back 90-frame blocks per condition after warm-up, measuring `requestAnimationFrame` intervals. Headless WebKit uses a CPU software renderer on the shared VM, so these are relative numbers, not phone milliseconds.

| Condition | Frames | Mean | Median | p95 | FPS |
|---|---:|---:|---:|---:|---:|
| Ghost On | 180 | 54.04 ms | 53 ms | 84 ms | 18.5 |
| Ghost Off | 180 | 47.44 ms | 45 ms | 75 ms | 21.1 |

Block means: On 52.11 / 55.98 ms; Off 44.17 / 50.72 ms. Mean difference with ghost: +6.60 ms (about +14%). A second run of the same proof before the version bump measured 52.38 ms On vs 48.23 ms Off (+4.15 ms), which shows the VM noise. The ghost adds one translucent car body drawn in the scene; no phone GPU measurement was done.

## Unit tests

- `npm test`: 705 passed, 0 failed.
- `tests/v245-run-ghost.test.js` covers low rate (4/3 Hz, about 120 samples for 90 s), rounded compact encoding, per-track and per-mode isolation, best-only replacement, 20 KB combined save + ghost pruning, missing/empty/corrupt storage without errors, finish hint, Settings default and scene wiring.

## What still needs a real phone

- Real phone GPU/CPU frame time and battery/thermal cost of the extra translucent car draw in each mode and track.
- Visual check on a phone screen: how easy the translucent ghost is to read against traffic, rain, neon and night tracks, and the finish hint size/contrast.
- Real touch feel and frame-rate variation during ghost playback on low-end iOS and Android devices.
- Real localStorage quota behaviour with a full save and many mode/track ghosts (including Safari private mode), and migration of players' existing saves and legacy ghosts.
- Installed PWA/service-worker update from the old `driftlot-v244` cache to `driftlot-v245` on an actual phone.
