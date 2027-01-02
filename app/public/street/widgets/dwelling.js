// Dwelling: the world's homes, who lives in each, where each lives inside a house, the plate on its roof, the lit windows, and the empty lot.
// Words kept here: households (plan.households: the world's Houses, each with its number and street), who lives at each (lives at, as the world says),
// and the lot (plan.nowhere: whoever the world says lives nowhere). Who lives where is the world's (plan.js); this draws it.
import { mk, trim, why } from '../scene/svg.js';
import { LAWN_Y, DOWN_Y, DOOR_Y, HOUSE_TOP, PALETTE } from '../scene/constants.js';

let S;
const LOT_W = 150;

// The houses, side by side from x = 40, each as wide as the people in it, and the empty lot after the last: whoever lives nowhere the world says stands on
// it, and somebody dragged onto it has a new home there. Returns them and where the row ends.
function arrange() {
  const { plan } = S;
  // A house grows with the people in it: wider by 56 a head, and a storey's worth taller (more room between the floors for the words of the links) from the third.
  const houseSize = (n) => ({ w: Math.max(176, n * 56 + 44), top: HOUSE_TOP - 12 * Math.min(2, Math.max(0, n - 2)) });
  const houses = plan.households.map((h) => { const n = h.members.length, z = houseSize(n); return { ...h, w: z.w, top: z.top, up: z.top + 32, floor: z.top + 84, inX: Math.min(60, z.w / 2 - 34) }; });
  houses.push({ lot: true, id: 'lot', members: plan.nowhere, guests: [], w: Math.max(LOT_W, plan.nowhere.length * 56 + 44), top: HOUSE_TOP, up: HOUSE_TOP + 32, floor: HOUSE_TOP + 84, inX: 0 });
  let x = 40;
  houses.forEach((h, i) => { h.i = i; h.x = x; h.cx = x + h.w / 2; x += h.w + 30; h.spots = Object.fromEntries(h.members.map((m, j) => [m, { x: h.cx + (j - (h.members.length - 1) / 2) * Math.min(56, (h.w - 44) / Math.max(1, h.members.length)), y: LAWN_Y }])); });
  return { houses, x };
}

// Where each lives inside a house (up to four): children upstairs, parents downstairs, in the corners; on the lot, they stand on the grass.
function settle() {
  const { plan, L } = S;
  for (const h of L.houses) {
    h.nests = {};
    if (h.lot) { for (const m of h.members) h.nests[m] = { ...h.spots[m] }; continue; }
    // each person in a place of their own (a place is a spot in the house, never a shared object: two people drawn on one spot hide each other). Past six they share.
    const kids = h.members.filter((m) => (plan.parents[m] || []).some((p) => h.members.includes(p)));
    const adults = h.members.filter((m) => !kids.includes(m));
    const spot = (right, up) => ({ x: right === null ? h.cx : right ? h.cx + h.inX : h.cx - h.inX, y: up ? h.up : DOWN_Y });
    const slots = { down: [spot(false, false), spot(true, false), spot(null, false), spot(false, true), spot(true, true), spot(null, true)], up: [spot(false, true), spot(true, true), spot(null, true), spot(false, false), spot(true, false), spot(null, false)] };
    const taken = [];
    const give = (m, order) => { const i = order.findIndex((c) => !taken.some((t) => t.x === c.x && t.y === c.y)); const c = order[i === -1 ? taken.length % order.length : i]; taken.push(c); h.nests[m] = c; };
    for (const m of adults) give(m, slots.down);
    for (const m of kids) give(m, slots.up);
  }
  for (const h of L.houses) h.members.forEach((m) => L.home.set(m, h));
}

function draw() {
  const { L, layers } = S;
  const words = S.words;
  for (const h of L.houses) {
    if (h.lot) { drawLot(h); continue; }
    const g = mk('g', { class: 'house', 'data-house': h.i, 'data-home': h.house }, layers.places);
    // Two floors, for up to four people: the children upstairs, the parents downstairs, in the corners (see `nests`).
    mk('rect', { x: h.x + 6, y: h.top, width: h.w - 12, height: 252 - h.top, fill: PALETTE[h.i % PALETTE.length], stroke: '#1c2a3a', 'stroke-width': 2 }, g);
    mk('line', { x1: h.x + 6, x2: h.x + h.w - 6, y1: h.floor, y2: h.floor, stroke: '#1c2a3a', 'stroke-width': 1, 'stroke-opacity': 0.35 }, g);
    mk('polygon', { points: `${h.x - 6},${h.top + 2} ${h.cx},${h.top - 62} ${h.x + h.w + 6},${h.top + 2}`, fill: '#8a4b3a', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
    mk('polygon', { points: `${h.cx - 30},${h.top - 28} ${h.cx},${h.top - 62} ${h.cx + 30},${h.top - 28}`, fill: '#fff' }, g);
    mk('rect', { x: h.cx - 9, y: DOOR_Y - 30, width: 18, height: 30, fill: '#7a4a2b', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
    // The plate on the roof is the number and street the world states of the house (while the street draws plates); a house that states neither has none.
    if (h.address) {
      const text = trim(h.address, Math.max(8, Math.floor((h.w - 40) / 6))), plateW = Math.min(h.w - 24, text.length * 6.4 + 14);
      const plate = mk('g', { class: 'address-indicator' }, g);
      mk('rect', { class: 'address-plate', x: h.cx - plateW / 2, y: h.top - 25, width: plateW, height: 17, rx: 4 }, plate);
      const t = mk('text', { class: 'address', x: h.cx, y: h.top - 12.5 }, plate); t.textContent = text;
      // Who lives here, and what the world says of why (hover the plate): each one's facts, in the world's words (S.homeChips).
      const residents = [...h.members, ...h.guests];
      const lead = !residents.length ? words('street-house-empty') : words(residents.length === 1 ? 'street-house-lead-one' : 'street-house-lead', { count: residents.length });
      why(plate, h.address, lead, { rows: residents.map((m) => ({ id: m, chips: [...S.homeChips(m, h.house), ...(h.guests.includes(m) ? [words('street-home-guest', { address: S.plan.households[S.plan.homeOf[m]]?.address || S.labelOf(S.plan.households[S.plan.homeOf[m]]?.house) })] : [])] })) });
    }
    h.windows = [h.x + 14, h.x + h.w - 36].map((wx) => mk('rect', { class: 'window', x: wx, y: h.top + 14, width: 22, height: 20 }, g));
  }
}

// The empty lot: a patch of grass with a small sign. Whoever lives nowhere the world says stands on it; a drop on it is a new home with the world's next number.
function drawLot(h) {
  const words = S.words, g = mk('g', { class: 'lot', 'data-house': h.i }, S.layers.places);
  mk('rect', { class: 'lot-grass', x: h.x + 6, y: 236, width: h.w - 12, height: 16, rx: 3 }, g);
  mk('rect', { class: 'lot-post', x: h.cx - 1.5, y: 196, width: 3, height: 42, fill: '#6b5b4b' }, g);
  mk('rect', { class: 'lot-board', x: h.cx - 44, y: 182, width: 88, height: 20, rx: 3 }, g);
  const t = mk('text', { class: 'lot-word', x: h.cx, y: 196 }, g); t.textContent = trim(words('street-lot-sign'), 16);
  why(g, words('street-lot-title'), words(h.members.length ? 'street-lot-lead' : 'street-lot-empty-lead'), { rows: h.members.map((m) => ({ id: m })) });
  h.windows = [];
}

// The terms a new home on the lot is said with, as the catalog binds them to this widget's roles: that it is a home, its number, its street, and whose it is.
const newHomeTerms = () => ['home', 'number', 'street', 'stated'].map((role) => S.term('Dwelling', role));

// A house's windows are lit while somebody is at home in it.
function light(home) { for (const h of S.L.houses) for (const w of h.windows) w.classList.toggle('occupied', home.has(h.i)); }

export default {
  id: 'dwelling',
  roles: { requires: ['an individual that is a Person, who lives at a home of the world or nowhere it says'], supports: ['gathering', 'quarrel', 'ring'] },
  install(scene) { S = scene; },
  arrange, settle, draw, light, newHomeTerms,
};
