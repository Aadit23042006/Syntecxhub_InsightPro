# Project Audit — InsightPro (Syntecxhub Project 1: Dashboard UI)

## Separation of concerns
| Area | Location |
|---|---|
| Existing Figma deliverables (preserved, additive changes only) | `code.js`, `manifest.json`, `PROTOTYPE_FLOW_SPEC.md`, `QA_TEST_PLAN.md`, `DEVELOPER_HANDOFF.md`, `UX_CASE_STUDY.md`, `SAMPLE_DATA.csv` |
| Functional companion frontend (Vite, vanilla JS) | `index.html`, `src/` |
| Shared data | `src/data/model.mjs` (demonstration data) · `src/filters/filters.mjs` (all logic) |
| Automated tests | `tests/plugin.test.js` (Figma mock), `tests/unit.test.js`, `tests/browser/run_browser_tests.py` |
| Reports / docs | `reports/TEST_REPORT.md`, `reports/test-results.json`, `QA_REPORT.md`, `REQUIREMENTS_AUDIT.md`, `docs/screenshots/` |

## Status before this round (from v13)
Figma-only prototype: filters, date range, chart toggle and tooltip were pre-built frames; tablet/mobile targets opened desktop-sized frames; Quick Insights had been replaced by Recent Transactions; 3 viewports; no build.

## Implemented in this round
Real state-driven navigation (hash routes, drawer <1100px), centralized filter state (6 dimensions, draft→Apply/Cancel/Reset, chips, validation), computed KPIs/charts/tables/insights from one model, real Daily/Weekly aggregation, per-point tooltips (hover/focus/touch/click-pin, arrow keys), 12/8/4-column responsive layout, Vite build, 300 browser checks.

## Bugs found by the new tests and fixed
1. Drawer backdrop (z-index 45) covered the drawer (z-index 40): drawer unclickable on tablet/mobile.
2. KPI `aria-label` did not contain visible text (WCAG label-in-name).
3. `role="dialog"` on `<aside>` is invalid ARIA → `<div>`.
4. Page title stole focus on first load, so the skip link was not the first Tab stop.
5. Y-axis rounded $1,250 to "$1.3k".
6. (Figma) Desktop had replaced Quick Insights → restored; Recent Transactions kept as separate full-width section.

## Known limitations
See README "Known limitations".
