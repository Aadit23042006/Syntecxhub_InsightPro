# Syntecxhub_InsightPro

**InsightPro** is a responsive analytics dashboard. It has two parts: a working **Vite frontend** and the original **Figma plugin** that generates the design prototype. Both share the same visual language (palette, cards, KPI / chart / insight layout).

![InsightPro desktop dashboard](docs/screenshots/desktop.png)

## Project Links

| Resource | Link |
| --- | --- |
| GitHub Repository | https://github.com/Aadit23042006/Syntecxhub_InsightPro |
| Figma Design | https://www.figma.com/design/aZ7zqsHPAvAiMgtXSGegK0/InsightPro-%E2%80%93-Business-Analytics-Dashboard?node-id=0-1&t=zIxKsp4eYV9x4fYq-0 |
| Demo Video | https://drive.google.com/file/d/1OxMg7wrxGVWnvHNSh7H-9mte3BX8sKGT/view?usp=sharing |

## Problem Statement

Teams need one place to see revenue, orders, customers and conversion. They also need to slice these by date, region, country, sales channel, order status and customer segment, and drill into details on any device.

## Features

- Sidebar navigation (7 sections). On tablet and mobile it becomes a drawer (backdrop, close button, Escape key, focus return).
- **Six functional filters:** date range (8 presets plus custom range with validation), region, country (searchable), sales channel, order status and customer segment. Filters support multi-select, per-filter clear, Cancel, Reset all, active chips, result count and empty states.
- KPI cards, Revenue performance (Daily / Weekly), Revenue trend, Channel mix, **Quick insights** and **Recent transactions**.
- KPI drill-in detail pages, Reports with CSV export, and Settings (default date range).
- Interactive charts with real daily / weekly aggregation, tooltips from the hovered point, and keyboard and touch support.
- Accessible: landmarks, skip link, focus rings and ARIA. Automated axe-core checks run at all tested viewports.

## Responsive Layout

| Breakpoint | Grid | Behaviour |
| --- | --- | --- |
| Desktop | 12 columns | Sidebar plus 12-column content canvas |
| Tablet | 8 columns | Sidebar collapses to icon rail, 2-column KPI cards |
| Mobile | 4 columns | Drawer navigation, stacked KPI and chart cards |

## Tech Stack & Architecture

Vanilla JavaScript (ES modules), CSS Grid and Vite 8, with no runtime dependencies.

- `src/data` – data model
- `src/filters` – pure filtering logic
- `src/main.js` – views
- `src/charts` – SVG charts

The dataset is **demonstration data** (generated and deterministic; "today" is fixed at 6 Dec 2026).

## Getting Started

```bash
git clone https://github.com/Aadit23042006/Syntecxhub_InsightPro.git
cd Syntecxhub_InsightPro
npm install
npm run dev        # development server
npm run build      # production build -> dist/
npm run preview    # serve dist on :4173
```

## Testing

```bash
npm test                                   # Figma-mock + unit tests (Node >= 20)
pip install playwright && playwright install chromium
npm run build && npm run test:browser      # browser checks, writes reports/TEST_REPORT.md
```

Viewports covered: 1440×900, 1280×800, 1024×768, 768×1024, 430×932, 390×844, 375×812, 360×800.

## Figma Plugin

1. Open Figma Desktop.
2. Go to **Plugins → Development → Import plugin from manifest**.
3. Select `manifest.json`.

See `QA_TEST_PLAN.md` for the test plan and `QA_REPORT.md` for results. The plugin output is a pre-built prototype and is not data-driven.

## Known Limitations

- The dataset is demo data; there is no backend.
- The Figma prototype uses pre-built states, and its tablet and mobile supporting frames are desktop-sized. The functional frontend covers this gap.
- The Figma plugin runtime was not tested (no Figma access); Figma checks ran against a mock only.
- Browser tests run in Chromium only (no Firefox or WebKit). Contrast was verified by axe-core, not manually.
- On touch devices, tooltips rely on tap, which pins the selection.

## Future Improvements

- Real API integration
- URL-persisted filters
- Firefox / WebKit testing and GitHub Actions CI
- Dark mode

## Author

**Aadit** – [GitHub](https://github.com/Aadit23042006)

Built as part of the Syntecxhub internship program.