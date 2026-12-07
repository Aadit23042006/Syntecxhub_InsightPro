# Figma Prototype Flow Specification — v13

## Primary dashboards

1. Desktop — `01 • DESKTOP DASHBOARD — DYNAMIC (1440)`
2. Tablet — `02 • TABLET DASHBOARD — DYNAMIC (768)`
3. Mobile — `03 • MOBILE DASHBOARD — DYNAMIC (390)`

Supporting `STATE • ...` frames are prototype states, not additional primary dashboards.

## Control wiring

Transparent clickable hotspots are added over visible controls. Desktop, tablet and mobile navigation items, date controls, filter chips, all four KPI cards, chart/content cards, mobile menu rows, filter fields/options, Apply/Reset, date options, detail back controls and supporting-state navigation receive prototype reactions.

## Destinations

- Date controls open `STATE • Date Range Menu`; selecting a preset returns to the dashboard.
- Filter controls open `STATE • Filters Open`; Apply opens `STATE • Filtered Results`; Reset returns to the default dashboard.
- KPI cards open Revenue, Orders or Customers detail views; Conversion opens the Revenue detail view as a representative drill-in.
- Chart hotspots open `STATE • Chart Tooltip`.
- Weekly opens `STATE • Weekly Chart Selected`; Daily returns to the daily dashboard.
- Mobile menu opens `STATE • Mobile Navigation Open`; close returns to mobile dashboard. Menu rows navigate to representative sections/details.

## Prototype limitations

This is not a live analytics backend. Filter selections and date choices are represented by prebuilt prototype states, not arbitrary calculations or live date arithmetic. The Export action is a navigation demonstration, not a real file export.

## Runtime verification

Run the plugin in Figma and test every hotspot in Present mode. Source syntax validation cannot confirm runtime behaviour, hit-area alignment, or visual rendering. Use `QA_TEST_PLAN.md` to record results.
