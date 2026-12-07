// DEMONSTRATION DATA — deterministic, generated (no real customers). Single source of truth for every view.
export const TODAY = '2026-12-06'; // fixed "today" so results are reproducible
export const OPTIONS = {
  region: { 'North America': ['United States', 'Canada'], 'Europe': ['United Kingdom', 'Germany', 'France'], 'Asia Pacific': ['India', 'Japan', 'Australia'] },
  channel: ['Direct', 'Social', 'Referral'],
  status: ['Completed', 'Pending', 'Refunded'],
  segment: ['New', 'Returning', 'Enterprise']
};
export const PRESETS = ['Today', 'Yesterday', 'Last 7 days', 'Last 30 days', 'Last 90 days', 'This month', 'Previous month', 'Custom date range'];
export const PRODUCTS = [['Wireless headphones', 120], ['Smart watch series 5', 300], ['Everyday backpack', 65], ['Ceramic travel mug', 18]];
const NAMES = ['Olivia Rhye', 'Phoenix Baker', 'Lana Steiner', 'Demi Wilkinson', 'Candice Wu', 'Natali Craig', 'Drew Cano', 'Orlando Diggs', 'Andi Lane', 'Kate Morrison', 'Koray Okumus', 'Ava Wright', 'Mia Hong', 'Noah Patel', 'Liam Chen', 'Zara Khan', 'Ethan Ross', 'Isla Novak', 'Omar Haddad', 'Priya Nair', 'Hugo Martin', 'Sofia Rossi', 'Kenji Sato', 'Chloe Evans'];
export const addDays = (iso, n) => { const d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
export const daysBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
function rng(seed) { return () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296; }
const pick = (r, arr, w) => { const x = r(); if (!w) return arr[Math.floor(x * arr.length)]; let a = 0; for (let i = 0; i < arr.length; i++) { a += w[i]; if (x < a) return arr[i]; } return arr[arr.length - 1]; };
export function buildTransactions() {
  const r = rng(20261206), out = []; const regions = Object.keys(OPTIONS.region);
  for (let off = -91; off <= 0; off++) {
    const date = addDays(TODAY, off), n = 4 + Math.floor(r() * 5) + (off > -10 ? 1 : 0);
    for (let i = 0; i < n; i++) {
      const region = pick(r, regions, [.5, .3, .2]), country = pick(r, OPTIONS.region[region]);
      const [product, price] = pick(r, PRODUCTS, [.3, .15, .25, .3]), qty = 1 + Math.floor(r() * 3), amount = price * qty;
      out.push({ id: 'TX-' + String(out.length + 1).padStart(4, '0'), date, time: String(8 + Math.floor(r() * 12)).padStart(2, '0') + ':' + String(Math.floor(r() * 60)).padStart(2, '0'),
        customer: pick(r, NAMES), region, country, channel: pick(r, OPTIONS.channel, [.48, .32, .2]), status: pick(r, OPTIONS.status, [.78, .14, .08]),
        segment: pick(r, OPTIONS.segment, [.3, .5, .2]), product, qty, amount, cost: Math.round(amount * (0.45 + r() * 0.2)), sessions: 8 + Math.floor(r() * 23) });
    }
  }
  return out;
}
export const TRANSACTIONS = buildTransactions();
