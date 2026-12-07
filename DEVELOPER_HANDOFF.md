# Developer Handoff — InsightPro Dashboard (FIXED v10)

## Primary frames

- `01 • DESKTOP DASHBOARD — DYNAMIC (1440)` — 1440 × 1000
- `02 • TABLET DASHBOARD — DYNAMIC (768)` — 768 × 1024
- `03 • MOBILE DASHBOARD — DYNAMIC (390)` — 390 × 844

Only these are primary dashboards. `STATE • ...` frames are supporting interaction destinations; `GUIDE • ...` frames explain the design system and prototype map.

## Responsive layout

### Desktop
- 12-column native layout-grid attempt; 24 px gutter.
- Persistent 220 px sidebar.
- Four KPI cards across the content area.
- Revenue chart and channel mix in a two-column region.
- Transactions and product summaries below.

### Tablet
- 8-column native layout-grid attempt.
- 72 px icon-only navigation rail.
- Two-column KPI arrangement.
- Full-width chart and insight sections.
- Dedicated 768 × 1024 composition, not a scaled desktop frame.

### Mobile
- 4-column native layout-grid attempt.
- 390 × 844 viewport with vertical scrolling.
- Compact header and menu control.
- Vertically stacked KPI cards.
- Revenue chart, quick insights and recent transactions.

## Prototype destinations

- `STATE • Filters Open`
- `STATE • Date Range Menu`
- `STATE • Weekly Chart Selected`
- `STATE • No Results`
- `STATE • Drill-in — Revenue`
- `STATE • Drill-in — Orders`
- `STATE • Drill-in — Customers`
- `STATE • Mobile Navigation Open`

## Sample-data and interaction caveat

All displayed values are illustrative. Figma prototype navigation demonstrates designed states; it is not a live filter engine, backend API, database connection or runtime metric calculation. Replace sample data and implement actual filtering logic in a production application if required.

## Design tokens

| Token | Value |
|---|---|
| Primary | #3363E8 |
| Ink | #1A2438 |
| Muted | #6E7A8F |
| Background | #F5F7FA |
| Surface | #FFFFFF |
| Success | #1A9E6B |
| Accent | #855EDC |
| Font | Inter |
| Radius | 14 px |
| Spacing | 4, 8, 12, 16, 24, 32 px |

## Validation

Run `QA_TEST_PLAN.md` in Figma. Source-level validation is not a substitute for visual inspection, Present-mode testing, scrolling checks or review of the generated layout grids.
