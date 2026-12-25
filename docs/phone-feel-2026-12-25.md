# SLIDE CITY phone feel pass, M1 handling and M2 drift, 2026-12-25

Build: v117, cache `driftlot-v117`.

## What changed

- M1 handling: throttle and brake move load front to rear
  (`car.loadLong`), steering builds side load (`car.loadLat`). With driver
  steering help on, that load trims rear grip and touches turn-in and exit.
  A soft stability guard reduces yaw only above a held slide angle, so a
  normal corner is untouched and a big slide settles instead of spinning.
  Wall contact turns the car back toward the road at a fixed rate, so the
  car cannot stay pinned. Brake, reverse and steering still work at low speed.
- Touch and keyboard share the same steering-assist switch and the same
  physics. Touch brake alone brakes; brake while steering drifts. Keyboard
  Space brakes, Shift while steering drifts, WASD and arrows steer and drive.
- M2 drift feel: handbrake or touch brake plus steering starts a slide.
  Throttle, counter-steer and the soft guard hold the angle; releasing the
  handbrake and straightening gives a clean exit. The chain combo counts
  linked slides, and tyre smoke plus tyre sound follow the slip amount.
- Accessibility tool fixed: save seed now drops the stale checksum so the
  guide modal no longer loops; menu and garage flow updated for the current
  mode/track/quick-race screens; reduce motion now follows the phone setting
  both through the media query event and the render loop; garage quick-paint
  buttons now have 8 px gaps. Result: PASS, 0 failures.
- Source and live both updated to v117 with the same hashes.

## Automated evidence

- `npm test`: 440 tests, 440 pass, 0 fail.
- Headless Chromium phone check at 390x844:
  `docs/phone-check-2026-12-25-m1m2-final/report.md`, PASS.
- Accessibility check: `docs/a11y-2026-12-25-m1m2/accessibility-report.md`,
  PASS. Axe 0 violations in normal and high contrast; contrast minimum 4.78:1;
  touch targets all 44 px or more with 8 px gaps at 390x844 and 360x800;
  keyboard Enter start and Space brake pass; reduce motion phone default,
  saved switch and live follow pass.
- These are headless Chromium runs, not a real phone, and the feel itself
  was not played by a person.

## What Dave must check by hand on his real phone

Use the live URL on the phone, portrait, then repeat the drift checks in
landscape. Check each line and note pass/fail.

1. First load: page opens at 390x844, no sideways scroll or clipped panel;
   buttons are easy to hit with a thumb; text is readable in daylight.
2. Touch steering: left and right steer clearly at low and high speed; no
   unexpected pull; steering returns to centre on release.
3. Touch throttle and brake: GAS accelerates smoothly; BRAKE alone slows the
   car without starting a drift; holding BRAKE at a stop does not stick.
4. Touch drift start: brake plus steer, or the handbrake button, starts a
   slide; the car is easy to rotate into a corner.
5. Hold angle: with throttle kept on, the slide holds a steady angle; it
   does not snap straight or spin out on its own.
6. Counter-steer and balance: steer against the slide and ease the throttle
   to widen or tighten; too much throttle does not spin the car instantly.
7. Clean exit and combo: release the handbrake and straighten, the car grips
   and drives out; two linked drifts raise the chain combo.
8. Smoke and sound: tyre smoke grows with the slide, tyre sound rises with
   slip, and both drop when grip returns; no loud pop or stuck loop.
9. Wall recovery: drive into a wall at low and high speed; the car turns
   back toward the road and drives away. Try a corner and a head-on hit.
   The car never stays stuck or inside the wall.
10. Swap controls: switch to Keyboard in Settings on the phone (Bluetooth
    keyboard) or test on desktop; WASD and arrows steer and drive, Space
    brakes, Shift with steer drifts, Esc pauses, Enter confirms. Touch and
    keyboard should feel the same; no control should need a double tap.
11. Low-end smoothness: with Low quality, check frame rate during a drift
    and at the start line; check the phone does not get too hot in 2 minutes.
12. Safe areas and notches: title, HUD, pause and results clear the notch and
    home bar in portrait and landscape.
13. Sound and vibration: sound toggle, volume and mute work; tyre/engine mix
    is balanced; vibration (if enabled on the phone) is not annoying.
14. Rotate mid-race and resume from the home screen: the run resumes, touch
    controls stay in reach, and the layout does not scroll sideways.
