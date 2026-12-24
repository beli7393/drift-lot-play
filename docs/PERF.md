# DRIFT LOT phone frame rate notes

## Quiet-window check, 390x844, Low (2026-12-23)

Target: Low quality frame rate at 390x844 on all four bench tracks, with the
MintPanel GPU queue held so no other job uses the GPU.

Method:

- Tool: `node tools/lowend-perf.js --quality low --viewports 390x844`.
- Browser: headless Chromium with ANGLE OpenGL, mobile emulation with touch,
  CPU throttle 4x, driving line on.
- Each row is a 7 s rAF window while scripted touch input drives the real race.
  Frame time is the gap between frames.
- Build: commit f95c580 (ten CC-BY GLB cars, no code change for this check).
- Hold: `POST http://127.0.0.1:8787/api/gpu-queue` with
  `{"action":"hold","minutes":20,"reason":"quiet perf run","requestedBy":"role4"}`
  at 06:55:53 UTC.
- Queue idle: no running job at 06:56:10 UTC. Run started 06:57:04 UTC.
- Resume: `POST http://127.0.0.1:8787/api/gpu-queue` with
  `{"action":"resume","requestedBy":"role4"}` at 06:58:07 UTC.

### Before and after

Before = under GPU queue load (job `driftlot-preview-renders-53` running, 9
queued, load average 5.6 on 4 cores, 05:49 UTC).
After = queue held (06:57 UTC).

| Track | Before FPS | Before p95 ms | After FPS | After p95 ms | 56 fps target |
|---|---:|---:|---:|---:|---|
| daily | 50.5 | 33.4 | 57.7 | 16.8 | pass |
| greenhell | 53.7 | 33.3 | 59.4 | 16.7 | pass |
| midnightbay | 49.9 | 33.4 | 57.6 | 16.8 | pass |
| firegorge | 50.9 | 33.4 | 58.0 | 16.8 | pass |

### After: full rows

| Track | Mean ms | Median ms | p95 ms | p99 ms | Worst ms | FPS | Steady 30 | 50 fps floor | 56 fps target | Mean speed |
|---|---:|---:|---:|---:|---:|---:|---|---|---|---:|
| daily | 17.32 | 16.7 | 16.8 | 33.4 | 33.5 | 57.7 | yes | yes | yes | 156.7 km/h |
| greenhell | 16.83 | 16.7 | 16.7 | 16.8 | 33.4 | 59.4 | yes | yes | yes | 68.4 km/h |
| midnightbay | 17.37 | 16.7 | 16.8 | 33.4 | 33.4 | 57.6 | yes | yes | yes | 80.4 km/h |
| firegorge | 17.24 | 16.7 | 16.8 | 33.4 | 33.4 | 58.0 | yes | yes | yes | 51.6 km/h |

All four tracks clear 56 fps, the 50 fps floor and steady 30 in the quiet
window, with zero page errors. No optimisation was needed and no game code
changed. The under-load numbers above show the size of the GPU queue effect.

Raw runs: `live/qa/v83/perf/before-390.json`, `live/qa/v83/perf/after-390.json`
(local notes, not tracked; `live/` is gitignored).

## Sound samples and audio cost, 390x844, Low (2026-12-24)

Target: add four small CC BY 4.0 vinish.dev samples (engine loop, tyre
screech, crash and menu click) under the generated Web Audio sound, keep total
audio weight under 1.5 MB, and keep the audio update cost under 1 ms per frame.

Method:

- `node tools/sound-check.js --local`: headless Chromium at 390x844 with mobile
  touch emulation and `--mute-audio` (the Web Audio graph still runs and
  updates). It checks the first tap builds one AudioContext, then drives the
  race and reads `window.__driftAudioQa()`.
- Custom Playwright check of the same build: no `assets/sfx` request before the
  first tap; after the first tap four OGG requests return 200 and decode
  (`sampleReady: true`, `sampleFormat: "ogg"`, `sampleError: null`); sample
  load took 93 ms; 0 page errors.
- `node tools/sound-perf.js --minutes 1 --sample 10 --local` could not finish a
  valid A/B on this VM: software SwiftShader gives about 4.5 fps at 390x844, so
  its own 30 fps low-end floor fails before the sound-off run. This is the VM
  software renderer, not a sound result. No 50 fps phone figure was measured
  here.

### Results

| Check | Result |
|---|---:|
| Audio files, total raw | 208,267 bytes (203 KB) |
| Audio files, OGG only (the first choice) | 112,819 bytes (110 KB) |
| Audio files, MP3 fallback only | 95,448 bytes (93 KB) |
| First load raw (index.html + style.css + game-v106.js) | 757,502 bytes (+4,265) |
| First load gzip | 181,449 bytes (+1,343 from 180,104) |
| Core script gzip | 113,122 bytes |
| Audio update cost, sound-check race | 0.0412 ms/frame average, 1.3 ms max |
| Audio update cost, custom race read after sample load | 0.095 ms/frame average, 3.5 ms max over 60 frames |
| AudioContext builds | 1 / 1 |
| Samples fetched before first tap | 0 |
| Samples decoded after first tap | 4 of 4 (OGG, 93 ms) |

Guard: the first tap builds one AudioContext and loads the four samples once.
Frame updates only set loop playback rate and gain. At auto quality step 3 (the
top frame-guard step, used only when frames stay over budget for 1.5 s), the
audio object drops both sample loops and one-shot samples, keeping the cheap
generated engine and tyre sound. The 50 fps target on a real phone was not
measured on this VM.

Raw run: `/tmp/driftlot-sound-perf2/soak-sound-on.json` (failed only on the
VM low-end fps floor, 0 page errors, 1 AudioContext, drift active).
