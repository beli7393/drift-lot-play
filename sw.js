/* SLIDE CITY offline cache. Bump CACHE when you change a listed file.
   Keep the game-vNN.js bundle name in step with CACHE, so a phone with an old
   cached page fetches a new bundle on the next reload instead of a stale one.
   A page load tries the network first, so an online visit gets a new version.
   Old caches are deleted when the new worker activates.
   v118 (G1/G2): one workshop look across every screen; all ten cars use their
   real GLB body on Low, Medium and High, and the garage shows real-model car
   photos. The old procedural plates are no longer cached or served.
   v114: daily challenge picks one track, one mode and one car from the local
   date; best daily score and best chain save on the device and the title panel
   shows yesterday's result. No server, accounts or upload.
   v119: first-run on-track guide, soft start and Rush next-gate arrow.
   v118 (sound, build v112): four small CC BY 4.0 vinish.dev samples under
   assets/sfx/ for engine, tyre squeal, crash and menu click; generated sound
   stays as fallback. Cache v112 holds the sample files so offline sound works.
   v118: results-goal.js adds one results panel with place, race time, best
   lap, new best lap or the gap to your best lap, and one next target line.
   v118: first-race-coach.js shows one short goal line and one control hint
   on the first race only; the hint fades after the first turn or 4 s.
   v112: quality-probe.js measures 90 frames once on first load, picks Low,
   Medium or High and saves it; long-press top-left shows fps and quality.
   v112: real CC-BY GLB bodies for all ten cars, with spinning and steering
   wheels. The GLB files are runtime-cached when a player first loads them,
   never precached. Car thumbnails rendered from the real cars are precached
   so the garage and picker show them on every quality without a GLB load.
   v112: full offline app. Precache the car photos, every bundle (all 15
   tracks, 10 cars and the generated audio), icons and guide in one versioned
   cache. Install is all or nothing, navigation pages are cached only when
   their bundle matches CACHE, and a newly activated worker deletes old caches.
   v103: weekly cup: one fixed 3-lap challenge per local week from a seed
   (track, car), best time kept per week on the device, and a 1080x1080
   challenge card drawn on the phone with no network calls.
   v102: Share ghost link with a compact 5 Hz trace in the hash; a friend ghost
   loads cold, replays on its track and stays out of the player's own ghost.
   v101: one ghost path and one Settings ghost toggle; all ghosts merge into
   the best run per track; landscape fit at 844x390 and 640x360.
   v100: title best-run records list (one row per saved track, fastest first)
   and a Race again button on the result screen. The list code loads on demand.
   v99: best run ghost per track saved in local storage, replayed as a
   see-through car; the ghost module loads on demand when a race starts.
   v98: short friend share line with track link; share module loads on tap.
   v87: daily challenge pace ghost now builds from the loaded track, so the
   gap line shows "Ahead/Behind" for daily runs. Throttle no longer sticks a
   car at 0 km/h against a wall.
   v83: new players skip the first-run difficulty picker (Normal by default).
   v82: daily challenge goals and countdown, a faint driving line on every
   track, and a softer small-tilt steering curve. Rules, payouts, tracks and
   upgrade maths stay locked.
   v118 (M3): one race rules table in src/raceRules.js for all six modes;
   garage picker is a real scrollable car row with both arrows and its own
   price line.
   v119 (M4): daily challenge shows its local date seed on the title card and
   on the mode screen, with best today, best yesterday and the local-midnight
   countdown. No server, no account, no network call.
   v120: minified style.css with no visual change, and a first-load size guard
   at 770,000 bytes raw and 186,000 bytes gzip in tests/v120-size-guard.test.js.
   v121: short skippable first-launch intro, three first-race teaching hints
   with device flags, and one next-step button on both results screens.
   v122: game renamed to SLIDE CITY. Same gameplay; only player
   visible names, page tags, manifest, share text and worker cache version.
   v123: Challenge a friend link on daily results and the daily card; a friend
   opens the same daily seed with the sender's score to beat. No server.
   v124: Play today's daily button above the start screen mode list, so a new
   player reaches the daily in one tap.
   v125: 640x360 and 1024x600 desktop frames fit the start screen, race HUD and
   results, plus a small tap for fullscreen hint that hides after one tap.
   v126: adaptive auto quality lowers shadow resolution and render scale, then
   draw distance, under 45 fps for 3 s and steps back above 55 fps for 10 s.
   v127: first-race coach shows three short tips once (steer, brake plus steer
   to drift, nitro), highlights the control, waits for that input or 6 s, and
   skips on a tap.
   v128: link previews use a race screenshot card and a description that names
   the daily challenge and the challenge a friend link.
   v129: restore the referenced assets under assets/ on the live site so the
   game, fonts, cars, sounds and pages load with no failed requests.
   v130: deploy asset check guards every referenced asset in the build and
   deploy output; no game rule changes.
   v131: core bundle trimmed below 102,000 bytes gzip; cold UI modules moved
   to one on-demand hub chunk and achievement rules to the lazy career chunk.
   Same features, same load path, same first-race start.
   v132: run share card draws in the background after every result screen, with a download button and ready-made Bluesky text; the stale What's new label now names the current build.
   v133: ?result=1 opens a preview result screen for the current track with fake numbers so the run share card, download and copy buttons can be checked fast. Normal play never uses it.
   v134: run share card track map fills a panel that hugs the true track shape, and the garage car thumbnail is drawn beside the car name; 720x900 layout stays.
   v135: 60 fps target. Medium (auto) is the default after the first probe instead of locking High; auto quality has five steps that hold 60 fps (render scale and shadow map first, draw distance next, shadows and bloom only on the last fallback); desktop render pixel budget; 1024 shadow map refreshed every second frame; HUD 30 Hz and minimap 20 Hz; resize redraws coalesced.
   v136: on-screen stats readout for real-device checks. Turn it on with ?stats=1 in the URL, the F key, a long press in the top-left corner or the Settings switch. It shows current average fps and the Medium/auto quality step, and runs no frame loop while hidden.
   v137: lower frame cost. Two scenery sectors per instanced group instead of four, one draw per building colour set, containers and warehouses, merged kerbs, merged bloom bright and blur pass, 768 shadow map that refreshes every second frame on High too, fewer tiny shadow casters, and faster auto steps (0.8 s drop, double count under 45 fps, bloom off at step 3).
   v138: first-race coach adds one calm tip between drift and nitro: let go to bank the drift. It waits for the first banked score or 6 s. No other game change.
   v139: the last track, RAINLINE, no longer shares the name NEON DISTRICT with
   the starter track. Layout, look and rules are the same.
   v140: player guide refreshed to match the game: SLIDE CITY name, 16 tracks
   with RAINLINE, four first-race tips, daily and weekly rules, updated cars,
   upgrades, career, achievements, settings and credits. The Full garage
   achievement text now says 10 cars, not 14. No game rule change.
   v141: the new-player intro step 1 is headed SLIDE CITY instead of a
   second Tap to start, and the How to drive step adds a Boost row (NOS
   when the bar is full). The opening race card for a career event names
   the run time and the rival, such as "60 s · Target 3,600 · Beat ROOK".
   No game rule change.
   v142: the title daily card shows the real win target: points for a Free
   run or Rush daily (Target 1,900 pts), lap time for Time attack. The
   What's new screen text now names the car list as the garage lineup.
   No game rule change.
   v143: the quick Help panel now matches the rules: handbrake starts the
   slide (BRAKE and steer on touch, Shift on keyboard, LT/B on game pad),
   a bank before the clock ends fires the bank boost, drifting and near
   misses fill the NOS gauge, and the tip says how to open the next track.
   No game rule change.
   v144: the NOS touch button shows its state: dim while the gauge fills
   or cools down, bright with a ring when a burst is ready, orange while
   the burst runs. No game rule change.
   v145: track cards show the right difficulty stars. The 16 levels map to
   1 to 4 filled stars (1-4 one, 5-8 two, 9-12 three, 13-16 four); before,
   every track at level 4 or higher showed four filled stars. No rule change.
   v146: the 16 track difficulty ranks each have their own name. Legend was
   on four tracks; level 8 is now Veteran, 13 Hero, 15 Champion, 16 Legend.
   No game rule change.
   v147: left-handed touch layout switch in Settings -> Controls. It swaps
   the pad: steering arrows move to the right, pedals brake/NOS/gas move to
   the left. Saved with the save, off by default. No game rule change.
   v148: boost effect. While the NOS or bank boost runs, orange speed streaks
   and a warm edge glow cover the road edges (CSS only, off in high contrast
   and reduced motion). No game rule change.
   v149: when a run passes your saved best, the HUD Best line turns gold
   and shows a NEW tag until the next run. No game rule change.
   v150: paint shop grows: 4 new shared paints (Mint 2,200, Coral 2,500,
   Indigo 3,000, Bronze 3,600 credits). Cosmetics only, no stat or rule change.
   v151: paid paints and decals take two taps: the first arms the look and
   shows Tap again to buy with the price, the second buys it. Owned looks,
   free looks, rims and spoilers still apply at once. No rule change.
   v152: the Stats screen shows progress for each locked achievement: a bar
   and a count such as 3 / 10. No game rule change.
   v153: paint shop grows: 2 new free rim looks, Chrome (bigger and bright)
   and Copper (warm and a little smaller). Cosmetics only, no rule change.
   v154: photo mode zoom. Pinch, mouse wheel, the new - and + buttons or the
   - and + keys move the camera between close and far. No rule change.
   v155: paint shop Random look button: one tap applies a free mix of an
   owned paint and decal plus a rim and a spoiler. No rule change.
   v156: paint shop Factory look button puts paint, decal, rims and spoiler
   back to the car's factory look, free. Paint and Decals titles show the
   owned count. No rule change.
   v157: Stats screen gets a Rival ladder card (VEX, NOVA, SABLE; beaten
   marks; gap to the next rival) and four more lifetime numbers: best chain,
   best multiplier, clean runs, career wins. No rule change.
   v158: garage quick paint row: a paid quick paint takes two taps (first arms
   the chip and shows the price, second buys); owned paints apply at once.
   No rule change.
   v159: garage stat bars show a green or red gap to your current car when
   you preview another car, with a line that names your current car.
   No rule change.
   v160: photo mode look filters (Clean, Warm, Cool, Noir, Fade) with live
   preview, the chosen filter baked into the saved PNG, and a Reset view
   button. No rule change.
   v161: photo mode Share button: sends the filtered PNG to the phone share
   sheet when the browser supports sharing files; hidden otherwise.
   No rule change.
   v162: in-game Help gains two reference cards: Modes at a glance and
   Daily, Career and rewards. Static text only. No rule change.
   v163: Stats screen gains a Driver rank card at the top: same Level and tier
   as the title rank badge, with stars, wins, XP and a bar to the next tier.
   No rule change.
   v164: drag left or right on the garage preview to turn the car. New car
   resets the spin. Vertical swipe still scrolls. No rule change.
   v165: paint shop Undo button after Random look or Factory look: swaps
   back to the look before, free. No rule change.
   v166: Stats rank card gains Save driver card: a 720x900 PNG with rank,
   XP bar and six lifetime totals. No rule change.
   v167: photo mode gains view chips (Chase, Side, Front, High) that snap
   the camera to a set angle around the car; Reset view returns to Chase.
   v168: photo frame chips (Full, 16:9, 1:1, 4:5) crop the saved and shared
   photo to a centred shape, with a dark mask over the cut area. No rule change.
   v169: Stats rank card names the achievement closest to unlock, with its
   count and credit reward. No rule change.
   v170: garage preview gains a Reset view button. It shows only while a
   drag has turned the car, and returns to the default view. No rule change.
   v171: Stats gains Share driver card when the browser can share a PNG file;
   it sends the same card to the share sheet and falls back to Save. No rule change.
   v172: The Stats achievement list marks the closest achievement row with a
   Next goal tag. No rule change.
   v173: A Next goal button in the Achievements heading scrolls to the tagged
   row and flashes it once. No rule change.
   v174: Help gains a Photo mode, garage and Stats card that lists the new
   chips, the garage Reset view button and the driver card buttons. No rule change.
   v175: The kei truck GLB body (starter car and rival ROOK) gains lit work
   lamps, tall tail lamps, a bed headboard guard, mud flaps and steel rims.
   No rule change.   v176: First race shows one short drift lesson: hold GAS, brake, steer in, hold
         BRAKE + steer. It fades out after the first good drift or 20 s.
   v183: faster first load. Boot CSS split, quality/coach/goal chunks deferred
         until after the title is interactive, career/records start after the
         title, audio samples and service worker registration wait until the
         title is idle or the first race frame runs. Title and race HUD styles
         stay on style-boot.css; full style.css loads after boot.
   v182: small-screen layout pass. Landscape phones keep the title clear of
         overlap, results stay in two columns with clear ghost controls, photo
         filter chips are 40px, and the More list stays on screen. No rule change.
   v181: race start frame guard. If real frames stay over 25 ms in the first
         5 s of a race, High and Auto step once to 1x render and one quality
         step lower, with no climb back that race. Stats line shows it.
   v180: strong phones (8 GB RAM, 8 cores) draw High and Auto at 1.25x again so
         thin shapes stay sharp; other phones keep 1x. No car, track or rule change.
   v179: faster on phones. High preset renders at phone pixels (1x), scenery uses a
         cheaper material, smaller shadow map that updates less often. High mean
         frame -48% and Low -29% on a software renderer. No car, track or rule change.
   v178: garage rim colour now shows on the 3D car; photo mode pinch zoom on a phone.
   v177: Help card adds a Replay drift lesson button. The first-race drift
         cue runs once more in the next race, then clears itself. No rule change.
 */

const CACHE = "driftlot-v204";
const VERSION = CACHE.replace("driftlot-", "");
const SCOPE = self.registration.scope;
const FILES = [
  "./",
  "index.html",
  "offline.html",
  "style-boot.css",
  "style.css",
  "manifest.webmanifest",
  "guide/index.html",
  "assets/bungee-400.woff2",
  "assets/barlow-condensed-500.woff2",
  "assets/barlow-condensed-600.woff2",
  "assets/barlow-condensed-700.woff2",
  "assets/barlow-condensed-800.woff2",
  "assets/barlow-condensed-800-italic.woff2",
  "assets/ui3/hero-apex.webp",
  "assets/ui3/hero-apex-tall.webp",
  "assets/ui3/city-pack.webp",
  "assets/ui3/snow-rally.webp",
  "assets/ui3/muscle-440.webp",
  "assets/hdri/qwantani_puresky_512.hdr",
  "assets/icon-180.png",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/icon-maskable-512.png",
  "assets/cars/thumbs/kei_flatbed.webp",
  "assets/cars/thumbs/wedge_86.webp",
  "assets/cars/thumbs/tire_wagon.webp",
  "assets/cars/thumbs/tube_kart.webp",
  "assets/cars/thumbs/boso_sedan.webp",
  "assets/cars/thumbs/whale_tail.webp",
  "assets/cars/thumbs/blower_rod.webp",
  "assets/cars/thumbs/group_b.webp",
  "assets/cars/thumbs/rig_18.webp",
  "assets/cars/thumbs/prism_zero.webp",
  "CREDITS.md",
  "assets/sfx/engine-loop.ogg",
  "assets/sfx/engine-loop.mp3",
  "assets/sfx/tire-squeal.ogg",
  "assets/sfx/tire-squeal.mp3",
  "assets/sfx/crash.ogg",
  "assets/sfx/crash.mp3",
  "assets/sfx/menu-click.ogg",
  "assets/sfx/menu-click.mp3",
  "game-v204.js",
  "game-v204-core.js",
  "game-v204-showroom.js",
  "game-v204-audio.js",
  "game-v204-scenery.js",
  "game-v204-runtime.js",
  "game-v204-garage-screen.js",
  "game-v204-stats-screen.js",
  "game-v204-glb.js",
  "game-v204-landmarks.js",
  "game-v204-engine.js",
  "game-v204-career.js",
  "game-v204-hub.js",
  "game-v204-modes.js",
  "game-v204-tracks.js",
  "game-v204-share.js",
  "game-v204-ghost.js",
  "game-v204-records.js",
  "game-v204-weekly.js",
  "quality-probe.js",
  "first-race-coach.js",
  "results-goal.js"
];

/* v204: first-load split. Only CORE files install before the first race; the
   rest cache on demand or when the page asks to warm them after the race
   starts, so other cars' art, menus, audio and guide never compete with the
   title or first race. */
const LAZY_PATHS = [
  "guide/index.html",
  "assets/ui3/city-pack.webp",
  "assets/ui3/snow-rally.webp",
  "assets/ui3/muscle-440.webp",
  "assets/icon-180.png",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/icon-maskable-512.png",
  "assets/cars/thumbs/kei_flatbed.webp",
  "assets/cars/thumbs/wedge_86.webp",
  "assets/cars/thumbs/tire_wagon.webp",
  "assets/cars/thumbs/tube_kart.webp",
  "assets/cars/thumbs/boso_sedan.webp",
  "assets/cars/thumbs/whale_tail.webp",
  "assets/cars/thumbs/blower_rod.webp",
  "assets/cars/thumbs/group_b.webp",
  "assets/cars/thumbs/rig_18.webp",
  "assets/cars/thumbs/prism_zero.webp",
  "CREDITS.md",
  "assets/sfx/engine-loop.ogg",
  "assets/sfx/engine-loop.mp3",
  "assets/sfx/tire-squeal.ogg",
  "assets/sfx/tire-squeal.mp3",
  "assets/sfx/crash.ogg",
  "assets/sfx/crash.mp3",
  "assets/sfx/menu-click.ogg",
  "assets/sfx/menu-click.mp3",
  "game-v204-showroom.js",
  "game-v204-audio.js",
  "game-v204-garage-screen.js",
  "game-v204-stats-screen.js",
  "game-v204-career.js",
  "game-v204-hub.js",
  "game-v204-modes.js",
  "game-v204-share.js",
  "game-v204-records.js",
  "game-v204-weekly.js",
  "quality-probe.js",
  "first-race-coach.js",
  "results-goal.js"
];
const PRECACHE_FILES = FILES.filter(function (path) { return LAZY_PATHS.indexOf(path) < 0; });
const LAZY_FILES = FILES.filter(function (path) { return LAZY_PATHS.indexOf(path) >= 0; });

function url(path) {
  return new URL(path, SCOPE).href;
}

const PRECACHED = new Set(FILES.map(function (path) {
  return url(path).split("?")[0];
}));

function fitsVersion(html) {
  const refs = String(html).match(/game-v\d+\.js/g) || [];
  return refs.length > 0 && refs.every(function (ref) {
    return ref === "game-" + VERSION + ".js";
  });
}

function cacheable(request) {
  const clean = request.url.split("?")[0];
  const carModel = /\/assets\/cars\/[A-Za-z0-9_-]+\.glb$/.test(clean);
  if (!PRECACHED.has(clean) && !carModel) return false;
  const match = /game-v(\d+)(?:-[a-z]+)?\.js$/.exec(clean);
  return !match || "v" + match[1] === VERSION;
}

/* Cache one missing file. Warm failures are ignored so one offline-unusable
   extra never breaks the rest of the offline cache. */
async function warmFile(cache, key) {
  const hit = await cache.match(key, { ignoreSearch: true });
  if (hit) return;
  try {
    const res = await fetch(new Request(key));
    if (res && res.ok) await cache.put(key, res.clone());
  } catch (err) { /* try the next file */ }
}

async function warmLazyFiles() {
  const cache = await caches.open(CACHE);
  for (let i = 0; i < LAZY_FILES.length; i += 1) {
    await warmFile(cache, url(LAZY_FILES[i]));
  }
}

self.addEventListener("install", function (event) {
  event.waitUntil((async function () {
    const existed = (await caches.keys()).indexOf(CACHE) !== -1;
    const cache = await caches.open(CACHE);
    try {
      await cache.addAll(PRECACHE_FILES.map(function (path) {
        return new Request(url(path));
      }));
    } catch (err) {
      /* All or nothing: a failed first install leaves no partial cache. */
      if (!existed) await caches.delete(CACHE);
      throw err;
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", function (event) {
  event.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(keys.map(function (key) {
      return key === CACHE ? Promise.resolve(false) : caches.delete(key);
    }));
    await self.clients.claim();
  })());
});

async function networkFirst(event, request) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(request);
    if (res && res.ok) {
      const copy = res.clone();
      let same = true;
      if (typeof copy.text === "function") same = fitsVersion(await copy.text());
      /* A newer page is returned online but never saved into the old cache. */
      if (same) await cache.put(url("./"), res.clone());
    }
    return res;
  } catch (err) {
    const cached = (await cache.match(request, { ignoreSearch: true })) ||
      (await cache.match(url("./")));
    if (cached) return cached;
    const offline = await cache.match(url("offline.html"));
    if (offline) return offline;
    return new Response("SLIDE CITY is offline and its cache is empty. Open it once with the network on.", {
      status: 503,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }
}

async function cacheFirst(event, request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) return hit;
  try {
    const res = await fetch(request);
    if (res && res.ok && cacheable(request)) await cache.put(request, res.clone());
    return res;
  } catch (err) {
    return new Response("", { status: 504 });
  }
}

self.addEventListener("message", function (event) {
  const data = event.data;
  if (!data || data.type !== "warm-lazy") return;
  event.waitUntil(warmLazyFiles());
});

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;
  if (new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(request.mode === "navigate"
    ? networkFirst(event, request)
    : cacheFirst(event, request));
});
