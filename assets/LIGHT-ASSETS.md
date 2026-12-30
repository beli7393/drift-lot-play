# Light assets (added 2026-12-29 for v252+)

Two lighter copies of existing first-race assets. **Assets only:** this PR changes no HTML, JS, manifest or `sw.js`, and both originals stay in place.

| New file | Raw bytes | gzip -6 | Wire on itch (est.) | Replaces | Original raw / gzip -6 / wire on itch | Saved on itch wire |
|---|---:|---:|---:|---|---|---:|
| `assets/cars/suzuki-carry-pickup-lite.glb` | 787,616 | 535,494 | 544,113 | `assets/cars/suzuki-carry-pickup.glb` | 946,376 / 669,380 / 680,154 | **136,041** |
| `assets/sky/qwantani_puresky_256.hdr` | 83,790 | 51,804 | 83,990 | `assets/hdri/qwantani_puresky_512.hdr` | 307,861 / 173,889 / 308,161 | **224,171** |

Together: **360,212 B less** on the first load on the itch host. On GitHub Pages the sky is gzipped, so the sky saving there is about 122 KB. Raw and gzip -6 numbers are exact. The new-file wire estimates use the host factor measured on the shipped car (gzip -6 x 1.0161).

## What changed

**`suzuki-carry-pickup-lite.glb`** — first car `kei_flatbed` (Suzuki Carry Pickup)
- Same model: 18,638 triangles, 107 meshes, 9 textures at 512x512, same 3 materials and node names; made from the shipped file, so pose and pivot do not change.
- Geometry: Meshopt re-encode at level high (`EXT_meshopt_compression` + `KHR_mesh_quantization`, the same two extensions the original already uses).
- Textures: re-encoded from JPEG to WebP quality 90: 409,672 -> 353,010 B inside the file. PSNR vs the shipped JPEGs: base colour 42.3-46.9 dB, normal 32.9-59.5 dB, metal-rough 27.6-42.7 dB. PSNR is only a guide; an eye check on a phone is still worthwhile. (A q80 texture copy is smaller still, 406,018 B wire, but softer.)
- Needs `EXT_texture_webp` in the loader. The game's bundled three r160 `GLTFLoader` has it, and `game-v252-glb.js parseGlb` loads this file with no code change.

**`qwantani_puresky_256.hdr`** — sky environment map
- 2x2 box downsample of the shipped HDR: 512x256 -> 256x128 RGBE, same Qwantani Pure Sky and sun, same RGBE `.hdr` format, same Poly Haven CC0 credit.
- The game's own HDRI loader parses it (see checks). Reflections and background are a little softer; car materials and textures do not change.

## The one line for each file (for the game chat)

- **First car:** `kei_flatbed: file: "suzuki-carry-pickup-lite.glb"` in `CAR_GLB_MODELS` (`game-v252-glb.js`) — that is `assets/cars/suzuki-carry-pickup-lite.glb`.
- **Sky:** `var rc = "assets/sky/qwantani_puresky_256.hdr"` in `game-v252-engine.js` (replaces `assets/hdri/qwantani_puresky_512.hdr`).
- **Same release, not in this PR:** add both new paths to `FILES` in `sw.js` and bump `CACHE`.

## Checks run on these exact files (2026-12-29)

Headless Chrome, 4x CPU slowdown, no WebGL (parse only), files served from the PR branch:
- `game-v252-glb.js parseGlb`: lite GLB loads OK — 107 meshes, 18,638 triangles, 9 textures, 787,616 B. Original loads the same counts.
- Stock three r160 `GLTFLoader` + `MeshoptDecoder`: lite GLB loads OK — same 107 meshes, 18,638 triangles, 9 textures.
- `game-v252-engine.js ensureCarHdri()` with the 256 file: status `ready`, 256x128, 83,790 B, parse 28.9 ms, `carHdriTexture()` returns the texture.
