# Itch live game check, 2026-12-27

Checked the live page https://mizeandmagic.itch.io/slide-city in headless Chromium at 390x844 (phone size, touch).

Tool: `tools/itch-live-check.js`. Raw result: `docs/launch/itch-live-check-2026-12-27.json`. Title screen shot from the itch frame: `docs/launch-shots/v137/itch-title-2026-12-27.png`.

## Result: 14 of 14 checks pass

The Run game frame loads `https://html-classic.itch.zone/html/22014076/index.html` and the game files `game-v137.js`, `game-v137-career.js`, `game-v137-records.js`. The build is v137.

| Check | Result |
| --- | --- |
| Run game frame is on itch host | pass |
| Frame loads `game-v137.js` | pass |
| `Play today's daily` button shows on the title | pass |
| `Challenge a friend` button shows on the title | pass |
| Settings shows the Auto quality level line | pass: "Current level: Reduced shadow map and render scale (1 of 4). Holds 60 fps..." |
| Settings shows the `Lock level` button | pass |
| `Lock level` saves and flips to `Unlock level` | pass: `driftlot.qualityLock` = "1", `aria-pressed` = true |
| Press again unlocks and clears the save | pass |
| Challenge a friend before any daily score | pass: "Play the daily to set a score first" |
| Challenge a friend after a daily score | pass: "Challenge link copied." |
| Copied text holds the daily link | pass |
| Play today's daily starts the run | pass: toast "DAILY · 2026-12-27", race starts |
| Copied link opens the live site with a friend card | pass: "Your friend scored 8,450 in the Daily on Night Ring. Same seed, beat it?" |
| Friend card Play starts the same daily | pass: toast "DAILY · 2026-12-27" |

Copied challenge text:

```
I scored 8,450 in the Daily Challenge: Night Ring · Wedge 86 · Free run. Same seed, can you beat it?
https://beli7393.github.io/drift-lot-play/?daily=2026-12-27&track=motorway&car=wedge_86&mode=free&score=8450
```

## Note: clipboard in the itch frame

itch blocks the async Clipboard API inside its frame. The browser logs two Permissions policy console errors. The game then uses its hidden textarea copy fallback, and the copy works: the text above is on the clipboard. No change needed.

## Also done

Removed stale public files from the docs folder on the live site:

- `docs/launch-shots/slide-city-v122.zip` (old v122 game build, 13.7 MB, unlinked)
- `docs/launch-shots/00-cover.png` to `06-upgrades.png` (old v122 shots, unlinked; the press kit uses `docs/launch-shots/v137/`)

The `v130` and `v137` folders stay as versioned history.

## What the check does not cover

These are headless Chromium runs with software rendering, not a real phone. A real phone run of the itch page is still open.
