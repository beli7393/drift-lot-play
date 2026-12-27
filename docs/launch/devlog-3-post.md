# Post devlog 3 on itch (about 2 minutes)

Text: `docs/launch/devlog-3-2026-12-27.md`

1. Open https://mizeandmagic.itch.io/slide-city and click Edit page, then the Devlog tab, then New post.
2. Title: SLIDE CITY devlog 3: Smoother runs on slow phones
3. Lead image: https://beli7393.github.io/drift-lot-play/docs/launch-shots/v137/01-race.png
4. Body: copy everything under "Body:" in the devlog file.
5. Publish. Then add the post link to `HOSTING.md` next to the devlog 2 link.

All facts in the post come from the shipped v137 build:

- Auto quality: steps down under 58 fps for 0.8 s, a device under 45 fps counts double, steps up after 8 s above 59 fps; four steps, shadows drop on the last step (`src/adaptiveQuality.js`).
- Lock level in Settings (`quality-probe.js`, `src/main.js`).
- Play today's daily (v124) and Challenge a friend (v123).
- v137 cuts frame cost and the core script size (`index.html` What's new in v137, `tests/v136-core-size.test.js`).
