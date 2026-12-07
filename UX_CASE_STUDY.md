# InsightPro — UX Case Study

## Project overview
**Product:** InsightPro — Business Analytics Dashboard  
**Type:** Responsive web dashboard UI  
**Role:** UI/UX design project  
**Tool:** Figma  
**Status:** Design foundation and documentation package; final prototype validation is pending.

## Problem statement
Business users need a clear way to review key performance indicators, compare revenue trends, filter reporting periods and inspect detailed records without navigating through disconnected reports.

## Design goal
Create a responsive dashboard that presents business performance in a scannable hierarchy and provides clear paths from summary metrics to detailed information.

## Intended users
- Small-business owners reviewing business health.
- Operations or sales managers monitoring orders and revenue.
- Analysts exploring trends and transaction records.

These are design assumptions for this concept, not findings from completed user research.

## Core information architecture
1. Overview
2. Analytics
3. Customers
4. Products
5. Transactions
6. Reports

## Main dashboard content
- Total revenue
- Total orders
- New customers
- Conversion rate
- Revenue trend chart
- Sales by channel
- Recent transactions
- Top products

## Key user flows
### Flow 1 — Change reporting period
Overview → Date-range control → Choose 7 / 30 / 90 days or custom range → Updated dashboard state.

### Flow 2 — Filter by channel
Overview → Channel filter → Choose Online store / Marketplace / In-store → Filtered analytics state.

### Flow 3 — Drill into a KPI
Overview → Select Revenue / Orders / Customers KPI → Corresponding detail screen → Back to overview.

## Visual design system
- Typeface: Inter (Regular, Medium, Semi Bold)
- Primary: #3363E8
- Ink: #1A2438
- Muted: #6E7A8F
- Background: #F5F7FA
- Surface: #FFFFFF
- Success: #1A9E6B
- Accent: #855EDC
- Spacing rhythm: 4 / 8 / 12 / 16 / 24 / 32 px
- Card radius: 14 px

## Responsive strategy
- Desktop: 12-column grid, persistent side navigation, multi-column KPI and chart layout.
- Tablet: compact navigation and two-column KPI grouping.
- Mobile: single-column cards, condensed navigation and vertically stacked content.

## Accessibility and usability checks
- Maintain readable text contrast.
- Do not rely on color alone for status.
- Keep labels visible for chart context.
- Use consistent button and filter states.
- Ensure touch targets are comfortable on mobile.
- Check keyboard focus and reading order in the implemented prototype.

## Design decisions to explain in final review
- Why the KPI hierarchy places key metrics above detailed charts.
- How chart labels and legends make comparisons understandable.
- How the 12-column grid supports alignment and responsive reflow.
- How filter and drill-in interactions reduce navigation effort.

## Evidence to add after completion
- [ ] Final Figma desktop screenshot
- [ ] Tablet screenshot
- [ ] Mobile screenshot
- [ ] Prototype flow screenshots
- [ ] Actual Figma prototype link
- [ ] Notes from any usability testing actually conducted
- [ ] Changes made after testing


## FIXED v10 dashboard coverage
The generator creates exactly three primary responsive dashboards: dynamic Desktop, dynamic Tablet and dynamic Mobile. Supporting prototype states are not primary dashboards. Verify all three in Figma before submission.
