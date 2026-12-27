POSTED 27 Dec 2026 by Dave: https://mizeandmagic.itch.io/slide-city/devlog/1921488/slide-city-devlog-10-a-sharper-kei-truck-a-help-card-for-the-new-tools-and-a-next-goal-shortcut
Cover image id 35075558 attached as the lead image. v175 zip uploaded as the browser-play file; v172 zip deleted.

# Post devlog 10 on itch (about 2 minutes)

Text: `docs/launch/devlog-10-2026-12-27.md`

1. Open https://mizeandmagic.itch.io/slide-city and click Edit page, then the Devlog tab, then New post.
2. Title: SLIDE CITY devlog 10: A sharper kei truck, a Help card for the new tools, and a Next goal shortcut
3. Lead image: https://beli7393.github.io/drift-lot-play/docs/launch-shots/v175/kei-garage-390x844.png
   (Also handy: the side and front shots, docs/launch-shots/v175/kei-side-390x844.png and kei-front-390x844.png; the before shots end in -before-.)
4. Body: copy everything under "Body:" in the devlog file.
5. Publish. Then add the post link to `HOSTING.md` next to the devlog 9 link.
6. Upload the zip `docs/launch/slide-city-itch-v175-html5.zip` (9,341,232 bytes, sha256 c63339781df4d8a080303327b2c7b7473070b0b6c5a71239f82b648e22253d5a), set it as the HTML5 browser-play file, then delete the v172 zip.

All facts in the post come from the shipped builds v173, v174 and v175:

- Next goal jump button (v173): `src/achieve-ui.js` `jumpToNextGoal`, `#achJumpNext`, `style.css` `.ach-jump` / `@keyframes achFlash`, `tests/v173-ach-jump.test.js`.
- Help card (v174): `index.html` help section "Photo mode, garage and Stats", `tests/v174-help-card.test.js`.
- Kei truck trim (v175): `src/car.js` `addKeiGlbKit`, GLB call with shared lamp, rim, chrome, trim and rubber materials, `tests/v175-kei-glb-kit.test.js`.
- Screenshots: `docs/launch-shots/v175/` (headless Chromium, 390x844, local build, photo mode views on Neon District free run).
- Upload zip: `docs/launch/slide-city-itch-v175-html5.zip` (9,341,232 bytes, sha256 c63339781df4d8a080303327b2c7b7473070b0b6c5a71239f82b648e22253d5a).
- Not tested on a real phone.
