// Quarrel: siblings who live in one house fight at night: they shake, and a cloud of dust and stars hides the two of them.
// Words kept here: isSiblingOf (plan.siblings).
import { mk, why } from '../scene/svg.js';

let S;
const clouds = new Map();     // 'a|b' -> the cloud over two siblings who are fighting

// Who fights now: pairs of siblings in one house, at home, at night.
function find(night) {
  const { plan, L } = S;
  const where = S.w.trip.where, u = S.u;
    const fights = [];
    if (night) for (const [a, kin] of Object.entries(plan.siblings || {})) for (const b of kin) {
      if (a < b && L.home.get(a) === L.home.get(b) && !L.home.get(a)?.lot && where(a, u).mode === 'home' && where(b, u).mode === 'home') fights.push([a, b]);
    }
  return fights;
}

// The fight itself: one cloud for each pair, over the two of them (small, as they are inside the house).
function paint(fights, now) {
  const { plan, layers, people } = S;
  const fightClouds = clouds;
    const live = new Set();
    for (const [a, b] of fights) {
      const pa = people.get(a), pb = people.get(b);
      if (!pa?.cur || !pb?.cur) continue;
      const key = `${a}|${b}`; live.add(key);
      let c = fightClouds.get(key);
      if (!c) {
        c = mk('g', { class: 'fight', 'data-fight': key }, layers.fx);
        for (const [x, y, r] of [[-7, 2, 7], [6, 3, 8], [0, -5, 7.5], [-1, 7, 6]]) mk('circle', { cx: x, cy: y, r, fill: '#fff', stroke: '#1c2a3a', 'stroke-width': 1.2 }, c);
        for (const [x, y, k] of [[-14, -8, 1], [14, -6, 0.8], [3, -16, 0.9]]) mk('polygon', { class: 'star', points: '0,-5 1.4,-1.4 5,0 1.4,1.4 0,5 -1.4,1.4 -5,0 -1.4,-1.4', transform: `translate(${x} ${y}) scale(${k})`, fill: '#ffd84a', stroke: '#1c2a3a', 'stroke-width': 0.8 }, c);
        { const name = (id) => plan.people.find((q) => q.id === id)?.label ?? id, w = S.words, sibling = S.term('Quarrel', 'sibling');
          why(c, w('street-fight-head'), w('street-fight-lead', { a: name(a), b: name(b) }), { facts: [S.propertyWords(sibling), w('street-chip-same-house'), w('street-chip-night')], rows: [{ id: a }, { id: b }] }); }
        fightClouds.set(key, c);
      }
      const k = 0.6 + 0.08 * Math.sin(now / 70);
      c.setAttribute('transform', `translate(${((pa.cur.x + pb.cur.x) / 2).toFixed(1)} ${((pa.cur.y + pb.cur.y) / 2 - 6).toFixed(1)}) rotate(${(Math.sin(now / 110) * 9).toFixed(1)}) scale(${k.toFixed(2)})`);
    }
    for (const [key, c] of fightClouds) if (!live.has(key)) { c.remove(); fightClouds.delete(key); }
}

export default {
  id: 'quarrel',
  roles: { requires: ['isSiblingOf (plan.siblings)'], supports: ['dwelling'] },
  install(scene) { S = scene; },
  find, paint, keys: () => [...clouds.keys()],
};
