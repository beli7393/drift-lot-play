# SLIDE CITY press pack, v181

All files come from the built v181 game. No game code changed for this pack.
All stills are 1280x720 PNG, desktop layout, High quality, with the normal HUD.
The clip is silent and loops.

## Files

| File | Size | Shows |
| --- | --- | --- |
| `01-free-run-drift.png` | 633,930 bytes (0.60 MiB) | Free run on NEON DISTRICT (city, night). Wedge 86 in a handbrake drift at 114 km/h, combo 65, "Slide" tag, and a thick tyre smoke trail on the road. |
| `02-time-attack-wide-slide.png` | 658,274 bytes (0.63 MiB) | Time attack on DUST HIGHWAY (wide desert track). Long slide at 117 km/h, combo 137 with x2 multiplier, clock 2.78 s, and tyre smoke across the wide lane. |
| `03-rush-night-race.png` | 603,290 bytes (0.58 MiB) | Rush mode on NEON DISTRICT at night. 111 km/h on the neon straight, "Gate 1 · 75 m" marker ahead, timer at 13 s, and the city skyline. |
| `04-elimination-duel.png` | 630,417 bytes (0.60 MiB) | Elimination mode on NEON DISTRICT at night. 79 km/h over the start line with the "Gap +12 m" readout, timer 89 s, and the neon city ahead. |
| `05-knockout-pack.png` | 508,850 bytes (0.49 MiB) | Knockout on SUNRISE VALLEY. Eight-car pack ahead of the player off the grid, "Cars 8" and "Place 8th" readouts, 35 km/h. |
| `06-traffic-rush.png` | 647,473 bytes (0.62 MiB) | Traffic rush on NIGHT RING (motorway, night). 90 km/h, traffic cars ahead on the road, "Passes 0" and timer 59 s. |
| `07-start-line.png` | 497,258 bytes (0.47 MiB) | Start line on NEON DISTRICT. Car on the grid line under the gantry, red start lights, big "3" countdown, Free run HUD. |
| `drift-loop.gif` | 7,443,762 bytes (7.10 MiB) | Loop clip: 480x270, 20 fps, 8.0 s, 160 frames. |
| `drift-loop.mp4` | 2,410,492 bytes (2.30 MiB) | Same clip: 720x404 H.264, 20 fps, 8.0 s, no audio, fast start. |

## What the clip shows

The clip is a real drift in Free run on NIGHT RING (motorway) with the Wedge 86.
It starts on the straight out of the start line with combo 0.
The car turns in with the handbrake and holds a slide through the long right-hand curve.
Tyre smoke fills the road while the combo counter climbs from 0 to 1,455 and the multiplier rises to x5.
At the end the car straightens, the clean exit banks +1,717 points (+262 clean bonus), and the combo drops back to 0 on the exit straight.
"Near miss" popups show as it passes track furniture. The clip starts and ends with combo 0 on a straight, so the loop restarts cleanly.

The GIF is the same sequence, scaled to 480x270 with a 112-colour palette to stay under 8 MB. The MP4 is 720x404 (one pixel cropped from the 720x405 capture so the encoder gets an even height).

## How it was captured

- Served the built v181 files from the local workspace with the project static server. No source edits, no capture hook added.
- Used Playwright Chromium headless with SwiftShader (software WebGL) on desktop. Viewport 1280x720 (stills) or 720x405 (clip), device scale factor 1, quality High, keyboard controls, selected car Wedge 86, all tracks unlocked.
- Seeded a local save with tutorial, mode goals, hints, and achievements already marked as seen so no guide card or achievement banner covers the road. Sound off.
- Drove with scripted keyboard input: gas (`w`) held, steering (`a` / `d`) follows a look-ahead point on the track centreline taken from the track sample list, and Shift holds the handbrake drift. The same input script runs every time.
- Paused the game clock and stepped it at 16 ms per frame, so every still and clip frame is deterministic and not tied to real-time frame rate. For stills 02, 03, 04 and 06, the early frames ran at 640x360 for speed and the viewport was set to 1280x720 before the final frames and screenshot. Stills 01, 05 and 07 were captured directly at 1280x720. All final PNGs are true 1280x720 renders.
- `07-start-line.png` was taken during the start countdown while the car stayed still on the grid.
- `01`–`06` were taken when the scene reached the state described in the table above, with no toast or overlay covering the HUD.
- Clip frames were saved as JPEG at q92 and encoded with ffmpeg. The clip captured every third 60 fps simulation frame, which gives 160 frames at 20 fps = 8.0 s. The last frame is held once to make the full 160 frames.

No tests changed. The game code is the same v181 build as the live site.
