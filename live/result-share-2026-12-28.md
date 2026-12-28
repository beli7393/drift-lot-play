# v199 result share — 2026-12-28

What the player sees: every results screen now has a **Share** button. On a phone with the browser share sheet, tapping Share opens the phone sheet with a small 720×720 PNG result card and a one-line result ready to send. Without a share sheet, tapping Share downloads `slide-city-result.png` and opens a Share result panel with the picture, **Download PNG**, and **Copy text**; the short line is copied too.

The card shows track name, mode, win/loss badge when the mode has one, **Your time**, **Best time**, the ghost gap when a ghost run has one (for example `+1.2s`), **SLIDE CITY**, and `beli7393.github.io/drift-lot-play`. It uses plain canvas drawing, no network calls, no loaded images and no external fonts; draw time measured about 0.6 ms (blob creation about 53 ms).

Checks:
- `npm test`: 494 pass, 0 fail. `bash build.sh`: passed, 45 assets, 19 `game-v199` bundles.
- `sw.js` CACHE is `driftlot-v199`; new bundles are `game-v199*.js`.
- Browser checks at 390×844 and 360×640: Share visible; fallback downloads `slide-city-result.png`; Copy text matches the exact line; PNG is 720×720; mocked phone share sheet receives the PNG and line with no panel or download.
- Real Time Attack ghost run: first run saved ghost, second slower run showed `Ghost: +1.2s` and the card line `SLIDE CITY · NEON DISTRICT · Time attack · LOSS · Your time 43.70s · Best time 42.50s · Ghost +1.2s · beli7393.github.io/drift-lot-play`.

Screenshots: `result-share-v199-390x844.png`, `result-share-v199-360x640.png`, `result-share-v199-panel-390x844.png`, `result-share-v199-panel-360x640.png`, `result-share-v199-ghost-390x844.png`.
