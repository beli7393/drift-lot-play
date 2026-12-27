# Devlog 7 on itch: POSTED (public)

Text: `docs/launch/devlog-7-2026-12-27.md`

1. Open https://mizeandmagic.itch.io/slide-city and click Edit page, then the Devlog tab, then New post.
2. Title: SLIDE CITY devlog 7: Photo mode frames, simpler shots
3. Lead image: https://beli7393.github.io/drift-lot-play/docs/launch-shots/v168/photo-frame-square-390x844.png
   (Also handy: the cropped square itself, docs/launch-shots/v168/photo-frame-square.png, and the wide frame, docs/launch-shots/v168/photo-frame-wide-390x844.png.)
4. Body: copy everything under "Body:" in the devlog file.
5. Published. Post link: https://mizeandmagic.itch.io/slide-city/devlog/1920784/slide-city-devlog-7-photo-mode-frames-simpler-shots
   Added to `HOSTING.md` next to the devlog 6 link.

All facts in the post come from the shipped builds v167 and v168:

- Photo view chips (v167): `src/photo.js` `PHOTO_VIEWS` and `photoViewPose`, `style.css` `.photo-views`, `tests/v167-photo-views.test.js`.
- Photo frame chips and crop (v168): `src/photo.js` `PHOTO_FRAMES`, `photoFrameRect`, `frameCanvas`; `style.css` `.photo-frames` and `.photo-frame-mask`; `tests/v168-photo-frame.test.js`.
- Screenshots: `docs/launch-shots/v168/photo-frame-square-390x844.png`, `photo-view-chips-390x844.png`, `photo-frame-wide-390x844.png`, `photo-frame-square.png` (headless Chromium, 390x844, local build; the square PNG is the real saved file from the Save PNG button).
- Upload zip: `docs/launch/slide-city-itch-v168-html5.zip` (9,338,210 bytes, sha256 e4fe08f3ebf00abe258c3971a2e8082607ef6c7c421c966c897edb823087bfb1).
