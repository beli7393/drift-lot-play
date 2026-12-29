# SLIDE CITY touch haptics and Settings Vibration check — v244 (2026-12-29)

## Method

- Headless WebKit 27.2 (Playwright), iPhone Safari UA, 390x844, `isMobile` and `hasTouch` on, service workers blocked.
- Fresh save with touch controls, Free run on City, Low quality. Each race was started through the real menus (Start → Free → City → Garage → Race).
- `navigator.vibrate` was replaced in the page with a recorder that keeps `{ pattern, t }` for every call. It returns `true`. A separate browser context deleted `navigator.vibrate` before boot.
- Each race triggered three real events in order:
  1. **Nitro**: pressed the real NITRO touch button with a synthetic `PointerEvent("pointerdown", { pointerType: "touch" })` when the button first showed its ready state, held 600 ms, then released. A QA drive helper kept the car on the road and filled the gauge; it returned `nitro: false` and was removed before the hard hit.
  2. **Hard collision**: `__driftWallQa("hard", 600)` placed the car at the wall with outward speed; a real physics step produced the crash (`__driftFeelQa().last.type === "crash"`), not a direct haptic call.
  3. **Finish**: stopped the car and set the run timer to 0.05 s through QA; a real run end opened the finish screen (`#screen-over` visible).
- Calls were split into the three event windows by `performance.now()` markers. The finish window kept recording for about 1.3-1.4 s after the finish marker to catch any repeated call.
- Raw data: `haptics-browser-v244.json`.

## Buzz counts and durations

| Flow | Nitro (12 ms) | Hard hit (25 ms) | Finish (25 ms) | Total calls | Calls outside event windows |
|---|---:|---:|---:|---:|---:|
| A. Switch On (default) | 1 | 1 | 1 | 3 | 0 |
| B. Switch Off (set in Settings) | 0 | 0 | 0 | 0 | 0 |
| C. Switch Off, after page reload | 0 | 0 | 0 | 0 | 0 |
| D. Switch On again, after page reload | 1 | 1 | 1 | 3 | 0 |
| E. `navigator.vibrate` deleted | 0 | 0 | 0 | 0 | 0 |

Every run still fired all three game events: nitro `data-state="active"`, `crash` in `__driftFeelQa().last`, and the finish screen visible. No page errors in any run. In runs A, B, C and E the nitro was active when the pointerdown handler returned (A 5 ms, B 3 ms, C 4 ms, E 3 ms); in run D it was active 3 ms after the touch.

Calls recorded in run A: pattern 12 at nitro start, then pattern 25 for the hard hit, then pattern 25 for the finish. In run D the same three calls. No call repeated during the hold, the 1.4 s post-finish window, or anywhere outside the three windows.

App-side delays from event marker to the fake `navigator.vibrate` call (headless WebKit, one run each):

- Nitro: call 2 ms (A) and 1 ms (D) after pointerdown.
- Hard hit: call 46 ms (A) and 65 ms (D) after the wall QA placed the car; this includes the next physics frame that detects the crash.
- Finish: call 106 ms (A) and 123 ms (D) after the timer was set to zero; the next game frame ends the run and fires the finish pulse.

## Settings switch and reload

| Step | Switch text / `aria-pressed` | `driftlot.save.vibration` | Note |
|---|---|---|---|
| A default | On / true | true | Short buzz on a hard hit, on nitro start and on the finish. |
| B after tapping switch | Off / false | false | Short buzz on a hard hit, on nitro start and on the finish. |
| C after reload | Off / false | false | Short buzz on a hard hit, on nitro start and on the finish. |
| D after tapping switch On | On / true | true | Short buzz on a hard hit, on nitro start and on the finish. |
| D after reload | On / true | true | Short buzz on a hard hit, on nitro start and on the finish. |
| E no `navigator.vibrate` | On / true (saved preference) | true | This device does not vibrate. |

In run E, `typeof navigator.vibrate === "undefined"`, neither `Navigator.prototype` nor `navigator` had the property, all three events fired, and there were zero calls and zero page errors.

## Defect found and fixed in v244

While building this flow, the NITRO touch button showed its ready ring at charge `>= 0.999`, but `startNitroFromTouch` required `>= 0.999999`. A quick tap on a lit ready button could be refused in that gap and give no burst and no 12 ms buzz.

Fix: the ready button now uses the shared `nitroReady(nitro)` test from `src/nitro.js`, and `startNitroFromTouch` uses the same test. The button can no longer say ready before the touch start accepts the burst. Unit test: `tests/v244-haptics-switch.test.js`. The game loop and rendering are unchanged.

## Still needs a real phone

- Real vibration hardware and the feel of 12 ms and 25 ms pulses. WebKit headless has no motor; these checks use a fake `navigator.vibrate`.
- Real finger/digitizer timing into Safari or Chrome, and whether the OS/browser allows vibration after the user gesture. The browser check sends synthetic pointer events and records the app-side time to the call.
- Real-device reload behavior of the Vibration switch and real haptic permission/policy handling on iOS Safari and Android Chrome.
