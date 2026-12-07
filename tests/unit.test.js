const test = require('node:test'), assert = require('node:assert');
const load = async () => ({ ...(await import('../src/filters/filters.mjs')), ...(await import('../src/data/model.mjs')) });
test('model is deterministic and demo-sized', async () => { const m = await load(); assert.deepEqual(m.buildTransactions(), m.TRANSACTIONS); assert.ok(m.TRANSACTIONS.length > 400); });
test('all eight presets resolve; custom validated', async () => {
  const m = await load(); const f = p => m.resolveRange({ ...m.defaultFilters(p) });
  assert.deepEqual(f('Today'), { start: '2026-12-06', end: '2026-12-06' }); assert.deepEqual(f('Yesterday'), { start: '2026-12-05', end: '2026-12-05' });
  assert.equal(f('Last 7 days').start, '2026-11-30'); assert.equal(f('Last 30 days').start, '2026-11-07'); assert.equal(f('Last 90 days').start, '2026-09-08');
  assert.deepEqual(f('This month'), { start: '2026-12-01', end: '2026-12-06' }); assert.deepEqual(f('Previous month'), { start: '2026-11-01', end: '2026-11-30' });
  const c = (s, e) => m.resolveRange({ ...m.defaultFilters('Custom date range'), start: s, end: e });
  assert.ok(c('2026-12-10', '2026-12-01').error); assert.ok(c('', '2026-12-01').error); assert.ok(c('2026-02-30', '2026-03-01').error); assert.ok(c('abc', 'def').error);
  assert.ok(c('2025-01-01', '2026-12-01').error); assert.deepEqual(c('2026-11-01', '2026-11-07'), { start: '2026-11-01', end: '2026-11-07' });
});
test('invalid range yields no records and no buckets', async () => { const m = await load(); const f = { ...m.defaultFilters('Custom date range'), start: '2026-12-10', end: '2026-12-01' }; assert.equal(m.filterRecords(m.TRANSACTIONS, f).length, 0); assert.equal(m.bucketize([], m.resolveRange(f), 'daily').length, 0); });
test('each filter dimension narrows results independently and together', async () => {
  const m = await load(); const base = m.filterRecords(m.TRANSACTIONS, m.defaultFilters()).length;
  const one = { region: ['Europe'], country: ['India'], channel: ['Social'], status: ['Refunded'], segment: ['Enterprise'] };
  for (const [d, v] of Object.entries(one)) { const n = m.filterRecords(m.TRANSACTIONS, { ...m.defaultFilters(), [d]: v }).length; assert.ok(n > 0 && n < base, d); }
  assert.equal(m.filterRecords(m.TRANSACTIONS, { ...m.defaultFilters(), region: ['Europe'], country: ['India'] }).length, 0, 'conflicting filters');
  assert.ok(m.filterRecords(m.TRANSACTIONS, { ...m.defaultFilters(), region: ['Europe', 'Asia Pacific'] }).length > m.filterRecords(m.TRANSACTIONS, { ...m.defaultFilters(), region: ['Europe'] }).length, 'multi-select widens');
  assert.equal(m.filterRecords([], m.defaultFilters()).length, 0);
});
test('daily and weekly buckets: Monday weeks, totals equal KPI revenue', async () => {
  const m = await load(); const f = m.defaultFilters(), r = m.resolveRange(f), recs = m.filterRecords(m.TRANSACTIONS, f), total = m.METRICS.revenue.fn(recs);
  const d = m.bucketize(recs, r, 'daily'), w = m.bucketize(recs, r, 'weekly'); assert.equal(d.length, 30); assert.equal(w.length, 5);
  assert.equal(w[0].key, '2026-11-02'); w.forEach(x => assert.equal(new Date(x.key + 'T00:00:00Z').getUTCDay(), 1));
  assert.equal(d.reduce((s, b) => s + m.METRICS.revenue.fn(b.recs), 0), total); assert.equal(w.reduce((s, b) => s + m.METRICS.revenue.fn(b.recs), 0), total);
});
test('previous period has equal length; channel shares sum to 100', async () => {
  const m = await load(); const p = m.previousRange(m.resolveRange(m.defaultFilters())); assert.deepEqual(p, { start: '2026-10-08', end: '2026-11-06' });
  const s = m.share(m.TRANSACTIONS, 'channel'); assert.ok(Math.abs(s.reduce((a, x) => a + x.pct, 0) - 100) < 1e-9);
  assert.deepEqual(m.insights(null, [], []), []);
});
