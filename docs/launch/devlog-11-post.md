POSTED 27 Dec 2026 by Dave: https://mizeandmagic.itch.io/slide-city/devlog/1921638/slide-city-devlog-11-your-first-race-now-teaches-the-drift
Cover image id 35079137 attached as the lead image. v176 zip uploaded as the browser-play file (upload id 22043559); v175 zip deleted.

# Post devlog 11 on itch (about 2 minutes)

Text: `docs/launch/devlog-11-2026-12-27.md`

1. Open https://mizeandmagic.itch.io/slide-city and click Edit page, then the Devlog tab, then New post.
2. Title: SLIDE CITY devlog 11: Your first race now teaches the drift
3. Cover image: https://beli7393.github.io/drift-lot-play/docs/launch-shots/v176/drift-lesson-hold-390x844.png
   (Also handy: drift-lesson-brake-390x844.png, drift-lesson-steer-390x844.png and drift-lesson-after-390x844.png in the same folder.)
4. Body: copy everything under "Body:" in the devlog file.
5. Publish. Then add the post link to `HOSTING.md` next to the devlog 10 link.
6. Upload the zip `docs/launch/slide-city-itch-v176-html5.zip` (9,343,113 bytes, sha256 477c2f5a9c0d5f153e6f2e1b219b950d726cea9ad738790b7b2f388278c7a51c), set it as the HTML5 browser-play file, then delete the v175 zip.

All facts in the post come from the shipped build v176:

- Drift lesson (v176): `first-race-coach.js` `startDriftCueRuntime`, `driftCueStage`, `driftCueHoldMs`, `driftCueText`, panel `#firstDriftCue`, `tests/v176-drift-cue.test.js`.
- Lesson shows once in the first race of a fresh save, ends at a 0.7 s BRAKE + steer hold at speed (or 20 s), and writes the coach and first-race flags at the end. Tap elsewhere or Escape skips; a tap on a drive button does not.
- Probe on a fresh save, 390x844 headless Chromium, touch controls, first free run on the first track: stages gas, brake, steer, hold and done all showed; prompt faded; HUD showed the drift combo and score; no page errors.
- Screenshots: `docs/launch-shots/v176/`.
- Upload zip: `docs/launch/slide-city-itch-v176-html5.zip` (9,343,113 bytes, sha256 477c2f5a9c0d5f153e6f2e1b219b950d726cea9ad738790b7b2f388278c7a51c).
- Not tested on a real phone.
