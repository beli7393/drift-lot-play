# Devlog 9 on itch: POSTED (public)

Text: `docs/launch/devlog-9-2026-12-27.md`

1. Open https://mizeandmagic.itch.io/slide-city and click Edit page, then the Devlog tab, then New post.
2. Title: SLIDE CITY devlog 9: Share your driver card and see your next goal in Stats
3. Lead image: https://beli7393.github.io/drift-lot-play/docs/launch-shots/v172/stats-share-card-390x844.png
   (Also handy: the Next goal tag in the list, docs/launch-shots/v172/stats-next-goal-390x844.png.)
4. Body: copy everything under "Body:" in the devlog file.
5. Published. Post link: https://mizeandmagic.itch.io/slide-city/devlog/1921162/slide-city-devlog-9-share-your-driver-card-and-see-your-next-goal-in-stats
   Added to `HOSTING.md` next to the devlog 8 link.
   Zip v172 uploaded and v170 deleted (Dave, same day).
6. Upload the zip `docs/launch/slide-city-itch-v172-html5.zip` (9,339,274 bytes, sha256 b6feef25042914f009037dd0bf00c671cdfd38164c3d239102d9655091112022), set it as the HTML5 browser-play file, then delete the v170 zip.

All facts in the post come from the shipped builds v171 and v172:

- Share driver card (v171): `src/achieve-ui.js` `shareDriverCard`, `#statsShareCardBtn`, `src/photo.js` `canSharePhoto`, `style.css` `.stats-share + .stats-share`, `tests/v171-driver-card-share.test.js`.
- Next goal tag (v172): `src/achieve-ui.js` row markup `next-goal` / `.ach-next`, `style.css` `.ach-row.next-goal` / `.ach-next`, `tests/v172-next-goal-tag.test.js`.
- Screenshots: `docs/launch-shots/v172/stats-share-card-390x844.png`, `stats-next-goal-390x844.png`, `stats-no-share-390x844.png` (headless Chromium, 390x844, local build; share sheet stubbed in the probe).
- Upload zip: `docs/launch/slide-city-itch-v172-html5.zip` (9,339,274 bytes, sha256 b6feef25042914f009037dd0bf00c671cdfd38164c3d239102d9655091112022).
- Not tested on a real phone.
