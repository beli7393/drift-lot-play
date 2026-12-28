# Small-screen layout check (v182, 2026-12-28)

Checked the built game with Playwright on the real screens.

| Size | Device mode | Result |
| --- | --- | --- |
| 360x640 | small Android, touch | 1 real problem: photo mode chips |
| 390x844 | large Android, touch | 1 real problem: photo mode chips |
| 1920x1080 | desktop, keyboard | No layout break. Photo chips are 34px high, same as before (kept to hold the big-screen look) |
| 640x360, 844x390 | phone landscape, touch | Title overlap, results overflow, small ghost button, photo chips |

Screens checked: title, mode picker, track picker, car picker, garage (top and upgrades), race HUD in Free run, Time attack, Checkpoint rush, Elimination, Knockout and Rush, results (top and More), help card, settings, pause, photo mode.

Seeded save: all tracks unlocked, 3 cars, all achievements, no first-run cards. Every 360x640 shot is in `before/` (v181) and `after/` (v182). Landscape proof shots are in `before-landscape/` and `after-landscape/`.

Measured checks: sideways page scroll, text clipped by `overflow: hidden`, panels or buttons outside the viewport, overlapping panels or buttons, tap targets under 40x40 CSS pixels, and touch control positions.

## 1. Landscape title: Daily Challenge card covered

**Problem.** On a short landscape phone (640x360, 667x375) the "Best runs" block and the "What's new in v179" button sat on top of the yellow Daily Challenge card. The text on the Daily card was covered and hard to read. The mode cards were also under the Daily card.

**Fix.** In phone landscape only, the "What's new" button now sits at the top right, under the rank badge. The empty Best runs heading and list are hidden there. The left column (logo, Play today's daily, mode strip, buttons) and the Daily card no longer overlap.

**Before / after (640x360):**

![Title before](before-landscape/01-title-640x360.png)
![Title after](after-landscape/01-title-640x360.png)

## 2. Landscape results: score and buttons off screen

**Problem.** At 640x360 the results screen uses two flex columns. A first-run result adds the "New best run. Ghost saved" row and a tall goal panel. That pushed the score hero, best score and the Retry / Race again / Next race / Share card / More buttons into a third column off the right edge. Tapping More also opened its 7 buttons off screen. The Clear ghost button was 32px high (under 40px).

**Fix.** On short landscape phones the goal panel and ghost row are more compact, and the ghost row buttons are 40px high. The two columns now hold all result rows, the score hero, Best score and all primary buttons on screen at 640x360, 667x375 and 844x390. While More is open, the other result rows hide so the primary buttons and all 7 More buttons stay on screen and do not overlap. When More closes, the full result returns.

**Before / after (640x360):**

![Results before](before-landscape/12-results-640x360.png)
![Results after](after-landscape/12-results-640x360.png)

![Results More before](before-landscape/12b-results-more-640x360.png)
![Results More after](after-landscape/12b-results-more-640x360.png)

## 3. Photo mode: filter and crop chips under 40px

**Problem.** The photo mode chips (Chase, Side, Clean, Full, 16:9, 1:1 and the rest) were 34px high. The 1:1 chip was also 38px wide. On a phone these are thumb targets under 40x40.

**Fix.** On small screens (`max-width: 700px`) and touch screens the photo chips are at least 40px high and 40px wide. All chips still fit on 360x640 and in landscape. Desktop 1920x1080 keeps the 34px chips, so the big-screen look does not change.

**Before / after (360x640):**

![Photo mode before](before/15-photo-mode.png)
![Photo mode after](after/15-photo-mode.png)

## Checked and left unchanged

- 360x640 and 390x844: no sideways scroll, no clipped text, no HUD panel overlap in any of the 6 modes, and no buttons under 40x40 after the photo chip fix. The red pause and mute buttons that show behind the pause menu are covered by the menu layer; they are not clickable there.
- Touch controls (steer, GAS, BRAKE, NOS) sit at the bottom corners and stay inside the viewport in portrait and landscape. Minimap stays hidden in phone landscape as before.
- Results and help/settings/garage screens scroll vertically in portrait as before. The results screen in portrait uses its normal taller layout.
- Landscape phone title now hides the Best runs heading/list to keep the Daily card clear.
- Desktop photo mode chips stay 34px high to preserve the big-screen look. Tell Dave if you want them 40px on desktop too.

## Notes

- Version bump: v181 to v182 (`sw.js` cache `driftlot-v182`, ten `game-v182*.js` bundles, guide build line, cache tests).
- CSS only for the layout changes (`style.css`). No gameplay, physics, balance or scoring code changed.
- Tests: `npm test` 459 pass.
