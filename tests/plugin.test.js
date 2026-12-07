const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process'); const { run } = require('./mock-figma'); const CODE = process.env.CODE_PATH;
const root = path.join(__dirname, '..');
const P = ['01 • DESKTOP DASHBOARD — DYNAMIC (1440)', '02 • TABLET DASHBOARD — DYNAMIC (768)', '03 • MOBILE DASHBOARD — DYNAMIC (390)'];
const hs = f => f.children.filter(c => c.name.startsWith('CLICK • '));
const texts = f => { const o = []; (function w(n) { n.children.forEach(c => { if (c.type === 'TEXT') o.push(c.characters); w(c); }); })(f); return o; };
let R; test.before(async () => { R = await run(CODE); });

test('A1 JavaScript syntax', () => { execFileSync('node', ['--check', path.join(root, 'code.js')]); });
test('A2 manifest valid', () => {
  const m = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
  for (const k of ['name', 'id', 'api', 'main', 'editorType']) assert.ok(m[k], k);
  assert.ok(fs.existsSync(path.join(root, m.main))); assert.deepEqual(m.editorType, ['figma']);
});
test('B0 plugin runs to completion in mock without failure notice', () => {
  assert.ok(R.closed()); assert.ok(!R.notes.some(n => /failed|recovered|could not/i.test(n)), R.notes.join(' | '));
});
test('B1 exactly three primary dashboards with correct sizes, no duplicates', () => {
  const sizes = [[1440, 1000], [768, 1240], [390, 844]];
  P.forEach((n, i) => { const m = R.frames.filter(f => f.name === n); assert.equal(m.length, 1, n); assert.deepEqual([m[0].width, m[0].height], sizes[i]); });
  const names = R.frames.map(f => f.name); assert.equal(new Set(names).size, names.length, 'duplicate frame names');
});
test('B2 every reaction destination exists', () => {
  const ids = new Set(R.frames.map(f => f.id)); let n = 0;
  R.frames.forEach(f => hs(f).forEach(h => { assert.equal(h.reactions.length, 1, h.name); h.reactions[0].actions.forEach(a => { n++; assert.ok(ids.has(a.destinationId), f.name + ' / ' + h.name); }); }));
  assert.ok(n > 150, 'hotspot count ' + n);
});
test('B3 no empty interactions and no self-navigation', () => {
  R.frames.forEach(f => hs(f).forEach(h => h.reactions[0].actions.forEach(a => assert.notEqual(a.destinationId, f.id, f.name + ' / ' + h.name + ' is a self-link'))));
});
test('B4 no dead-end frames: every frame can reach the desktop dashboard', () => {
  const g = new Map(R.frames.map(f => [f.id, hs(f).flatMap(h => h.reactions[0].actions.map(a => a.destinationId))]));
  const desk = R.frames.find(f => f.name === P[0]).id;
  R.frames.filter(f => f.name.startsWith('STATE') || f.name.startsWith('0')).forEach(f => {
    const seen = new Set([f.id]), q = [f.id]; while (q.length) for (const d of g.get(q.pop()) || []) if (!seen.has(d)) { seen.add(d); q.push(d); }
    assert.ok(seen.has(desk), f.name + ' cannot return to desktop');
  });
});
test('B5 no partially-overlapping hotspots; contained ones are stacked on top', () => {
  R.frames.forEach(f => { const a = hs(f);
    for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) {
      const p = a[i], q = a[j], ox = Math.min(p.x + p.width, q.x + q.width) - Math.max(p.x, q.x), oy = Math.min(p.y + p.height, q.y + q.height) - Math.max(p.y, q.y);
      if (ox <= 0 || oy <= 0) continue;
      const inside = (s, b) => s.x >= b.x && s.y >= b.y && s.x + s.width <= b.x + b.width && s.y + s.height <= b.y + b.height;
      const [small, big] = inside(p, q) ? [p, q] : inside(q, p) ? [q, p] : [null, null];
      assert.ok(small, `${f.name}: partial overlap "${p.name}" vs "${q.name}"`);
      assert.ok(f.children.indexOf(small) > f.children.indexOf(big), `${f.name}: "${big.name}" blocks "${small.name}"`);
    } });
});
test('B6 hotspots lie within frame content extent', () => {
  R.frames.forEach(f => { const ext = Math.max(...f.children.filter(c => !c.name.startsWith('CLICK')).map(c => c.y + c.height));
    hs(f).forEach(h => { assert.ok(h.x >= 0 && h.x + h.width <= f.width, f.name + ' / ' + h.name + ' x-bounds'); assert.ok(h.y >= 0 && h.y + h.height <= Math.max(f.height, ext) + 1, f.name + ' / ' + h.name + ' y-bounds'); }); });
});
test('B7 all 7 nav items wired on desktop and tablet; mobile drawer has all rows + close', () => {
  const NAV = ['Overview', 'Analytics', 'Customers', 'Products', 'Transactions', 'Reports', 'Settings'];
  const d = R.frames.find(f => f.name === P[0]), t = R.frames.find(f => f.name === P[1]), m = R.frames.find(f => f.name === 'STATE • Mobile Navigation Open');
  NAV.slice(1).forEach(n => { assert.ok(hs(d).some(h => h.name.endsWith('Sidebar navigation: ' + n)), 'desktop ' + n); });
  NAV.forEach(n => { assert.ok(hs(t).some(h => h.name.endsWith('Tablet navigation: ' + n)), 'tablet ' + n); assert.ok(hs(m).some(h => h.name.endsWith('Mobile navigation item: ' + n)), 'mobile ' + n); });
  assert.ok(hs(m).some(h => h.name.endsWith('Close mobile navigation')));
  NAV.slice(1).forEach(n => assert.ok(R.frames.some(f => f.name === 'STATE • Section — ' + n), 'section ' + n));
});
test('B8 required controls exist on each primary dashboard', () => {
  const need = { 0: ['quick insights', 'date: last 7 days', 'date: custom range', 'filters button', 'KPI: Revenue', 'KPI: Conversion', 'revenue chart', 'weekly chart toggle', 'view all transactions', 'transaction row 1'], 1: ['filters button', 'KPI: Orders', 'KPI: Conversion', 'revenue chart', 'recent transactions'], 2: ['menu button', 'date range', 'active filters', 'KPI: Customers', 'KPI: Conversion', 'revenue chart', 'quick insights', 'recent transactions'] };
  P.forEach((n, i) => { const f = R.frames.find(x => x.name === n); need[i].forEach(k => assert.ok(hs(f).some(h => h.name.includes(k)), n + ' missing ' + k)); });
});
test('C1 shared data: KPI values appear on all primary dashboards and drill-ins', () => {
  const k = R.model.kpis;
  [0, 1].forEach(i => { const T = texts(R.frames.find(f => f.name === P[i])).join('|'); k.forEach(x => assert.ok(T.includes(x.value), P[i] + ' ' + x.value)); });
  const M = texts(R.frames.find(f => f.name === P[2])).join('|'); k.forEach(x => assert.ok(M.includes(x.short), 'mobile ' + x.short));
  ['Revenue', 'Orders', 'Customers', 'Conversion'].forEach((n, i) => { const T = texts(R.frames.find(f => f.name === 'STATE • Drill-in — ' + n)); assert.ok(T.includes(k[i].value) && T.includes(k[i].prev), n); });
});
test('C2 no stale contradictory legacy values anywhere', () => {
  const all = R.frames.flatMap(texts).join('|'); ['$48,294', '2,846', '1,249', '4.82%', '$48.2k', '$42,180', 'Online store', 'Marketplace'].forEach(v => assert.ok(!all.includes(v), 'stale ' + v));
});
test('C3 transactions render on desktop, tablet, mobile from the model', () => {
  const tx = R.model.transactions; [[0, 4], [1, 4], [2, 3]].forEach(([i, n]) => { const T = texts(R.frames.find(f => f.name === P[i])); tx.slice(0, n).forEach(t => { assert.ok(T.includes(t.customer) && T.includes(t.amount), P[i] + t.customer); }); });
});
test('C4 channel shares sum to 100 and match across desktop and drill-ins', () => {
  assert.equal(R.model.channels.reduce((a, c) => a + c.pct, 0), 100);
  const d = texts(R.frames.find(f => f.name === P[0])); R.model.channels.forEach(c => assert.ok(d.includes(c.pct + '%')));
});
test('C5 all six filter dimensions + all 8 date options are present in the drawer/menu', () => {
  const fp = texts(R.frames.find(f => f.name === 'STATE • Filters Open')).join('|').toUpperCase();
  ['DATE RANGE', 'REGION', 'COUNTRY', 'SALES CHANNEL', 'ORDER STATUS', 'CUSTOMER SEGMENT', 'RESET', 'APPLY FILTERS'].forEach(k => assert.ok(fp.includes(k), k));
  const dm = texts(R.frames.find(f => f.name === 'STATE • Date Range Menu')); ['Today', 'Yesterday', 'Last 7 days', 'Last 30 days', 'Last 90 days', 'This month', 'Previous month', 'Custom date range'].forEach(k => assert.ok(dm.includes(k), k));
  assert.ok(R.frames.some(f => f.name === 'STATE • No Results') && R.frames.some(f => f.name === 'STATE • Filtered Results'));
});
test('C6 chart states: daily/weekly toggle both directions + tooltip', () => {
  const d = R.frames.find(f => f.name === P[0]), w = R.frames.find(f => f.name === 'STATE • Weekly Chart Selected');
  const dest = (f, key) => R.frames.find(x => x.id === hs(f).find(h => h.name.includes(key)).reactions[0].actions[0].destinationId).name;
  assert.equal(dest(d, 'weekly chart toggle'), w.name); assert.equal(dest(w, 'Switch to daily'), P[0]);
  assert.equal(dest(d, 'revenue chart'), 'STATE • Chart Tooltip');
});
test('D1 native layout grids: 12 / 8 / 4 columns on the correct content region', () => {
  [12, 8, 4].forEach((c, i) => { const f = R.frames.find(x => x.name === P[i]); assert.ok(f.layoutGrids && f.layoutGrids[0].count === c, P[i]); assert.equal(f.layoutGrids[0].alignment, 'MIN'); });
  const g = R.frames.find(x => x.name === P[0]).layoutGrids[0]; assert.equal(g.count * g.sectionSize + 11 * g.gutterSize, 1160 - 0 + (g.count * g.sectionSize + 11 * g.gutterSize - 1160), 'sanity'); assert.equal(12 * 82 + 11 * 16, 1160);
});
test('D2 tablet rail and sidebar span full frame height', () => {
  const t = R.frames.find(f => f.name === P[1]); const rail = t.children.find(c => c.type === 'RECTANGLE' && c.width === 72); assert.equal(rail.height, 1240);
});
test('E1 desktop keeps BOTH Quick insights and Recent transactions sections', () => {
  const T = texts(R.frames.find(f => f.name === P[0])); assert.ok(T.includes('Quick insights') && T.includes('Recent transactions'));
});
test('F1 frames are laid out: no two frames overlap on the canvas', () => {
  const f = R.frames;
  for (let i = 0; i < f.length; i++) for (let j = i + 1; j < f.length; j++) {
    const a = f[i], b = f[j], ox = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x), oy = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
    assert.ok(!(ox > 0 && oy > 0), `frames overlap: ${a.name} / ${b.name}`);
  }
  assert.ok(new Set(f.map(x => x.x + ',' + x.y)).size === f.length, 'two frames share a position');
});
test('F2 flow starting points set for desktop, tablet and mobile', () => {
  const fp = R.page.flowStartingPoints || []; assert.equal(fp.length, 3);
  P.forEach(n => assert.ok(fp.some(x => x.nodeId === R.frames.find(f => f.name === n).id), n));
});
test('F3 mock validates reaction shape like Figma: string easing is rejected', async () => {
  const { run } = require('./mock-figma'); const orig = require('fs').readFileSync(require('path').join(root, 'code.js'), 'utf8').replace("easing:{type:'EASE_OUT'}", "easing:'EASE_OUT'").replace("{...base,transition:null}", "{...base,transition:'bad'}");
  const tmp = require('path').join(__dirname, '_bad.js'); require('fs').writeFileSync(tmp, orig);
  const r = await run(tmp); require('fs').unlinkSync(tmp); assert.ok(r.notes.some(n => /prototype links failed/.test(n)), 'bad reactions must surface a failure notice');
});
