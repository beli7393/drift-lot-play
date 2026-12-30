# v251 full 16-car roster — proof

Date: 2026-12-30. Build: `driftlot-v251`. Headless WebKit (`playwright` webkit, iPhone UA, touch, DPR 2) at 390x844 and 360x640.
Source: local static server over the built workspace; proof script `.tmp-prof/roster-v251-browser.mjs`.

## Checks (both viewports pass, 0 page errors, 0 console errors)

- Title shows `18 tracks · 16 cars`.
- Garage shows all 16 cars in six class groups, in class order: rookie 3, street 3, sport 3, muscle 2, drift 3, pro 2. Counter starts at `1 of 16`.
- All 15 locked cars show their price on the card (`<price> cr`), and the selected locked car shows the full price tag and an enabled `Buy · 30,000 credits` button.
- Class filter has All plus six classes. `Sport` filter shows only the 3 sport cars (TUBE KART, GROUP B, TRACK HATCH) and `1 of 3`; no page overflow.
- Buying `TRACK HATCH` (locked sport car, roster price 30,000) through the garage action:
  - credits drop from 40,000 to 10,000 in the UI and in `driftlot.save`;
  - `owned` gains `track_hatch`, `selected` becomes `track_hatch`;
  - card changes from locked to selected/owned, action becomes `Start race`.
- After a full reload:
  - `owned` still has `kei_flatbed` and `track_hatch`, `selected` is still `track_hatch`, credits stay 10,000;
  - garage has 16 cards again and TRACK HATCH is owned/selected with `Start race`.
- Mode picker (`Play`):
  - before buying: only `KEI FLATBED` (1 owned);
  - after reload: only `KEI FLATBED` and `TRACK HATCH` (2 owned), with TRACK HATCH pressed/selected; locked cars are not offered.
- Start race with the bought car: race reaches `play` state, QA reports `carId = track_hatch` and credits 10,000. Screenshot shows the procedural TRACK HATCH (GROUP B body shape) on the grid.
- No horizontal page overflow on garage all, Sport filter, locked car, reload, or mode picker.

## Screenshots

- `garage-all-{390x844,360x640}.png`
- `garage-filter-sport-{390x844,360x640}.png`
- `garage-locked-{390x844,360x640}.png`
- `garage-bought-{390x844,360x640}.png`
- `garage-reload-{390x844,360x640}.png`
- `modes-owned-{390x844,360x640}.png`
- `race-{390x844,360x640}.png`
- `roster-browser-v251.json` (raw checks)

## Needs a real phone

- Visual look and touch feel of the class filter, class-group rail scrolling and mode car chips on real iOS Safari / Android Chrome.
- Real touch buying and race start, plus frame rate on the procedural new-car bodies during a race.
- Real-device reload / installed PWA offline reload after buying a car (headless WebKit reload covered here).
