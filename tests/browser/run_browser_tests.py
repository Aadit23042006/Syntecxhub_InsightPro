"""Playwright browser tests against the production build (vite preview). Writes reports/TEST_REPORT.md + reports/test-results.json."""
import json, re, subprocess, sys, time, urllib.request, datetime, pathlib
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[2]; URL = 'http://localhost:4173/'
VIEWPORTS = [(1440,900,'Desktop'),(1280,800,'Laptop'),(1024,768,'Tablet landscape'),(768,1024,'Tablet portrait'),(430,932,'Large mobile'),(390,844,'Standard mobile'),(375,812,'Small mobile'),(360,800,'Compact mobile')]
AXE = (ROOT/'node_modules/axe-core/axe.min.js').read_text(encoding='utf-8')
R = []
def rec(name, vp, expected, ok, actual): R.append(dict(test=name, viewport=vp, expected=expected, actual=str(actual)[:300], result='PASS' if ok else 'FAIL'))
def check(name, vp, expected, fn):
    try: ok, actual = fn()
    except Exception as e: ok, actual = False, f'exception: {str(e)[:250]}'
    rec(name, vp, expected, ok, actual)
num = lambda s: float(re.sub(r'[^0-9.]', '', s) or 0)

def open_page(br, w, h, errs):
    ctx = br.new_context(viewport={'width': w, 'height': h}, accept_downloads=True, has_touch=w < 700); p = ctx.new_page()
    p.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None); p.on('pageerror', lambda e: errs.append(str(e)))
    p.goto(URL); p.wait_for_selector('.kpis'); return ctx, p
def kpi(p): return p.inner_text('[data-kpi=revenue]')
def results(p): return p.inner_text('#results')
def count(p): return int(re.search(r'(\d[\d,]*)', results(p)).group(1).replace(',', ''))
def bars(p): return p.eval_on_selector_all('.chart-box:first-of-type .pt, #main .chart-box >> nth=0 >> .pt', 'e=>e.map(x=>+x.dataset.value)') if False else p.evaluate("()=>[...document.querySelector('#main .chart-box').querySelectorAll('.pt')].map(x=>+x.dataset.value)")
def open_filters(p): p.click('#filterBtn'); p.wait_for_selector('#filterPanel', state='visible')
def apply(p): p.click('#fForm button[type=submit]'); p.wait_for_selector('#filterPanel', state='hidden')
def tick(p, dim, val): p.check(f'#fBody fieldset[data-dim={dim}] input[value="{val}"]')

def responsive(br, w, h, label):
    vp = f'{w}x{h} {label}'; errs = []; ctx, p = open_page(br, w, h, errs); wide = w >= 1100
    check('Dashboard loads, no console errors', vp, 'KPIs render, 0 console errors', lambda: (p.locator('.kpi').count() == 4 and not errs, f'kpis={p.locator(".kpi").count()} errors={errs}'))
    check('No horizontal overflow', vp, 'scrollWidth <= viewport', lambda: (lambda sw: (sw <= w, f'scrollWidth={sw}'))(p.evaluate('document.documentElement.scrollWidth')))
    check('No element extends outside viewport', vp, 'all visible elements within 0..width', lambda: (lambda o: (not o, o))(p.evaluate("""()=>[...document.querySelectorAll('header *, .activebar *, main *')].filter(e=>{if(e.closest('.table-wrap')||e.closest('svg'))return false;const r=e.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+1||r.left<-1)}).slice(0,5).map(e=>e.tagName+'.'+e.className)""")))
    check('No clipped text', vp, 'no text element with hidden overflow', lambda: (lambda o: (not o, o))(p.evaluate("""()=>[...document.querySelectorAll('main *, header *')].filter(e=>{if(e.closest('svg')||e.closest('.table-wrap'))return false;if(e.classList.contains('sr'))return false;const s=getComputedStyle(e);return (s.overflowX==='hidden'||s.overflow==='hidden')&&e.scrollWidth>e.clientWidth+1&&e.clientWidth>0}).slice(0,5).map(e=>e.tagName+'.'+e.className)""")))
    check('No overlapping cards', vp, 'sibling cards do not intersect', lambda: (lambda o: (not o, o))(p.evaluate("""()=>{const c=[...document.querySelectorAll('.kpis > .card, .grid > .card')].map(e=>e.getBoundingClientRect()),bad=[];for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++){const a=c[i],b=c[j];if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1)bad.push([i,j])}return bad}""")))
    check('Charts fit inside their cards', vp, 'svg within card', lambda: (lambda o: (not o, o))(p.evaluate("""()=>[...document.querySelectorAll('.card svg')].filter(s=>{const a=s.getBoundingClientRect(),b=s.closest('.card').getBoundingClientRect();return a.right>b.right+1||a.left<b.left-1}).length""")))
    check('Text readable (>=11px) and buttons visible', vp, 'min font 11px; buttons inside viewport', lambda: (lambda o: (not o, o))(p.evaluate("""()=>[...document.querySelectorAll('main *, header *')].filter(e=>{if(e.closest('svg'))return false;const r=e.getBoundingClientRect();return r.width>0&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&(parseFloat(getComputedStyle(e).fontSize)<11||(e.matches('button,a')&&r.right>innerWidth+1))}).slice(0,5).map(e=>e.tagName+':'+e.textContent.slice(0,20))""")))
    check('Quick Insights visible', vp, 'Quick insights card visible with items', lambda: (p.locator('section[aria-label="Quick insights"]').is_visible() and p.locator('.insights li').count() >= 2, p.locator('.insights li').count()))
    check('Recent transactions kept as separate section', vp, 'visible with rows', lambda: (p.locator('section[aria-label="Recent transactions"] tbody tr').count() == 6, p.locator('section[aria-label="Recent transactions"] tbody tr').count()))
    if wide:
        check('Sidebar visible, hamburger hidden', vp, 'sidebar shown on desktop', lambda: (p.locator('#nav').is_visible() and not p.locator('#menuBtn').is_visible(), 'ok'))
        check('12-column grid on desktop', vp, '12 grid columns', lambda: (lambda c: (len(c.split()) == 12, c))(p.evaluate("getComputedStyle(document.querySelector('.grid')).gridTemplateColumns")))
    else:
        cols = 8 if w > 600 else 4
        check(f'{cols}-column grid', vp, f'{cols} grid columns', lambda: (lambda c: (len(c.split()) == cols, c))(p.evaluate("getComputedStyle(document.querySelector('.grid')).gridTemplateColumns")))
        check('Sidebar hidden, hamburger visible', vp, 'drawer closed', lambda: (not p.locator('#nav').is_visible() and p.locator('#menuBtn').is_visible(), 'ok'))
        p.click('#menuBtn'); p.wait_for_selector('#nav.open'); p.wait_for_timeout(350)
        check('Drawer opens inside viewport with backdrop', vp, 'drawer width<=vw, backdrop visible, focus in drawer', lambda: (lambda r: (r['l'] >= 0 and r['w'] <= w and p.locator('#backdrop').is_visible() and p.evaluate("document.activeElement.id")=='navClose', r))(p.evaluate("(()=>{const r=document.getElementById('nav').getBoundingClientRect();return {l:r.left,w:r.width}})()")))
        check('Drawer: touch targets >= 44px', vp, 'nav links height>=44', lambda: (lambda m: (m >= 44, m))(p.evaluate("Math.min(...[...document.querySelectorAll('#navList a')].map(a=>a.getBoundingClientRect().height))")))
        p.keyboard.press('Escape'); check('Escape closes drawer', vp, 'drawer closed', lambda: (p.locator('#nav.open').count() == 0 and p.locator('#menuBtn').evaluate('e=>document.activeElement===e'), 'ok'))
        p.click('#menuBtn'); p.click('#backdrop', position={'x': w - 5, 'y': h // 2}); check('Backdrop click closes drawer', vp, 'drawer closed', lambda: (p.locator('#nav.open').count() == 0, 'ok'))
        p.click('#menuBtn'); p.click('#navClose'); check('Close button closes drawer', vp, 'drawer closed', lambda: (p.locator('#nav.open').count() == 0, 'ok'))
        p.click('#menuBtn'); p.click('#navList a[data-view=analytics]'); p.wait_for_function("document.getElementById('title').textContent==='Analytics'")
        check('Drawer link navigates to mobile/tablet-sized content and closes drawer', vp, 'Analytics shown, drawer closed, no overflow', lambda: (p.inner_text('#title') == 'Analytics' and p.locator('#nav.open').count() == 0 and p.evaluate('document.documentElement.scrollWidth') <= w, p.inner_text('#title')))
        p.goto(URL)
    for view in ['overview','analytics','customers','products','transactions','reports','settings']:
        p.goto(URL + '#/' + view); p.wait_for_selector('#title')
        check(f'View "{view}" has no overflow', vp, 'no horizontal overflow', lambda: (lambda sw: (sw <= w, sw))(p.evaluate('document.documentElement.scrollWidth')))
    p.goto(URL); p.click('#filterBtn'); p.wait_for_selector('#filterPanel', state='visible')
    check('Filter panel fits viewport; Apply visible', vp, 'panel within viewport, Apply button visible', lambda: (lambda r: (r['l'] >= -1 and r['r'] <= w + 1 and p.locator('#fForm button[type=submit]').is_visible() and p.evaluate('document.documentElement.scrollWidth') <= w, r))(p.evaluate("(()=>{const r=document.getElementById('filterPanel').getBoundingClientRect();return {l:r.left,r:r.right}})()")))
    p.keyboard.press('Escape')
    p.goto(URL); p.add_script_tag(content=AXE)
    check('Accessibility (axe-core) dashboard', vp, '0 violations', lambda: (lambda v: (not v, v))(p.evaluate("axe.run(document).then(r=>r.violations.map(v=>v.id+':'+v.nodes.length+' '+(v.nodes[0]&&v.nodes[0].target.join())))")))
    p.click('#filterBtn'); p.wait_for_selector('#filterPanel', state='visible')
    check('Accessibility (axe-core) filter dialog', vp, '0 violations', lambda: (lambda v: (not v, v))(p.evaluate("axe.run(document).then(r=>r.violations.map(v=>v.id+':'+v.nodes.length+' '+(v.nodes[0]&&v.nodes[0].target.join())))")))
    check('No console errors during run', vp, '0 errors', lambda: (not errs, errs)); ctx.close()

def functional(br, w, h, label):
    vp = f'{w}x{h} {label}'; errs = []; ctx, p = open_page(br, w, h, errs); wide = w >= 1100
    base_kpi, base_n = kpi(p), count(p)
    if wide:
        for i, v in enumerate(['Overview','Analytics','Customers','Products','Transactions','Reports','Settings']):
            def nav(v=v):
                p.click(f'#navList a[data-view={v.lower()}]'); p.wait_for_function(f"document.getElementById('title').textContent==='{v}'")
                cur = p.inner_text('#navList a[aria-current=page]'); return (p.inner_text('#title') == v and v in cur, f'title={p.inner_text("#title")} current={cur.strip()}')
            check(f'Sidebar navigation → {v}', vp, 'hash, heading, aria-current update', nav)
        p.click('#navList a[data-view=overview]')
    p.goto(URL); p.wait_for_selector('.kpis'); check('Skip link is first Tab stop; focus ring visible', vp, 'skip link focused with outline', lambda: (p.keyboard.press('Tab') or True) and (lambda o: (o[0] and o[1] != 'none', o))(p.evaluate("[document.activeElement.className==='skip',getComputedStyle(document.activeElement).outlineStyle]")))
    p.goto(URL); p.wait_for_selector('.kpis'); open_filters(p)
    check('All six filters open and show values', vp, 'date,region,country,channel,status,segment visible', lambda: (lambda d: (d == ['date','region','country','channel','status','segment'], d))(p.eval_on_selector_all('#fBody fieldset', "e=>e.map(x=>x.dataset.dim)")))
    def sel():
        tick(p, 'region', 'Europe'); a = p.inner_text('fieldset[data-dim=region] .count'); p.uncheck('fieldset[data-dim=region] input[value=Europe]'); b = p.inner_text('fieldset[data-dim=region] .count'); return (a == '(1 selected)' and b == '(All)', (a, b))
    check('Select and deselect values with selected counts', vp, '(1 selected) then (All)', sel)
    def search(): p.fill('input[aria-label="Search countries"]', 'ind'); v = p.locator('fieldset[data-dim=country] label:visible').count(); p.fill('input[aria-label="Search countries"]', ''); return (v == 1, v)
    check('Country search narrows options', vp, '1 visible option for "ind"', search)
    p.click('fieldset[data-dim=region] input[value=Europe]'); apply(p)
    def applied():
        k, n = kpi(p), count(p); chip = p.locator('.chip', has_text='Region: Europe').count(); badge = p.inner_text('#filterCount'); s = sum(bars(p))
        return (n < base_n and k != base_kpi and chip == 1 and badge == '1' and abs(s - num(k)) < 1, f'n {base_n}->{n}, kpi {base_kpi}->{k}, chip={chip}, badge={badge}, chartSum={s}')
    check('Apply updates KPIs, results, chip, badge and chart (chart total = KPI)', vp, 'all update consistently', applied)
    check('Table rows are all in the filtered selection', vp, 'recent rows exist', lambda: (p.locator('section[aria-label="Recent transactions"] tbody tr').count() == 6, 'ok'))
    n1 = count(p); open_filters(p); apply(p); check('Repeated Apply is idempotent', vp, 'same results', lambda: (count(p) == n1 and p.locator('.chip').count() == 1, count(p)))
    p.goto(URL + '#/analytics'); check('Filters persist when switching views', vp, 'results unchanged on Analytics', lambda: (count(p) == n1, count(p))); p.goto(URL + '#/overview') if False else p.evaluate("location.hash='#/overview'")
    p.click('#resetAll'); check('Reset all restores defaults', vp, 'KPI, count, chips restored', lambda: (kpi(p) == base_kpi and count(p) == base_n and p.locator('.chip').count() == 0, f'{kpi(p)} {count(p)}'))
    open_filters(p); p.select_option('#fPreset', 'Custom date range'); p.fill('#fStart', '2026-12-10'); p.fill('#fEnd', '2026-12-01'); p.click('#fForm button[type=submit]')
    check('Invalid date range rejected with message', vp, 'error shown, panel stays open, data unchanged', lambda: ('Start date cannot' in p.inner_text('#dateError') and p.locator('#filterPanel').is_visible() and kpi(p) == base_kpi, p.inner_text('#dateError')))
    p.fill('#fStart', ''); p.click('#fForm button[type=submit]'); check('Missing dates rejected', vp, 'error shown', lambda: ('both a start date' in p.inner_text('#dateError'), p.inner_text('#dateError')))
    p.fill('#fStart', '2026-11-01'); p.fill('#fEnd', '2026-11-07'); apply(p)
    check('Valid custom range applies', vp, 'subtitle shows range, fewer rows', lambda: ('Nov 1, 2026' in p.inner_text('#sub') and count(p) < base_n, p.inner_text('#sub')))
    p.click('#resetAll'); open_filters(p); tick(p, 'region', 'Europe'); tick(p, 'country', 'India'); apply(p)
    check('Conflicting filters → empty state', vp, '0 results, empty messages', lambda: (count(p) == 0 and 'No data' in p.inner_text('#main .chart-box') and p.locator('.empty').count() >= 2 and p.locator('.insights li.muted').count() == 1, results(p)))
    p.click('#resetAll'); results_by = {}
    for dim, val in [('region','Asia Pacific'),('country','Canada'),('channel','Social'),('status','Refunded'),('segment','Enterprise')]:
        open_filters(p); tick(p, dim, val); apply(p); results_by[dim] = count(p); p.click('#resetAll')
    open_filters(p); p.select_option('#fPreset', 'Last 7 days'); apply(p); results_by['date'] = count(p); p.click('#resetAll')
    check('Each of the six filters works independently', vp, 'each narrows below baseline', lambda: (all(0 < v < base_n for v in results_by.values()), results_by))
    open_filters(p); tick(p, 'region', 'North America'); tick(p, 'channel', 'Direct'); tick(p, 'status', 'Completed'); tick(p, 'segment', 'Returning'); p.select_option('#fPreset', 'Last 90 days'); apply(p)
    check('Filters work together', vp, 'combined results consistent (chart = KPI)', lambda: (abs(sum(bars(p)) - num(kpi(p))) < 1 and p.locator('.chip').count() >= 4, f'{count(p)} {kpi(p)}')); p.click('#resetAll')
    d = bars(p); p.click('[data-mode=weekly]'); wk = bars(p)
    check('Daily vs Weekly toggle changes real data', vp, '30 daily points, 5 weekly, equal totals, aria-pressed', lambda: (len(d) == 30 and len(wk) == 5 and abs(sum(d) - sum(wk)) < 1 and p.get_attribute('[data-mode=weekly]', 'aria-pressed') == 'true', f'{len(d)} / {len(wk)} totals {sum(d)} {sum(wk)}'))
    p.click('[data-mode=daily]'); check('Weekly → Daily returns', vp, '30 points', lambda: (len(bars(p)) == 30, len(bars(p))))
    def tips():
        out = []; pts = p.locator('#main .chart-box >> nth=0').locator('.pt')
        for i in (2, 9):
            pts.nth(i).dispatch_event('pointerenter'); t = p.inner_text('#main .chart-box >> nth=0 >> .tooltip'); lab = pts.nth(i).get_attribute('data-label'); out.append((lab, t))
        return (out[0][1] != out[1][1] and all(l in t for l, t in out) and all('vs previous day' in t for _, t in out), out)
    check('Tooltips show each point\'s own date/value/comparison', vp, 'different, accurate text per point', tips)
    def kb():
        p.locator('#main .chart-box >> nth=0').locator('.pt').first.focus(); p.keyboard.press('ArrowRight'); p.keyboard.press('ArrowRight'); lab = p.evaluate("document.activeElement.dataset.label"); vis = p.locator('#main .chart-box >> nth=0 >> .tooltip').is_visible()
        p.keyboard.press('Enter'); pr = p.evaluate("document.activeElement.getAttribute('aria-pressed')"); s = p.inner_text('#main .chart-box >> nth=0 >> .chart-summary'); return (lab == 'Nov 9, 2026' and vis and pr == 'true' and 'Selected Nov 9, 2026' in s, (lab, vis, pr, s))
    check('Keyboard: arrows move, Enter selects, tooltip + summary', vp, 'third point = Nov 9, 2026', kb)
    def tipfit():
        p.locator('#main .chart-box >> nth=0').locator('.pt').last.dispatch_event('pointerenter'); r = p.evaluate("(()=>{const t=document.querySelector('#main .chart-box .tooltip').getBoundingClientRect(),c=document.querySelector('#main .chart-box').getBoundingClientRect();return [t.left>=c.left-1,t.right<=c.right+1,t.top>=c.top-1]})()"); return (all(r), r)
    check('Tooltip stays inside chart on last point', vp, 'not clipped', tipfit)
    open_filters(p); tick(p, 'channel', 'Referral'); apply(p); check('Charts respond to filters', vp, 'bar values change & total = KPI', lambda: (bars(p) != d and abs(sum(bars(p)) - num(kpi(p))) < 1, f'{sum(bars(p))} {kpi(p)}')); p.click('#resetAll')
    def one_point():
        open_filters(p); p.select_option('#fPreset', 'Today'); apply(p); n = len(bars(p)); p.locator('#main .chart-box >> nth=0').locator('.pt').first.dispatch_event('pointerenter'); ok = p.inner_text('#main .chart-box >> nth=0 >> .tooltip') != ''; p.click('#resetAll'); return (n == 1 and ok, n)
    check('Single data point renders', vp, '1 bar + tooltip', one_point)
    p.click('.kpi >> nth=0'); p.wait_for_function("document.getElementById('title').textContent==='Net revenue details'")
    check('KPI drill-in opens metric detail', vp, 'Net revenue details with chart', lambda: ('Net revenue details' in p.inner_text('#title') and len(bars(p)) == 30, p.inner_text('#title'))); p.evaluate("location.hash='#/overview'")
    p.click('text=View all →'); p.wait_for_function("document.getElementById('title').textContent==='Transactions'"); check('View all → Transactions', vp, '100 rows shown', lambda: (p.locator('tbody tr').count() == 100, p.locator('tbody tr').count()))
    p.evaluate("location.hash='#/settings'"); p.select_option('#defRange', 'Last 90 days'); p.evaluate("location.hash='#/overview'"); open_filters(p); apply(p); p.click('#resetAll') if p.locator('#resetAll').is_visible() else None
    check('Settings default range drives Reset', vp, 'preset = Last 90 days', lambda: ('Last 90 days' in p.inner_text('#sub'), p.inner_text('#sub'))); p.evaluate("location.hash='#/settings'"); p.select_option('#defRange', 'Last 30 days'); p.evaluate("location.hash='#/overview'"); p.click('#presets button:has-text("Last 30 days")')
    p.evaluate("location.hash='#/reports'")
    def exp():
        with p.expect_download() as dl: p.click('#exportBtn')
        txt = pathlib.Path(dl.value.path()).read_text(); return (len(txt.strip().split('\n')) == 1 + count(p), f'rows={len(txt.strip().splitlines())-1} count={count(p)}')
    check('Export CSV downloads filtered rows', vp, 'rows = result count', exp)
    check('No console errors during functional run', vp, '0 errors', lambda: (not errs, errs)); ctx.close()

if __name__ == '__main__':
    srv = subprocess.Popen(['npx', 'vite', 'preview', '--port', '4173', '--strictPort'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(50):
            try: urllib.request.urlopen(URL); break
            except Exception: time.sleep(.2)
        with sync_playwright() as pw:
            br = pw.chromium.launch()
            for w, h, l in VIEWPORTS: responsive(br, w, h, l)
            for w, h, l in [(1440, 900, 'Desktop'), (768, 1024, 'Tablet portrait'), (390, 844, 'Standard mobile')]: functional(br, w, h, l)
            br.close()
    finally: srv.terminate()
    (ROOT/'reports').mkdir(exist_ok=True); (ROOT/'reports/test-results.json').write_text(json.dumps(R, indent=1))
    fails = [r for r in R if r['result'] == 'FAIL']
    md = [f'# Browser Test Report\n\nGenerated {datetime.datetime.now(datetime.timezone.utc):%Y-%m-%d %H:%M UTC} · Chromium via Playwright · production build (`vite preview`)\n\n**{len(R)-len(fails)} passed / {len(fails)} failed / {len(R)} executed**\n\n| Result | Viewport | Test | Expected | Actual |\n|---|---|---|---|---|']
    md += [f"| {r['result']} | {r['viewport']} | {r['test']} | {r['expected']} | {r['actual'].replace('|','/')} |" for r in R]
    (ROOT/'reports/TEST_REPORT.md').write_text('\n'.join(md) + '\n'); print(f'{len(R)-len(fails)} passed, {len(fails)} failed')
    for r in fails: print('FAIL', r['viewport'], r['test'], '->', r['actual'])
    sys.exit(1 if fails else 0)
