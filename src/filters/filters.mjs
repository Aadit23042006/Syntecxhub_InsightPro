import { TODAY, addDays, daysBetween } from '../data/model.mjs';
export const DIMENSIONS = ['region', 'country', 'channel', 'status', 'segment']; // + date range = six filter dimensions
export const defaultFilters = (preset = 'Last 30 days') => ({ preset, start: '', end: '', region: [], country: [], channel: [], status: [], segment: [] });
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const validIso = s => ISO.test(s) && !isNaN(Date.parse(s + 'T00:00:00Z')) && new Date(s + 'T00:00:00Z').toISOString().slice(0, 10) === s;
export function resolveRange(f) {
  const t = TODAY;
  switch (f.preset) {
    case 'Today': return { start: t, end: t };
    case 'Yesterday': return { start: addDays(t, -1), end: addDays(t, -1) };
    case 'Last 7 days': return { start: addDays(t, -6), end: t };
    case 'Last 30 days': return { start: addDays(t, -29), end: t };
    case 'Last 90 days': return { start: addDays(t, -89), end: t };
    case 'This month': return { start: t.slice(0, 8) + '01', end: t };
    case 'Previous month': { const first = t.slice(0, 8) + '01', end = addDays(first, -1); return { start: end.slice(0, 8) + '01', end }; }
    case 'Custom date range': {
      if (!f.start || !f.end) return { error: 'Choose both a start date and an end date.' };
      if (!validIso(f.start) || !validIso(f.end)) return { error: 'Enter valid dates (YYYY-MM-DD).' };
      if (f.start > f.end) return { error: 'Start date cannot be after the end date.' };
      if (daysBetween(f.start, f.end) > 366) return { error: 'Date range cannot exceed one year.' };
      return { start: f.start, end: f.end };
    }
    default: return { error: 'Unknown date range.' };
  }
}
export const validate = f => resolveRange(f).error || null;
export const previousRange = r => { const len = daysBetween(r.start, r.end) + 1; return { start: addDays(r.start, -len), end: addDays(r.start, -1) }; };
export function filterRecords(recs, f, range = resolveRange(f), useDate = true) {
  if (range.error) return [];
  return recs.filter(x => (!useDate || (x.date >= range.start && x.date <= range.end)) && DIMENSIONS.every(d => !f[d].length || f[d].includes(x[d])));
}
const sum = (a, k) => a.reduce((s, x) => s + x[k], 0);
export const METRICS = {
  revenue: { label: 'Net revenue', money: true, fn: r => r.filter(x => x.status !== 'Refunded').reduce((s, x) => s + x.amount, 0) },
  orders: { label: 'Orders', fn: r => r.length },
  customers: { label: 'Customers', fn: r => new Set(r.map(x => x.customer)).size },
  conversion: { label: 'Conversion', pct: true, fn: r => { const s = sum(r, 'sessions'); return s ? r.length / s * 100 : 0; } }
};
export const delta = (c, p) => (p ? (c - p) / p * 100 : null);
export function weekStart(iso) { const d = new Date(iso + 'T00:00:00Z'); return addDays(iso, -((d.getUTCDay() + 6) % 7)); }
export function bucketize(recs, range, mode) {
  if (range.error) return [];
  const map = new Map(); const first = mode === 'weekly' ? weekStart(range.start) : range.start, step = mode === 'weekly' ? 7 : 1;
  for (let d = first; d <= range.end; d = addDays(d, step)) map.set(d, []);
  recs.forEach(x => { const k = mode === 'weekly' ? weekStart(x.date) : x.date; if (map.has(k)) map.get(k).push(x); });
  return [...map].map(([key, rs]) => ({ key, recs: rs }));
}
export function share(recs, dim) {
  const m = {}; recs.filter(x => x.status !== 'Refunded').forEach(x => { m[x[dim]] = (m[x[dim]] || 0) + x.amount; });
  const tot = Object.values(m).reduce((a, b) => a + b, 0);
  return Object.entries(m).map(([name, v]) => ({ name, value: v, pct: tot ? v / tot * 100 : 0 })).sort((a, b) => b.value - a.value);
}
export function insights(cur, prev, recs) {
  if (!recs.length) return [];
  const out = [], rc = METRICS.revenue.fn(recs), rp = METRICS.revenue.fn(prev), d = delta(rc, rp);
  if (d !== null) out.push({ tone: d >= 0 ? 'good' : 'warn', title: `Revenue is ${d >= 0 ? 'up' : 'down'} ${Math.abs(d).toFixed(1)}%`, text: 'Compared with the previous period' });
  const ch = share(recs, 'channel')[0]; if (ch) out.push({ tone: 'info', title: `${ch.name} drives ${ch.pct.toFixed(0)}% of revenue`, text: 'Largest sales channel in this selection' });
  const rate = x => x.length ? x.filter(t => t.status === 'Refunded').length / x.length * 100 : 0, a = rate(recs), b = rate(prev);
  out.push({ tone: a > b ? 'warn' : 'good', title: `Refund rate is ${a.toFixed(1)}%`, text: prev.length ? `${a > b ? 'Up' : 'Down'} from ${b.toFixed(1)}% in the previous period` : 'No previous-period data to compare' });
  return out;
}
