# v197 — Save-safe Time Attack ghost (28 Dec 2026)

## What the player sees

- **Time Attack ghost on every track:** after a completed Time Attack lap, the game saves the player's fastest lap as a see-through ghost car. On the next Time Attack run on that track, the ghost starts with the player and follows the saved line. It is semi-transparent (opacity 0.42), uses one small mesh, and never collides with the player or affects physics or scoring.
- **Small local save:** the ghost records the car's position and heading 10 times a second. Each point is 3 compact base36 numbers (x, z, heading). A ghost stops after 60 seconds (601 points). The save keeps at most **16 tracks** and drops the oldest track ghost when a new track goes past the cap.
- **One small results line:** a new fastest Time Attack lap shows **“Ghost saved”**. A slower completed lap shows the gap to the saved ghost, for example **“Ghost: +1.2s”**. The line sits directly under Personal Best, on one compact row with the existing Share ghost and Clear ghost buttons.
- **Settings switch:** Settings → Ghost has an On/Off switch. Off hides the ghost in every run and the choice stays in the save.
- **Fits both sizes:** at 360x640 and 390x844 the ghost result line stays visible without scrolling, all three row items stay on one row, tap targets stay at least 44 px, and there is no horizontal overflow.
- **Look unchanged:** the same ghost car mesh and styling are used. No handling, track or tutorial behavior changed.

## Checks

- `npm test`: **481 pass, 0 fail**. New `tests/v197-ghost.test.js` covers 10 Hz recording, 60-second cap, 3 numbers per point, byte cap, faster/slower replacement, exact “Ghost saved” and “Ghost: +1.2s” lines, 16-track oldest-drop, settings switch, translucent non-colliding playback, and playback cost.
- `bash build.sh`: pass, 45 referenced assets present, 19 new `game-v197*.js` bundles.
- Browser checks (Chromium, local, Low quality):
  - 390x844: ghost visible in race with ghost on; hidden with ghost off; results row “Ghost saved” and “Ghost: +1.2s” visible at y 417–484; no horizontal overflow (`scrollWidth` 390).
  - 360x640: ghost visible in race; results row “Ghost: +1.2s” visible at y 419–475; no horizontal overflow (`scrollWidth` 360).
  - Settings toggle changes Off ↔ On and writes `ghostOn` to the save.
- **Ghost cost:** playback and gap math measured about **0.004 ms per frame** in the Node benchmark (the guard is under 1 ms). Rendering adds one existing low-poly transparent ghost mesh with one draw call. No real phone was tested.
- Screenshots:
  - `live/ghost-v197-result-390x844.png` (Ghost saved)
  - `live/ghost-v197-result-slower-390x844.png` (Ghost: +1.2s)
  - `live/ghost-v197-result-360x640.png` (Ghost: +1.2s)
  - `live/ghost-v197-race-390x844.png` and `live/ghost-v197-race-360x640.png` (ghost in race)
