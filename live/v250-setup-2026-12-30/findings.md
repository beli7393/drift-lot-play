# v250 garage setup sheet: headless WebKit proof

Date: 2026-12-30. Game source: `/workspace/chats/1125558358786c5584c5172b/drift-lot`.
Build: `build.sh` OK, 63 referenced assets present. Cache: `driftlot-v250`.
Tests: `npm test` = 788 pass, 0 fail. New tests: `tests/tuning.test.js`, `tests/parts.test.js` (copied from PR #38 and PR #40), `tests/v250-setup.test.js`.

## Run

Headless WebKit via Playwright (`setup-v250-browser.mjs`), at 390x844 and 360x640, mobile/touch context, seed save with 5000 credits and starter Kei Flatbed.

Per viewport, 19 checks, all passed:
- Setup tab opens the setup card: `setupCard` top is 0 in the garage scroller after the jump button.
- Nine sliders render with labels, ranges, values, outputs and fit the viewport; seven part rows render with Level 0/3, next stat change and cost buttons.
- Sliders move and clamp: camber -99 becomes -8 (`-8.0` saved/displayed), toe 99 becomes 1 (`1.0`), downforce 150 becomes 100 (`100`); sheet values save to the car.
- Buying Tyres level 1 spends credits 5000 -> 4750 and changes the grades: grip 36 -> 40, drift 36.3 -> 38.3, stability 36.3 -> 37.3 (sheet was set wild before the buy; default stock grades are 92.7 / 86.8 / 88.0).
- Reload keeps the sheet (camber -8, toe -1, downforce 100, pressure 40), credits 4750, Tyres level 1 and grades 40 / 38.3 / 37.3.
- A race started from the garage uses the sheet: `activeConfig.grip` is 0.441 of stock, `handbrakeTurn` 0.442 of stock, `stabilityGain` 0.425 of stock; `activeConfig.driftSetup.sheet.camber === -8`, `parts.tyres === 1`, and applied grades are 40 / 38.3 / 37.3.
- No page errors at either size.

## Files

- `setup-browser-v250.json`: full proof data (checks, config values, save contents).
- `setup-initial-390x844.png`, `setup-initial-360x640.png`: Setup card with grades and sliders.
- `setup-after-buy-390x844.png`, `setup-after-buy-360x640.png`: Tyres level 1, credits 4750, part stat change.
- `setup-after-reload-390x844.png`, `setup-after-reload-360x640.png`: sheet after page reload.
- `setup-race-390x844.png`, `setup-race-360x640.png`: race started with the sheet applied.

## What needs a real phone

- Native touch drag of range sliders (finger tracking, thumb size, momentum through the long garage scroll) and Safari's own layout/keyboard around the range inputs.
- Audio/haptics not changed in v250. Real-device frame rate and GPU load with the showroom preview behind the long Setup card.
- Service-worker update from a previously installed v249 home-screen app to `driftlot-v250`.
