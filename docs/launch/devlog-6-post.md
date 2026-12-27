# Devlog 6 on itch: POSTED (public)

Text: `docs/launch/devlog-6-2026-12-27.md`

1. Open https://mizeandmagic.itch.io/slide-city and click Edit page, then the Devlog tab, then New post.
2. Title: SLIDE CITY devlog 6: Driver card, turn the car, and Undo
3. Lead image: https://beli7393.github.io/drift-lot-play/docs/launch-shots/v166/stats-rank-card-390x844.png
   (Also handy: the card itself, docs/launch-shots/v166/driver-card.png.)
4. Body: copy everything under "Body:" in the devlog file.
5. Published. Post link: https://mizeandmagic.itch.io/slide-city/devlog/1920635/slide-city-devlog-6-driver-card-turn-the-car-and-undo
   Added to `HOSTING.md` next to the devlog 5 link.
   Note: the lead image did not attach on itch, so the post has body text only.

All facts in the post come from the shipped builds v162 to v166:

- Help reference cards (v162): `index.html` `#screen-help`, `style.css` `.help-list`, `tests/v162-help-cards.test.js`.
- Stats Driver rank card (v163): `src/achieve-ui.js`, `src/rank.js`, `tests/v163-driver-rank.test.js`.
- Save driver card PNG (v166): `src/achieve-ui.js` `driverCardModel` and `drawDriverCard`, `tests/v166-driver-card.test.js`.
- Garage drag to turn the car (v164): `src/showroom.js`, `src/showroom-spin.js`, `style.css` `#showroom`, `tests/v164-showroom-spin.test.js`.
- Paint shop Undo (v165): `src/paint-ui.js`, `tests/v165-paint-undo.test.js`.
- Screenshots: `docs/launch-shots/v166/stats-rank-card-390x844.png` and `docs/launch-shots/v166/driver-card.png` (headless Chromium, 390x844, local build).
