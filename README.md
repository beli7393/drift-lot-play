[![Test](https://github.com/beli7393/drift-lot/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/beli7393/drift-lot/actions/workflows/test.yml)

# SLIDE CITY

A 3D arcade drift game template for the browser.
Three.js, one tuning file, one build step for the release bundle.
Reskin it, ship it, sell your game.

## Features

- Arcade drift model: throttle, brake, steering and handbrake.
- 90-second score attack. Hold a slide to build a combo and a multiplier (×1 to ×5).
- Bank the combo by straightening up, or lose it on the wall. A clean exit after 0.6 s adds an 18% bonus, a short speed pulse and a clean-exit streak.
- Weight transfer: body roll in a slide, extra tyre smoke on long slides, and a start gantry that follows a 3-2-1 countdown with controls locked until green.
- Skid marks that fade out, tire smoke, speed lines that grow with speed, a short camera kick on each drift chain step, chase camera with speed pull, and Web Audio sound: four small CC BY 4.0 vinish.dev samples (engine loop, tyre screech, crash, menu click) sit under the generated engine and tyre sound. Engine sample pitch follows speed and gear; tyre sample gain follows drift slip and hard turns; crash volume follows impact; one click sound covers menu buttons.
- Generated soundtrack: six WebAudio music beds and no audio files. Every screen and mode has its own mood: calm menus, a garage groove, the upbeat run bed for Free run, Time attack and Rush, a faster rush bed for Knockout and Traffic rush, a tense bed for Elimination and Career, and a warm results theme. Each car also has its own engine voice and each track its own ambience bed.
- Pit pass mode screen: each of the six mode cards has a bold ink art plate with a mode pictogram (stopwatch, chequered flag, gate, two cars, crown, traffic cone) and a diagonal chequered corner painted with CSS. The icons are inline SVG in the core bundle, so the screen adds no image request, no canvas work and no new animation, and it keeps the same Bungee and Barlow Condensed type, labels and touch sizes.
- Light title screen: the animated night-road backdrop is baked into small cached layers (220k pixel budget) and redrawn at 20 fps, so menus stay light on the main thread. Opening the garage paints the garage screen and its 2D car first, loads only the showroom module in the next frames to show the 3D preview, and builds the track world at the first race. The garage showroom redraws at 1 fps and 0.75 pixel ratio on software WebGL, keeping the same 3D car and lights. Covered menu screens, the pause cover, overlays and results pages skip the 3D world render behind them or keep the last frame.
- Weather and ambience: camera-local rain streaks with road splashes on HARBOR, on Rain looks and light rain on RAINLINE (Low quality cuts the rain there while keeping the night look; screen rain shows only at High quality), soft snow flakes on FROST PASS and in snow weather, and wind-blown dust on sand tracks. Wet, snowy and dusty roads throw tyre spray behind the wheels. Every track has a quiet ambience bed under the engine and music: rain, snow or dust where the weather calls for it, and a low city hum, coast wash, wind, dock, desert wind, road hum, old-town or quarry bed on dry tracks. It is look and sound only; driving rules are the same.
- Keyboard and touch controls, HUD, start screen, results screen, best score and best chain saved locally.
- Landscape phone layout: on short landscape phones the title keeps Play, the mode strip and every title button above the fold, the race HUD, pause and mute sit clear of NOS, GAS, BRAKE and steer targets, the first-run tutorial card clears every control, and results keep the NEXT RUN goal card, Retry and Next race visible without scrolling, including win results with the first-place banner and new best ribbon. Portrait, tablet and desktop layouts keep their old rules.
- First-run on-track guide with three short action cards: steer, hold to drift and let go to score. Each card waits for the player to do the move, shows three progress pips and a 'do the move to continue' cue. Skip stops the guide; after the last step or Skip it never shows again. After the last step the mode goal card takes over.
- Weekly cup (v103): the mode picker has a Weekly cup entry showing the week number, the track name and 3 laps. Each local week gets one fixed challenge from its week number: a fixed seed picks one track, 3 laps and one car, so every player in the same week gets the same challenge. The entry changes by itself on Monday 00:00 local time. Career, Free run and the daily challenge are unchanged.
- Weekly cup best time (v103): the best finished 3-lap weekly run is saved on the device per week with its score, time and date in the `weeklyCup` save field. The cup entry and the weekly result screen show your best time for this week, or "No time yet this week" when there is no finished run yet. Another week's time never counts, even when the clock jumps forward or back. The weekly cup uses a fixed weekly seed layout and does not save a best-run ghost.
- Challenge card (v103): the weekly result screen has a Challenge card button. It draws a 1080x1080 PNG on a 2D canvas with the track name, your time, the week and the game link, using the local Bungee and Barlow Condensed fonts and shapes only. It opens the phone share sheet with the PNG file when the browser can share files, or saves the PNG file. No network calls. The card code in `game-v177-weekly.js` loads only on tap.
- Small desktop frame fixes (v125): at 640x360 and 1024x600 the start screen, race HUD and results fit without clipped action buttons. A small Tap for fullscreen hint sits on the start screen, requests fullscreen on tap and hides after the first tap. Phone layout is unchanged.
- Adaptive quality (v126): in Auto quality, a race that stays under 45 fps for 3 seconds steps down one level: level 1 lowers the shadow map and render scale, and level 2 also lowers draw distance. It steps back up one level after 10 seconds above 55 fps. The current level shows only in Settings, with a Lock level button that keeps that level on this device. A strong phone stays at level 0 with the full look. Frame times at 390x844 with pixel ratio capped at 1 and CPU throttled 4x on the City track in a cloud Chromium run: v125 mean 190.87 ms (5.2 fps), p95 250.1 ms; v126 mean 147.96 ms (6.8 fps), p95 183.3 ms, canvas 292x633 at level 2.

- First-race coach (v127): a new player sees three short tips once in the first race: steer, brake plus steer to drift, and the nitro button. Each tip highlights the control it names, waits for that input or 6 seconds, then moves on. A tap skips the coach, a done flag is saved in the device storage, and the coach never shows again or in a daily challenge link run. Keyboard players get key caps for their keys. Covers first launch coach hint.

- Link previews (v128): the game page has Open Graph and Twitter card tags with a 1200x630 JPEG card built from a night race screenshot and kept under 200 KB at assets/og-card.jpg. The short description names the daily challenge and the challenge a friend link. The page title is unchanged. The card image is on the live site and is not precached by the service worker.

- Deploy asset check (v130): `tools/deploy-assets-check.js` parses every path under assets/ from the pages (HTML, CSS and page scripts), the current game bundle (including the car GLB names, car thumbnails and OGG/MP3 sound bases) and the manifest. It checks each file is in the build output, runs from `npm test` and `build.sh`, and `deploy.sh` runs it on the staged deploy output before writing `dist/drift-lot-deploy.tar.gz`. A missing file stops the build or deploy and names the file and where it is referenced.
- Live assets restore (v129): the live site now serves the 45 files under assets/ that the game and pages reference: fonts, icons, car thumbnails, car GLB models, the HDRI sky, sound files, UI images and the preview card. The service worker cache is driftlot-v129. Unused files in the repo assets folder are not deployed.
- Play today's daily (v124): the start screen has a Play today's daily button above the race mode list. One tap starts today's local daily challenge, the same run as the daily card. The button uses the existing daily event path, needs no account or server, and keeps the same look and touch size rules.\n- Challenge a friend (v123): the daily result screen and the daily card have a Challenge a friend button. It builds a link with the sender's daily seed date, track, car, mode and score. The link opens the phone share sheet when the device can share, or copies the line and link. A friend who opens it gets the same daily challenge and sees the score to beat on the title card, then Play starts that seed. With no daily score yet, the button asks you to play the daily first. No backend, no account, no new service.
- First-run mode goal cards: the first run of each of the eight modes shows a short MODE GOAL card with the goal and one tactic. It waits for the tutorial and launch gantry, hides after 7 seconds of play or on Got it, shows once per mode per device and stays out of career, daily and weekly events.
- Next-run goal: both results screens show a NEXT RUN card with the closest real target, such as points to the next star, the next track unlock, a personal best, a time attack target, gates to clear the rush, the podium, a career rival or the next medal. The card also shows a short coaching tip, and after a rough run the tip points to the fix. A lost career, daily or weekly run shows the open win reward on the card too.
- Share button: after a run ends, tap Share. On a phone with a share sheet it sends a short line and a link to the game; other browsers copy the line and link. The line reads like "I scored 4,750 on the Coast track in SLIDE CITY. Can you beat it?" and the link opens the same track with ?track=coast&score=4750. A friend who opens that link sees "Your friend scored 4,750 on Coast. Try to beat it." once on the title with a Play button. No prize, money or result claim. The share module loads only when Share is tapped. On small portrait phones the result actions sit above the extra stats so Retry, Next race, Share and More stay visible and clear.
- Installable phone app: manifest, home-screen icons, offline service worker, full-screen start, and a first-visit Add to home screen hint.
- Pauses when the page is hidden (tab switch, app switch, screen lock). Tap the cover to resume at the same time and speed.
- Steady clocks on slow phones: the start countdown and run timer follow real time even when frames fall below 20 fps. The physics step stays clamped, so a low frame rate no longer stretches a 3-second countdown or a 90 s run.
- Garage with 16 cars in six classes. Each car has its own top speed, acceleration, grip and drift feel, and its own 3D model: shaped bumpers, flush headlights and tail lamps, rounded tyres with split-spoke rims, mirrors, spoilers and stripes on some cars. The garage preview is a lit studio with reflections on the paint and glass.
- Credits earned from score and distance, plus a mode run bonus on every mode run. Spend them on cars and on 3 upgrade lines: engine, tyres and weight (3 levels each). Each car keeps its own upgrade levels, the garage shows the stat change before you buy, and the showroom car wears visible upgrade parts: a hood scoop, wider wheel arches and an aero splitter that grow with each level.
- Daily goal: each local day the title daily card shows one small goal picked from your last score and ladder level, such as "Today: score 250 in Free run" or "Today: pass 5 gates". Reach it in a quick Free run or Rush run of that mode to get a tick and keep a streak of days done. The daily result card shows one line for tomorrow: "Next: 250 to SABLE" or "Come back tomorrow for a new goal".
- First-run help: a device with no save yet shows one short line under Play: "Hold GAS. Steer with ◀ ▶. Don't hit the walls." After the first crash ever, the result card shows one short lesson line that names the cause: wall, rival or track edge. Both lines stay under 60 characters. No prizes, no money.
- Install card and link fit: a fresh phone player who taps Skip in the guide sees the Add to home screen card on the title screen. It shows once, then stays hidden after it has been seen or when a race starts. The Resonance link on the title and result screens is a thumb-size tap target of at least 44 by 44 px with clear space around it. No prizes, no money.
- Daily challenge picked from the local date, so every player gets the same event that day. It has its own target, reward and a Done today marker. The title screen shows a Daily challenge card with today's track, target, 60-second run and reward. Tap it to start the run; after the win it switches to Done today and New challenge tomorrow, with the same once-per-date payout as the Career Day card. The daily run goal picks one track and one car with the local date seed, offline and with no server. The title daily card and the daily track card in the track picker show your best lap on that daily from local storage, as Daily goal · Best lap, and the best lap resets on the next local date. Today's daily card also shows three goals (Finish, Under the set time, Beat ghost) and a countdown to the next local day in HH:MM:SS. The set time is the track's time attack target; beat the ghost with a lap faster than today's saved daily ghost, or on the first run of a new local day the steady pace ghost set at 8% over that target (DAILY_PACE_FACTOR in src/career.js), so every player has a ghost to beat in one run. Goal flags save locally for the local date, accumulate across retries, and reset on the next local date. When storage is blocked the card, countdown and run still work and nothing is saved.
- Personal bests per track and per car: best drift score and best lap time, stored on the device and shown on track select and the results screen. Each open track card shows your best star rating from any star-rated run and your best lap time, so progress is visible before the run starts. Stars use each track's existing 1★, 2★ and 3★ score targets; older saves fall back to the saved track best score. Today's daily track also shows a Daily goal · Best lap row on its card, whether the track is open or still locked.
- Sixteen tracks. GREEN HELL is a 745.36 m forest road loop built from real OpenStreetMap road data for the Nürburgring Nordschleife (relation 38566), resampled to 34 points and smoothed, with a pine forest, Armco barriers, a forest arch, stone viaduct, castle keep and marshal post, and the yellow #ffd400 accent. MIDNIGHT BAY is a 735.86 m wet night street circuit built from real OpenStreetMap road data for the Marina Bay Street Circuit in Singapore (relation 421263), resampled to 18 points and smoothed, with street lights, wet asphalt, tight corners, a marina arch, a lit tower, a yacht mast, a hotel marquee and the purple #b56bff accent. FIRE GORGE is a 771.18 m desert canyon descent built from real OpenStreetMap road data for Scenic Loop Road and Valley of Fire Highway in Nevada (ways 14284675, 199953860, 116253524 and 101606807), resampled to 36 points and smoothed, with rock walls, dust, a 250 m downhill sweep with stepped canyon ledges, a canyon arch, a petroglyph rock, a fire lookout, a dust beacon and the fire-orange #ff5a36 accent. RAINLINE is a 636.91 m rainy night city grid built from 18 hand-placed points and smoothed, with a dark sky, tall street lamps, neon signs, lit towers, headlights on the cars, a wet road that reflects the lights, light rain lines and High quality screen rain; Low quality keeps the night look and cuts the rain, and the accent is #00f0c8. The new preview cards carry a warm gradient. Map data © OpenStreetMap contributors, available under the Open Database License (ODbL).
- Player rank on the title screen. It goes up with career stars and wins.
- One clean mode screen with eight modes: Free run, Time attack, Rush, Elimination, Knockout, Traffic rush, TRAFFIC RUN and Tandem battle.
- Time attack: one lap against a per-track target time from the balance sim, about 1.10× the best stock-car lap. Rush: pass checkpoints before time runs out. Start with 15 seconds, each gate (a checkpoint or the lap line) adds 13 seconds, and the run ends at gate 6 to win or when the clock reaches 0. Soft start: the first gate adds 5 extra seconds, the first-Time-attack lap target has 4 extra seconds, and the first gate and lap line are a little wider. In Rush a hint arrow shows the next gate. Results show a per-track Best Rush with checkpoints and score.
- Knockout: eight cars on a grid. The last car each lap is out, and the race runs until one car is left. Rivals are solid: contact pushes cars apart and costs speed.
- Traffic rush: heavy traffic on a track. Speed and close passes score, a crash costs your chain, and traffic is solid: contact shoves cars apart. A passed car cannot pay again for 6 seconds. Traffic speed scales with difficulty.
- Track stars: every track has 1★, 2★ and 3★ scores from the balance sim. Every stock car reaches 1★ with at least 17% margin, and every fully upgraded car reaches 3★. During Free run and the other star-rated modes (Time attack, Elimination, Knockout and Traffic rush), the HUD shows the next star target (Next ★); a toast marks each new star as you pass it and when you pass your saved best score. Rush shows no stars, and career events keep their own Target line.
- Track unlocks: each next track opens when you finish the track before it, or when you reach its unlock score on that track before it (about 0.9× the best fully upgraded score).
- Ghost: one ghost path and one Ghost switch in Settings (on by default) cover every mode. On a track with a saved best run, the best-run ghost replays that line as one see-through low-poly car with no collision and no effect on the result. With no best run yet, today's daily run uses today's saved daily ghost or, on the first daily run of a local day, the steady pace ghost set at 8% over the track's time attack target; older saves may still hold one compact 10 Hz best-lap trace per track (about 7 KB for a 60-second lap, capped at 30 KB per track) as a fallback. The HUD shows the gap ahead or behind in metres, and the gap resets on a track change. Missing or corrupt ghost data is ignored and never breaks a run; when storage is blocked the game saves nothing.
- Daily challenge seed and summary (v119): the main menu button shows the seed date in small text. The mode screen shows the same local date seed, best today, best yesterday and the countdown to local midnight. All values come from the device: no server, no account and no network call. Stars and unlocks still follow src/raceRules.js, and a stationary car scores zero.
- Daily streak: each finished daily run (win or loss) on a new local day adds one to a local streak; finishing on consecutive local days grows it and a missed day resets it to 1. The title daily card shows the streak, and daily share cards swap the stars row for a DAILY STREAK pill and add Streak N days to the caption.
- Best run ghost: every quick race, Career event result and daily event result saves your best lap for that track on the device: the track id, the run time, the score and a compact 5 Hz trace of car position and heading for the fastest completed lap (about 6 KB for a 90-second lap, capped at 451 samples and 12 KB, no audio) under `driftlot.bestrun.v1.<trackId>`. A faster completed lap replaces the saved trace even when the score is lower, and a slower lap or a run with no completed lap leaves it alone. Events where the seed changes the track layout are skipped: the Weekly cup still uses no best-run save. When a newer lap saves, the result screen shows "New best run. Ghost saved." with a Clear ghost button that removes that track's ghost and a Share ghost button that makes a friend ghost link. The ghost code in game-v177-ghost.js loads only when a race starts. Old or corrupt data counts as no ghost and never throws.
- Share ghost: on the result screen's best-run ghost row, tap Share ghost. It builds a link with the track, score and a compact 5 Hz ghost trace in the hash (a normal 12 s best run is about 390 to 410 characters of hash with a sender, under the 900 budget) and opens the phone share sheet, or copies the line and link when no share sheet is available. A friend who opens the link cold gets that track in Free run with the friend ghost replaying on the line, even on a locked track or a fresh save, and the HUD names the sender and score, such as "Alex's ghost · 2,400" or "A friend's ghost · 2,400" when the link has no sender. A corrupt, too long or wrong-track link shows one short line and never breaks the game. The friend ghost lives in memory only and never overwrites the player's own saved ghost; the one Ghost switch controls both. The link keeps working offline once opened and makes no network call on load.
- Best runs list and Race again: the title screen shows a small Best runs list below the title buttons with one row per track that has a saved best run (track name, run time and score), fastest first. The list shows about two rows at once and scrolls inside, so Play stays on screen on a small phone. Tap a row to race that track with its best-run ghost on when the ghost toggle is on. Empty, missing, old or corrupt data shows an empty list with a short line and never errors. A Race again button on both result screens repeats the same track and seed, and the Share button and existing result buttons stay. The list code in game-v177-records.js loads on demand.
- Driving line: a Settings toggle (Off by default) draws a faint racing line on every track from the existing track samples. The line sits toward the inside of each bend and stays inside the road, in one draw call; it stays visible on LOW quality.
- Tilt curve: small phone tilts steer less and full tilt stays at full lock, so the car twitches less. Mid tilts blend back to the old curve, and tilts of about 17 degrees or more follow the old straight line exactly. TILT_CURVE in src/input.js is the one number to tune it (1.6 by default; 1 is the old straight line).
- Low-end phones: Low quality scales the canvas to 1x, removes shadows and tire smoke, and trims the speed-line overlay to 35 percent of its streak pool with no dark outline pass, so 375x667 and 390x844 stay above 30 fps on the throttled check.
- Banking a drift fires a short nitro boost.
- Settings save graphics quality (High, Low, Auto), sound mute and volume, and the control scheme (Touch or Tilt, plus Keyboard).
- Weekly and daily event targets come from headless careful runs at 65% of the measured score; all 18 tracks are measured per car at 55 s (weekly) and 60 s (daily).
- Difficulty (Easy, Normal, Hard) starts on Normal for new players and is changed in Settings. It changes rivals in Career, Elimination, Knockout and Traffic rush: 0.84× / 1× / 1.2× rival score (Career), 0.88× / 1× / 1.14× pace (Elimination, Knockout and Traffic rush traffic speed), and −0.08 / 0 / +0.08 rival skill (Career, Elimination and Knockout). Cash rewards stay the same at every level. Free run, Time attack and Rush have no opponents.
- Two saveable assists, each with its own switch: gentle steering help for touch and tilt, and a BRAKE hint before corners where your speed is too high. Both work in every mode.
- Career has eight events in order. Event targets come from the balance sim (84–93% of a stock careful run) and rise within each chapter. Every career, daily and weekly run pays score and distance credits, even on a loss or repeat win; the event reward pays on the first win only. Old saves keep at least the stars their best score earned under the old medal scores. Chapter 4 is MUSCLE CLASS with three events on Red Canyon and Stone Quarry in the GT3 APEX.
- Saves credits, owned cars, upgrade levels and the selected car in `localStorage`. A missing or broken save starts fresh.
- All tuning in `src/config.js`. Driving rules in `src/physics.js`; garage and save rules in `src/garage.js`. No DOM in either.

## TRAFFIC RUN

TRAFFIC RUN is a solo score chase on NEON DISTRICT and SEABOARD. Drive forward and dodge slow traffic. Your score is distance in metres plus a dodge bonus: each dodge adds 100 times your dodge combo, and each dodge raises the combo for the next one. One traffic hit ends the run at once. The results screen shows distance, dodges, score and best. Your best score is saved for each track.
TRAFFIC RUN records are on the Stats screen: best distance, best dodges, runs played and one line per track.

## Controls

| Action | Keyboard | Touch |
|---|---|---|
| Gas | W or ArrowUp | GAS |
| Brake | Space or ArrowDown | BRAKE (also slides) |
| Steer | A / D or Left / Right | ◀ / ▶ |
| Handbrake drift | Shift | BRAKE button while steering (auto gas) |
| NOS | N | NOS button |
| Pause, resume | Esc | Pause button |
| Confirm | Enter | tap the button |
| Start, restart | Enter | buttons on screen |
| Resume after a pause | Enter (cover has focus) | tap the cover |
| Open garage | Tab to GARAGE, then Enter | GARAGE button |
| Pick a car in garage | ArrowLeft / ArrowRight, or Tab + Enter | tap a car card |
| Buy a car or upgrade | Tab to the button, then Enter or Space | tap the button |
| Leave garage | Esc, or Tab to the close button | close button |
| Mute | M | round sound button under Pause in the race HUD |

## Requirements

- A modern browser with WebGL 2: Chrome, Edge, Firefox, Safari 16 or newer.
- No internet. Three.js (`vendor/`) and the font (`assets/`) are in the repo.
- Python 3, only for the local web server.
- Node.js 18 or newer, for the tests and the bundle build.

## Run

Do not open `index.html` as a file. Browsers block ES modules on `file://`.
Use a server:

```bash
bash setup.sh
python3 serve-lan.py 3100
```

Open http://localhost:3100

`serve-lan.py` gzips the text files, so the game loads small. `python3 -m http.server 3100`
also works, but sends them uncompressed.

The repo includes the built `game-v177.js`. If you change a file in `src/`, rebuild it:

```bash
bash build.sh
```

The first build downloads esbuild (free) with `npx`.

### Play on a phone on the same Wi-Fi

The server must listen on all interfaces, not only `127.0.0.1`. Start it without `--bind`:

```bash
python3 serve-lan.py 3100
ip -4 addr show scope global | grep inet
```

The second command prints the box's address, such as `192.168.12.228`. Open
`http://192.168.12.228:3100` on the phone. This box serves
`http://192.168.12.228:3100`.

Keep it on the home network. Do not add a router port forward. The server sends the whole
repo folder, so stop it when you are done.

## Test

```bash
npm test
```

The tests cover the drift model, the chain and multiplier, banking, crashes, the wall,
the run clock, the scoring bands, the portal hooks, the pause timing, the garage save,
car and upgrade buying, credit limits, broken saves and the driving numbers. They run in
Node with no browser.

### GitHub Actions

The `Test` workflow runs on push to `main` and on pull requests, on free `ubuntu-latest`
runners. It has five jobs: `test` (build and unit tests), `phone` (phone check at 390×844),
`boot` (Playwright boot test), `render` (headless track and car images artifact) and
`perf` (frame numbers artifact).

The `boot` job builds the game, serves only the built game files (the list `sw.js` precaches)
on `127.0.0.1` (no tunnel, no external URL) and opens it in headless Chromium with
Playwright at 390×844 and 428×926. It fails if the page logs an error, the title screen
does not show, the 3D canvas has zero size, or a tap does not open the mode menu or the
garage. Run it locally with Node 20 (current Playwright needs it):

```bash
npm install --no-save --no-package-lock playwright
npx playwright install chromium
node tools/boot-check.js
```

If the bundled Chromium is not installed, the check falls back to the system Chrome channel.

## Ship it

```bash
bash pack.sh
```

This makes two files, with no internet needed:

| File | Use |
|---|---|
| `dist/drift-lot-portal.zip` | itch.io, CrazyGames, Poki, GameDistribution. `index.html` sits at the root |
| `dist/drift-lot-source.zip` | Gumroad, CodeCanyon, your own site. Adds the source, build scripts, tools, tests and docs |

The portal build holds the page, the bundles and every asset the game uses, so it plays the same as the site.
The source build adds `src/`, `tools/`, the tests and the docs.

On a phone, the game goes fullscreen when you press START.

### Install on a phone

The build has a web app manifest and a service worker. On a secure address the phone can add the game to its home screen. The manifest uses a fullscreen display, the name and short name SLIDE CITY, the theme colour #060911, and 192, 512 and maskable 512 icons. It needs no store account.

A browser installs an app only from a secure address:

- `https://`, such as an itch.io page, or any other https host.
- `localhost`, on the device itself.

The Wi-Fi address above is plain `http://`. The phone plays the game in the browser, but the
browser does not offer an install. The service worker does not run there either.

The service worker caches the page, the CSS, every game bundle (core and lazy chunks), the fonts, the icons, the sixteen car photos in `assets/cars/thumbs/` and the sixteen real car models in `assets/cars/`, the offline page and the player guide. All eighteen tracks, all sixteen cars and the sound run from those cached bundles and the four cached sound samples in `assets/sfx/` (OGG first, MP3 fallback) with no network. After the first online visit the game plays with no network, and a small **OFFLINE** badge shows at the top left while it runs from the cache.

The cache name matches the build version: `CACHE = "driftlot-v177"` matches the `game-v177*.js` bundle names. `build.sh` stops if a built bundle is missing from the worker list. Install fills the new cache in one step and deletes old caches on activate; a page from a different bundle version is never saved into the old cache, so a phone never runs a half-updated build. If you change a listed file, bump `CACHE` in `sw.js` and rebuild so phones pick up the new version cleanly.
On the first visit, the start screen shows a short **Add to home screen** hint. It hides after install,
when the game runs from the home screen, or when you tap Later.

### Serve it on https from this box

A free Cloudflare quick tunnel gives an https address with no account and no payment.
Start a server that sends only the game files, then the tunnel:

```bash
python3 serve-game.py 3101
cloudflared tunnel --url http://127.0.0.1:3101
```

The second command prints an `https://…trycloudflare.com` address. Open it on the phone and
choose **Add to Home screen**. A quick tunnel address changes each time the tunnel restarts.
The box saves the new address and shows it on the page below.

The server binds to `127.0.0.1`, so the Wi-Fi network cannot reach it; only the tunnel can.
It sends the page, the CSS, the scripts, the font, the icons, the two backdrops and the
service worker. Every other file, such as `.git`, docs and tests, gets a 404.

On this box the pair runs as user services `driftlot-web.service` and
`driftlot-tunnel.service`. Stop the https address with:

```bash
systemctl --user stop driftlot-tunnel.service
```

### Find the current address

The https address changes at each restart, also after a reboot. Do not keep only the old link.
Open the page that shows the address that works now:

```
http://192.168.12.228:3100/play
```

It shows:

- The current https address as a big link. Tap it.
- The time the address was set.
- **The game link is down.** In red, when the tunnel does not answer. It then shows no link.

The page reads `live/game-url.txt` at each load and tests the address. `tunnel-run.sh` writes
the file when `driftlot-tunnel.service` starts. It clears the file first, so an old address
never looks new. `live/` is local only and not in the repo. The file is written again after a
reboot, because the service starts then.

The page works on the box too: `http://127.0.0.1:3100/play`.

## File map

| File | Purpose |
|---|---|
| `index.html` | Canvas, HUD, screens, touch buttons |
| `game-v177.js` | Core build: title screen, quick race control, save, HUD and replay |
| `game-v177-engine.js` | On-demand 3D engine: three.js, world, cars and showroom |
| `game-v177-career.js` | On-demand career events, weekly and daily cards, achievement rules, title art and next-goal helpers |
| `game-v177-hub.js` | On-demand UI: garage, paint shop, photo mode, stats, help, ghost links and phone report |
| `game-v177-modes.js` | On-demand extra mode rules |
| `game-v177-tracks.js` | On-demand extra track layouts |
| `game-v177-share.js` | On-demand run share card, share line, track link, Bluesky text and copy helper |
| `game-v177-ghost.js` | On-demand best run ghost: saves, replays and clears one best run per track |
| `game-v177-records.js` | On-demand title best runs list: rows from saved best runs, fastest first |
| `game-v177-weekly.js` | On-demand weekly cup challenge card: 1080x1080 PNG drawn on the phone |
| `build.sh` | Builds the core file and on-demand chunks from `src/` |
| `style.css` | Dark racing look |
| `src/config.js` | All tuning values and colours |
| `src/cars.js` | Car catalogue, stats, colours, shapes and upgrade prices |
| `src/garage.js` | Garage rules: save, buying, credits, driving numbers. Pure, testable |
| `src/garage-ui.js` | Garage screen: car drawings, stat bars, upgrade buttons |
| `src/physics.js` | Drift physics and scoring. Pure, testable |
| `src/world.js` | Renderer, lights, ground, props, camera |
| `src/car.js` | Car meshes: shaped bumpers, flush lamps, rounded tyres, split-spoke rims, skid marks, tire smoke. Shape and paint follow the selected car |
| `src/main.js` | Loop, HUD, run control, screens, garage wiring |
| `src/audio.js` | Engine, tyre, ambience, sample and music sound (Web Audio plus four small vinish.dev samples) |
| `src/input.js` | Keyboard and touch input |
| `src/pause.js` | Pause state. The run clock stops while the page is hidden |
| `src/platform.js` | Optional portal hooks: ads and loading calls for CrazyGames, Poki, GameDistribution |
| `vendor/three.module.js` | Three.js r160 source for the bundle, MIT |
| `assets/` | Bungee and Barlow Condensed fonts (SIL OFL), app icons and the UI3 hero shots |
| `manifest.webmanifest`, `sw.js` | Install as an app, play offline |
| `serve-game.py` | Loopback server for a tunnel. Sends game files only |
| `serve-lan.py` | Wi-Fi server on port 3100, with the `/play` link page |
| `tunnel-run.sh` | Starts the tunnel and saves the new address in `live/game-url.txt` |
| `pack.sh` | Builds the two upload zips in `dist/` |
| `deploy.sh` | Builds the deploy output, runs the deploy asset check and writes `dist/drift-lot-deploy.tar.gz` |
| `tools/deploy-assets-check.js` | Parses every asset path from the pages, the current game bundle and the manifest, then fails when one is missing from the build or deploy output |
| `tests/physics.test.js` | Rule tests |
| `tests/feel.test.js` | Measured feel bands (speed, drift, recovery) |
| `tests/pause.test.js` | Pause and resume timing |
| `tests/garage.test.js` | Garage save, buying, credits and upgrade driving numbers |
| `tests/flow.test.js` | Menu flow map, back paths and last-choice memory |
| `tools/sim.js` | Headless balance simulator: drives the real physics to measure lap times and run scores |
| `tests/balance.test.js` | Balance guards: stars, time attack targets, checkpoint rush, career targets, unlock scores, payouts and the Traffic rush pass cooldown |
| `tests/ui3.test.js` | Menu redesign guards: local fonts, hero art, colored mode panels, hover and focus feedback, phone layout |

Edit `src/`, then run `bash build.sh` to update `game-v177.js`.

## Targets and payouts

Balance targets come from `tools/sim.js` (real physics, scripted clean driver) and are guarded by `tests/balance.test.js`.

| Track | Time attack target | Stars 1 / 2 / 3 | Unlock score on the track before |
|---|---:|---|---:|
| NEON DISTRICT | 24.94 s | 9,800 / 11,500 / 13,300 | Open from the start |
| SUNSET COAST | 26.27 s | 6,800 / 8,600 / 10,400 | 12,610 on NEON DISTRICT |
| RIDGE PASS | 32.36 s | 1,900 / 2,500 / 3,150 | 9,860 on SUNSET COAST |
| DOCKYARD RUN | 32.33 s | 6,900 / 7,700 / 8,500 | 2,970 on RIDGE PASS |
| DUST HIGHWAY | 29.33 s | 5,200 / 5,700 / 6,200 | 8,140 on DOCKYARD RUN |
| RAIN HARBOR | 29.79 s | 6,200 / 7,500 / 8,900 | 5,870 on DUST HIGHWAY |
| FROST PASS | 39.78 s | 2,050 / 2,650 / 3,250 | 8,440 on RAIN HARBOR |
| NIGHT RING | 29.50 s | 3,350 / 3,650 / 3,950 | 3,070 on FROST PASS |
| OLD TOWN | 40.46 s | 2,100 / 3,000 / 3,950 | 3,750 on NIGHT RING |
| SUNRISE VALLEY | 36.48 s | 1,600 / 1,750 / 1,910 | 3,760 on OLD TOWN |
| RED CANYON | 49.20 s | 610 / 800 / 1,000 | 1,770 on SUNRISE VALLEY |
| STONE QUARRY | 43.97 s | 2,000 / 2,400 / 2,850 | 940 on RED CANYON |
| GREEN HELL | 37.40 s | 1,650 / 1,850 / 2,050 | 2,700 on STONE QUARRY |
| MIDNIGHT BAY | 48.59 s | 2,090 / 2,470 / 2,690 | 2,020 on GREEN HELL |
| FIRE GORGE | 50.20 s | 2,050 / 2,400 / 2,590 | 2,550 on MIDNIGHT BAY |
| RAINLINE | 40.30 s | 1,860 / 2,250 / 2,720 | 2,600 on FIRE GORGE |

- **Run credits**: every run pays `round(score / 100 + distance × 0.5)`, including career, daily and weekly runs (win, loss or repeat).
- **Mode run bonuses**: Time attack +150 credits when you beat the target (otherwise +50); Rush +25 per gate, up to +150; Elimination +200 when you survive (otherwise +25); Knockout +400 / 250 / 150 / 80 / 40 for 1st / 2nd / 3rd / 4th–5th / 6th–8th; Traffic rush +15 per close pass, up to +300; Free run none.
- **First-win bonuses** (once per track and mode): Time attack 200, Rush 200, Elimination 250, Knockout 300.
- **Rush**: pass checkpoints before time runs out. 15 s start, +13 s per gate, 6 gates to win (the run ends at gate 6 or at 0 on the clock); the run bonus is capped at +150.
- **Traffic rush**: a passed car has a 6 s pass cooldown before it can pay again.
- **Career, daily and weekly events**: every run pays run credits; the event reward pays on the first win only (daily: once per local date; weekly: once per week). Career event targets are 84–93% of a stock careful run; daily and weekly targets are 65% of a measured stock run. Career save version is 3, and old saves keep at least the stars their best score earned under the old medal scores.

## Cars, upgrades and credits

Cars, their prices and their base stats are in `src/cars.js`. Upgrade prices live beside
them in `UPGRADES`. A run pays `score / 100 + distance * 0.5` credits (rounded); mode,
career, daily and weekly payouts add the bonuses in Targets and payouts. The
effective driving numbers come from `effectiveConfig()` in `src/garage.js`.

The save uses one `localStorage` key, `driftlot.save`. Best score, best chain, the
first-run coach and mute stay in their own keys. If the save is missing, broken or blocked,
the game starts with the free starter car and zero credits.

## Reskin in five steps

1. **Colours:** `CONFIG.colors` in `src/config.js`.
2. **Feel:** `engineForce`, `brakeForce`, `grip`, `gripHandbrake`, `steerRate`, `handbrakeTurn`.
   More grip means less slide. Lower `gripHandbrake` means longer drifts.
3. **Scoring:** `scorePerSecond`, `multiplierEvery`, `chainGrace`, `runSeconds`.
4. **Lot:** `arenaRadius` in the config. Ground paint and props are in `src/world.js`.
5. **Car:** paint, body size, cabin and spoiler are in `src/cars.js` (`color`, `dark`, `design`).
   `src/car.js` turns those values into the 3D shape.

Every value has a comment. Change numbers first, code second. Then run `bash build.sh`.

## Add an ad or a portal SDK

The run ends in one place: `endRun()` in `src/main.js`. Show your ad or portal screen there,
then call your restart from its close callback. `startRun()` is the only other entry point.
That is two functions to edit, and the rest of the game does not change.

## Publish as an HTML5 build

Zip `index.html`, `style.css`, the `game-v177*.js` files and the `assets/` folder. Upload it to itch.io as an
HTML project. Keep the same folder structure. The game needs no CDN.

## Art

The title screen uses `assets/ui3/hero-apex.webp` (wide) and `assets/ui3/hero-apex-tall.webp`
(phones), made from the 4K render `car-apex-gt.png`. The mode, track and career backdrops use
`assets/ui3/city-pack.webp`, `assets/ui3/snow-rally.webp` and `assets/ui3/muscle-440.webp`, made
from the other 4K shots. They are plain local files: the game never calls an art service at run
time. Replace them with your own pictures and keep the file names. The old Pollinations backdrops
`assets/title-backdrop.jpg` and `assets/title-backdrop-tall.jpg` are no longer used.

The menu fonts are Bungee (display) and Barlow Condensed (UI), both free under the SIL Open Font
License 1.1. The font files sit in `assets/` with their licence texts (`OFL-Bungee.txt`,
`OFL-BarlowCondensed.txt`). The interface colours, shadows and panel styles are in the UI3
section at the end of `style.css`.

## License

Commercial license. Read `LICENSE-COMMERCIAL.md` before you sell a game built on this template.

## Phone FPS readout and report (v113)

Settings > Phone and the pause menu have an FPS readout switch, off by default. When it is on, a small readout sits in the top-left corner of the screen and shows the current frame rate and quality level. It does not take taps.

Send phone report builds one short local text with the device name, screen size, quality level, average and worst FPS over the last 10 seconds of play, the track and the mode. The panel offers Copy, Share and an Email report link to mizeandmagic@outlook.com with the text filled in. Nothing is sent by itself. There is no upload and no tracking.

## Daily Challenge (v114)

One track, one mode and one car per local calendar date, the same for every player, changing at local midnight. The date key `YYYY-MM-DD` is hashed with FNV-1a 32-bit and a Murmur3 finalizer, then Mulberry32 draws track, car and mode, so the old track and car picks stay stable. The daily title panel shows the mode, today's best score and best chain, yesterday's result and the countdown to the next local midnight. A saved challenge starts in its chosen mode (Free run, Time attack or Rush).

Best daily score and best chain are saved on the device per date in the career save (`dailyBests`, latest 60 dates) and survive reloads. Yesterday's result is read from that local history. No server, account, upload or network request is used. The FPS readout, phone report, share card, garage, guide and screen reader text stay in place.
