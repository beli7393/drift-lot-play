# v247 TANDEM BATTLE proof — 2026-12-30

## What shipped
- New mode `tandem` ("Tandem battle") in the mode list, on drift-friendly tracks (`city`, `harbor`, `neondistrict`).
- Two 30-second runs on one battle: Run 1 player leads with the Racer rival following; Run 2 rival leads with the player following.
- Pure judge module `src/tandem.js`:
  - Lead score 0–100: drift angle, speed, line.
  - Follow score 0–100: gap to lead car, angle match, staying in the drift zone.
  - Both drivers are judged each run; totals decide win/lose and margin.
- Racer rival reuses existing `createRaceRivals` / `raceRivalStart` Racer look, base pace and single existing rival view (`rivalView`); no new heavy draw path.
- HUD mode line shows player role (`LEAD` / `FOLLOW`) and signed gap to the other car; updates on the existing HUD tick.
- Run 1 end shows a poster break card with both judge scores and a `Run 2 · Follow` button.
- Final poster end card shows lead run, follow run, judge total for both drivers, win/lose with margin, best tandem line, Retry and Back.
- Best tandem result saves per track in `modeBests[trackId].tandem` via `recordTandemBest`; credits, `modeWins`, daily goal/daily run, stars, car bests, unlocks and leaderboards are untouched.
- Version bump: v247, cache `driftlot-v247`, What's New line, bundles `game-v247*.js`.

## Automated checks
- `npm test`: 720 tests, 720 pass, 0 fail.
- New `tests/v247-tandem.test.js`: 8 tests covering judge pieces, stationary zero, two-run roles, Racer rival, both-run totals/margin, save best isolation, HUD/break/end wiring.

## WebKit proof (headless, software llvmpipe, iPhone UA, 390x844 and 360x640)
Artifacts in this folder:
- `tandem-browser-v247.json` — full measurements, DOM text, save state and page errors.
- `tandem-mode-picker-*.png` — TANDEM card in the mode list.
- `tandem-hud-lead-*.png`, `tandem-hud-lead-live-*.png` — HUD shows `LEAD` and `+7`/`+8 m` then live gap.
- `tandem-hud-follow-*.png` — after Run 2 starts, HUD shows `FOLLOW` and `-5 m`.
- `tandem-break-*.png` — Run 1 judge totals card.
- `tandem-result-*.png` — final poster end card.

### Results
- Mode list: TANDEM card visible and clickable at both sizes; track list for tandem shows only `city`, `harbor`, `neondistrict`, all selectable.
- Run 1 HUD: `LEAD`, start gap `+7 m` / `+8 m`, live gap `+30 m` / `+31 m` at about 30 m/s; HUD line visible.
- Run 1 break card: shown at once; You 58 · Rival 27; card and both buttons fully inside viewport at 390x844 and 360x640; no horizontal scroll.
- Run 2 HUD: `FOLLOW`, gap `-5 m` at both sizes; rival Racer starts ahead.
- End card: `WIN`, `Tandem · Win by 17 · 120 to 103`; lead run `You 58 · Rival 76`; follow run `You 62 · Rival 27`; total `You 120 · Rival 103`; verdict `WIN BY 17`; `New best tandem saved · 120`; Retry and Back visible and inside viewport at both sizes; no horizontal scroll.
- Saved best: `{ bestTotal: 120, bestLead: 58, bestFollow: 62, bestMargin: 17, wins: 1, runsPlayed: 1 }` under `modeBests.city.tandem`.
- Save before/after: credits 0 → 0, `modeWins` `{}` → `{}`, daily run/goal unchanged, city track entry unchanged, unlocked count unchanged.
- Page errors: 0 in both viewports.
- Frame sample during Run 1 play (software WebKit, `?stats=1` overlay on): 390x844 mean 24.63 ms (40.6 fps), p95 35 ms; 360x640 mean 27.90 ms (35.8 fps), p95 87 ms. This is software rendering in headless WebKit, not a phone GPU measurement.

### Layout checks
- 390x844: break card 362×376 inside viewport, next 324×56, back 324×50; end card buttons in viewport, `scrollWidth === clientWidth === 390`.
- 360x640: break card 332×353 inside viewport, next 302×56, back 302×50; end card buttons in viewport, `scrollWidth === clientWidth === 360`.

## Still needs a real phone
- Real-phone frame rate with the single Racer rival car on screen (target 60 fps) and thermal/battery check.
- Real touch feel of `Run 2 · Follow`, Retry and Back, plus iOS Safari safe-area/notch and Android Chrome back-gesture behavior.
- Real phone audio between runs (engine cut, results cue) and haptics on run finish.
- Real phone judge pacing/balance over full 30-second runs with Racer rival.
