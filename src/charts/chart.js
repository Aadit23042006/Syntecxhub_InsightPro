import { h } from '../components/format.js';
const NS = 'http://www.w3.org/2000/svg';
const s = (t, a = {}) => { const e = document.createElementNS(NS, t); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); return e; };
const niceMax = v => { const p = 10 ** Math.floor(Math.log10(v || 1)), n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p; };
// points: [{key,label,value,text,change}] ; real data only — tooltip is built from the hovered point.
export function renderChart(box, { points, label, type = 'bar', fmtAxis, unit }) {
  box.replaceChildren(); box.classList.add('chart-box');
  const vals = points.map(p => p.value);
  if (!points.length || vals.every(v => !v)) { box.append(h('p', { class: 'empty', role: 'status' }, 'No data for the selected filters.')); return; }
  const W = Math.max(Math.floor(box.clientWidth) || 300, 220), H = 240, L = 50, R = 10, T = 10, B = 28, pw = W - L - R, ph = H - T - B, max = niceMax(Math.max(...vals));
  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', height: H, role: 'group', 'aria-label': `${label}. ${points.length} ${unit}s. Use arrow keys to move between points.` });
  for (let i = 0; i <= 4; i++) { const y = T + ph - (ph * i) / 4; svg.append(s('line', { x1: L, x2: W - R, y1: y, y2: y, class: 'grid' })); const t = s('text', { x: L - 6, y: y + 4, 'text-anchor': 'end', class: 'axis' }); t.textContent = fmtAxis(max * i / 4); svg.append(t); }
  const n = points.length, slot = pw / n, bw = Math.min(48, Math.max(2, slot * .68));
  const X = i => L + slot * (i + .5), Y = v => T + ph * (1 - v / max);
  const tickEvery = Math.ceil(n / Math.max(2, Math.floor(pw / 70)));
  points.forEach((p, i) => { if (i % tickEvery === 0) { const t = s('text', { x: X(i), y: H - 8, 'text-anchor': 'middle', class: 'axis' }); t.textContent = p.short; svg.append(t); } });
  if (type === 'line') {
    const d = points.map((p, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(p.value).toFixed(1)}`).join(' ');
    svg.append(s('path', { d: `${d} L${X(n - 1)} ${T + ph} L${X(0)} ${T + ph} Z`, class: 'area' }), s('path', { d, class: 'line' }));
  }
  const tip = h('div', { class: 'tooltip', role: 'tooltip', hidden: true }), sum = h('p', { class: 'chart-summary', 'aria-live': 'polite' }, 'Hover, focus or tap a point for details.');
  let pinned = -1, active = 0; const gs = [];
  const show = i => {
    const p = points[i]; tip.replaceChildren(h('strong', {}, p.label), h('span', {}, p.text), h('em', {}, p.change)); tip.hidden = false;
    const tw = tip.offsetWidth, th = tip.offsetHeight, cx = type === 'line' ? X(i) : X(i), top = Y(p.value);
    tip.style.left = Math.min(Math.max(cx - tw / 2, 0), W - tw) + 'px'; tip.style.top = Math.max(top - th - 10, 0) + 'px';
  };
  const hide = () => { if (pinned >= 0) show(pinned); else tip.hidden = true; };
  const focusPoint = i => { gs[active].setAttribute('tabindex', '-1'); active = i; gs[i].setAttribute('tabindex', '0'); gs[i].focus(); };
  points.forEach((p, i) => {
    const g = s('g', { tabindex: i === 0 ? '0' : '-1', role: 'button', 'aria-pressed': 'false', 'aria-label': `${p.label}: ${p.text}. ${p.change}`, class: 'pt', 'data-value': p.value, 'data-label': p.label });
    g.append(s('rect', { x: L + slot * i, y: T, width: slot, height: ph, class: 'hit' }));
    if (type === 'bar') g.append(s('rect', { x: X(i) - bw / 2, y: Y(p.value), width: bw, height: Math.max(0, T + ph - Y(p.value)), rx: Math.min(4, bw / 2), class: 'mark' }));
    else g.append(s('circle', { cx: X(i), cy: Y(p.value), r: n > 40 ? 2.5 : 4, class: 'mark' }));
    g.addEventListener('pointerenter', () => show(i)); g.addEventListener('pointerleave', hide); g.addEventListener('focus', () => { active = i; show(i); }); g.addEventListener('blur', hide);
    g.addEventListener('click', () => { const was = pinned === i; gs.forEach(x => { x.classList.remove('sel'); x.setAttribute('aria-pressed', 'false'); }); pinned = was ? -1 : i; if (!was) { g.classList.add('sel'); g.setAttribute('aria-pressed', 'true'); sum.textContent = `Selected ${p.label}: ${p.text} · ${p.change}`; show(i); } else { sum.textContent = 'Selection cleared.'; tip.hidden = true; } });
    gs.push(g); svg.append(g);
  });
  svg.addEventListener('keydown', e => {
    const k = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: n - 1 }[e.key];
    if (k !== undefined) { e.preventDefault(); focusPoint(Math.min(n - 1, Math.max(0, k))); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); gs[active].dispatchEvent(new Event('click')); }
    else if (e.key === 'Escape' && pinned >= 0) { gs[pinned].dispatchEvent(new Event('click')); }
  });
  box.append(svg, tip, sum);
}
