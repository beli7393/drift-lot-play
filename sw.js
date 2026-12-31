/* SLIDE CITY offline cache (v209).
   CACHE is the version key. It matches the game-vNN*.js bundle names, so a
   new build uses a new cache and the activate step deletes every old cache.
   FILES lists the whole offline game: the page shell, every JS bundle, the 18
   track assets under assets/tracks/, fonts, icons, car photos, UI art, HDRI
   and sounds. The page asks the worker to cache all of FILES on the first
   visit and shows a real progress bar from the worker's progress messages.
   Later visits find the cache complete, skip the bar and load from the cache.
   Car GLB models are still cached on first use. No file here changes gameplay.
   v261: first car uses the light GLB, sky uses the 256 HDR, and the paint shop
   uses the shared garage looks module. The v253 best-run ghost stays.
   v261: adds a per-mode best-run ghost stored next to the save, with a Settings
   switch, a finish hint and a 20 KB combined save + ghost limit. Also adds a
   live signed gap chip to the best run, on the HUD tick and hidden off play.
   v261: adds damage v1: four detachable parts, 3 s debris, stat losses and a
   reset at every race start. */

/* v261: old saves migrate once at load with a version tag, a backup key and a plain loss message. */
const CACHE = "driftlot-v276";
const VERSION = CACHE.replace("driftlot-", "");
const SCOPE = self.registration.scope;

const FILES = [
  "index.html",
  "offline.html",
  "style-boot.css",
  "style.css",
  "manifest.webmanifest",
  "guide/index.html",
  "assets/tracks/city.json",
  "assets/tracks/coast.json",
  "assets/tracks/mountain.json",
  "assets/tracks/dock.json",
  "assets/tracks/desert.json",
  "assets/tracks/harbor.json",
  "assets/tracks/snow.json",
  "assets/tracks/motorway.json",
  "assets/tracks/oldtown.json",
  "assets/tracks/valley.json",
  "assets/tracks/canyon.json",
  "assets/tracks/quarry.json",
  "assets/tracks/greenhell.json",
  "assets/tracks/midnightbay.json",
  "assets/tracks/firegorge.json",
  "assets/tracks/neondistrict.json",
  "assets/tracks/backstreet.json",
  "assets/tracks/seaboard.json",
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
  "assets/sky/qwantani_puresky_256.hdr",
  "assets/cars/suzuki-carry-pickup-lite.glb",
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
  "assets/cars/thumbs/pocket_hatch.webp",
  "assets/cars/thumbs/rental_rocket.webp",
  "assets/cars/thumbs/panel_van.webp",
  "assets/cars/thumbs/sunday_coupe.webp",
  "assets/cars/thumbs/track_hatch.webp",
  "assets/cars/thumbs/torque_box.webp",
  "CREDITS.md",
  "assets/sfx/engine-loop.ogg",
  "assets/sfx/engine-loop.mp3",
  "assets/sfx/tire-squeal.ogg",
  "assets/sfx/tire-squeal.mp3",
  "assets/sfx/crash.ogg",
  "assets/sfx/crash.mp3",
  "assets/sfx/menu-click.ogg",
  "assets/sfx/menu-click.mp3",
  "game-v276.js",
  "game-v276-core.js",
  "game-v276-showroom.js",
  "game-v276-audio.js",
  "game-v276-scenery.js",
  "game-v276-runtime.js",
  "game-v276-garage-screen.js",
  "game-v276-stats-screen.js",
  "game-v276-glb.js",
  "game-v276-landmarks.js",
  "game-v276-engine.js",
  "game-v276-career.js",
  "game-v276-hub.js",
  "game-v276-modes.js",
  "game-v276-tracks.js",
  "game-v276-share.js",
  "game-v276-ghost.js",
  "game-v276-records.js",
  "game-v276-weekly.js",
  "quality-probe.js",
  "first-race-coach.js",
  "results-goal.js"
];

const PRECACHED = new Set(FILES.map(function (path) {
  return url(path).split("?")[0];
}));

function url(path) {
  return new URL(path, SCOPE).href;
}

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

async function cacheState(cache) {
  const keys = await cache.keys();
  const have = new Set(keys.map(function (request) {
    return request.url.split("?")[0];
  }));
  const missing = FILES.filter(function (path) {
    return !have.has(url(path).split("?")[0]);
  });
  return {
    cache: CACHE,
    version: VERSION,
    total: FILES.length,
    cached: FILES.length - missing.length,
    complete: missing.length === 0,
    missing: missing
  };
}

function reply(port, data) {
  if (port && typeof port.postMessage === "function") port.postMessage(data);
}

/* Cache every missing file in FILES. Up to 6 downloads run at once; each
   finished file sends a progress message with the real count of cached files.
   A failed download rejects, and cache-status stays incomplete until a later
   call fills the gap. */
async function cacheAll(port) {
  const cache = await caches.open(CACHE);
  const before = await cacheState(cache);
  const total = FILES.length;
  const started = Date.now();
  let done = before.cached;
  let bytes = 0;
  let next = 0;
  let failure = null;

  reply(port, { type: "cache-progress", cache: CACHE, done: done, total: total, bytesDone: bytes, bytesTotal: bytes, file: "" });

  async function fetchOne(path) {
    const key = url(path);
    const res = await fetch(new Request(key, { cache: "reload" }));
    if (!res || !res.ok) throw new Error("cache failed (" + (res ? res.status : 0) + "): " + path);
    const buf = await res.arrayBuffer();
    let keep = true;
    if (path === "index.html") {
      if (typeof TextDecoder !== "undefined") keep = fitsVersion(new TextDecoder().decode(buf));
    }
    if (keep) {
      await cache.put(key, new Response(buf, {
        status: res.status,
        statusText: res.statusText || "",
        headers: res.headers || {}
      }));
    }
    return buf.byteLength;
  }

  async function worker() {
    while (!failure) {
      const index = next;
      next += 1;
      if (index >= total) return;
      const path = FILES[index];
      const hit = await cache.match(url(path), { ignoreSearch: true });
      if (hit) continue;
      try {
        const size = await fetchOne(path);
        bytes += size;
        done += 1;
        reply(port, {
          type: "cache-progress", cache: CACHE, done: done, total: total,
          bytesDone: bytes, bytesTotal: bytes, file: path
        });
      } catch (err) {
        if (!failure) failure = err;
        return;
      }
    }
  }

  const workers = Math.max(1, Math.min(6, total - done));
  await Promise.allSettled(Array.from({ length: workers }, worker));
  if (failure) throw failure;
  const after = await cacheState(cache);
  if (!after.complete) throw new Error("cache incomplete: " + after.missing.slice(0, 3).join(", "));
  const result = {
    type: "cache-done", cache: CACHE, version: VERSION,
    total: total, cached: after.cached, bytesTotal: bytes, ms: Date.now() - started
  };
  reply(port, result);
  return after;
}

async function sendStatus(port) {
  const cache = await caches.open(CACHE);
  const state = await cacheState(cache);
  reply(port, { type: "cache-status", cache: state.cache, version: state.version, total: state.total, cached: state.cached, complete: state.complete, missing: state.missing });
}

self.addEventListener("install", function (event) {
  event.waitUntil(self.skipWaiting());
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
      if (same) await cache.put(url("index.html"), res.clone());
    }
    return res;
  } catch (err) {
    const cached = (await cache.match(request, { ignoreSearch: true })) ||
      (await cache.match(url("index.html")));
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
    /* Offline car model that was never loaded online: give the car builder an
       empty model, so it falls back to the same built-in car without a failed
       network request. Models loaded online are cached above and used offline. */
    if (/\/assets\/cars\/[A-Za-z0-9_-]+\.glb$/.test(request.url.split("?")[0])) {
      return new Response(new Uint8Array(0), { status: 200, headers: { "content-type": "model/gltf-binary" } });
    }
    return new Response("", { status: 504 });
  }
}

self.addEventListener("message", function (event) {
  const data = event.data || {};
  const port = event.ports && event.ports[0] ? event.ports[0] : null;
  if (data.type === "cache-status") {
    event.waitUntil(sendStatus(port));
  } else if (data.type === "cache-all" || data.type === "warm-lazy") {
    event.waitUntil(cacheAll(port).catch(function (err) {
      reply(port, { type: "cache-error", cache: CACHE, message: String((err && err.message) || err) });
    }));
  }
});

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;
  if (new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(request.mode === "navigate"
    ? networkFirst(event, request)
    : cacheFirst(event, request));
});
