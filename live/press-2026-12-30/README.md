# SLIDE CITY press media — 2026-12-30

Live build **v261** from https://beli7393.github.io/drift-lot-play/
Captured 2026-12-30 with headless Google Chrome (Playwright), GPU rendering on the RX 580.
No game code is changed in this folder. No overlays, no text and no image edits were added.

## Files

| File | Pixels | Shows |
| --- | --- | --- |
| `slide-city-title-1920x1080.png` | 1920x1080 | Title screen: logo, Today card (Daily Run + QUIET KNOCKOUT event), mode rack, Play. |
| `slide-city-garage-1920x1080.png` | 1920x1080 | Garage: WHALE TAIL on the turntable, car rail, credits 12,500, stats and paints. |
| `slide-city-drift-combo-1920x1080.png` | 1920x1080 | Free run, NEON DISTRICT: drift with smoke, Combo 833 ×1.3, 97 km/h, "Near miss". |
| `slide-city-results-1920x1080.png` | 1920x1080 | Results after a full 90 s free run: FINISH, 1st place, 3,173.69, +1,487 cr, new best. |
| `slide-city-daily-card-1920x1080.png` | 1920x1080 | Career screen at the Daily challenge card (DAILY · 2026-12-30) and Weekly event card. |
| `slide-city-career-1920x1080.png` | 1920x1080 | Career ladder: stars 0 / 24, rival record, events 01–04. |
| `slide-city-title-390x844.png` | 780x1688 | Phone title screen (390x844 CSS pixels at 2x): Today card, 8 modes, Play. |
| `slide-city-garage-390x844.png` | 780x1688 | Phone garage: WHALE TAIL preview, paints, blurb. |
| `slide-city-drift-combo-390x844.png` | 780x1688 | Phone free run: drift with smoke, Combo 284 ×1, 122 km/h, "Near miss". |
| `slide-city-results-390x844.png` | 780x1688 | Phone results after a full 90 s free run: 1st place, 2,765.38, +1,446 cr. |
| `slide-city-daily-card-390x844.png` | 780x1688 | Phone Career screen at the Daily challenge card and Weekly event card. |
| `slide-city-career-390x844.png` | 780x1688 | Phone Career ladder: rival record and events 01–04. |
| `slide-city-drift-loop.gif` | 480x270 | 6.0 s loop (60 frames, 10 fps, loops forever), 1.80 MiB. Clean drift: Combo 348 to 438, ×1.1 to ×1.2, 85–96 km/h. |
| `slide-city-hero-1280x720.png` | 1280x720 | Hero render: orange drift coupe with a big wing, sliding on a wet neon city street with smoke. |

## How the screenshots were made

- Real browser: Google Chrome, 1920x1080 at 1x (desktop, keyboard controls) and 390x844 at 2x
  (phone, touch controls). Menus were opened with real clicks. Zero console errors in every run.
- Press save: a copy of the fresh default save with 9 cars owned (WHALE TAIL selected),
  12,500 credits, 18 tracks unlocked, upgrades level 2, and tutorial, guide and hints marked done.
  The save was signed with the game's own save hash (`driftlot-save-check-v5`), so the game loads it as a normal save.
  Career stars stay fresh at 0 / 24.
- Races: a small autopilot drives the car with the game's own keys (`W A S D`, Space, Shift) on desktop and the
  game's real on-screen touch buttons on phone. It steers by the NEON DISTRICT track shape and the read-only
  `window.__driftRq()` telemetry that the game exposes when the URL has `?recoverqa=1`. That flag changes
  nothing on screen and nothing in the play.
- Results: both results shots are the end of a real 90 s Free run with the bot driving.
- GIF: recorded from the live game at 960x540, resized to 480x270, 6.0 s window with no crash, no crash toast
  and a rising combo, then encoded with ffmpeg palettegen/paletteuse (36 colours, bayer dither).
- Hero: Blender 4.0.2, EEVEE on the GPU, a procedural scene (low-poly coupe, wing, smoke puffs, wet road,
  lit towers, kerbs and lamps) in the night-city look of the game. Rendered on 2026-12-30.

## Tools used

- Google Chrome (headless, via Playwright) on the RX 580, guarded by `mize-gpu-run`.
- ffmpeg 6.1.1 and Pillow 13.0.0 for the GIF and size checks.
- Blender 4.0.2 for the hero image.
