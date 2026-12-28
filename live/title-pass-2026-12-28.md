# v196 — Title screen pass (28 Dec 2026)

## What changed

- **One strong background:** the existing `assets/ui3/hero-apex-tall.webp` (28 KB) / `hero-apex.webp` (51 KB) car art is now a full-bleed backdrop on the title screen, with a dark gradient overlay so the text stays easy to read. No new downloads or image files were added; new asset weight is **0 KB**.
- **Bolder title:** bigger two-line SLIDE CITY with a cream face, dark outline, pink drop shadow and a yellow block behind CITY.
- **Calm motion layer:** the hero image drifts slowly, a soft cyan glow moves behind the content, and a faint diagonal sheen passes across the screen. All animations use transform only. They stop with Reduce Motion (`prefers-reduced-motion` and the in-game setting).
- **Two main choices:** Daily Run is now a large cyan button with the yellow **Today only** tag; Play is the large yellow button. The old "Play today's daily" button is a quieter dark secondary button. The Daily challenge card and Challenge a friend stay in place but have less visual weight.
- **360x640 fit:** on short portrait phones the title, mode rack and Daily challenge card compact so both Daily Run and Play show in the first view with no horizontal overflow. All buttons are still present.
- **Contrast:** kicker and Choose your race labels were darkened/brightened to pass AA; Rank badge uses dark text on pink (6.24:1); key text pairs are 8:1 or higher.
- **Tap targets:** all visible title buttons are at least 44 px tall.
- **Low quality performance:** the old 2D canvas title backdrop is no longer drawn (the CSS hero replaces it). `title-boot.js` and `main.js` skip the old canvas draw. Measured on the title screen with `quality: "low"`: **60.0 fps**, average frame 16.67 ms, p95 16.8 ms.

## Checks

- `npm test`: 476 pass, 0 fail. New `tests/v196-title-pass.test.js` covers the kept buttons, Today only tag, existing hero assets under 200 KB, transform-only motion, reduced-motion stops, strong Daily Run and Play styles, and 360 px compaction.
- `bash build.sh`: pass, 45 referenced assets present.
- Browser checks with Chromium (local, `?loadtest=1`, service worker blocked):
  - 390x844: no horizontal overflow (`scrollWidth` 390 = viewport 390); Daily Run 58 px tall, Play 60 px tall and fully visible; tap targets minimum 44 px.
  - 360x640: no horizontal overflow (`scrollWidth` 360 = viewport 360); Daily Run 54 px tall, Play 56 px tall and fully visible at the bottom of the first view; tap targets minimum 44 px.
  - Contrast audit on visible title text: key text pairs pass 4.5:1; remaining automated flags are dark-on-gradient buttons whose gradient backgrounds the script does not read.
- Screenshots saved under `live/`:
  - `live/title-v196-390x844.png`
  - `live/title-v196-360x640.png`
