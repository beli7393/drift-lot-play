# Devlog 5 on itch: POSTED (public)

Text: `docs/launch/devlog-5-2026-12-27.md`

1. Open https://mizeandmagic.itch.io/slide-city and click Edit page, then the Devlog tab, then New post.
2. Title: SLIDE CITY devlog 5: Photo mode grows, a sharper garage and a rival ladder
3. Lead image: https://beli7393.github.io/drift-lot-play/docs/launch-shots/v161/photo-noir-390x844.png
4. Body: copy everything under "Body:" in the devlog file.
5. Published. Post link: https://mizeandmagic.itch.io/slide-city/devlog/1920345/slide-city-devlog-5-photo-mode-grows-a-sharper-garage-and-a-rival-ladder
   Added to `HOSTING.md` next to the devlog 4 link.
   Note: the lead image did not attach on itch, so the post has body text only.

All facts in the post come from the shipped builds v151 to v161:

- Photo mode zoom (v154), filters, baked PNG and Reset view (v160), Share button (v161): `src/photo.js`, `style.css`, `index.html` `#photoUI`, tests `tests/v154-photo-zoom.test.js`, `tests/v160-photo-filters.test.js`, `tests/v161-photo-share.test.js`.
- Garage car compare (v159): `src/garage-ui.js` `statDeltaText`; quick paint two-tap (v158): `src/garage-ui.js` `onQuickPaint`.
- Paint shop Random look and Factory look (v155, v156): `src/paint-ui.js`; Chrome and Copper rims (v153): `src/paint.js`.
- Stats rival ladder and Lifetime cells (v157), achievement progress bars (v152): `src/achieve-ui.js`, `src/achievements.js`, `src/ladderCore.js`.
- Screenshots: `docs/launch-shots/v161/photo-noir-390x844.png` and `docs/launch-shots/v161/photo-share-390x844.png` (headless Chromium, 390x844, local build).
