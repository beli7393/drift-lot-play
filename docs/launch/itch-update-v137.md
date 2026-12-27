# Itch page check and game upload for v137

Checked the live page on 2026-12-27: https://mizeandmagic.itch.io/slide-city

## Page assets: OK

- Cover: the page image matches the v137 `00-cover.png` byte for byte (sha256 `b6edc406...`).
- Screenshots: all 6 page images match v137 `01-race.png` to `06-upgrades.png` byte for byte and show in order 01 to 06.
- Description: says "about 169 KB compressed". The live v137 first load is 169 KB gzip. Matches.
- Devlog 2: posted.
- The 6 old v122 PNG downloads are gone. The 7 files under Download are the v137 cover and shots.

## Stale: the game on itch is v122

The Run game button loads `https://html-classic.itch.zone/html/21916209/index.html`. That page loads `game-v122.js`, and the file date is 25 Dec 2026 14:44 UTC. So itch players play the old v122 build, not v137.

The itch page copy names v137 features that v122 does not have:

- Auto quality: "the game drops shadows and draw distance by itself" (v126).
- "You can lock the quality in Settings" (`Lock level` button).
- "Tap Play today's daily on the start screen" (button text "Play today's daily").
- "send the challenge a friend link" (the Challenge a friend button).
- Load size 169 KB. v122 was larger.

None of these strings are in the v122 upload.

## Fix: upload the v137 HTML5 zip (about 3 minutes)

Use this file: https://beli7393.github.io/drift-lot-play/docs/launch/slide-city-itch-v137-html5.zip

- Built from the live v137 deploy output: 68 files, 9.3 MB, `index.html` at the zip root.
- Same content as the live GitHub Pages build. `node tools/deploy-assets-check.js` passes on it.
- sha256 `00d18c1c533f702cf6a239660d9566ebef4bc67dd24a96ff62d2f55520a8acc5`.

Steps in the itch edit page:

1. Open https://mizeandmagic.itch.io/slide-city and click Edit page.
2. Go to the game uploads section, where the current HTML file sits.
3. Upload `slide-city-itch-v137-html5.zip`.
4. Set the new upload to play in the browser (the box that makes it the Run game file).
5. Delete the old v122 upload. Keep the 7 image files under Download.
6. Save.

Do not edit the zip. itch adds its own `htmlgame.js` script on upload.

## Check after upload

Open the page, click Run game, and open Settings. The Auto quality line and the Lock level button must show. If they show, the game is v137. The title screen daily card must also show the "Play today's daily" button.
