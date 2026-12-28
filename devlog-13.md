# SLIDE CITY devlog 13: Less to download before the first race

From build v181 to v190, most of the work was about how fast the game starts, not new cars or tracks. The game looks the same in a race, but it loads in smaller pieces.

The title now paints first. It shows the mode cards and the daily card without waiting for the 3D race code. The full game loads after the title appears, or at once when you tap Play. A small loading overlay covers the wait if you tap early.

The race code used to be one large file. Now it is split. One shared three.js engine holds the renderer, road, city scenery and the simple car. Detail pieces load after the first race frame: the high-detail car model, track landmarks, extra scenery, the audio engine and the garage showroom. One copy of three.js is shared by all chunks.

The main core file went from 93.2 KB gzip at v188 to 47.5 KB gzip at v189. The engine went from 204.0 KB gzip to 191.4 KB gzip. Three.js alone is about 128 KB gzip. Total script download before the first race frame is about 291 KB gzip. Save, physics and track rules moved into a separate runtime file that loads with the core.

Measured cold runs use a phone viewport (390x844), Slow 4G (400 kbps, 400 ms round trip), empty cache and no service worker:

- Title is usable after about 2.2 to 2.3 seconds. About 78 KB arrives before that.
- Tap to first race frame is about 3.5 to 5 seconds when tapping after the title settles.
- Tap to first race frame is about 9 to 11.4 seconds when tapping at about 2.4 seconds, while the core and engine are still loading.
- Total bytes to the first race frame are about 465 KB.

Phones on slow connections still wait a few seconds before the first race. The engine and three.js set a floor that smaller chunks cannot remove.

The garage and stats screens now load their own small code when opened. The rest of the screen cleanup is not finished.

The demo is free to play.
