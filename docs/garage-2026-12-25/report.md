# Garage layout check, v118 (2026-12-25)

Local v118 build, headless Chromium, measured with Playwright. Screenshots are
in this folder.

| Case | Viewport | Visible chips | Arrows | Pager | Price gap | Page width |
| --- | --- | --- | --- | --- | --- | --- |
| Locked car 7 BLOWER ROD | 390x844 | blower_rod, group_b, rig_18 | 48x96 both | `7 of 10` + `TURNTABLE`, gap 262 px | 6 px, own row | 390 |
| Owned starter | 390x844 | kei_flatbed, wedge_86, tire_wagon | 48x96 both | `1 of 10` + `TURNTABLE`, gap 263 px | 6 px, own row | 390 |
| Car 10 of 10 | 390x844 | group_b, rig_18, prism_zero | 48x96 both | `10 of 10` + `TURNTABLE`, gap 258 px | 6 px, own row | 390 |
| Locked car 7 landscape | 844x390 | 6 chips | 48x84 both | `7 of 10` + `TURNTABLE`, gap 308 px | 4 px, own row | 844 |

The row has 10 chips and scrolls horizontally. No sideways page scroll.
Full raw values: `report.txt`.
