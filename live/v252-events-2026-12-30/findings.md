# v252 event cards, offline cache fix and first-race GLB deferral — proof

Date: 2026-12-30. Build: `driftlot-v252` (cache `driftlot-v252`). Headless WebKit (`playwright` webkit, iPhone UA, touch, DPR 2).
Source: local static server over the built workspace, plus an itch-style host (directory URL `/` returns 404, only explicit file paths work). Proof script `.tmp-prof/events-v252-browser.mjs`.

## Checks (390x844 and 360x640 pass on both hosts, 0 page errors, 0 console errors)

- **Event card for 2026-12-30**: Today card date `2026-12-30`, shows `QUIET KNOCKOUT`, rule `Win a sport-class knockout race with nitro off.`, reward `Reward 500 cr`. Visible on the 390x844 card and on the 360x640 compact card (name, rule and reward visible; 51 px high). Aria label includes the card name and reward.
- **Needs-work cards hidden**: fixed dates 2026-01-09 (`cone-corridor`), 2026-01-10 (`back-marker`) and 2026-01-11 (`grid-lock`) show no event block (`hidden`, display none, empty name/rule/reward); the Daily Run still shows `Play daily` and is not disabled.
- **Reward pays once**: credits go from 5,000 to 5,500 (+500 only; run score 0) with note `Daily Run, 30 Dec · Run saved · Event QUIET KNOCKOUT +500 cr`. After reload credits stay 5,500, `dailyRun` is `done` for 2026-12-30, the card is `Done today`, and clicking the done card keeps mode `title` with no second payout.
- **Offline cache in one pass**: first visit `loadStats.mode = first`, 81 files, 3,846,160 bytes, cache `driftlot-v252` complete 81/81, keys 81, explicit `/index.html` present and no root `./` key; zero 404 responses. A second `cache-all` returns `bytes-done` with `bytesTotal = 0`. Same result on the itch-style host where `/` is 404, because the list now starts with explicit `index.html` and no entry is `./`.
- **No page or console errors** on any run.

## First-load / first-race bytes

Guard (index.html + style.css + game-v252.js): raw 571,569 B, gzip 109,966 B (limit 770,000 / 188,000).
Live v251 baseline (`baseline-race-live-v251.json`, 390x844, selected KEI FLATBED): title 1,929,062 body / 526,820 transfer; at green light 3,612,638 body / 1,822,838 transfer, because `suzuki-carry-pickup.glb` (946,376 body / 670,130 gzip transfer) loaded during the countdown.
Local v252 (`measure-race-local-v252.json`): before green light 2,191,738 body (down 1,435,535 from the pre-fix local 3,627,273); `suzuki-carry-pickup.glb` is requested only after green light, then the real model swaps in (`kei_flatbed`, ready + active). Live v252 numbers are recorded after deploy in `measure-race-live-v252.json`.

## Screenshots

- `title-event-local-390x844.png`, `title-event-local-360x640.png`
- `title-event-itch-390x844.png`, `title-event-itch-360x640.png`
- `daily-result-local-390x844.png`, `daily-result-local-360x640.png`
- `needs-work-2026-01-09-390x844.png`, `needs-work-2026-01-10-390x844.png`, `needs-work-2026-01-11-390x844.png`

## Needs a real phone

- Visual look and touch feel of the event line on the compact 360x640 Today card and the title layout on real iOS Safari / Android Chrome.
- Real phone payment of the +500 cr event reward and save survival after a real app/tab close (headless WebKit reload covered here).
- Real phone service-worker cache fill on the live itch page after a future upload; the itch page itself was NOT touched in v252, so this proof used an itch-style host locally for the directory-404 behaviour.
