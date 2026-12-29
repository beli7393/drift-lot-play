# SLIDE CITY phone landscape and safe-area check — v242 (2026-12-29)

## Scope and method

CSS layout only. No gameplay, physics, rendering, shadow, bloom, material or track-drawing change.

- Baseline: live v241 at `https://beli7393.github.io/drift-lot-play/`.
- Fixed build: local v242 (`drift-lot/`, WebKit 27.2 headless WPE with iPhone Safari UA).
- Viewports: 844x390 landscape, 667x375 landscape, 390x844 portrait.
- Simulated safe area: `style.css` route replaces `env(safe-area-inset-*)` with test variables set on `documentElement`.
  - Landscape 844x390-safe: top 0, bottom 21, left 44, right 44.
  - Landscape 667x375-safe: top 0, bottom 21, left 44, right 44.
  - Portrait 390x844-safe: top 44, bottom 34, left 0, right 0.
- Screens checked: mode select, garage, track select, countdown, race HUD, minimap and marker, touch controls, pause card, finish screen.
- Audit waits for the lazy full `style.css` (`window.__driftExtrasDone`, >500 CSS rules) before measuring, because the boot stylesheet alone reports false clear layouts.

## What was broken in v241

### Landscape race HUD (844x390 and 667x375)

- Landscape CSS hid `#minimap` with `display:none!important`, but left `#minimapMarker` visible. The marker floated over the speed block, place line and pause/mute buttons.
- HUD blocks, pause/mute buttons, touch controls, nitro and brake hint ignored left/right safe insets and the bottom home-bar inset.
- At 667x375 the brake hint overlapped the combo/slide block.
- Safe left/right insets (44 px) put pause/mute and touch controls under the notch; bottom 21 px put gas/brake/nitro partly under the home bar.

### Pause card in landscape

- Single-column panel was taller than 390 px and 375 px; the mute row and tools fell below the fold and needed inner panel scrolling.
- No safe-area padding; top/bottom/left controls could sit under the notch or home bar.

### Mode select

- Header pseudo stripe overflowed the 44 px flow head and crossed the cup row.
- Content was taller than 390/375 px; the last mode card was cut off.
- At 667x375 the two cup cards wrapped text vertically letter by letter.
- Side padding (14 px) ignored the 44 px notch inset.

### Track select

- 82 px header pushed the first track card into the bottom fold.
- At 844x390 side padding was 33.8 px, inside the 44 px notch; at 667x375 it was 14 px.
- No bottom safe inset, so the first card sat under the home-bar area.

### Garage

- Side padding was 12 px, so the header, credits and carousel arrows sat under the notch.
- Portrait safe top 44 px still got fixed 34 px top padding; bottom padding (18 portrait / 24 landscape) ignored the home-bar inset.

### Finish screen

- `#overTitle` started 6 px from the top and overlapped the 8 px hazard stripe / top edge.
- Legacy landscape rule `#screen-over>*{width:calc(50% - 6px)!important}` halved columns. At 667x375 safe the title wrapped to `FINIS` / `H` and action buttons were squeezed to about 60 px.
- Side padding ~22 px ignored the 44 px notch inset.

### Portrait with safe insets

- Garage top padding stayed 34 px under the 44 px top notch.
- Mode, track and garage scroll padding bottom stayed 18–20 px under the 34 px home bar.

## What v242 changed (CSS only)

All rules are appended at the end of `drift-lot/style.css` inside landscape (`orientation:landscape` and `max-height:480px`, `max-width:960px`) and portrait-safe (`orientation:portrait`) media blocks.

- Landscape safe-area variables for top/bottom/left/right; HUD, pause/mute, touch, nitro and brake hint use them.
- Race minimap is shown again below the speed block on the right; the marker uses the same safe box so it no longer floats over HUD or buttons.
- Pause and mute move left under the score; touch left/right controls inset from notch and home bar.
- Mode select: compact two-column grid with cup cards side by side at >720 px; narrow stacked cup layout at <=720 px (decorative cup arrow hidden); all modes and daily line fit 390/375 without scrolling.
- Track select: compact 44 px header; side/bottom safe padding; first card clears the bottom safe area.
- Garage: safe side padding; header, chips and arrows stay inside the safe box; top/bottom safe padding in portrait.
- Finish: columns forced back to `width:100%!important` in landscape; top padding 16 clears the hazard stripe; safe side/bottom padding.
- Pause: compact landscape two-column grid puts all actions, mute and tools on screen in 390/375; safe padding.
- Portrait: normal (no-inset) portrait geometry is unchanged; only nonzero safe insets add garage top/bottom and list bottom padding.

## After-check (local v242, same audit)

| Case | Mode | Tracks | Garage | Countdown | Race | Pause | Finish |
|---|---|---|---|---|---|---|---|
| land-844x390 | 0 outside / 0 overlap | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| land-844x390-safe | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| land-667x375 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| land-667x375-safe | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| port-390x844 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| port-390x844-safe | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

Notes:

- "outside / overlap" means visible interactive elements outside the safe box or overlapping each other. Parent/child boxes and the minimap/marker pair are excluded.
- Portrait safe score: one partly visible `Knockout` card sits at the scroll fold (bottom 831.67 px inside an 844 px viewport, below the 810 px home-bar line). It scrolls normally and the list's 42 px bottom padding clears the home bar at the end of the list. This is scroll-fold visibility, not a clipped control.
- Portrait normal 390x844: screen padding, scroll heights and element boxes match the v241 baseline; remaining differences are sub-pixel text rounding (<=0.4 px) and live race values (e.g. speed 99 vs 98 km/h).
- `npm test`: 696 tests, 696 pass.

## Screenshots

- `landscape-844x390-safe-modes.jpg`, `-tracks.jpg`, `-garage.jpg`, `-countdown.jpg`, `-race.jpg`, `-pause.jpg`, `-finish.jpg`
- `landscape-667x375-modes.jpg`, `-race.jpg`, `-finish.jpg`
- `landscape-667x375-safe-race.jpg`, `-safe-pause.jpg`

## What still needs a real phone

- Real iOS Safari `env(safe-area-inset-*)` values and dynamic rotation between portrait and landscape. Headless WebKit does not expose real notch/home-bar insets; they were injected through CSS variables.
- Real iPhone/Android rounded corners, browser chrome resize, and the Safari bottom bar collapsing during scroll.
- GPU frame rate and rendering on device hardware were not measured; this change is CSS-only, but it is not a device performance test.
- Whether the user prefers the compact two-column landscape pause card and the smaller landscape mode cards on a physical screen.
- The itch page was not touched.
