// Dwelling: the houses, who lives with whom, where each lives inside a house, the address plate on its roof and the lit windows.
// Words kept here: households (plan.households), address, the marriage and parent links that put people under one roof (in plan.js).
import { mk, trim, why } from '../scene/svg.js';
import { LAWN_Y, DOWN_Y, DOOR_Y, HOUSE_TOP, PALETTE } from '../scene/constants.js';

let S;

// The houses, side by side from x = 40: each as wide as the people in it. Returns them and where the row ends.
function arrange() {
  const { plan } = S;
    // and which house they are at is chosen at random whenever the street is laid out and at every new day.
    const guests = plan.households.map(() => []);
    for (const [child, idx] of Object.entries(plan.shared)) for (const i of idx.slice(1)) guests[i].push(child);
    // A house grows with the people in it: wider by 56 a head, and a storey's worth taller (more room between the floors for the words of the links) from the third.
    const houseSize = (n) => ({ w: Math.max(176, n * 56 + 44), top: HOUSE_TOP - 12 * Math.min(2, Math.max(0, n - 2)) });
    const houses = plan.households.map((h, i) => { const n = h.members.length + guests[i].length, z = houseSize(n); return { ...h, guests: guests[i], w: z.w, top: z.top, up: z.top + 32, floor: z.top + 84, inX: Math.min(60, z.w / 2 - 34) }; });
    let x = 40;
    houses.forEach((h, i) => { const all = [...h.members, ...h.guests]; h.i = i; h.x = x; h.cx = x + h.w / 2; x += h.w + 30; h.spots = Object.fromEntries(all.map((m, j) => [m, { x: h.cx + (j - (all.length - 1) / 2) * Math.min(56, (h.w - 44) / Math.max(1, all.length)), y: LAWN_Y }])); });
  return { houses, x };
}

// Where each lives inside a house (up to four): children upstairs, parents downstairs, in the corners; and which house each person is at today.
function settle() {
  const { plan, L } = S;
  const { houses } = L;
    // Where each lives inside a house: children upstairs, parents downstairs, in the corners, and past four in the middle of a floor; each person in a place of their own (a place
    // is a spot in the house, never a shared object: two people drawn on one spot hide each other, and the one behind shows only the ends of their name). Past six they share.
    for (const h of houses) {
      const kids = [...h.members, ...h.guests].filter((m) => (plan.parents[m] || []).some((p) => h.members.includes(p) || h.guests.includes(p)) || h.guests.includes(m));
      const adults = [...h.members, ...h.guests].filter((m) => !kids.includes(m));
      const spot = (right, up) => ({ x: right === null ? h.cx : right ? h.cx + h.inX : h.cx - h.inX, y: up ? h.up : DOWN_Y });
      const slots = { down: [spot(false, false), spot(true, false), spot(null, false), spot(false, true), spot(true, true), spot(null, true)], up: [spot(false, true), spot(true, true), spot(null, true), spot(false, false), spot(true, false), spot(null, false)] };
      h.nests = {};
      const taken = [];
      const give = (m, order) => { const i = order.findIndex((c) => !taken.some((t) => t.x === c.x && t.y === c.y)); const c = order[i === -1 ? taken.length % order.length : i]; taken.push(c); h.nests[m] = c; };
      for (const m of adults) give(m, slots.down);
      for (const m of kids) give(m, slots.up);
    }
    houses.forEach((h) => h.members.forEach((m) => L.home.set(m, h)));
    for (const [child, idx] of Object.entries(plan.shared)) L.home.set(child, houses[idx[Math.floor(Math.random() * idx.length)]]);
}

function draw() {
  const { plan, L, layers } = S;
    for (const h of L.houses) {
      const g = mk('g', { class: 'house', 'data-house': h.i }, layers.places);
      // Two floors, for up to four people: the children upstairs, the parents downstairs, in the corners (see `nests`).
      mk('rect', { x: h.x + 6, y: h.top, width: h.w - 12, height: 252 - h.top, fill: PALETTE[h.i % PALETTE.length], stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('line', { x1: h.x + 6, x2: h.x + h.w - 6, y1: h.floor, y2: h.floor, stroke: '#1c2a3a', 'stroke-width': 1, 'stroke-opacity': 0.35 }, g);
      mk('polygon', { points: `${h.x - 6},${h.top + 2} ${h.cx},${h.top - 62} ${h.x + h.w + 6},${h.top + 2}`, fill: '#8a4b3a', stroke: '#1c2a3a', 'stroke-width': 2 }, g);
      mk('polygon', { points: `${h.cx - 30},${h.top - 28} ${h.cx},${h.top - 62} ${h.cx + 30},${h.top - 28}`, fill: '#fff' }, g);
      mk('rect', { x: h.cx - 9, y: DOOR_Y - 30, width: 18, height: 30, fill: '#7a4a2b', stroke: '#1c2a3a', 'stroke-width': 1.5 }, g);
      // A house somebody gave an address is marked with it, on a plate on the roof; a house with none has no plate.
      if (h.address) {
        const text = trim(h.address, Math.max(8, Math.floor((h.w - 40) / 6))), plateW = Math.min(h.w - 24, text.length * 6.4 + 14);
        const plate = mk('g', { class: 'address-indicator' }, g);
        mk('rect', { class: 'address-plate', x: h.cx - plateW / 2, y: h.top - 25, width: plateW, height: 17, rx: 4 }, plate);
        const t = mk('text', { class: 'address', x: h.cx, y: h.top - 12.5 }, plate); t.textContent = text;
        // Why these people live here (hover the plate, not the house): each one's reason, as the plan decided it from the world's facts.
        why(plate, h.address, h.members.length === 1 ? 'One person lives here:' : `${h.members.length} people live here:`, { rows: h.members.map((m) => ({ id: m, chips: plan.reasons?.[m] ?? [] })) });
      }
      h.windows = [h.x + 14, h.x + h.w - 36].map((wx) => mk('rect', { class: 'window', x: wx, y: h.top + 14, width: 22, height: 20 }, g));
    }
}

// A house's windows are lit while somebody is at home in it.
function light(home) { for (const h of S.L.houses) for (const w of h.windows) w.classList.toggle('occupied', home.has(h.i)); }

export default {
  id: 'dwelling',
  roles: { requires: ['an individual that is a Person with somebody to live with, or alone'], supports: ['gathering', 'quarrel', 'ring'] },
  install(scene) { S = scene; },
  arrange, settle, draw, light,
};
