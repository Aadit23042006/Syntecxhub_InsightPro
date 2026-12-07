# Browser Test Report

Generated 2026-12-07 00:00 UTC · Chromium via Playwright · production build (`vite preview`)

**300 passed / 0 failed / 300 executed**

| Result | Viewport | Test | Expected | Actual |
|---|---|---|---|---|
| PASS | 1440x900 Desktop | Dashboard loads, no console errors | KPIs render, 0 console errors | kpis=4 errors=[] |
| PASS | 1440x900 Desktop | No horizontal overflow | scrollWidth <= viewport | scrollWidth=1440 |
| PASS | 1440x900 Desktop | No element extends outside viewport | all visible elements within 0..width | [] |
| PASS | 1440x900 Desktop | No clipped text | no text element with hidden overflow | [] |
| PASS | 1440x900 Desktop | No overlapping cards | sibling cards do not intersect | [] |
| PASS | 1440x900 Desktop | Charts fit inside their cards | svg within card | 0 |
| PASS | 1440x900 Desktop | Text readable (>=11px) and buttons visible | min font 11px; buttons inside viewport | [] |
| PASS | 1440x900 Desktop | Quick Insights visible | Quick insights card visible with items | 3 |
| PASS | 1440x900 Desktop | Recent transactions kept as separate section | visible with rows | 6 |
| PASS | 1440x900 Desktop | Sidebar visible, hamburger hidden | sidebar shown on desktop | ok |
| PASS | 1440x900 Desktop | 12-column grid on desktop | 12 grid columns | 82px 82px 82px 82px 82px 82px 82px 82px 82px 82px 82px 82px |
| PASS | 1440x900 Desktop | View "overview" has no overflow | no horizontal overflow | 1440 |
| PASS | 1440x900 Desktop | View "analytics" has no overflow | no horizontal overflow | 1440 |
| PASS | 1440x900 Desktop | View "customers" has no overflow | no horizontal overflow | 1440 |
| PASS | 1440x900 Desktop | View "products" has no overflow | no horizontal overflow | 1440 |
| PASS | 1440x900 Desktop | View "transactions" has no overflow | no horizontal overflow | 1440 |
| PASS | 1440x900 Desktop | View "reports" has no overflow | no horizontal overflow | 1440 |
| PASS | 1440x900 Desktop | View "settings" has no overflow | no horizontal overflow | 1440 |
| PASS | 1440x900 Desktop | Filter panel fits viewport; Apply visible | panel within viewport, Apply button visible | {'l': 960, 'r': 1440} |
| PASS | 1440x900 Desktop | Accessibility (axe-core) dashboard | 0 violations | [] |
| PASS | 1440x900 Desktop | Accessibility (axe-core) filter dialog | 0 violations | [] |
| PASS | 1440x900 Desktop | No console errors during run | 0 errors | [] |
| PASS | 1280x800 Laptop | Dashboard loads, no console errors | KPIs render, 0 console errors | kpis=4 errors=[] |
| PASS | 1280x800 Laptop | No horizontal overflow | scrollWidth <= viewport | scrollWidth=1280 |
| PASS | 1280x800 Laptop | No element extends outside viewport | all visible elements within 0..width | [] |
| PASS | 1280x800 Laptop | No clipped text | no text element with hidden overflow | [] |
| PASS | 1280x800 Laptop | No overlapping cards | sibling cards do not intersect | [] |
| PASS | 1280x800 Laptop | Charts fit inside their cards | svg within card | 0 |
| PASS | 1280x800 Laptop | Text readable (>=11px) and buttons visible | min font 11px; buttons inside viewport | [] |
| PASS | 1280x800 Laptop | Quick Insights visible | Quick insights card visible with items | 3 |
| PASS | 1280x800 Laptop | Recent transactions kept as separate section | visible with rows | 6 |
| PASS | 1280x800 Laptop | Sidebar visible, hamburger hidden | sidebar shown on desktop | ok |
| PASS | 1280x800 Laptop | 12-column grid on desktop | 12 grid columns | 68.6562px 68.6562px 68.6562px 68.6562px 68.6562px 68.6562px 68.6562px 68.6562px 68.6562px 68.6562px 68.6562px 68.6562px |
| PASS | 1280x800 Laptop | View "overview" has no overflow | no horizontal overflow | 1280 |
| PASS | 1280x800 Laptop | View "analytics" has no overflow | no horizontal overflow | 1280 |
| PASS | 1280x800 Laptop | View "customers" has no overflow | no horizontal overflow | 1280 |
| PASS | 1280x800 Laptop | View "products" has no overflow | no horizontal overflow | 1280 |
| PASS | 1280x800 Laptop | View "transactions" has no overflow | no horizontal overflow | 1280 |
| PASS | 1280x800 Laptop | View "reports" has no overflow | no horizontal overflow | 1280 |
| PASS | 1280x800 Laptop | View "settings" has no overflow | no horizontal overflow | 1280 |
| PASS | 1280x800 Laptop | Filter panel fits viewport; Apply visible | panel within viewport, Apply button visible | {'l': 800, 'r': 1280} |
| PASS | 1280x800 Laptop | Accessibility (axe-core) dashboard | 0 violations | [] |
| PASS | 1280x800 Laptop | Accessibility (axe-core) filter dialog | 0 violations | [] |
| PASS | 1280x800 Laptop | No console errors during run | 0 errors | [] |
| PASS | 1024x768 Tablet landscape | Dashboard loads, no console errors | KPIs render, 0 console errors | kpis=4 errors=[] |
| PASS | 1024x768 Tablet landscape | No horizontal overflow | scrollWidth <= viewport | scrollWidth=1024 |
| PASS | 1024x768 Tablet landscape | No element extends outside viewport | all visible elements within 0..width | [] |
| PASS | 1024x768 Tablet landscape | No clipped text | no text element with hidden overflow | [] |
| PASS | 1024x768 Tablet landscape | No overlapping cards | sibling cards do not intersect | [] |
| PASS | 1024x768 Tablet landscape | Charts fit inside their cards | svg within card | 0 |
| PASS | 1024x768 Tablet landscape | Text readable (>=11px) and buttons visible | min font 11px; buttons inside viewport | [] |
| PASS | 1024x768 Tablet landscape | Quick Insights visible | Quick insights card visible with items | 3 |
| PASS | 1024x768 Tablet landscape | Recent transactions kept as separate section | visible with rows | 6 |
| PASS | 1024x768 Tablet landscape | 8-column grid | 8 grid columns | 108px 108px 108px 108px 108px 108px 108px 108px |
| PASS | 1024x768 Tablet landscape | Sidebar hidden, hamburger visible | drawer closed | ok |
| PASS | 1024x768 Tablet landscape | Drawer opens inside viewport with backdrop | drawer width<=vw, backdrop visible, focus in drawer | {'l': 0, 'w': 280} |
| PASS | 1024x768 Tablet landscape | Drawer: touch targets >= 44px | nav links height>=44 | 44 |
| PASS | 1024x768 Tablet landscape | Escape closes drawer | drawer closed | ok |
| PASS | 1024x768 Tablet landscape | Backdrop click closes drawer | drawer closed | ok |
| PASS | 1024x768 Tablet landscape | Close button closes drawer | drawer closed | ok |
| PASS | 1024x768 Tablet landscape | Drawer link navigates to mobile/tablet-sized content and closes drawer | Analytics shown, drawer closed, no overflow | Analytics |
| PASS | 1024x768 Tablet landscape | View "overview" has no overflow | no horizontal overflow | 1024 |
| PASS | 1024x768 Tablet landscape | View "analytics" has no overflow | no horizontal overflow | 1024 |
| PASS | 1024x768 Tablet landscape | View "customers" has no overflow | no horizontal overflow | 1024 |
| PASS | 1024x768 Tablet landscape | View "products" has no overflow | no horizontal overflow | 1024 |
| PASS | 1024x768 Tablet landscape | View "transactions" has no overflow | no horizontal overflow | 1024 |
| PASS | 1024x768 Tablet landscape | View "reports" has no overflow | no horizontal overflow | 1024 |
| PASS | 1024x768 Tablet landscape | View "settings" has no overflow | no horizontal overflow | 1024 |
| PASS | 1024x768 Tablet landscape | Filter panel fits viewport; Apply visible | panel within viewport, Apply button visible | {'l': 544, 'r': 1024} |
| PASS | 1024x768 Tablet landscape | Accessibility (axe-core) dashboard | 0 violations | [] |
| PASS | 1024x768 Tablet landscape | Accessibility (axe-core) filter dialog | 0 violations | [] |
| PASS | 1024x768 Tablet landscape | No console errors during run | 0 errors | [] |
| PASS | 768x1024 Tablet portrait | Dashboard loads, no console errors | KPIs render, 0 console errors | kpis=4 errors=[] |
| PASS | 768x1024 Tablet portrait | No horizontal overflow | scrollWidth <= viewport | scrollWidth=768 |
| PASS | 768x1024 Tablet portrait | No element extends outside viewport | all visible elements within 0..width | [] |
| PASS | 768x1024 Tablet portrait | No clipped text | no text element with hidden overflow | [] |
| PASS | 768x1024 Tablet portrait | No overlapping cards | sibling cards do not intersect | [] |
| PASS | 768x1024 Tablet portrait | Charts fit inside their cards | svg within card | 0 |
| PASS | 768x1024 Tablet portrait | Text readable (>=11px) and buttons visible | min font 11px; buttons inside viewport | [] |
| PASS | 768x1024 Tablet portrait | Quick Insights visible | Quick insights card visible with items | 3 |
| PASS | 768x1024 Tablet portrait | Recent transactions kept as separate section | visible with rows | 6 |
| PASS | 768x1024 Tablet portrait | 8-column grid | 8 grid columns | 76px 76px 76px 76px 76px 76px 76px 76px |
| PASS | 768x1024 Tablet portrait | Sidebar hidden, hamburger visible | drawer closed | ok |
| PASS | 768x1024 Tablet portrait | Drawer opens inside viewport with backdrop | drawer width<=vw, backdrop visible, focus in drawer | {'l': 0, 'w': 280} |
| PASS | 768x1024 Tablet portrait | Drawer: touch targets >= 44px | nav links height>=44 | 44 |
| PASS | 768x1024 Tablet portrait | Escape closes drawer | drawer closed | ok |
| PASS | 768x1024 Tablet portrait | Backdrop click closes drawer | drawer closed | ok |
| PASS | 768x1024 Tablet portrait | Close button closes drawer | drawer closed | ok |
| PASS | 768x1024 Tablet portrait | Drawer link navigates to mobile/tablet-sized content and closes drawer | Analytics shown, drawer closed, no overflow | Analytics |
| PASS | 768x1024 Tablet portrait | View "overview" has no overflow | no horizontal overflow | 768 |
| PASS | 768x1024 Tablet portrait | View "analytics" has no overflow | no horizontal overflow | 768 |
| PASS | 768x1024 Tablet portrait | View "customers" has no overflow | no horizontal overflow | 768 |
| PASS | 768x1024 Tablet portrait | View "products" has no overflow | no horizontal overflow | 768 |
| PASS | 768x1024 Tablet portrait | View "transactions" has no overflow | no horizontal overflow | 768 |
| PASS | 768x1024 Tablet portrait | View "reports" has no overflow | no horizontal overflow | 768 |
| PASS | 768x1024 Tablet portrait | View "settings" has no overflow | no horizontal overflow | 768 |
| PASS | 768x1024 Tablet portrait | Filter panel fits viewport; Apply visible | panel within viewport, Apply button visible | {'l': 288, 'r': 768} |
| PASS | 768x1024 Tablet portrait | Accessibility (axe-core) dashboard | 0 violations | [] |
| PASS | 768x1024 Tablet portrait | Accessibility (axe-core) filter dialog | 0 violations | [] |
| PASS | 768x1024 Tablet portrait | No console errors during run | 0 errors | [] |
| PASS | 430x932 Large mobile | Dashboard loads, no console errors | KPIs render, 0 console errors | kpis=4 errors=[] |
| PASS | 430x932 Large mobile | No horizontal overflow | scrollWidth <= viewport | scrollWidth=430 |
| PASS | 430x932 Large mobile | No element extends outside viewport | all visible elements within 0..width | [] |
| PASS | 430x932 Large mobile | No clipped text | no text element with hidden overflow | [] |
| PASS | 430x932 Large mobile | No overlapping cards | sibling cards do not intersect | [] |
| PASS | 430x932 Large mobile | Charts fit inside their cards | svg within card | 0 |
| PASS | 430x932 Large mobile | Text readable (>=11px) and buttons visible | min font 11px; buttons inside viewport | [] |
| PASS | 430x932 Large mobile | Quick Insights visible | Quick insights card visible with items | 3 |
| PASS | 430x932 Large mobile | Recent transactions kept as separate section | visible with rows | 6 |
| PASS | 430x932 Large mobile | 4-column grid | 4 grid columns | 88.5px 88.5px 88.5px 88.5px |
| PASS | 430x932 Large mobile | Sidebar hidden, hamburger visible | drawer closed | ok |
| PASS | 430x932 Large mobile | Drawer opens inside viewport with backdrop | drawer width<=vw, backdrop visible, focus in drawer | {'l': 0, 'w': 280} |
| PASS | 430x932 Large mobile | Drawer: touch targets >= 44px | nav links height>=44 | 44 |
| PASS | 430x932 Large mobile | Escape closes drawer | drawer closed | ok |
| PASS | 430x932 Large mobile | Backdrop click closes drawer | drawer closed | ok |
| PASS | 430x932 Large mobile | Close button closes drawer | drawer closed | ok |
| PASS | 430x932 Large mobile | Drawer link navigates to mobile/tablet-sized content and closes drawer | Analytics shown, drawer closed, no overflow | Analytics |
| PASS | 430x932 Large mobile | View "overview" has no overflow | no horizontal overflow | 430 |
| PASS | 430x932 Large mobile | View "analytics" has no overflow | no horizontal overflow | 430 |
| PASS | 430x932 Large mobile | View "customers" has no overflow | no horizontal overflow | 430 |
| PASS | 430x932 Large mobile | View "products" has no overflow | no horizontal overflow | 430 |
| PASS | 430x932 Large mobile | View "transactions" has no overflow | no horizontal overflow | 430 |
| PASS | 430x932 Large mobile | View "reports" has no overflow | no horizontal overflow | 430 |
| PASS | 430x932 Large mobile | View "settings" has no overflow | no horizontal overflow | 430 |
| PASS | 430x932 Large mobile | Filter panel fits viewport; Apply visible | panel within viewport, Apply button visible | {'l': 0, 'r': 430} |
| PASS | 430x932 Large mobile | Accessibility (axe-core) dashboard | 0 violations | [] |
| PASS | 430x932 Large mobile | Accessibility (axe-core) filter dialog | 0 violations | [] |
| PASS | 430x932 Large mobile | No console errors during run | 0 errors | [] |
| PASS | 390x844 Standard mobile | Dashboard loads, no console errors | KPIs render, 0 console errors | kpis=4 errors=[] |
| PASS | 390x844 Standard mobile | No horizontal overflow | scrollWidth <= viewport | scrollWidth=390 |
| PASS | 390x844 Standard mobile | No element extends outside viewport | all visible elements within 0..width | [] |
| PASS | 390x844 Standard mobile | No clipped text | no text element with hidden overflow | [] |
| PASS | 390x844 Standard mobile | No overlapping cards | sibling cards do not intersect | [] |
| PASS | 390x844 Standard mobile | Charts fit inside their cards | svg within card | 0 |
| PASS | 390x844 Standard mobile | Text readable (>=11px) and buttons visible | min font 11px; buttons inside viewport | [] |
| PASS | 390x844 Standard mobile | Quick Insights visible | Quick insights card visible with items | 3 |
| PASS | 390x844 Standard mobile | Recent transactions kept as separate section | visible with rows | 6 |
| PASS | 390x844 Standard mobile | 4-column grid | 4 grid columns | 78.5px 78.5px 78.5px 78.5px |
| PASS | 390x844 Standard mobile | Sidebar hidden, hamburger visible | drawer closed | ok |
| PASS | 390x844 Standard mobile | Drawer opens inside viewport with backdrop | drawer width<=vw, backdrop visible, focus in drawer | {'l': 0, 'w': 280} |
| PASS | 390x844 Standard mobile | Drawer: touch targets >= 44px | nav links height>=44 | 44 |
| PASS | 390x844 Standard mobile | Escape closes drawer | drawer closed | ok |
| PASS | 390x844 Standard mobile | Backdrop click closes drawer | drawer closed | ok |
| PASS | 390x844 Standard mobile | Close button closes drawer | drawer closed | ok |
| PASS | 390x844 Standard mobile | Drawer link navigates to mobile/tablet-sized content and closes drawer | Analytics shown, drawer closed, no overflow | Analytics |
| PASS | 390x844 Standard mobile | View "overview" has no overflow | no horizontal overflow | 390 |
| PASS | 390x844 Standard mobile | View "analytics" has no overflow | no horizontal overflow | 390 |
| PASS | 390x844 Standard mobile | View "customers" has no overflow | no horizontal overflow | 390 |
| PASS | 390x844 Standard mobile | View "products" has no overflow | no horizontal overflow | 390 |
| PASS | 390x844 Standard mobile | View "transactions" has no overflow | no horizontal overflow | 390 |
| PASS | 390x844 Standard mobile | View "reports" has no overflow | no horizontal overflow | 390 |
| PASS | 390x844 Standard mobile | View "settings" has no overflow | no horizontal overflow | 390 |
| PASS | 390x844 Standard mobile | Filter panel fits viewport; Apply visible | panel within viewport, Apply button visible | {'l': 0, 'r': 390} |
| PASS | 390x844 Standard mobile | Accessibility (axe-core) dashboard | 0 violations | [] |
| PASS | 390x844 Standard mobile | Accessibility (axe-core) filter dialog | 0 violations | [] |
| PASS | 390x844 Standard mobile | No console errors during run | 0 errors | [] |
| PASS | 375x812 Small mobile | Dashboard loads, no console errors | KPIs render, 0 console errors | kpis=4 errors=[] |
| PASS | 375x812 Small mobile | No horizontal overflow | scrollWidth <= viewport | scrollWidth=375 |
| PASS | 375x812 Small mobile | No element extends outside viewport | all visible elements within 0..width | [] |
| PASS | 375x812 Small mobile | No clipped text | no text element with hidden overflow | [] |
| PASS | 375x812 Small mobile | No overlapping cards | sibling cards do not intersect | [] |
| PASS | 375x812 Small mobile | Charts fit inside their cards | svg within card | 0 |
| PASS | 375x812 Small mobile | Text readable (>=11px) and buttons visible | min font 11px; buttons inside viewport | [] |
| PASS | 375x812 Small mobile | Quick Insights visible | Quick insights card visible with items | 3 |
| PASS | 375x812 Small mobile | Recent transactions kept as separate section | visible with rows | 6 |
| PASS | 375x812 Small mobile | 4-column grid | 4 grid columns | 74.75px 74.75px 74.75px 74.75px |
| PASS | 375x812 Small mobile | Sidebar hidden, hamburger visible | drawer closed | ok |
| PASS | 375x812 Small mobile | Drawer opens inside viewport with backdrop | drawer width<=vw, backdrop visible, focus in drawer | {'l': 0, 'w': 280} |
| PASS | 375x812 Small mobile | Drawer: touch targets >= 44px | nav links height>=44 | 44 |
| PASS | 375x812 Small mobile | Escape closes drawer | drawer closed | ok |
| PASS | 375x812 Small mobile | Backdrop click closes drawer | drawer closed | ok |
| PASS | 375x812 Small mobile | Close button closes drawer | drawer closed | ok |
| PASS | 375x812 Small mobile | Drawer link navigates to mobile/tablet-sized content and closes drawer | Analytics shown, drawer closed, no overflow | Analytics |
| PASS | 375x812 Small mobile | View "overview" has no overflow | no horizontal overflow | 375 |
| PASS | 375x812 Small mobile | View "analytics" has no overflow | no horizontal overflow | 375 |
| PASS | 375x812 Small mobile | View "customers" has no overflow | no horizontal overflow | 375 |
| PASS | 375x812 Small mobile | View "products" has no overflow | no horizontal overflow | 375 |
| PASS | 375x812 Small mobile | View "transactions" has no overflow | no horizontal overflow | 375 |
| PASS | 375x812 Small mobile | View "reports" has no overflow | no horizontal overflow | 375 |
| PASS | 375x812 Small mobile | View "settings" has no overflow | no horizontal overflow | 375 |
| PASS | 375x812 Small mobile | Filter panel fits viewport; Apply visible | panel within viewport, Apply button visible | {'l': 0, 'r': 375} |
| PASS | 375x812 Small mobile | Accessibility (axe-core) dashboard | 0 violations | [] |
| PASS | 375x812 Small mobile | Accessibility (axe-core) filter dialog | 0 violations | [] |
| PASS | 375x812 Small mobile | No console errors during run | 0 errors | [] |
| PASS | 360x800 Compact mobile | Dashboard loads, no console errors | KPIs render, 0 console errors | kpis=4 errors=[] |
| PASS | 360x800 Compact mobile | No horizontal overflow | scrollWidth <= viewport | scrollWidth=360 |
| PASS | 360x800 Compact mobile | No element extends outside viewport | all visible elements within 0..width | [] |
| PASS | 360x800 Compact mobile | No clipped text | no text element with hidden overflow | [] |
| PASS | 360x800 Compact mobile | No overlapping cards | sibling cards do not intersect | [] |
| PASS | 360x800 Compact mobile | Charts fit inside their cards | svg within card | 0 |
| PASS | 360x800 Compact mobile | Text readable (>=11px) and buttons visible | min font 11px; buttons inside viewport | [] |
| PASS | 360x800 Compact mobile | Quick Insights visible | Quick insights card visible with items | 3 |
| PASS | 360x800 Compact mobile | Recent transactions kept as separate section | visible with rows | 6 |
| PASS | 360x800 Compact mobile | 4-column grid | 4 grid columns | 71px 71px 71px 71px |
| PASS | 360x800 Compact mobile | Sidebar hidden, hamburger visible | drawer closed | ok |
| PASS | 360x800 Compact mobile | Drawer opens inside viewport with backdrop | drawer width<=vw, backdrop visible, focus in drawer | {'l': 0, 'w': 280} |
| PASS | 360x800 Compact mobile | Drawer: touch targets >= 44px | nav links height>=44 | 44 |
| PASS | 360x800 Compact mobile | Escape closes drawer | drawer closed | ok |
| PASS | 360x800 Compact mobile | Backdrop click closes drawer | drawer closed | ok |
| PASS | 360x800 Compact mobile | Close button closes drawer | drawer closed | ok |
| PASS | 360x800 Compact mobile | Drawer link navigates to mobile/tablet-sized content and closes drawer | Analytics shown, drawer closed, no overflow | Analytics |
| PASS | 360x800 Compact mobile | View "overview" has no overflow | no horizontal overflow | 360 |
| PASS | 360x800 Compact mobile | View "analytics" has no overflow | no horizontal overflow | 360 |
| PASS | 360x800 Compact mobile | View "customers" has no overflow | no horizontal overflow | 360 |
| PASS | 360x800 Compact mobile | View "products" has no overflow | no horizontal overflow | 360 |
| PASS | 360x800 Compact mobile | View "transactions" has no overflow | no horizontal overflow | 360 |
| PASS | 360x800 Compact mobile | View "reports" has no overflow | no horizontal overflow | 360 |
| PASS | 360x800 Compact mobile | View "settings" has no overflow | no horizontal overflow | 360 |
| PASS | 360x800 Compact mobile | Filter panel fits viewport; Apply visible | panel within viewport, Apply button visible | {'l': 0, 'r': 360} |
| PASS | 360x800 Compact mobile | Accessibility (axe-core) dashboard | 0 violations | [] |
| PASS | 360x800 Compact mobile | Accessibility (axe-core) filter dialog | 0 violations | [] |
| PASS | 360x800 Compact mobile | No console errors during run | 0 errors | [] |
| PASS | 1440x900 Desktop | Sidebar navigation → Overview | hash, heading, aria-current update | title=Overview current=⌂
Overview |
| PASS | 1440x900 Desktop | Sidebar navigation → Analytics | hash, heading, aria-current update | title=Analytics current=▦
Analytics |
| PASS | 1440x900 Desktop | Sidebar navigation → Customers | hash, heading, aria-current update | title=Customers current=◉
Customers |
| PASS | 1440x900 Desktop | Sidebar navigation → Products | hash, heading, aria-current update | title=Products current=◇
Products |
| PASS | 1440x900 Desktop | Sidebar navigation → Transactions | hash, heading, aria-current update | title=Transactions current=⇄
Transactions |
| PASS | 1440x900 Desktop | Sidebar navigation → Reports | hash, heading, aria-current update | title=Reports current=▤
Reports |
| PASS | 1440x900 Desktop | Sidebar navigation → Settings | hash, heading, aria-current update | title=Settings current=⚙
Settings |
| PASS | 1440x900 Desktop | Skip link is first Tab stop; focus ring visible | skip link focused with outline | [True, 'solid'] |
| PASS | 1440x900 Desktop | All six filters open and show values | date,region,country,channel,status,segment visible | ['date', 'region', 'country', 'channel', 'status', 'segment'] |
| PASS | 1440x900 Desktop | Select and deselect values with selected counts | (1 selected) then (All) | ('(1 selected)', '(All)') |
| PASS | 1440x900 Desktop | Country search narrows options | 1 visible option for "ind" | 1 |
| PASS | 1440x900 Desktop | Apply updates KPIs, results, chip, badge and chart (chart total = KPI) | all update consistently | n 184->53, kpi $38,179->$10,356, chip=1, badge=1, chartSum=10356 |
| PASS | 1440x900 Desktop | Table rows are all in the filtered selection | recent rows exist | ok |
| PASS | 1440x900 Desktop | Repeated Apply is idempotent | same results | 53 |
| PASS | 1440x900 Desktop | Filters persist when switching views | results unchanged on Analytics | 53 |
| PASS | 1440x900 Desktop | Reset all restores defaults | KPI, count, chips restored | $38,179 184 |
| PASS | 1440x900 Desktop | Invalid date range rejected with message | error shown, panel stays open, data unchanged | Start date cannot be after the end date. |
| PASS | 1440x900 Desktop | Missing dates rejected | error shown | Choose both a start date and an end date. |
| PASS | 1440x900 Desktop | Valid custom range applies | subtitle shows range, fewer rows | Custom date range · Nov 1, 2026 – Nov 7, 2026 |
| PASS | 1440x900 Desktop | Conflicting filters → empty state | 0 results, empty messages | Showing 0 transactions |
| PASS | 1440x900 Desktop | Each of the six filters works independently | each narrows below baseline | {'region': 33, 'country': 43, 'channel': 52, 'status': 15, 'segment': 30, 'date': 44} |
| PASS | 1440x900 Desktop | Filters work together | combined results consistent (chart = KPI) | 48 $11,545 |
| PASS | 1440x900 Desktop | Daily vs Weekly toggle changes real data | 30 daily points, 5 weekly, equal totals, aria-pressed | 30 / 5 totals 38179 38179 |
| PASS | 1440x900 Desktop | Weekly → Daily returns | 30 points | 30 |
| PASS | 1440x900 Desktop | Tooltips show each point's own date/value/comparison | different, accurate text per point | [('Nov 9, 2026', 'Nov 9, 2026\n$1,014 · 6 orders\n↓ 51.7% vs previous day'), ('Nov 16, 2026', 'Nov 16, 2026\n$760 · 4 orders\n↓ 34.8% vs previous day')] |
| PASS | 1440x900 Desktop | Keyboard: arrows move, Enter selects, tooltip + summary | third point = Nov 9, 2026 | ('Nov 9, 2026', True, 'true', 'Selected Nov 9, 2026: $1,014 · 6 orders · ↓ 51.7% vs previous day') |
| PASS | 1440x900 Desktop | Tooltip stays inside chart on last point | not clipped | [True, True, True] |
| PASS | 1440x900 Desktop | Charts respond to filters | bar values change & total = KPI | 6838 $6,838 |
| PASS | 1440x900 Desktop | Single data point renders | 1 bar + tooltip | 1 |
| PASS | 1440x900 Desktop | KPI drill-in opens metric detail | Net revenue details with chart | Net revenue details |
| PASS | 1440x900 Desktop | View all → Transactions | 100 rows shown | 100 |
| PASS | 1440x900 Desktop | Settings default range drives Reset | preset = Last 90 days | Last 90 days · Sep 8, 2026 – Dec 6, 2026 |
| PASS | 1440x900 Desktop | Export CSV downloads filtered rows | rows = result count | rows=184 count=184 |
| PASS | 1440x900 Desktop | No console errors during functional run | 0 errors | [] |
| PASS | 768x1024 Tablet portrait | Skip link is first Tab stop; focus ring visible | skip link focused with outline | [True, 'solid'] |
| PASS | 768x1024 Tablet portrait | All six filters open and show values | date,region,country,channel,status,segment visible | ['date', 'region', 'country', 'channel', 'status', 'segment'] |
| PASS | 768x1024 Tablet portrait | Select and deselect values with selected counts | (1 selected) then (All) | ('(1 selected)', '(All)') |
| PASS | 768x1024 Tablet portrait | Country search narrows options | 1 visible option for "ind" | 1 |
| PASS | 768x1024 Tablet portrait | Apply updates KPIs, results, chip, badge and chart (chart total = KPI) | all update consistently | n 184->53, kpi $38,179->$10,356, chip=1, badge=1, chartSum=10356 |
| PASS | 768x1024 Tablet portrait | Table rows are all in the filtered selection | recent rows exist | ok |
| PASS | 768x1024 Tablet portrait | Repeated Apply is idempotent | same results | 53 |
| PASS | 768x1024 Tablet portrait | Filters persist when switching views | results unchanged on Analytics | 53 |
| PASS | 768x1024 Tablet portrait | Reset all restores defaults | KPI, count, chips restored | $38,179 184 |
| PASS | 768x1024 Tablet portrait | Invalid date range rejected with message | error shown, panel stays open, data unchanged | Start date cannot be after the end date. |
| PASS | 768x1024 Tablet portrait | Missing dates rejected | error shown | Choose both a start date and an end date. |
| PASS | 768x1024 Tablet portrait | Valid custom range applies | subtitle shows range, fewer rows | Custom date range · Nov 1, 2026 – Nov 7, 2026 |
| PASS | 768x1024 Tablet portrait | Conflicting filters → empty state | 0 results, empty messages | Showing 0 transactions |
| PASS | 768x1024 Tablet portrait | Each of the six filters works independently | each narrows below baseline | {'region': 33, 'country': 43, 'channel': 52, 'status': 15, 'segment': 30, 'date': 44} |
| PASS | 768x1024 Tablet portrait | Filters work together | combined results consistent (chart = KPI) | 48 $11,545 |
| PASS | 768x1024 Tablet portrait | Daily vs Weekly toggle changes real data | 30 daily points, 5 weekly, equal totals, aria-pressed | 30 / 5 totals 38179 38179 |
| PASS | 768x1024 Tablet portrait | Weekly → Daily returns | 30 points | 30 |
| PASS | 768x1024 Tablet portrait | Tooltips show each point's own date/value/comparison | different, accurate text per point | [('Nov 9, 2026', 'Nov 9, 2026\n$1,014 · 6 orders\n↓ 51.7% vs previous day'), ('Nov 16, 2026', 'Nov 16, 2026\n$760 · 4 orders\n↓ 34.8% vs previous day')] |
| PASS | 768x1024 Tablet portrait | Keyboard: arrows move, Enter selects, tooltip + summary | third point = Nov 9, 2026 | ('Nov 9, 2026', True, 'true', 'Selected Nov 9, 2026: $1,014 · 6 orders · ↓ 51.7% vs previous day') |
| PASS | 768x1024 Tablet portrait | Tooltip stays inside chart on last point | not clipped | [True, True, True] |
| PASS | 768x1024 Tablet portrait | Charts respond to filters | bar values change & total = KPI | 6838 $6,838 |
| PASS | 768x1024 Tablet portrait | Single data point renders | 1 bar + tooltip | 1 |
| PASS | 768x1024 Tablet portrait | KPI drill-in opens metric detail | Net revenue details with chart | Net revenue details |
| PASS | 768x1024 Tablet portrait | View all → Transactions | 100 rows shown | 100 |
| PASS | 768x1024 Tablet portrait | Settings default range drives Reset | preset = Last 90 days | Last 90 days · Sep 8, 2026 – Dec 6, 2026 |
| PASS | 768x1024 Tablet portrait | Export CSV downloads filtered rows | rows = result count | rows=184 count=184 |
| PASS | 768x1024 Tablet portrait | No console errors during functional run | 0 errors | [] |
| PASS | 390x844 Standard mobile | Skip link is first Tab stop; focus ring visible | skip link focused with outline | [True, 'solid'] |
| PASS | 390x844 Standard mobile | All six filters open and show values | date,region,country,channel,status,segment visible | ['date', 'region', 'country', 'channel', 'status', 'segment'] |
| PASS | 390x844 Standard mobile | Select and deselect values with selected counts | (1 selected) then (All) | ('(1 selected)', '(All)') |
| PASS | 390x844 Standard mobile | Country search narrows options | 1 visible option for "ind" | 1 |
| PASS | 390x844 Standard mobile | Apply updates KPIs, results, chip, badge and chart (chart total = KPI) | all update consistently | n 184->53, kpi $38,179->$10,356, chip=1, badge=1, chartSum=10356 |
| PASS | 390x844 Standard mobile | Table rows are all in the filtered selection | recent rows exist | ok |
| PASS | 390x844 Standard mobile | Repeated Apply is idempotent | same results | 53 |
| PASS | 390x844 Standard mobile | Filters persist when switching views | results unchanged on Analytics | 53 |
| PASS | 390x844 Standard mobile | Reset all restores defaults | KPI, count, chips restored | $38,179 184 |
| PASS | 390x844 Standard mobile | Invalid date range rejected with message | error shown, panel stays open, data unchanged | Start date cannot be after the end date. |
| PASS | 390x844 Standard mobile | Missing dates rejected | error shown | Choose both a start date and an end date. |
| PASS | 390x844 Standard mobile | Valid custom range applies | subtitle shows range, fewer rows | Custom date range · Nov 1, 2026 – Nov 7, 2026 |
| PASS | 390x844 Standard mobile | Conflicting filters → empty state | 0 results, empty messages | Showing 0 transactions |
| PASS | 390x844 Standard mobile | Each of the six filters works independently | each narrows below baseline | {'region': 33, 'country': 43, 'channel': 52, 'status': 15, 'segment': 30, 'date': 44} |
| PASS | 390x844 Standard mobile | Filters work together | combined results consistent (chart = KPI) | 48 $11,545 |
| PASS | 390x844 Standard mobile | Daily vs Weekly toggle changes real data | 30 daily points, 5 weekly, equal totals, aria-pressed | 30 / 5 totals 38179 38179 |
| PASS | 390x844 Standard mobile | Weekly → Daily returns | 30 points | 30 |
| PASS | 390x844 Standard mobile | Tooltips show each point's own date/value/comparison | different, accurate text per point | [('Nov 9, 2026', 'Nov 9, 2026\n$1,014 · 6 orders\n↓ 51.7% vs previous day'), ('Nov 16, 2026', 'Nov 16, 2026\n$760 · 4 orders\n↓ 34.8% vs previous day')] |
| PASS | 390x844 Standard mobile | Keyboard: arrows move, Enter selects, tooltip + summary | third point = Nov 9, 2026 | ('Nov 9, 2026', True, 'true', 'Selected Nov 9, 2026: $1,014 · 6 orders · ↓ 51.7% vs previous day') |
| PASS | 390x844 Standard mobile | Tooltip stays inside chart on last point | not clipped | [True, True, True] |
| PASS | 390x844 Standard mobile | Charts respond to filters | bar values change & total = KPI | 6838 $6,838 |
| PASS | 390x844 Standard mobile | Single data point renders | 1 bar + tooltip | 1 |
| PASS | 390x844 Standard mobile | KPI drill-in opens metric detail | Net revenue details with chart | Net revenue details |
| PASS | 390x844 Standard mobile | View all → Transactions | 100 rows shown | 100 |
| PASS | 390x844 Standard mobile | Settings default range drives Reset | preset = Last 90 days | Last 90 days · Sep 8, 2026 – Dec 6, 2026 |
| PASS | 390x844 Standard mobile | Export CSV downloads filtered rows | rows = result count | rows=184 count=184 |
| PASS | 390x844 Standard mobile | No console errors during functional run | 0 errors | [] |
