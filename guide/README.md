# DRIFT LOT — Player Guide

A single self-contained page for players: `guide/index.html`.
All CSS is inline. The page makes no network requests, so it opens directly from disk.

Current numbers match game code at commit `428f13f078e00fd20f1069962c2debd6084da192` (build v31, 15 Dec 2026).

## Open the page

Double-click `guide/index.html`, or open it in a browser:

```bash
xdg-open guide/index.html
```

No server is needed. It works on a phone at 390 px and on a desktop at 1280 px.

## When to update

Update the guide when the game changes any of these files or values:

- `src/cars.js`: car stats, prices, classes, upgrade lines, upgrade effects and prices.
- `src/tracks.js`: track names, difficulty, width, unlock scores, grip loss speeds, star targets and theme/look.
- `src/config.js`: run time, scoring, multiplier, chain grace, nitro, star thresholds.
- `src/modes.js`: game modes, rules, win bonuses, checkpoint rush and elimination values.
- `src/garage.js`: credit formula or driving-number rules.
- `src/career.js`: career chapters, events, targets, times, rivals, rewards, daily challenge.
- `src/achievements.js`: achievement count, requirements and rewards.
- `src/settings.js`, `src/input.js`, `src/keymap.js` and `src/gamepad.js`: control modes, keys, touch buttons and game pad mapping.
- Any new feature such as a new mode, car, track or achievement system.

After an update, check every number against the source, then change the commit line in
`guide/index.html` (both the HTML comment at the top and the visible line under the title)
and the commit hash in the README. Re-check the page at 390×844 and 1280×800.
