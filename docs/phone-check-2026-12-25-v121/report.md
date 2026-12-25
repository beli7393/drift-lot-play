# SLIDE CITY phone check

Result: **PASS**

- Target: `/workspace/chats/1125558358786c5584c5172b/drift-lot` (branch `freebuff/1125558358786c5584c5172b`, commit ddd6c20)
- Built game: `game-v121.js` 371395 bytes
- Browser: Chrome/131.0.6778.33
- Checked: 2026-12-25T12:21:24.752Z
- Viewports: 390×844

## Screens

| Viewport | Screen | Status | Screenshot |
|---|---|---|---|
| 390x844 | intro start | seen | `390x844-intro-start.png` |
| 390x844 | intro controls | seen | `390x844-intro-controls.png` |
| 390x844 | start | seen | `390x844-start.png` |
| 390x844 | garage | seen | `390x844-garage.png` |
| 390x844 | garage wallet (7 digits) | seen (1,004,049, 113 px clear) | `390x844-garage-wallet.png` |
| 390x844 | garage jumps | seen (Upgrades and Paint shop on first view) | `390x844-garage-upgrades.png` |
| 390x844 | settings | seen | `390x844-settings.png` |
| 390x844 | run | seen (speed 21 km/h, time 58 s) | `390x844-run.png` |

## Garage wallet with 7-digit credits

| Viewport | Credits | Heading lines | Gap to wallet | Wallet right | Result | Screenshot |
|---|---|---|---|---|---|---|
| 390x844 | 1,004,049 | 1 | 113 px | 378 / 390 px | pass | `390x844-garage-wallet.png` |

## Garage jump buttons (v62)

On the first garage view both jump buttons must be visible 44 px targets. Each tap must scroll its card near the top and focus its heading, and reopening must reset scroll to the top.

| Viewport | First view buttons | Upgrades card | Paint shop card | Reopen scroll | Result |
|---|---|---|---|---|---|
| 390x844 | y 319.1 to 363.1 (66.9x44, 73.6x44) | y 11.7, focus upgradesTitle | y 12.3, focus paintTitle | y 0 | pass |


## Title layout (B14)

With a fresh save on the title screen: the install hint shows, the controls hint must not show with it or overlap it, and a forced achievement toast must stay hidden off the title kicker.

| Viewport | Kicker | Install hint | Controls hint | Hint overlap | Toast on title | Toast/kicker overlap | Result |
|---|---|---|---|---|---|---|---|
| 390x844 | 129.17×22.55 @ 18,12 | 354×58 @ 20,835.89 | hidden | no | hidden | no | pass |


## Errors

No page errors.

## Sideways scroll

No screen scrolls sideways.

## Tap target sizes (min 44×44 px)

Every visible button is at least 44×44 px.

| Screen | Control | 390×844 | Min | Result |
|---|---|---|---|
| intro start | ELIMINATION (button.title-mode-card) | 112.28×48 | 48 | pass |
| intro controls | ELIMINATION (button.title-mode-card) | 112.28×48 | 48 | pass |
| intro start | LATER (button#installDismiss.install-dismiss) | 49.88×44 | 44 | pass |
| intro controls | LATER (button#installDismiss.install-dismiss) | 49.88×44 | 44 | pass |
| intro start | Skip intro (button#firstLaunchSkip.fli-skip) | 312×52 | 52 | pass |
| intro controls | Skip intro (button#firstLaunchSkip.fli-skip) | 312×52 | 52 | pass |
| intro controls | START RACE (button#firstLaunchNext.big.solid) | 312×56 | 56 | pass |
| intro start | Stock Resonance, a co-op sci-fi card game for 1–4 players (a) | 258.55×44 | 44 | pass |
| intro controls | Stock Resonance, a co-op sci-fi card game for 1–4 players (a) | 258.55×44 | 44 | pass |
| intro start | TAP TO START (button#firstLaunchNext.big.solid) | 312×56 | 56 | pass |
| start | CAREER (button#careerBtn.big.ghost) | 81×48 | 48 | pass |
| start | DAILY CHALLENGE Daily seed 2026-12-25 BEST LAP -- · 60S · +1,000 CR DUST HIGHWAY (button#titleDaily.title-daily) | 354×179.44 | 179.44 | pass |
| start | FREE RUN (button.title-mode-card.selected) | 104×48 | 48 | pass |
| start | GARAGE (button#garageBtn.big.ghost) | 81×48 | 48 | pass |
| start | HELP (button#helpBtn.big.ghost) | 81×48 | 48 | pass |
| start | LATER (button#installDismiss.install-dismiss) | 49.88×44 | 44 | pass |
| start | PLAY (button#startBtn.big) | 354×60 | 60 | pass |
| start | SETTINGS (button#settingsBtn.ghost) | 354×48 | 48 | pass |
| start | STATS (button#statsBtn.big.ghost) | 81×48 | 48 | pass |
| start | Stock Resonance, a co-op sci-fi card game for 1–4 players (a) | 258.55×44 | 44 | pass |
| start | TIME ATTACK (button.title-mode-card) | 114.28×48 | 48 | pass |
| start | WHAT'S NEW IN V104 (button#whatsNewBtn.whats-new-btn) | 91×44 | 44 | pass |
| garage | ‹ (button#garagePrev.garage-arrow.garage-picker-arrow) | 48×96 | 48 | pass |
| garage | › (button#garageNext.garage-arrow.garage-picker-arrow) | 48×96 | 48 | pass |
| garage | 914 CREDITS WEDGE 86 COUPE (button.car-chip.locked) | 104×120 | 104 | pass |
| garage | BACK (button#garageClose.flow-back) | 64×44 | 44 | pass |
| garage | CHOOSE TRACK (button#garageTracksBtn.big.ghost) | 178×46 | 46 | pass |
| garage | Factory (button.quick-paint.locked) | 51×54 | 51 | pass |
| garage | Factory 0 credits (button.paint-opt.locked) | 78.5×79.75 | 51.75 | pass |
| garage | Factory Free (button.paint-opt) | 78.5×69.75 | 51.75 | pass |
| garage | NEED 250 CREDITS (button.up-buy) | 124×44 | 44 | pass |
| garage | PAINT SHOP (button#garagePaintBtn.garage-jump-btn) | 73.61×44 | 44 | pass |
| garage | Pearl On (button.paint-opt.selected) | 78.5×79.75 | 51.75 | pass |
| garage | QUICK RACE (button#quickRaceBtn.big) | 178×46 | 46 | pass |
| garage | SELECTED KEI FLATBED KEI TRUCK (button.car-chip.preview) | 104×120 | 104 | pass |
| garage | START RACE (button#garageAction.big) | 346×52 | 52 | pass |
| garage | UPGRADES (button#garageUpgradesBtn.garage-jump-btn) | 66.89×44 | 44 | pass |
| settings | BACK (button#settingsClose.flow-back) | 86×48 | 48 | pass |
| settings | COPY CODE (button#ghostCopyBtn.ghost) | 324×48 | 48 | pass |
| settings | GET GHOST CODE (button#ghostExportBtn.ghost) | 324×48 | 48 | pass |
| settings | IMPORT GHOST (button#ghostImportBtn.big.solid) | 324×56 | 56 | pass |
| settings | KEY MAPPING (button#keymapBtn.ghost) | 324×48 | 48 | pass |
| settings | OFF (button#drivingLineToggle.toggle) | 92×48 | 48 | pass |
| settings | OFF (button#fpsReadoutToggle.toggle) | 92×48 | 48 | pass |
| settings | OFF (button#highContrastToggle.toggle) | 92×48 | 48 | pass |
| settings | OFF (button#reduceMotionToggle.toggle) | 92×48 | 48 | pass |
| settings | OFF (button#reminderToggle.toggle) | 92×48 | 48 | pass |
| settings | OFF (button#soundToggle.toggle) | 92×48 | 48 | pass |
| settings | ON (button#assistBrakeToggle.toggle.on) | 92×48 | 48 | pass |
| settings | ON (button#assistSteerToggle.toggle.on) | 92×48 | 48 | pass |
| settings | ON (button#gamepadToggle.toggle.on) | 92×48 | 48 | pass |
| settings | ON (button#ghostToggle.toggle.on) | 92×48 | 48 | pass |
| settings | ON (button#vibrationToggle.toggle.on) | 92×48 | 48 | pass |
| settings | RESET SAVE (button#resetBtn.danger) | 324×52 | 52 | pass |
| settings | SEND PHONE REPORT (button#phoneReportBtn.big.ghost) | 324×50 | 50 | pass |
| settings | TILT (button.seg-btn) | 102.67×52 | 52 | pass |
| settings | TOUCH (button.seg-btn.selected) | 102.66×52 | 52 | pass |
| run | ◀ (button.tbtn) | 64×64 | 64 | pass |
| run | BRAKE (button.tbtn.small) | 54×54 | 54 | pass |
| run | GAS (button.tbtn.gas) | 71.44×71.44 | 71.44 | pass |
| run | Mute sound (button#muteBtn.pause-open.mute-open) | 48×48 | 48 | pass |
| run | Pause (button#pauseBtn.pause-open) | 48×48 | 48 | pass |
