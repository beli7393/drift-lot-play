# v253 stale strings, guide and HUD text module — proof

Date: 2026-12-30. Build: `driftlot-v253` (cache `driftlot-v253`).
Headless WebKit 27.2 (`playwright` webkit, iPhone UA, touch, DPR 2), local static server over the built workspace.
Proof script: `.tmp-prof/strings-hud-v253-browser.mjs` (runner `.tmp-prof/run-strings-hud-v253-proof.sh`).
Raw results: `strings-hud-browser-v253.json`.

## Checks: pass at 390x844 and 360x640, 0 page errors, 0 console errors

- **What's New shows only this build's lines** (`whatsNewOnlyThisBuild: true` on both sizes):
  - Button text `What's new in v253`; dialog kicker `v253`, heading `What's new in v253`.
  - One short lede and four list items only:
    - What's New shows only this build's notes.
    - Guide numbers match the running game: 18 tracks, 16 cars, 8 modes.
    - Tandem battle and the Setup sheet are documented in the guide.
    - Title badges, gap, score, combo and credits use one HUD text module, so counts stay in step with the game.
  - No old release dump, no `CarX`, no `PR #`, no headless/WebKit/test/assert text, no old version names (v197–v252), no injected car rows, no `#whatsNewList`. Back returns to the title.
- **Guide numbers match the running game** (`guideTracksMatch`, `guideCarsMatch`, `guideModesMatch`, `guideTargetsMatch`, `guideSetupMatch`, `guideTocSetup`, `guideMatchesRunning*`, `titleBadgesMatch` all true on both sizes):
  - Guide DOM parsed in WebKit: 18 track rows, 16 car rows, 8 mode rows, 9 Setup controls, 7 Setup parts, 18 time attack targets.
  - Every track row matches the running track data: name, difficulty label `x/18`, width, grip loss, length, stars 1/2/3 (including RAINLINE `5,000 / 30,000 / 70,000` from the running game data) and unlock text. BACKSTREET and SEABOARD are present.
  - Every car row matches the running catalogue: name, price, top speed, accel, grip and drift; all 16 cars in roster order including POCKET HATCH, RENTAL ROCKET, PANEL VAN, SUNDAY COUPE, TRACK HATCH and TORQUE BOX.
  - Guide modes equal the game mode list: Free run, Time attack, Rush, Elimination, Knockout, Traffic rush, TRAFFIC RUN, Tandem battle. Tandem battle has its own row.
  - Guide Setup section has the nine sliders/ranges/defaults and seven setup parts with level 1/2/3 costs; TOC includes `Setup sheet`.
  - Running game counted in the browser: title badges `8 modes`, `18 tracks`, `16 cars`; 8 title mode cards; 8 mode cards on the mode screen; 16 car chips in the garage; 18 track cards in the picker; 9 setup sliders and 7 part rows in the garage.
  - Guide has no stale `16 tracks`, `10 cars`, `seven modes`, `six modes`, `six-chapter career`, `/16` or `v197`; meta description has 18 tracks, 16 cars, eight modes, Tandem battle and Setup sheet; commit says build `v253`.
- **No dead button on the title screen** (`titleButtonsOpenAndClose`, `allTitleButtonsHaveLabels`, `allTitleModeCardsSelect` true on both sizes):
  - Opened and closed from the title: Play (opens 8-card mode picker), What's new, Help, Garage, Career, Stats, Settings. Each screen became visible and Back/Close returned to the title.
  - All 8 title mode cards select (`aria-pressed=true`) and open the track picker; Back returns to the title.
  - Every visible title button has a label and is not disabled.
- **Manifest / cache** (also covered by `tests/v253-strings-hud.test.js`): manifest description says Eighteen tracks, Sixteen cars, Eight modes, Tandem battle, Setup sheet; dead `?run=quick` and `?screen=career` shortcuts removed (`shortcuts` key gone). `sw.js` cache `driftlot-v253`, `guide/index.html` stays in the offline file list and the deploy zip includes `guide/index.html`.
- **HUD text module**: `src/hud.js` with `tests/hud.test.js` (25 tests, copied from PR #52 branch `hud-text-2026-12-29`) is imported by `src/main.js` and `src/title-boot.js`. Title badges use `modeBadge`, `trackBadge`, `countLabel`; HUD uses `formatScore`, `formatCombo`, `formatGap`, `formatCredits`.

## npm test

`npm test` passed: **859 tests, 0 fail** (includes 25 `hud.test.js` tests, 5 new `v253-strings-hud.test.js` tests, and updated legacy What's New/version assertions).

## Screenshots

- `whats-new-390x844.png`, `whats-new-360x640.png`
- `guide-390x844.png`, `guide-360x640.png`

## Needs a real phone

- Visual look and scroll/read feel of the rewritten What's New screen and the expanded guide (18 track rows, 16 car rows, Setup sheet) on a real phone, especially at 360x640.
- Real iOS Safari / Android Chrome touch check of the title mode rack and the guide anchor links (`#setup`, `#modes`, `#cars`, `#tracks`).
- Real phone service-worker update from `driftlot-v252` to `driftlot-v253` and full offline load of the updated guide page; local WebKit proof covers the built files, not a phone upgrade.
- The itch page was not touched.
