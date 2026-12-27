# Post devlog 4 on itch (about 2 minutes)

Text: `docs/launch/devlog-4-2026-12-27.md`

1. Open https://mizeandmagic.itch.io/slide-city and click Edit page, then the Devlog tab, then New post.
2. Title: SLIDE CITY devlog 4: A clearer first minute, a fresh guide, and RAINLINE
3. Lead image: https://beli7393.github.io/drift-lot-play/docs/launch-shots/v141/intro-390x844.png
4. Body: copy everything under "Body:" in the devlog file.
5. Publish. Then add the post link to `HOSTING.md` next to the devlog 3 link.

All facts in the post come from the shipped builds v139 to v142:

- RAINLINE rename (v139): `src/tracks.js`, `src/tracksExtra.js`, `src/tracksCore.js`.
- In-game guide rewritten to match the game (v140): `guide/index.html`, "Numbers match game code at build v141" line in the guide.
- New-player intro headed SLIDE CITY, Boost row in How to drive, opening race card shows run time and rival (v141): `first-race-coach.js`, `src/main.js` opening toast.
- Daily card shows the points target for Free run and Rush dailies; Time attack keeps the lap time (v142): `src/career.js` `dailyCardData`, test in `tests/v114-daily-challenge.test.js`.
- Intro screenshots: `docs/launch-shots/v141/intro-390x844.png` and `docs/launch-shots/v141/intro-how-to-drive-390x844.png` (fresh save, 390x844, headless Chromium).
