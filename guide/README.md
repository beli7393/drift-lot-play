# SLIDE CITY — Player Guide

A single self-contained page for players: `guide/index.html`.
All CSS is inline and the icons are local relative files. The page makes no external network requests, so it opens directly from disk.

Current numbers match game code at commit `e3d4ba808f99023bad625209ee04ae6747e3e583` (game v104, build v104, guide written 22 Dec 2026).

## Open the page

Double-click `guide/index.html`, or open it in a browser:

```bash
xdg-open guide/index.html
```

No server is needed. It works on a phone at 390 px, on a short landscape phone (844x390 and 667x375) and on a desktop at 1280 px.

## When to update

Update the guide when the game changes any of these files or values:

- `src/cars.js`: car stats, prices, classes, paint prices and upgrade lines, effects and prices.
- `src/tracksCore.js`, `src/tracksExtra.js`, `src/tracks.js`: track names, difficulty, width, length, unlock scores, grip loss speeds, star targets and theme/look.
- `src/config.js`: run time, countdown, scoring, multiplier, chain grace, clean exit, nitro, near miss and star thresholds.
- `src/modesMeta.js`, `src/modes.js`: game modes, rules, timers, win bonuses, Checkpoint rush, Elimination, Knockout and Rush values.
- `src/garage.js`, `src/classes.js`: credit formula, class tuning or driving-number rules.
- `src/career.js`, `src/careerCore.js`, `src/eventTargets.js`: career chapters, events, medals, times, rivals, rewards, daily and weekly rules, target ratio.
- `src/achievements.js`: achievement count, requirements and rewards.
- `src/rank.js`: rank XP and tier thresholds.
- `src/best-run.js`, `src/lazy-ghost.js`: best run ghost save, replay, clear and storage limits.
- `src/ghost-share.js`: friend ghost link format, compact 5 Hz trace limits, sender label and bad-link text.
- `src/records.js`, `src/lazy-records.js`: title best runs list order, formatting and empty state.
- `src/settings.js`, `src/difficulty.js`, `src/assists.js`, `src/atmosphere.js`, `src/input.js`, `src/keymap.js` and `src/gamepad.js`: control schemes, keys, touch/tilt/game pad mapping, difficulty, assists and atmosphere.
- Any new feature such as a new mode, car, track, event or achievement system.

After an update, check every number against the source, then change the commit line in
`guide/index.html` (both the HTML comment at the top and the visible line under the title)
and the commit hash in the README. If the guide is cached by `sw.js`, bump `CACHE` there and
rebuild with `bash build.sh`. Re-check the page at 390×844 and 1280×800.
