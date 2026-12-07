# QA Report — InsightPro v13 (audit of v12)

## A. Automated tests actually executed (19/19 pass; `npm test`)
Run against a mock Figma API. The same suite fails 10 of 19 tests on the original v12 code (proof the tests detect real defects).
Syntax · manifest · plugin completes · exactly 3 primary frames/sizes/no duplicates · every reaction destination exists · no self-links · no dead ends (all frames can return to desktop) · no partially overlapping hotspots and none blocking another · hotspots within bounds · all 7 nav items on desktop/tablet/mobile drawer · required controls on each dashboard · KPI/transaction/channel data consistent across devices and drill-ins · no stale values · six filter dimensions + 8 date options present · Daily↔Weekly and tooltip wiring · 12/8/4 native grids · tablet rail full height.

## Defects found in v12 and fixed
1. Wiring ran twice → duplicate overlapping hotspots; a large card hotspot sat above the Daily/Weekly toggles and blocked them. Now single pass + z-order sort.
2. Sidebar highlighted **Analytics** on the Overview page; Settings missing; Products→Orders drill-in, Reports→Revenue drill-in (wrong destinations); hotspots offset 8px. Now 7 real sections.
3. Conversion KPI opened the Revenue drill-in. Added Conversion drill-in.
4. Contradictory data ($48,294 vs $52,840; 1,249 vs 1,386; Online/Marketplace vs Direct/Social; fixed "$42,180" previous period). Now from `DATA_MODEL`.
5. Desktop had no Recent Transactions; added (rows + View all).
6. Layout grid overlay used STRETCH with symmetric offset (wrong width); chart/channel split (735/409) did not sit on 12 columns → now 8+4 columns (768/376). Filters button touched frame edge → fixed.
7. Tablet rail ended at 1024px in a 1240px frame.
8. Self-links ("Clear all", Weekly→Weekly, Filtered card) removed; Export now opens an Export Confirmation state.

## B. Implemented, NOT runtime-verified
Plugin execution in real Figma, `setReactionsAsync` playback, mobile vertical scroll, font loading (Inter), native grid rendering.

## C. Manual checks needed (human, in Figma Present mode)
Run plugin without error; click every control (QA_TEST_PLAN.md); scroll mobile frame; check text clipping/overflow visually; confirm Inter available; copy the prototype link.

## D. Known limitations
- Filters/dates are illustrative: selecting an option jumps to a pre-built state; no real selection, combination logic, date arithmetic or invalid-range validation.
- Daily/Weekly toggle switches frames; tooltip is one fixed sample.
- "Reset"/"Clear" return to the same default dashboard (which already shows 2 active filters); no separate unfiltered state.
- Tablet/mobile controls open desktop-sized supporting frames (no tablet/mobile variants of drawer, menus, sections).
- Only 3 viewport sizes exist (1440, 768, 390). 1280×800, 1024×768, 430×932, 375×812, 360×800 are not generated or tested. Text overflow cannot be checked by the mock.
- Desktop shows transactions instead of Quick Insights (tablet/mobile keep Insights).
- No build step exists; none was run. No live web frontend exists.

---
## v14 addendum
Automated: 26 Node tests (Figma mock + unit) and 300 Chromium checks pass; `npm run build` succeeds. Figma desktop frame now keeps Quick insights AND Recent transactions (scrolling frame). Figma tablet/mobile supporting frames are still desktop-sized: resolved in the web frontend, not in Figma. Real Figma runtime: not tested.
