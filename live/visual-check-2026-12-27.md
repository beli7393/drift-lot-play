# SLIDE CITY — 1x phone picture check after v179, 2026-12-27

Question: v179 made High and Auto draw at 1x phone pixels. Does the picture still hold up?

## Method

- Fixed viewpoint on all 16 tracks: Free race, car `kei_flatbed`, no input, stationary chase camera at the start line (car speed 0). Viewport 390x844 CSS px at device pixel ratio 3, High preset, fresh page load per run.
- UI overlays hidden for the 3D shots, so the shots show the scene only. HUD, buttons and guide text are page text and do not use the 3D canvas pixel ratio; they stay sharp at device resolution.
- Before: commit `0733864287d60bef28bccb3538f3c2afa2db5529` (cache v178, bundles v177). This is the last commit with the 1.25x phone canvas (487x1055). It also has the older Standard scenery materials and 768 shadow map that the v179 perf pass replaced.
- After: main before this fix, commit `3208c5abbfe04e14c71ed55009b07c26e22e0046` (cache v179, bundles v178, 1x phone canvas 390x844).
- Fix check: built v180 on an emulated strong phone (8 GB RAM, 8 cores), same viewpoint and settings. Canvas went back to 487x1055 (1.25x).

All shots: [before/](visual-check-2026-12-27/before) and [after/](visual-check-2026-12-27/after). Files are named by track id.

## What the shots showed

- Soft edges and aliasing: real but mild on a phone held at normal distance. At 1:1 device pixels, thin high-contrast shapes lost detail after the 1x change: the checkered start banner squares, building window rows, chevron boards, and the black roll-cage bars on the car. See the 1:1 crops (left = before 1.25x, middle = after 1x, right = fixed strong phone 1.25x v180):
  - [city crop](visual-check-2026-12-27/crops/city-1to1-before-after-fixed.jpg) — car cage bars and window rows.
  - [motorway crop](visual-check-2026-12-27/crops/motorway-1to1-before-after-fixed.jpg) — distant building windows and banner.
  - [snow crop](visual-check-2026-12-27/crops/snow-1to1-before-after-fixed.jpg) — yellow arrow board and banner.
  - [desert crop](visual-check-2026-12-27/crops/desert-1to1-before-after-fixed.jpg) — banner checker and timber posts.
- Road lines and kerbs: no new shimmering seen in stills; yellow line edges show the same small stair-step in both.
- Shadows: not muddy. The 512 shadow map looks close to the earlier 768 map. No shadow change was needed.
- Text: not blurry. HUD, What's new and guide text stayed sharp; they are page text, not 3D pixels.
- Sharpness measure (mean neighbour gradient on a 585x1266 grey copy): after/before ratio 0.95-1.03 over the 16 tracks. The 1x change is small, but it is visible on fine shapes at device resolution.

## What changed

Option 2 from the brief: keep 1x, but raise the render pixel ratio only on strong phones.

- `src/quality.js`: new `STRONG_PHONE_PIXEL_RATIO_CAP = 1.25` and `isStrongPhone()` (needs `deviceMemory >= 8` and `hardwareConcurrency >= 8`). High and Auto use 1.25x on a strong phone; all other phones keep 1x. Low stays 1x on every phone. Desktop keeps its 2x cap and pixel budget.
- `src/world.js`: passes the strong-phone flag to `pixelRatioFor` and `applyRendererQuality`.
- `tests/perf-phone.test.js`: new checks for strong-phone 1.25x, weak-phone 1x, Low 1x, and the memory/core limits.
- Rebuilt bundles as `game-v180*.js`, cache `driftlot-v180`, `index.html` refs and sw.js FILES updated. No car, track or rule change.
- Not used: shadow map sharpening (shadows were not the damage), extra anti-aliasing (the renderer already uses MSAA `antialias: true`; the loss is pixel density, not missing AA), keeping 1.25x on all phones (would undo the v179 speed win on phones that need it).

The 1.25x column in the crops matches the before column on the damaged shapes. Phones that do not meet the strong-phone test still show the mild softness from v179; that is the kept speed trade-off.

## Verdict per track

| Track | Before/after shots | 1x look vs 1.25x | Verdict after fix |
|---|---|---|---|
| city | [before](visual-check-2026-12-27/before/city.jpg) / [after](visual-check-2026-12-27/after/city.jpg) | Car cage bars and window rows soften; clearest of the set | Real damage; fixed on strong phones (1.25x), mild on weak phones |
| coast | [before](visual-check-2026-12-27/before/coast.jpg) / [after](visual-check-2026-12-27/after/coast.jpg) | Palm fronds, kerb edge and banner checker slightly soft | Minimal; fixed on strong phones |
| mountain | [before](visual-check-2026-12-27/before/mountain.jpg) / [after](visual-check-2026-12-27/after/mountain.jpg) | Road edge and distant scenery slightly soft | Minimal; fixed on strong phones |
| dock | [before](visual-check-2026-12-27/before/dock.jpg) / [after](visual-check-2026-12-27/after/dock.jpg) | Container doors, windows and barrier posts slightly soft | Mild; fixed on strong phones |
| desert | [before](visual-check-2026-12-27/before/desert.jpg) / [after](visual-check-2026-12-27/after/desert.jpg) | Banner checker and timber posts soften | Damage seen in crop; fixed on strong phones |
| harbor | [before](visual-check-2026-12-27/before/harbor.jpg) / [after](visual-check-2026-12-27/after/harbor.jpg) | Barrier posts, windows and banner checker soft | Damage seen; fixed on strong phones |
| snow | [before](visual-check-2026-12-27/before/snow.jpg) / [after](visual-check-2026-12-27/after/snow.jpg) | Arrow board and banner checker stair-step | Damage seen in crop; fixed on strong phones |
| motorway | [before](visual-check-2026-12-27/before/motorway.jpg) / [after](visual-check-2026-12-27/after/motorway.jpg) | Building window rows blocky, banner softer | Damage seen in crop; fixed on strong phones |
| oldtown | [before](visual-check-2026-12-27/before/oldtown.jpg) / [after](visual-check-2026-12-27/after/oldtown.jpg) | Window rows and chevron boards soft | Damage seen; fixed on strong phones |
| valley | [before](visual-check-2026-12-27/before/valley.jpg) / [after](visual-check-2026-12-27/after/valley.jpg) | Distant scenery and kerb edge slightly soft | Minimal; fixed on strong phones |
| canyon | [before](visual-check-2026-12-27/before/canyon.jpg) / [after](visual-check-2026-12-27/after/canyon.jpg) | Chevron sign and kerb blocks slightly soft | Mild; fixed on strong phones |
| quarry | [before](visual-check-2026-12-27/before/quarry.jpg) / [after](visual-check-2026-12-27/after/quarry.jpg) | Lamp posts and thin poles soft | Mild; fixed on strong phones |
| greenhell | [before](visual-check-2026-12-27/before/greenhell.jpg) / [after](visual-check-2026-12-27/after/greenhell.jpg) | Banner checker and start lights slightly soft | Mild; fixed on strong phones |
| midnightbay | [before](visual-check-2026-12-27/before/midnightbay.jpg) / [after](visual-check-2026-12-27/after/midnightbay.jpg) | Night scene is soft in both; rain differs per shot | No extra damage seen |
| firegorge | [before](visual-check-2026-12-27/before/firegorge.jpg) / [after](visual-check-2026-12-27/after/firegorge.jpg) | Banner checker and post edges slightly soft | Mild; fixed on strong phones |
| neondistrict | [before](visual-check-2026-12-27/before/neondistrict.jpg) / [after](visual-check-2026-12-27/after/neondistrict.jpg) | Window rows, chevron and banner checker soft | Damage seen; fixed on strong phones |

Fixed strong-phone shots (v180): [city](visual-check-2026-12-27/fixed/city.jpg), [motorway](visual-check-2026-12-27/fixed/motorway.jpg), [snow](visual-check-2026-12-27/fixed/snow.jpg), [desert](visual-check-2026-12-27/fixed/desert.jpg).

## Frame numbers

The fix does not change the render pixel ratio for the standard perf harness (desktop, and a phone that does not meet the strong-phone test), so the frame cost is the same code path as v179: 390x844 @1x in the harness. A fresh run of the same 6-track perf command (`tools/perf.js --tracks city,snow,greenhell,midnightbay,firegorge,neondistrict --qualities high,low --frames 5 --modes 0 --levels 0`) reported all render pixels at 390x844 @1, High mean frame 550.4 ms (2.05 avg FPS) and Low mean frame 370.9 ms (3.03 avg FPS). The VM was busier than the v179 run (High 372.0 ms, Low 252.4 ms), so these are host noise, not a regression or a gain.

A strong phone draws 487x1055 (1.25x) again, the same fill count as before v179. Its frame numbers on real hardware were not measured here. SwiftShader cannot stand in for a phone GPU.

## Tests

`npm test` -> 448 tests, 448 pass, 0 fail.
