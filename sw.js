/* DRIFT LOT offline cache. Bump CACHE when you change a listed file.
   Keep the game-vNN.js bundle name in step with CACHE, so a phone with an old
   cached page fetches a new bundle on the next reload instead of a stale one.
   A page load tries the network first, so an online visit gets a new version.
   Old caches are deleted when the new worker activates. */
/* v103: weekly cup: one fixed 3-lap challenge per local week from a seed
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
   upgrade maths stay locked. */
const CACHE = "driftlot-v103";
const SCOPE = self.registration.scope;
const FILES = [
  "./",
  "index.html",
  "offline.html",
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
  "assets/icon-180.png",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/icon-maskable-512.png",
  "game-v103.js",
  "game-v103-engine.js",
  "game-v103-career.js",
  "game-v103-modes.js",
  "game-v103-tracks.js",
  "game-v103-share.js",
  "game-v103-ghost.js",
  "game-v103-records.js",
  "game-v103-weekly.js"
];

function url(path) {
  return new URL(path, SCOPE).href;
}

self.addEventListener("install", function (event) {
  event.waitUntil((async function () {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(function (path) {
      return new Request(url(path), { cache: "reload" });
    }));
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

async function refresh(cache, request) {
  try {
    const res = await fetch(request);
    if (res && res.ok) await cache.put(request, res.clone());
  } catch (err) {
    /* Offline: keep the cached copy. */
  }
}

async function networkFirst(event, request) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(request);
    if (res && res.ok) await cache.put(request, res.clone());
    return res;
  } catch (err) {
    const cached = (await cache.match(request, { ignoreSearch: true })) ||
      (await cache.match(url("./")));
    if (cached) return cached;
    const offline = await cache.match(url("offline.html"));
    if (offline) return offline;
    return new Response("DRIFT LOT is offline and its cache is empty. Open it once with the network on.", {
      status: 503,
      headers: { "content-type": "text/plain; charset=utf-8" }
    });
  }
}

async function cacheFirst(event, request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request, { ignoreSearch: true });
  if (hit) {
    event.waitUntil(refresh(cache, request));
    return hit;
  }
  try {
    const res = await fetch(request);
    if (res && res.ok) await cache.put(request, res.clone());
    return res;
  } catch (err) {
    return new Response("", { status: 504 });
  }
}

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;
  if (new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(request.mode === "navigate"
    ? networkFirst(event, request)
    : cacheFirst(event, request));
});
