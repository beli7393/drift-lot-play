# Devlog 8 on itch: POSTED (public)

Text: `docs/launch/devlog-8-2026-12-27.md`

1. Open https://mizeandmagic.itch.io/slide-city and click Edit page, then the Devlog tab, then New post.
2. Title: SLIDE CITY devlog 8: A next goal in Stats and Reset view in the garage
3. Lead image: https://beli7393.github.io/drift-lot-play/docs/launch-shots/v170/garage-reset-button-390x844.png
   (Also handy: the Stats closest achievement line, docs/launch-shots/v170/stats-closest-390x844.png.)
4. Body: copy everything under "Body:" in the devlog file.
5. Published. Post link: https://mizeandmagic.itch.io/slide-city/devlog/1920963/slide-city-devlog-8-a-next-goal-in-stats-and-reset-view-in-the-garage
   Added to `HOSTING.md` next to the devlog 7 link.
   Note: the lead image did not attach on itch, so the post has body text only.

All facts in the post come from the shipped builds v169 and v170:

- Closest achievement line (v169): `src/achieve-ui.js` `closestAchievement`, `style.css` `.rank-ach`, `tests/v169-closest-achievement.test.js`.
- Garage Reset view button (v170): `src/showroom.js`, `src/showroom-spin.js` `showroomSpinMoved`, `index.html` `#garageResetView`, `style.css` `.garage-reset`, `tests/v170-garage-reset.test.js`.
- Screenshots: `docs/launch-shots/v170/garage-default-390x844.png`, `garage-reset-button-390x844.png`, `garage-reset-done-390x844.png`, `stats-closest-390x844.png` (headless Chromium, 390x844, local build).
- Upload zip: `docs/launch/slide-city-itch-v170-html5.zip` (9,338,773 bytes, sha256 92485b955ae6bbf8d9b4c774e53a71ab5ba12d08d91547e9e8c294428460f618).
