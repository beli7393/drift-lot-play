# SLIDE CITY touch latency and haptics — v243 (2026-12-29)

## Method

- Engine: headless WebKit 27.2 (Playwright), iPhone Safari UA, viewport 390x844, `isMobile` and `hasTouch` on, service workers blocked.
- Game state: seeded save, controls `touch`, quality `high`, Free run on City (no sound, no ghost, no driving line). Reproduced on live v242 (before) and local v243 (after).
- Harness: `drift-lot/.tmp-prof/input-latency.mjs` + `run-latency.sh`. It dispatches `PointerEvent('pointerdown'/'pointerup')` with `pointerType: "touch"` and records `performance.now()` in a capture listener before dispatch. A rAF sampler reads the public QA probes (`__driftInputQa()`, `__driftRq()`) and a MutationObserver watches `#nitroMeter[data-state]` and `#pause`.
- Timed moment per control:
  - Steer: pointerdown on the left steer button (gas held, car moving > 6 m/s) to the first game frame that reads steer ≠ 0. In the paired run the car heading also changes on that frame.
  - Brake: pointerdown on BRAKE (gas released, car moving > 8 m/s) to the first game frame that reads brake = 1.
  - Nitro: pointerdown on NITRO (gauge ready, filled through the QA harness, harness removed before the touch) to `#nitroMeter[data-state="active"]`.
  - Pause: a 70 ms finger hold on the pause button (pointerdown, 70 ms, pointerup + click) to the pause state and card shown (`body.paused` and `#pause` visible). The old code paused on `click`, after the finger lift. The new code pauses on `pointerdown`.
- Frame interval in the paired run: median 52 ms before, 51 ms after (software WebKit, about 19-20 fps). Absolute ms on this VM moves with host load, so the before and after runs used back-to-back, frame-matched runs. A second after run at 86 ms frame interval is saved as a confirmation.

## Before and after (median of trials)

| Control | What is timed | Before: live v242 | After: local v243 | Trial ranges (before / after) |
|---|---|---:|---:|---|
| Steer | touch down → first game frame reads steer | 35 ms | 22 ms | 7-146 / 11-81 ms |
| Brake | touch down → first game frame reads brake | 36 ms | 34 ms | 23-43 / 8-43 ms |
| Nitro | touch down → nitro state `active` | 23 ms | 1 ms | 20-100 / 1-1 ms |
| Pause | 70 ms touch down/hold/up → pause shown | 90 ms | 17 ms | 86-102 / 16-32 ms |

Trial counts: steer 5, brake 5, nitro 3, pause 3. Raw data:

- `before-v242-live.json`
- `after-v243-local.json` (paired run, frame 52 ms before / 51 ms after)
- `after-v243-local-confirm.json` (second after run, frame 86 ms: nitro 1 ms, pause 13 ms, steer 52 ms, brake 25 ms)
- `haptics-check-v243.json`

Notes on the numbers:

- Nitro and pause change in the touch event itself: nitro starts in the pointerdown handler and pause opens on pointerdown. Nitro is 1 ms across all trials. Pause is the handler completion time (about 10-32 ms in headless WebKit; baseline also waits for the 70 ms hold and click).
- Steer and brake are still applied by the next game frame because the game loop and rendering were kept unchanged. The touch state is set in the pointerdown listener immediately; the first physics/visual change is the next frame. On the 51 ms headless frame this is one frame of wait. Steer's 35 → 22 ms difference is within the frame-wait distribution and includes the removal of `preventDefault` work; it is not a claim of a large steering speedup.
- `pointermove` is not used for steering in this game: the steer controls are separate press/release buttons. That behavior was not changed.

## What changed in v243

- Touch buttons: `pointerdown/up/cancel/leave` listeners are now registered `{ passive: true }` and no longer call `preventDefault()`. CSS on `.tbtn` already had `touch-action: none`; v243 also turns off tap highlight and touch callout. The input flags change in the event task, and a `touch(name, down)` edge callback lets the game react in the same event.
- Pause: opens on `pointerdown` (the click listener stays for keyboard and mouse). The pause card refresh and Resume focus move to the next animation frame so the touch handler only flips state/classes; they still run before the next paint. `.pause-open` has `touch-action: none`; pause card buttons use `touch-action: manipulation`.
- Nitro: a ready nitro starts in the pointerdown handler (`startNitroFromTouch`), with a small bridge term so the burst keeps its frame length; sound, camera kick and the 12 ms buzz fire through one `triggerNitroStart` function. Keyboard/gamepad nitro still starts in the frame and buzzes once through the same function.
- Haptics: `src/haptics.js` now has one short pulse per event: `nitro()` = `vibrate(12)`, `crash()` = `vibrate(25)`, `finish()` = `vibrate(25)`. No arrays, timers or repeating patterns. Unsupported navigator (no `vibrate`) and the off switch make no calls. The existing Settings Vibration toggle stays on by default, is saved in the one `driftlot.save`, and its note now says "Short buzz on a hard hit, on nitro start and on the finish."
- Race touch path: photo mode's always-on non-passive `window` `touchmove`/`gesturestart`/`gesturechange` blockers now attach only in `enter()` and detach in `exit()`. Races no longer carry a non-passive page touch blocker.
- Version: bundles `game-v243*`, `sw.js` cache `driftlot-v243`, What's New v243. Game loop and rendering code are unchanged (only the nitro start branch calls the shared `triggerNitroStart`).

## Browser haptics check (headless WebKit, fake `navigator.vibrate`)

- A 600 ms nitro hold produced exactly one call: pattern `12`.
- A hard wall hit (`__driftWallQa("hard", 600)`, real physics crash) produced exactly one call: pattern `25`; no further calls in the next 500 ms.
- Settings: vibration toggle starts "On" (`aria-pressed="true"`), after one tap is "Off" and `driftlot.save.vibration` is `false`.
- Unit tests cover the off switch (zero `navigator.vibrate` calls) and a navigator with no `vibrate` function (no calls, no throw).

## What still needs a real phone, and what was not measured

- Real finger/glass/digitizer and Safari input-pipeline delay. The harness injects synthetic pointer events, so it does not include hardware scan, compositor hit-test or browser gesture-recognition delay. The passive listeners, removed `preventDefault`, CSS `touch-action` rules and removed always-on photo touch blocker are intended to cut that browser-side cost; their effect is not in these ms numbers.
- Real vibration hardware and feel of 12 ms / 25 ms. WebKit headless has no vibration motor; the browser check used a fake `navigator.vibrate`, and off/unsupported paths are unit-tested.
- Real phone frame rate. Headless software WebKit ran at 51-86 ms per frame (about 12-20 fps); a 60 Hz phone should let steer/brake apply on the next ~16 ms frame. One-frame wait for steer and brake remains by design because the loop and rendering were kept unchanged.
- A real-device pass on iOS Safari and Android Chrome for pause on touch down, haptics permission/policy behavior, and the Settings toggle after a reload.
- The finish buzz was unit-tested (one 25 ms pulse) but not timed or triggered in the browser flow. The browser toggle check did not trigger nitro/crash after turning vibration off; the unit tests cover the off switch.
- The itch page was not touched.
