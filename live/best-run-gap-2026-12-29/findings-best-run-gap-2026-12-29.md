# SLIDE CITY v246 — live gap to the best run

Date: 2026-12-29

## What was added

- One small HUD chip (`#ghostLine` / `#ghostGap`, existing Ghost chip) shows the signed gap to the best run while racing with a ghost: `+1.6s` when ahead, `-0.1s` when behind. Seconds, one decimal, existing styling.
- The chip updates only inside `updateHud()` — the existing HUD tick (20 Hz on weak phones, same tick as the rest of the HUD). The old per-frame `updateGhostGap(gp)` call in the ghost draw block is removed.
- No new setting. It reuses the existing Ghost switch. It hides when there is no ghost, when Ghost is off, and in countdown, pause, and finish states (`mode !== "play" || pause.paused || photo.active || !ghostOn || !ghostPlayback || !car`), with explicit hides on pause, finish, end and switch-off.
- Missing, empty or corrupt storage gives no tracker and no chip, and no page error.

## How the gap is computed

`createBestRunGapTracker(record)` in `src/best-run.js`:

1. Reads the stored samples at rate 4/3 Hz and builds cumulative distance along the recorded path (`Float64Array`). Bad/non-finite/zero-length paths return `null`.
2. Projects the player's car onto that path polyline inside a local continuity window (`lastProgress - 30 m` to `lastProgress + 60 m`), so a lap crossing cannot jump to the wrong lap. If the window loses the car (teleport, respawn, a long Ghost-off spell), it reacquires on the full path once; if the car is still more than 80 m from the path, `gapAt()` returns `null` and the chip hides.
3. Maps the projected path distance back to the time the ghost reached that distance using the stored sample interval, then computes `gap = ghostTimeAtDistance - ghostClock`. Positive means ahead of the ghost, negative means behind. Comparing path distance means a slow corner does not swing the number like a straight-line speed comparison would.
4. `formatBestRunGap()` rounds to one decimal and adds a sign and `s` (`+0.0s` for a zero gap, `--` for bad data). Older friend/daily/legacy ghosts keep the old metre-gap fallback in the same chip.

## Headless WebKit proof (390x844, Playwright WebKit, software llvmpipe)

Report: `gap-browser-v246.json`; screenshots: `gap-ahead-390x844.png`, `gap-behind-390x844.png`.

- App version: `What's new in v246`, module `game-v246.js`.
- Real first race on CITY, Free mode, seeded low quality save: wait at the line, drive, finish. Stored ghost `driftlot.bestrun.v1.m.city.free`: 195 bytes, 8 samples, rate 1.3333, `time: 90`. Finish hint: `New best run saved · ghost ready`. Finish chip hidden (`displayed: false`).
- Replay race with that stored ghost: chip visible with `+1.6s` at 107 ms, moved `+1.8s → +0.1s → +0.0s → -0.1s` by 2444 ms as the car braked and the ghost passed; source `best-run`, tracker present, no page errors.
- Countdown (pre-play): mode `countdown`, chip hidden, `displayed: false`.
- Pause: chip hidden. Resume: chip visible again (`-5.5s`, mode `play`).
- Finish screen after second race: mode `over`, chip hidden (`displayed: false`).
- Ghost switch Off: persisted `ghostOn: false` after reload, ghost `visible: false`, chip hidden, `displayed: false`, no page errors.
- Empty save: tracker absent, no ghost playback, chip hidden, no stored keys, no page errors.
- Corrupt storage (`"{broken"` ghost, `"not-json"` index): tracker absent, no ghost playback, chip hidden, no page errors.

## Cost numbers

Frame timing (180 frames each, 390x844 WebKit software rendering, chip + ghost vs ghost off):

| Run | Mean | Median | p95 | FPS |
|---|---:|---:|---:|---:|
| Ghost + chip On | 36.13 ms | 37 ms | 46 ms | 27.7 |
| Ghost Off | 33.41 ms | 35 ms | 45 ms | 29.9 |
| Delta (On − Off) | +2.72 ms | | | |

The +2.72 ms frame difference includes the see-through ghost car draw and the chip; software WebKit is not a phone measurement.

Chip-only cost measured by the read-only QA probe inside the same browser run:

- 91 HUD ticks across 180 frames, 7 ms total timed work: **0.077 ms per HUD tick**, **0.039 ms per frame** on average, including probe timing overhead.
- Pure math benchmark (Node, 121 stored samples, `gapAt + formatBestRunGap`, 200,000 ticks): **0.16 µs per HUD tick** (32.9 ms total).
- With Ghost Off the chip takes the hidden early return: 88 ticks, 0 ms recorded.

## What still needs a real phone

- Real iPhone Safari / Android WebKit/Chromium touch driving at 390x844 and 360x640: the chip sits under the existing Ghost line at the top right; check glance readability and that it does not crowd the place/speed HUD on a real screen (not viewed on hardware).
- Real frame pacing, thermals and battery with a long 121-sample, 90-second ghost (the browser proof's stored ghost was 8 samples from a short race; the 121-sample path was covered by Node unit/benchmark only).
- Gap accuracy with human lines, off-track shortcuts, respawns, and a Ghost-off/on toggle mid-race; the reacquire path is unit-tested but not driven in WebKit.
- First-load service-worker update to `driftlot-v246` on a real installed PWA.
