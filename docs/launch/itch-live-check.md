# Itch live game check, 2026-12-27 (v138)

Checked the live page https://mizeandmagic.itch.io/slide-city in headless Chromium at 390x844 (phone size, touch).

Tool: `tools/itch-live-check.js`. Raw result: `docs/launch/itch-live-check-2026-12-27.json`. Title screen shot from the itch frame: `docs/launch-shots/v138/itch-title-2026-12-27.png`.

## Result: 14 of 14 checks pass, build v138

The Run game frame loads `https://html-classic.itch.zone/html/22015602/index.html?v=1798361487` and the game files `game-v138.js`, `game-v138-career.js`, `game-v138-records.js`. The build matches `sw.js` `CACHE = "driftlot-v138"`. The title shows `WHAT'S NEW IN V138`.

| Check | Result |
| --- | --- |
| Run game frame is on itch host | pass |
| Frame loads `game-v138.js` | pass |
| `Play today's daily` button shows on the title | pass |
| `Challenge a friend` button shows on the title | pass |
| Settings shows the Auto quality level line | pass: "Current level: Lowest fallback, no shadows or bloom (4 of 4)..." |
| Settings shows the `Lock level` button | pass |
| `Lock level` saves and flips to `Unlock level` | pass: `driftlot.qualityLock` = "4", `aria-pressed` = true |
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

## Check fix: Lock level can save any level

The check used to require `driftlot.qualityLock` = "1". Lock level saves the Auto quality level the game sits on at that moment, and in a software-rendered headless run that can be any of steps 1 to 4 (it was 2 and 4 on two runs this day). The game was right; the check was too narrow. The tool now reads the `(N of 4)` number from the level line and accepts a saved lock that equals it. The press-twice test still checks that the second press clears the save.

## Note: clipboard in the itch frame

itch blocks the async Clipboard API inside its frame. The browser logs two Permissions policy console errors. The game then uses its hidden textarea copy fallback, and the copy works: the text above is on the clipboard. No change needed.

## Earlier the same day

Before the v137 and v138 uploads, the itch page served the old v122 build. That history is in `docs/launch/itch-update-v137.md`. The v137 zip was replaced by the v138 upload.

## What the check does not cover

These are headless Chromium runs with software rendering, not a real phone. A real phone run of the itch page is still open.
