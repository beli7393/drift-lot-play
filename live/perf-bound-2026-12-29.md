# DRIFT LOT v236 — fill-rate vs draw/CPU bound (phone probe)

Date: 2026-12-29
Game version: v236 (no game change in this probe)
Goal: find out whether the phone frame cost is fill-rate bound or draw/CPU bound.

## Test setup

- Tracks: NEON DISTRICT, HARBOR, MIDNIGHT BAY, GREEN HELL.
- Sizes: 360x640 and 390x844.
- Profile: High on a weak phone (`deviceMemory=4`, `hardwareConcurrency=4`), so v236 weak-phone costs apply: 96 shadow map over 28 m, 5-tap bloom.
- Harness: same fixed-drive setup, browser flags and SwiftShader software WebGL as `tools/frame-harness.mjs`. The sweep driver is `tools/frame-bound.mjs`; it runs one race page per track, then measures each condition for 4 seconds after a short settle.
- Render scale: set the renderer pixel ratio directly to 0.5, 0.75, 1.0 and 1.25. No effect level, material, visibility or draw list is changed between scales. Draw calls stay effectively constant per track and size (the small drift is the shadow refresh every 3 frames falling at a different point in each sample).
- “alpha + bloom off”: at scale 1.0, every scene draw with a transparent material (or opacity below 1) is hidden and bloom is disabled. Draw calls drop by about 14, and transparent visible draws drop to 1–3 (objects spawned after the hide sweep remain). Bloom reports disabled.
- These are relative numbers only. The shared VM has no real GPU: WebGL runs on SwiftShader (CPU), and other load on the VM moves frame times a lot. There is one 4-second pass per condition (4–19 frames), so p95 is coarse and absolute milliseconds are not phone milliseconds. Use the direction and ratios, not exact values.

## Numbers

Pixel counts: 360x640 = 57,600 / 129,600 / 230,400 / 360,000 px at 0.5 / 0.75 / 1.0 / 1.25.
390x844 = 82,290 / 184,836 / 329,160 / 513,785 px at 0.5 / 0.75 / 1.0 / 1.25.

Mean frame time in ms, p95 in parentheses. “off” is alpha + bloom off at scale 1.0.

| Track | Size | Draws | 0.5 | 0.75 | 1.0 | 1.25 | off (1.0) |
|---|---|---:|---:|---:|---:|---:|---:|
| NEON DISTRICT | 360x640 | 73.5–75.2 | 214 (483) | 317 (883) | 523 (1000) | 454 (1317) | 527 (2017) |
| NEON DISTRICT | 390x844 | 80.5–81 | 527 (1317) | 435 (983) | 755 (1317) | 1200 (3483) | 602 (1650) |
| HARBOR | 360x640 | 69–70.1 | 219 (783) | 442 (783) | 1171 (1600) | 1123 (2350) | 614 (2333) |
| HARBOR | 390x844 | 72–75 | 548 (1033) | 742 (1450) | 605 (1350) | 1212 (1533) | 967 (1383) |
| MIDNIGHT BAY | 360x640 | 65–69.7 | 225 (500) | 310 (900) | 556 (1333) | 638 (1283) | 581 (1450) |
| MIDNIGHT BAY | 390x844 | 69–73 | 418 (1500) | 382 (883) | 681 (1317) | 839 (1483) | 681 (1333) |
| GREEN HELL | 360x640 | 70–72.7 | 377 (833) | 418 (850) | 781 (1767) | 950 (2533) | 610 (1317) |
| GREEN HELL | 390x844 | 74 | 423 (1083) | 500 (1733) | 558 (1150) | 1008 (1683) | 627 (1583) |

Triangles stay effectively flat across scales for each track and size (for example NEON DISTRICT 360: 45.3–45.7k; GREEN HELL 390: 63.1k). Alpha + bloom off drops draw calls to 52.8–61 and triangles slightly (transparent geometry removed).

## Curve and verdict

Relative to scale 1.0, geometric means over the 8 track/size runs:

| Condition | Mean time vs 1.0 | Range |
|---|---:|---:|
| 0.5 | **0.51x** (about 49% lower) | 0.19–0.91x |
| 0.75 | **0.63x** (about 37% lower) | 0.38–1.23x |
| 1.0 | 1.00x | — |
| 1.25 | **1.30x** (about 30% higher) | 0.87–2.00x |
| alpha + bloom off at 1.0 | **0.94x** (about 6% lower) | 0.52–1.60x |

- Frame time is **not flat** across scales: 0.5 is lower than 1.0 in all 8 track/size runs, and 1.25 is higher than 1.0 in 6 of 8. So the lag is not pure CPU or pure draw-call bound.
- Frame time is **not proportional to pixel count** either: 0.5 → 1.0 is 4x the pixels but only about 2x the frame time (0.51x in reverse). 1.0 → 1.25 is 1.56x the pixels but about 1.30x the frame time. A log-log fit gives a pixel exponent of about **0.53** (median per run 0.46).
- Turning off every transparent scene draw and bloom at 1.0 removes about 14 draw calls and the bloom passes, but the average frame time changes only about −6% (noisy, range −48% to +60% across runs). Bloom and alpha layers are **not the main cost**, though they can matter on a heavy frame such as HARBOR 360.

**Verdict: mixed — fill-rate is the larger single lever, but about half the frame cost is fixed per-frame cost that does not scale with WebGL pixels.** Lowering resolution helps steadily; it cannot remove the floor. That floor is consistent with draw/vertex/setup work, the fixed shadow pass and full-screen HUD/2D/CSS overlays (speedlines, rain glass, edge blur), which do not shrink with the WebGL render scale.

## The one fix I would do next for each case

- **If fill-rate bound (the bigger half in this probe):** lower the weak-phone High render-scale cap from **0.85 to 0.75**. At 0.75 the pixel count is 22% below 0.85 and 44% below 1.0, and the measured frame time is about 37% below 1.0 on the VM. This keeps all effects and draw calls and only reduces resolution on weak phones.
- **If draw/CPU bound (the fixed floor):** cut fixed per-frame work that does not shrink with render scale — the single best next step is to refresh the shadow pass every **5 frames instead of 3** on weak phones, which cuts regular shadow-pass draw calls without changing scene draw calls or look. If that is not enough, the next step is the full-screen 2D/CSS overlay redraws (speedlines, rain glass, edge blur) rather than more bloom cuts.

**Recommended next:** take the fill-rate fix first (0.85 → 0.75 on weak phones), because it gives the largest predictable drop with no effect changes. Then re-run this same probe on a real phone; if the floor remains after 0.75, target the fixed shadow/overlay cost above.

## Proven vs relative

- Proven in code and harness: draw calls and triangles are held constant across the four scales; render width/height and pixel count change exactly with scale; alpha + bloom off disables bloom and removes transparent scene draws; tests stay green; no game, cache or version change.
- Relative VM only: all millisecond values, p95 values and percentages above. The VM is software-rendered and shared, samples are short and single-pass, and order/load drift is visible (for example some 0.75/1.25 points are out of order while the trend holds). Do not read these as real phone FPS numbers or exact pixel exponents; confirm the direction on a real device.
