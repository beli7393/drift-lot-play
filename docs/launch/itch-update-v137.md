# Itch page update for v137

Checked the live page on 2026-12-27: https://mizeandmagic.itch.io/slide-city

The page is live. It still shows the old v122 look and old numbers:

- The 6 files under Download (01-race.png to 06-upgrades.png, 887 kB to 174 kB) are the old v122 shots. Their byte sizes match `docs/launch-shots/01-race.png` to `06-upgrades.png`.
- The gallery shows the same old uploads. The new v137 cover and shots are not on the page.
- The description says "about 184 KB compressed". The live v137 first load is 169 KB compressed (685 KB raw).
- Only devlog 1 is posted. Devlog 2 is not posted yet.

## What to do (about 10 minutes, itch edit page)

1. Open https://mizeandmagic.itch.io/slide-city and click Edit page.
2. Get the files in one download: https://beli7393.github.io/drift-lot-play/docs/launch/slide-city-itch-v137.zip
   The folder also sits at `docs/launch-shots/v137/` in the repo.
3. Delete the 6 old PNG files from the page uploads, so players cannot download the old shots.
4. Upload the 6 phone shots (01-race.png to 06-upgrades.png, 780x1688) as screenshots. Put 01-race.png first.
5. Upload 00-cover.png (1260x1000) as the cover image. Do not add it as a screenshot.
6. In the description, change "about 184 KB compressed" to "about 169 KB compressed". A ready copy is in the zip as `page-copy.txt`.
7. Post devlog 2. The text is in the zip as `devlog-2.txt` and in `docs/launch/devlog-2-2026-12-26.md`.
   Lead image: https://beli7393.github.io/drift-lot-play/docs/share-card-2026-12-26/card-720x900.png

## Facts in the copy

Checked on the live v137 build, 2026-12-27:

- 10 cars, 16 tracks, 6 modes.
- First load: 701,344 B raw, 172,829 B gzip on the wire (index.html, style.css, game-v137.js).
- The game runs at https://beli7393.github.io/drift-lot-play/
