# v249 drift score proof

Date: 2026-12-30
Build: `driftlot-v249`, bundles `game-v249*.js`
Source scoring: `src/drift-score.js` copied from PR #37 branch `drift-score-v2-2026-12-29`.

## What changed

- Live drift score uses `drift-score.js` for Free run, Time attack, Rush (`checkpointRush`), Elimination and Knockout.
  - Rate from drift angle and speed.
  - Chain up to 5x.
  - Near miss adds 250.
  - Driving line adds the line bonus.
  - Hard crash loses 30% of pending combo and banks the other 70%.
- Tandem keeps its judge score; Traffic Run keeps its own combo and scoring.
- HUD shows the running combo (`#chain`), multiplier (`#mult`) and the banked total (`#hudBankedValue`). `#score` is banked plus running combo.
- Title track badge reads `TRACKS.length` from `tracksCore.js` in `title-boot.js` and is refreshed in `main.js`; it now shows `18 TRACKS` (was `16 TRACKS`). Mode badge stays `8 MODES`.
- Legacy balance simulator and rival planned-score run explicitly keep `driftScoreV2: false`, so star targets, rival targets, credits and records stay calibrated as before.
- New tests: `tests/drift-score.test.js` (15 PR #37 tests) and `tests/v249-drift-score.test.js` (7 integration/HUD/title/version tests).
- `npm test`: 749 pass, 0 fail.
- Build: OK, 63 referenced assets present.

## Headless WebKit proof

Script: `drift-lot/.tmp-prof/drift-v249-browser.mjs` (Playwright WebKit, iPhone UA, touch mobile, 2x DPR).

### 390x844

- Title: `8 modes` (8 cards), `18 tracks`, no `16 tracks` text.
- Combo grew on a real drift: samples saw `2 -> ... -> 347`, HUD before crash showed `Combo 307 ×1.6` and `Banked 440`, total `748`.
- Hard crash: combo cut to `0`; banked `440 -> 660`; total `748 -> 660`.
  - Lost `88` of `307` = `28.7%` (30% rule; integer HUD rounding / step timing).
  - Banked `+220` = `71.7%` (70% rule).
- Page errors: 0.

### 360x640

- Title: `8 modes` (8 cards), `18 tracks`, no `16 tracks` text.
- Combo grew on a real drift: samples saw `3 -> ... -> 347`, HUD before crash showed `Combo 307 ×1.6` and `Banked 442`, total `749`.
- Hard crash: combo cut to `0`; banked `442 -> 661`; total `749 -> 661`.
  - Lost `88` of `307` = `28.7%`.
  - Banked `+219` = `71.3%`.
- Page errors: 0.

Screenshots in this folder: `drift-title-badges-*.png`, `drift-running-*.png`, `drift-before-crash-*.png`, `drift-after-crash-*.png`.
Raw data: `drift-browser-v249.json`, `proof.log`.

## What still needs a real phone

- Real touch play on a phone: confirm the drift feel and whether the new score scale makes star targets comfortable or too hard for a human player.
- Confirm the HUD `Score / Banked / Combo` block stays readable on a physical phone with a notch and real DPR, including during a sustained 5x chain.
- Confirm real-device frame rate is unchanged; this change adds small HUD text updates only and was checked in headless WebKit software rendering (11 fps in the proof VM).
- Confirm saved old high-score records still display and can be beaten in normal play under the new scoring scale.
