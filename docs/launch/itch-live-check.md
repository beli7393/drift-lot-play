# Itch live game check, 2026-12-27 (v140)

Checked the live page https://mizeandmagic.itch.io/slide-city in headless Chromium at 390x844 (phone size, touch).

Tool: `tools/itch-live-check.js`. Raw result: `docs/launch/itch-live-check-2026-12-27.json`. Title screen shot from the itch frame: `docs/launch-shots/v140/itch-title-2026-12-27.png`.

## Result: 14 of 14 checks pass, build v140

The Run game frame loads `https://html-classic.itch.zone/html/22017509/index.html?v=1798364717` and the game files `game-v140.js`, `game-v140-career.js`, `game-v140-records.js`. The build matches `sw.js` CACHE `driftlot-v140`.

| Check | Result |
| --- | --- |
| Run game frame is on itch host | pass |
| Frame loads `game-v140.js` | pass |
| `Play today's daily` button shows on the title | pass |
| `Challenge a friend` button shows on the title | pass |
| Settings shows the Auto quality level line | pass: "Current level: Reduced shadow map and render scale (1 of 4)..." |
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

## Check fix: wait for the new-player intro before Settings

On the first v140 run the check stopped at Settings: the new-player intro overlay (`#firstLaunchIntro`, v121) sat over the title and blocked the click. The intro script loads on demand, so it can show after the title screen is already visible, and the old helper looked for the overlays only once. The game was right; the check was too quick. The helper now waits until the title is up and no first-run overlay is left (it looks again after 0.7 s), then the remaining 10 checks run. The rerun passed 14 of 14.

## Note: clipboard in the itch frame

itch blocks the async Clipboard API inside its frame. The browser logs two Permissions policy console errors. The game then uses its hidden textarea copy fallback, and the copy works: the text above is on the clipboard. No change needed.

## Earlier today

The v138 and v139 runs passed 14 of 14 before this. In v138 the Lock level save was "4" and the level line read "Lowest fallback, no shadows or bloom (4 of 4)"; in a software-rendered headless run the saved level can be any of steps 1 to 4.

## What the check does not cover

These are headless Chromium runs with software rendering, not a real phone. A real phone run of the itch page is still open.
