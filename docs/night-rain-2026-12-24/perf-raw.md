# NEON DISTRICT night rain performance, 390x844

Headless Chromium (Playwright), viewport 390x844 CSS px, dpr 1.5, software WebGL.
Harness: tools/perf.js logic, filtered to NEON DISTRICT, High and Low.

| Quality | Phase | Draw calls | Triangles | Lines | Points | Programs | Render px | JS mean ms | JS max ms |
|---|---|---:|---:|---:|---:|---:|---|---:|---:|
| High | start | 100 | 18,234 | 546 | 204 | 30 | 1.25x 488x1055 | 0.090 | 5.0 |
| High | mid | 113 | 21,034 | 546 | 204 | 33 | 1.25x 488x1055 | 0.090 | 5.0 |
| Low | start | 94 | 14,394 | 0 | 108 | 42 | 1x 390x844 | 0.064 | 5.1 |
| Low | mid | 107 | 16,064 | 0 | 108 | 45 | 1x 390x844 | 0.064 | 5.1 |

JS time is logic only over 600 driving frames, no render. Not a real phone FPS figure.
