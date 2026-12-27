# Paid template listing: itch.io page text for SLIDE CITY source

Paste-ready text for the $12 paid page (see `PRODUCT.md` for the price and the
reason for it). Use the file below as the upload:

- File: https://beli7393.github.io/drift-lot-play/docs/launch/slide-city-template-v138.zip
- Built by `bash pack.sh` (`dist/drift-lot-source.zip`) from the v138 build.
- 325 files, 20,837 KB zipped (about 40 MB unzipped), `README.md` at the zip root.
- sha256 `9f8ea86f49483d9be9fefd72ccfc8454666866ae9a336abece659fd282cf2b63`.
- Checked: unzip the file, run `node --test tests/*.test.js` in the folder, and
  350 of 350 tests pass there.

Also built by the same script: `dist/drift-lot-portal.zip` (66 files, 9.0 MB),
the playable build with `index.html` at the root. It boots the title screen with
no console errors and no failed file requests in a phone-size headless run. That
zip is the one for portals (CrazyGames, Poki, GameDistribution), not for the paid page.

## itch.io page fields

- Title: `SLIDE CITY - 3D drift game template (Three.js)`
- Short description: `A tested 3D drift model for the browser. One config file. 90-second score loop. Keyboard and touch. Full source, commercial license.`
- Price: `$12` (Launch tier; see PRODUCT.md for the price ladder)
- Tags: `game template`, `threejs`, `html5`, `racing`, `drift`, `source code`
- Demo: the free page https://mizeandmagic.itch.io/slide-city (set it as the demo download)
- License: commercial, see below

## Description (paste this)

A working 3D drift game for the browser, with the full source, tests and docs.
It runs with no CDN, no server, no account and no network call. Three.js and the
fonts sit in the zip.

It is for developers who want the driving part already done: a tested drift model,
a score chain and multiplier, a HUD, a chase camera, touch and keyboard controls,
and a clean place to put your own cars, tracks and colours. Change numbers first,
code second.

### What you get

- `src/` (the game in small modules): drift physics and scoring in `src/physics.js`
  and `src/garage.js`, all tuning in `src/config.js`, cars and upgrades in
  `src/cars.js`, world and car meshes, audio (Web Audio, plus four small CC BY 4.0
  sound samples), touch, tilt and keyboard input, pause, save, modes, six chapters
  of career events, daily challenge, weekly cup and share links.
- The built game files `game-v138*.js`, ready to run. `bash build.sh` rebuilds them
  from `src/` with free tools (esbuild and terser through `npx`). It ships a prebuilt copy,
  so you can also edit the built file or leave `src/` alone.
- 66 test files, 350 tests. Run `npm test` (Node 18 or newer, no browser needed).
  They cover the drift model, the chain and banking rules, crashes, the wall, the
  run clock, stars and payouts, the garage save, old and broken saves, balance
  targets and the build output.
- `tools/`: the headless balance simulator (`tools/sim.js`), the boot and phone
  checks, the asset check and the build helpers.
- Docs: `README.md` (features, controls, file map, five-step reskin guide, how to
  add a portal SDK, how to publish), `guide/README.md`, `CREDITS.md`.
- Assets: 10 car models (CC-BY, credits included), 10 car photos, 5 backdrop
  images, 16 named track layouts, a night sky HDRI,
  app icons, Bungee and Barlow Condensed fonts (SIL OFL, licence texts included).
  All 16 tracks and 10 cars are in the zip.

### In the box (game facts)

- 90-second score loop: hold a slide to build the combo, straighten up to bank it,
  hit a wall and you lose it. A clean exit adds a bonus and a short nitro.
- 16 tracks and 10 cars, each car with its own feel. Six modes: Free run, Time
  attack, Rush, Elimination, Knockout, Traffic rush. Career (19 events), daily
  challenge from the local date, weekly cup, best-run ghost, share links.
- Phone first: touch buttons, tilt steering, 390x844 layout, installable web app
  (manifest and service worker), plays offline after one visit.
- Auto quality steps the graphics down and up by itself on slow phones, and a
  Settings switch can lock the level.
- First load is about 169 KB compressed (page, CSS and the core script), about
  701 KB before compression. The whole game with models and sounds is about 15 MB.
- No internet at run time, no backend, no account. The save stays in
  `localStorage`. A missing or broken save starts fresh.

### Reskin in five steps (from the README)

1. Colours: `CONFIG.colors` in `src/config.js`.
2. Feel: `engineForce`, `brakeForce`, `grip`, `gripHandbrake`, `steerRate`, `handbrakeTurn`.
3. Scoring: `scorePerSecond`, `multiplierEvery`, `chainGrace`, `runSeconds`.
4. Lot: `arenaRadius` in the config. Ground paint and props are in `src/world.js`.
5. Car: paint, body size, cabin and spoiler are in `src/cars.js`; `src/car.js`
   turns those values into the 3D shape.

Every value has a comment. Then run `bash build.sh`.

### License

Commercial license (`LICENSE-COMMERCIAL.md`): use the code in unlimited games,
change it, sell the games you build, on any store or portal. No attribution
required. You may not resell or share the source as a template or asset pack.
The license text is in the zip.

### Not included

- No Unity or Godot version. This is a browser template (HTML, CSS, JavaScript).
- No promise of custom work in the price. Want a reskin or a new lot? Ask for a quote.

## Steps for Dave (about 10 minutes)

1. Open https://itch.io and create a new project. Set the kind to Downloadable, or
   to HTML with the playable demo set as the demo.
2. Title, short description, tags and price from the fields above. Paste the
   description.
3. Upload the zip. You can download it from the URL at the top of this file, or
   use `dist/drift-lot-source.zip` from the repo.
4. Set the free demo page as the demo: https://mizeandmagic.itch.io/slide-city
5. Add 4 screenshots: `docs/launch-shots/v137/02-drift.png` (drift with smoke),
   `04-modes.png`, a results screen shot, and a picture of `src/config.js`.
6. Set the page to Draft or Public. Check the file is the v138 source zip by its
   sha256 above.

## Before the paid page goes live

- `README.md` inside the zip is the developer README. It still names this box's
  Wi-Fi address, tunnel notes and the Resonance promo link. Those are harmless,
  but say if you want a trimmed buyer copy in the zip.
- `docs/launch-shots/` and `docs/PERF.md` are not in the zip. The buyer only gets
  the car lineup renders under `docs/car-lineup-2026-12-21/`, because one test
  reads them.
