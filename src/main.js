import './styles/main.css';
import { TRANSACTIONS, OPTIONS, PRESETS, PRODUCTS, TODAY } from './data/model.mjs';
import { DIMENSIONS, defaultFilters, resolveRange, validate, previousRange, filterRecords, METRICS, delta, bucketize, share, insights } from './filters/filters.mjs';
import { h, money, int, arrow, fmtDate, fmtShort } from './components/format.js';
import { renderChart } from './charts/chart.js';

const VIEWS = { overview: 'Overview', analytics: 'Analytics', customers: 'Customers', products: 'Products', transactions: 'Transactions', reports: 'Reports', settings: 'Settings' };
const ICONS = { overview: '⌂', analytics: '▦', customers: '◉', products: '◇', transactions: '⇄', reports: '▤', settings: '⚙' };
const LABELS = { region: 'Region', country: 'Country', channel: 'Sales channel', status: 'Order status', segment: 'Customer segment' };
const optionsFor = d => (d === 'region' ? Object.keys(OPTIONS.region) : d === 'country' ? Object.values(OPTIONS.region).flat() : OPTIONS[d]);
const state = { defaultPreset: 'Last 30 days', filters: defaultFilters(), draft: null, mode: 'daily', view: 'overview', metric: null };
const $ = id => document.getElementById(id);
const BP = matchMedia('(max-width: 1099px)');
let after = [], lastData = null;

document.body.innerHTML = `<a class="skip" href="#main">Skip to content</a><div class="app">
<aside id="nav" class="sidebar" aria-label="Primary navigation"><div class="side-head"><span class="logo">insightpro</span><button id="navClose" class="icon-btn" aria-label="Close navigation">×</button></div><nav aria-label="Main"><ul id="navList"></ul></nav><div class="user"><span class="avatar" aria-hidden="true">AD</span><span><strong>Aadit</strong><small>Admin</small></span></div></aside>
<div id="backdrop" class="backdrop" hidden></div>
<div class="shell"><header class="top"><button id="menuBtn" class="icon-btn menu" aria-label="Open navigation" aria-controls="nav" aria-expanded="false">☰</button>
<div class="titles"><h1 id="title" tabindex="-1"></h1><p id="sub"></p></div>
<div class="controls"><div id="presets" class="pills" role="group" aria-label="Quick date range"></div><button id="filterBtn" class="btn primary" aria-haspopup="dialog" aria-controls="filterPanel">Filters <span id="filterCount" class="badge"></span></button></div></header>
<section class="activebar" aria-label="Active filters"><p id="results" role="status" aria-live="polite"></p><ul id="chips"></ul><button id="resetAll" class="link">Reset all</button></section>
<main id="main" tabindex="-1"></main></div></div>
<div id="fback" class="backdrop" hidden></div>
<div id="filterPanel" class="panel" role="dialog" aria-modal="true" aria-labelledby="fTitle" hidden><form id="fForm" novalidate><div class="panel-head"><h2 id="fTitle">Filters</h2><button type="button" id="fClose" class="icon-btn" aria-label="Close filters">×</button></div><div id="fBody" class="panel-body"></div><div class="panel-foot"><button type="button" id="fReset" class="btn">Reset all</button><button type="button" id="fCancel" class="btn">Cancel</button><button type="submit" class="btn primary">Apply filters</button></div></form></div>`;

/* ---------- navigation (real hash routing, drawer < 1100px) ---------- */
$('navList').append(...Object.entries(VIEWS).map(([k, v]) => h('li', {}, h('a', { href: `#/${k}`, 'data-view': k }, h('span', { 'aria-hidden': 'true', class: 'ico' }, ICONS[k]), v))));
let lastFocus = null;
function setDrawer(open) {
  const nav = $('nav'); nav.classList.toggle('open', open); $('backdrop').hidden = !open; $('menuBtn').setAttribute('aria-expanded', String(open));
  if (BP.matches) { nav.inert = !open; nav.setAttribute('aria-hidden', String(!open)); } else { nav.inert = false; nav.removeAttribute('aria-hidden'); }
  document.body.classList.toggle('lock', open && BP.matches);
  if (open && BP.matches) { lastFocus = document.activeElement; $('navClose').focus(); } else if (!open && lastFocus && BP.matches) { lastFocus.focus(); lastFocus = null; }
}
$('menuBtn').onclick = () => setDrawer(true); $('navClose').onclick = () => setDrawer(false); $('backdrop').onclick = () => setDrawer(false);
BP.addEventListener('change', () => setDrawer(false));
let booted = false;
function route() {
  const [v, m] = (location.hash.replace(/^#\//, '') || 'overview').split('/');
  if (v === 'detail' && METRICS[m]) { state.view = 'detail'; state.metric = m; } else if (VIEWS[v]) { state.view = v; state.metric = null; } else { location.replace('#/overview'); return; }
  document.querySelectorAll('#navList a').forEach(a => { const on = a.dataset.view === (state.view === 'detail' ? 'overview' : state.view); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  if (BP.matches) setDrawer(false); render(); if (booted) { $('title').focus({ preventScroll: true }); scrollTo(0, 0); }
}
addEventListener('hashchange', route);

/* ---------- compute from the shared model ---------- */
function compute() {
  const f = state.filters, range = resolveRange(f), recs = filterRecords(TRANSACTIONS, f, range), prevR = range.error ? range : previousRange(range), prev = filterRecords(TRANSACTIONS, f, prevR);
  return { f, range, recs, prev };
}
const bucketPoints = (D, metric, mode) => {
  const M = METRICS[metric], b = bucketize(D.recs, D.range, mode), unit = mode === 'weekly' ? 'week' : 'day';
  const fmt = v => (M.money ? money(v) : M.pct ? v.toFixed(2) + '%' : int(v));
  return b.map((x, i) => { const v = M.fn(x.recs), pv = i ? M.fn(b[i - 1].recs) : null, d = pv ? delta(v, pv) : null;
    return { key: x.key, value: v, label: mode === 'weekly' ? `Week of ${fmtDate(x.key)}` : fmtDate(x.key), short: fmtShort(x.key), text: `${fmt(v)} · ${x.recs.length} orders`, change: d === null ? `No previous ${unit} to compare` : `${arrow(d)} vs previous ${unit}` }; });
};
const cumulative = pts => { let c = 0; return pts.map(p => { c += p.value; return { ...p, value: c, text: `${money(c)} cumulative · ${p.text}` }; }); };
const axisFor = M => (M.money ? v => '$' + (v >= 1000 ? +(v / 1000).toFixed(2) + 'k' : Math.round(v)) : M.pct ? v => v.toFixed(1) + '%' : v => String(Math.round(v)));

/* ---------- view components ---------- */
const card = (title, sub, body, cls = '', extra) => h('section', { class: 'card ' + cls, 'aria-label': title }, h('div', { class: 'card-head' }, h('div', {}, h('h2', {}, title), sub && h('p', { class: 'muted' }, sub)), extra), body);
const toggle = () => h('div', { class: 'pills', role: 'group', 'aria-label': 'Chart granularity' }, ['daily', 'weekly'].map(m => h('button', { type: 'button', class: 'pill', 'data-mode': m, 'aria-pressed': String(state.mode === m), onclick: () => { state.mode = m; render(m); } }, m === 'daily' ? 'Daily' : 'Weekly')));
function chartCard(D, title, sub, metric, type, cumul, cls) {
  const box = h('div', {}); after.push(() => { let p = bucketPoints(D, metric, state.mode); if (cumul) p = cumulative(p); renderChart(box, { points: p, label: title, type, fmtAxis: axisFor(METRICS[metric]), unit: state.mode === 'weekly' ? 'week' : 'day' }); });
  return card(title, sub, box, cls, toggle());
}
function kpis(D) {
  return h('div', { class: 'kpis' }, Object.entries(METRICS).map(([k, M], i) => {
    const c = M.fn(D.recs), p = M.fn(D.prev), d = delta(c, p), v = M.money ? money(c) : M.pct ? c.toFixed(2) + '%' : int(c);
    return h('a', { class: 'card kpi k' + i, href: `#/detail/${k}` }, h('span', { class: 'label' }, M.label), h('strong', { class: 'kpi-value', 'data-kpi': k }, v), h('span', { class: 'delta ' + (d !== null && d < 0 ? 'down' : 'up') }, arrow(d), h('span', { class: 'sr' }, ' versus previous period')), h('span', { class: 'sr' }, 'Open details'));
  }));
}
function channelCard(D, dim = 'channel', title = 'Channel mix') {
  const sh = share(D.recs, dim), colors = ['#2a54d1', '#855bdb', '#f28f3d', '#1a9e6b', '#d9475a', '#5b6679'];
  let acc = 0; const stops = sh.map((x, i) => { const a = acc; acc += x.pct; return `${colors[i % 6]} ${a}% ${acc}%`; });
  const donut = h('div', { class: 'donut', role: 'img', 'aria-label': sh.length ? sh.map(x => `${x.name} ${x.pct.toFixed(0)}%`).join(', ') : 'No data', style: sh.length ? `background:conic-gradient(${stops.join(',')})` : '' }, h('span', {}, sh.length ? '100%' : '—'));
  return card(title, 'Revenue contribution', h('div', { class: 'mix' }, donut, h('ul', { class: 'legend' }, sh.length ? sh.map((x, i) => h('li', {}, h('i', { style: `background:${colors[i % 6]}` }), h('span', {}, x.name), h('b', {}, x.pct.toFixed(0) + '%'))) : h('li', { class: 'muted' }, 'No data for the selected filters.'))), 'span-4');
}
function insightsCard(D) {
  const list = insights(null, D.prev, D.recs);
  return card('Quick insights', 'Calculated from the filtered data', h('ul', { class: 'insights' }, list.length ? list.map(x => h('li', { class: x.tone }, h('span', { class: 'ibadge', 'aria-hidden': 'true' }, x.tone === 'warn' ? '!' : x.tone === 'good' ? '↑' : '◎'), h('span', {}, h('strong', {}, x.title), h('small', {}, x.text)))) : h('li', { class: 'muted' }, 'No insights — no transactions match the filters.')), 'span-4 insights-card');
}
function table(cols, rows, caption, empty = 'No transactions match the selected filters.') {
  if (!rows.length) return h('p', { class: 'empty', role: 'status' }, empty);
  return h('div', { class: 'table-wrap' }, h('table', {}, h('caption', { class: 'sr' }, caption), h('thead', {}, h('tr', {}, cols.map(c => h('th', { scope: 'col', class: c.num ? 'num' : '' }, c.h)))), h('tbody', {}, rows.map(r => h('tr', {}, cols.map((c, i) => h('td', { 'data-label': c.h, class: c.num ? 'num' : '' }, c.badge ? h('span', { class: 'status ' + r[i].toLowerCase() }, r[i]) : r[i])))))));
}
const TX_COLS = [{ h: 'ID' }, { h: 'Customer' }, { h: 'Date' }, { h: 'Region' }, { h: 'Amount', num: true }, { h: 'Status', badge: true }];
const txRows = recs => [...recs].sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time)).map(t => [t.id, t.customer, `${fmtDate(t.date)}, ${t.time}`, t.country, money(t.amount, 2), t.status]);
function txCard(D, limit, cls = 'span-12') {
  const rows = txRows(D.recs), shown = limit ? rows.slice(0, limit) : rows.slice(0, 100);
  return card('Recent transactions', `${int(D.recs.length)} matching · showing ${shown.length}`, table(TX_COLS, shown, 'Transactions'), cls, limit ? h('a', { class: 'link', href: '#/transactions' }, 'View all →') : null);
}
const grouped = (recs, keyFn, valFns) => { const m = new Map(); recs.forEach(r => { const k = keyFn(r); if (!m.has(k)) m.set(k, []); m.get(k).push(r); }); return [...m].map(([k, rs]) => [k, ...valFns.map(f => f(rs))]); };
const rev = r => METRICS.revenue.fn(r);
const VIEW_FNS = {
  overview: D => [kpis(D), h('div', { class: 'grid' }, chartCard(D, 'Revenue performance', 'Revenue · compared with previous bucket', 'revenue', 'bar', false, 'span-8'), channelCard(D), chartCard(D, 'Revenue trend', 'Cumulative revenue in the selected period', 'revenue', 'line', true, 'span-8'), insightsCard(D), txCard(D, 6))],
  analytics: D => [h('div', { class: 'grid' }, chartCard(D, 'Revenue performance', 'Revenue by ' + state.mode + ' bucket', 'revenue', 'bar', false, 'span-12'), chartCard(D, 'Orders', 'Orders by ' + state.mode + ' bucket', 'orders', 'bar', false, 'span-8'), channelCard(D), channelCard(D, 'region', 'Revenue by region'), channelCard(D, 'segment', 'Revenue by segment'))],
  customers: D => [h('div', { class: 'grid' }, card('Top customers', 'By revenue in the selected period', table([{ h: 'Customer' }, { h: 'Orders', num: true }, { h: 'Revenue', num: true }], grouped(D.recs, r => r.customer, [r => int(r.length), r => rev(r)]).sort((a, b) => b[2] - a[2]).slice(0, 10).map(r => [r[0], r[1], money(r[2])]), 'Top customers'), 'span-8'), channelCard(D, 'segment', 'Customer segments'))],
  products: D => [h('div', { class: 'grid' }, card('Top products', 'Revenue and units sold', table([{ h: 'Product' }, { h: 'Units', num: true }, { h: 'Revenue', num: true }], grouped(D.recs.filter(r => r.status !== 'Refunded'), r => r.product, [r => int(r.reduce((s, x) => s + x.qty, 0)), r => rev(r)]).sort((a, b) => b[2] - a[2]).map(r => [r[0], r[1], money(r[2])]), 'Top products'), 'span-12'))],
  transactions: D => [h('div', { class: 'grid' }, txCard(D, 0))],
  reports: D => [h('div', { class: 'grid' }, card('Monthly summary', 'Revenue, expenses and profit for the filtered data', table([{ h: 'Month' }, { h: 'Orders', num: true }, { h: 'Revenue', num: true }, { h: 'Expenses', num: true }, { h: 'Profit', num: true }], grouped(D.recs.filter(r => r.status !== 'Refunded'), r => r.date.slice(0, 7), [r => int(r.length), r => rev(r), r => r.reduce((s, x) => s + x.cost, 0)]).sort((a, b) => a[0].localeCompare(b[0])).map(r => [r[0], r[1], money(r[2]), money(r[3]), money(r[2] - r[3])]), 'Monthly summary'), 'span-12', h('button', { class: 'btn primary', type: 'button', id: 'exportBtn', onclick: () => exportCsv(D) }, 'Export CSV')))],
  settings: D => [h('div', { class: 'grid' }, card('Preferences', 'Applies when you reset filters', h('label', { class: 'field' }, 'Default date range', h('select', { id: 'defRange', onchange: e => { state.defaultPreset = e.target.value; } }, PRESETS.filter(p => p !== 'Custom date range').map(p => h('option', { value: p, selected: p === state.defaultPreset }, p)))), 'span-6'), card('About the data', 'Demonstration dataset', h('p', {}, `${int(TRANSACTIONS.length)} generated sample transactions (no real customers). "Today" is fixed at ${fmtDate(TODAY)} so results are reproducible.`), 'span-6'))],
  detail: D => { const k = state.metric, M = METRICS[k], c = M.fn(D.recs), p = M.fn(D.prev), f = v => (M.money ? money(v) : M.pct ? v.toFixed(2) + '%' : int(v));
    return [h('p', {}, h('a', { class: 'link', href: '#/overview' }, '← Back to overview')), h('div', { class: 'grid' }, card('Current period', fmtDate(D.range.start || TODAY) + ' – ' + fmtDate(D.range.end || TODAY), h('p', { class: 'big' }, f(c)), 'span-4'), card('Previous period', 'Same length, immediately before', h('p', { class: 'big' }, f(p)), 'span-4'), card('Change', 'Versus previous period', h('p', { class: 'big' }, arrow(delta(c, p))), 'span-4'), chartCard(D, M.label + ' over time', 'By ' + state.mode + ' bucket', k, 'bar', false, 'span-8'), channelCard(D, 'channel', 'Breakdown by channel'))]; }
};
function exportCsv(D) {
  const safe = v => { v = String(v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
  const rows = [['id', 'date', 'customer', 'region', 'country', 'channel', 'status', 'segment', 'product', 'amount'], ...D.recs.map(t => [t.id, t.date, t.customer, t.region, t.country, t.channel, t.status, t.segment, t.product, t.amount])];
  const a = h('a', { href: URL.createObjectURL(new Blob([rows.map(r => r.map(safe).join(',')).join('\n')], { type: 'text/csv' })), download: 'insightpro-report.csv' }); document.body.append(a); a.click(); a.remove(); $('results').textContent = `Exported ${D.recs.length} rows to CSV.`;
}

/* ---------- render ---------- */
function render(focusMode) {
  const D = lastData = compute(); after = [];
  const title = state.view === 'detail' ? METRICS[state.metric].label + ' details' : VIEWS[state.view]; $('title').textContent = title; document.title = title + ' · InsightPro';
  $('sub').textContent = D.range.error ? D.range.error : `${state.filters.preset} · ${fmtDate(D.range.start)}${D.range.start === D.range.end ? '' : ' – ' + fmtDate(D.range.end)}`;
  $('main').replaceChildren(...VIEW_FNS[state.view](D)); after.forEach(fn => fn());
  $('results').textContent = `Showing ${int(D.recs.length)} transactions`;
  const f = state.filters, n = DIMENSIONS.reduce((s, d) => s + f[d].length, 0) + (f.preset !== state.defaultPreset ? 1 : 0);
  $('filterCount').textContent = n || ''; $('filterCount').hidden = !n; $('resetAll').hidden = !n;
  $('presets').replaceChildren(...['Last 7 days', 'Last 30 days', 'Custom date range'].map(p => h('button', { type: 'button', class: 'pill', 'aria-pressed': String(f.preset === p), onclick: () => (p === 'Custom date range' ? openPanel(true) : applyFilters({ ...f, preset: p })) }, p === 'Custom date range' ? 'Custom range' : p)));
  const chips = []; if (f.preset !== state.defaultPreset) chips.push(['Date', f.preset === 'Custom date range' && !D.range.error ? `${D.range.start} → ${D.range.end}` : f.preset, () => applyFilters({ ...f, preset: state.defaultPreset, start: '', end: '' })]);
  DIMENSIONS.forEach(d => f[d].forEach(v => chips.push([LABELS[d], v, () => applyFilters({ ...f, [d]: f[d].filter(x => x !== v) })])));
  $('chips').replaceChildren(...chips.map(([k, v, fn]) => h('li', {}, h('button', { type: 'button', class: 'chip', 'aria-label': `Remove filter ${k}: ${v}`, onclick: fn }, `${k}: ${v} `, h('span', { 'aria-hidden': 'true' }, '×')))));
  if (focusMode) document.querySelector(`[data-mode="${focusMode}"]`)?.focus();
}
function applyFilters(f) { state.filters = { ...f, ...Object.fromEntries(DIMENSIONS.map(d => [d, [...f[d]]])) }; render(); }
const resetAll = () => { state.filters = defaultFilters(state.defaultPreset); render(); };
$('resetAll').onclick = resetAll;

/* ---------- filter panel (draft → Apply / Cancel / Reset) ---------- */
function buildPanel() {
  const d = state.draft, body = $('fBody'), err = h('p', { id: 'dateError', class: 'error', role: 'alert' });
  const sel = h('select', { id: 'fPreset', 'aria-label': 'Date range preset', onchange: e => { d.preset = e.target.value; dates.hidden = d.preset !== 'Custom date range'; err.textContent = ''; } }, PRESETS.map(p => h('option', { value: p, selected: p === d.preset }, p)));
  const si = h('input', { type: 'date', id: 'fStart', value: d.start, 'aria-label': 'Start date', oninput: e => { d.start = e.target.value; err.textContent = ''; } }), ei = h('input', { type: 'date', id: 'fEnd', value: d.end, 'aria-label': 'End date', oninput: e => { d.end = e.target.value; err.textContent = ''; } });
  const dates = h('div', { class: 'dates', hidden: d.preset !== 'Custom date range' }, h('label', {}, 'Start date', si), h('label', {}, 'End date', ei));
  const groups = [h('fieldset', { 'data-dim': 'date' }, h('legend', {}, 'Date range'), sel, dates, err)];
  DIMENSIONS.forEach(dim => {
    const count = h('span', { class: 'count' }), list = h('div', { class: 'opts' }), q = dim === 'country' ? h('input', { type: 'search', 'aria-label': 'Search countries', placeholder: 'Search countries', oninput: e => { const v = e.target.value.toLowerCase(); list.querySelectorAll('label').forEach(l => (l.hidden = !l.textContent.toLowerCase().includes(v))); } }) : null;
    const upd = () => { count.textContent = d[dim].length ? `(${d[dim].length} selected)` : '(All)'; };
    optionsFor(dim).forEach(o => list.append(h('label', { class: 'opt' }, h('input', { type: 'checkbox', name: dim, value: o, checked: d[dim].includes(o), onchange: e => { d[dim] = e.target.checked ? [...d[dim], o] : d[dim].filter(x => x !== o); upd(); } }), o)));
    upd(); groups.push(h('fieldset', { 'data-dim': dim }, h('legend', {}, LABELS[dim], ' ', count), h('button', { type: 'button', class: 'link clear', 'aria-label': `Clear ${LABELS[dim]}`, onclick: () => { d[dim] = []; list.querySelectorAll('input').forEach(i => (i.checked = false)); upd(); } }, 'Clear'), q, list));
  });
  body.replaceChildren(...groups);
}
function openPanel(focusDate) {
  state.draft = { ...state.filters, ...Object.fromEntries(DIMENSIONS.map(d => [d, [...state.filters[d]]])) };
  if (focusDate && state.draft.preset !== 'Custom date range') state.draft.preset = 'Custom date range';
  buildPanel(); lastFocus = document.activeElement; $('filterPanel').hidden = false; $('fback').hidden = false; document.body.classList.add('lock'); ($('fPreset')).focus();
}
function closePanel() { $('filterPanel').hidden = true; $('fback').hidden = true; document.body.classList.remove('lock'); if (lastFocus) { lastFocus.focus(); lastFocus = null; } }
$('filterBtn').onclick = () => openPanel(false); $('fClose').onclick = closePanel; $('fCancel').onclick = closePanel; $('fback').onclick = closePanel;
$('fReset').onclick = () => { state.draft = defaultFilters(state.defaultPreset); buildPanel(); };
$('fForm').addEventListener('submit', e => {
  e.preventDefault(); const msg = validate(state.draft);
  if (msg) { $('dateError').textContent = msg; $('fPreset').focus(); return; }
  applyFilters(state.draft); closePanel();
});
addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!$('filterPanel').hidden) closePanel(); else if ($('nav').classList.contains('open') && BP.matches) setDrawer(false); });
let rz; addEventListener('resize', () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { if (lastData) { after.forEach(fn => fn()); } }); });
setDrawer(false); route(); booted = true;
