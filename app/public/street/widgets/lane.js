// Lane: the main road's name and the side streets, one for each house that says a street of its own, with their signs.
// Words kept here: the street part of a house's address.
import { mk, trim } from '../scene/svg.js';

let S;

function drawGround() {
  const { L, layers } = S;
    // The main road is named for the street of the first house that says an address (owner, 2026-12-19: "make the main road the main street name, and then add the up
    // streets only when a house has a street name that is different than the first"); a house on any other street has a lane up from the road, named for it, to the
    // left of the house (between the houses), its sign on a post. A house with no address, and every building (a building has none in the world), is on the main street.
    const streetOf = (address) => (address ? String(address).replace(/^\s*\d+[\w-]*\s+/, '').trim() : '');
    const mainStreet = streetOf((L.houses.find((h) => streetOf(h.address)) || {}).address) || 'Main St';
    // The signs only explain the cross streets, so they are small and quiet (owner, 2026-12-19): 10 px, regular, no outline, a slim border.
    const sign = (px, dy, name, who, what) => {
      const g = mk('g', { class: 'lane-sign', 'data-lane': who }, layers.ground), w = Math.max(24, Math.min(90, name.length * 4.2 + 6));   // 7.5 px text is about 4.1 wide a letter: the board is the word and a hair of margin
      mk('rect', { class: 'lane-post', x: px - 1, y: 274 + dy, width: 2, height: 20, fill: '#6b5b4b' }, g);
      mk('rect', { x: px - w / 2, y: 264 + dy, width: w, height: 11, rx: 2, fill: '#4f8a68', stroke: '#e8efe9', 'stroke-width': 0.5 }, g);
      const t = mk('text', { x: px, y: 272.4 + dy, 'text-anchor': 'middle', 'font-size': 7.5, fill: '#fff', 'font-weight': 400, 'stroke': 'none' }, g); t.textContent = trim(name, Math.floor((w - 4) / 4.2));
      mk('title', {}, g).textContent = `${name}: ${what}`;
    };
    sign(60, 0, mainStreet, 'main', 'the main street');
    for (const h of L.houses) {
      const name = streetOf(h.address);
      if (!name || name === mainStreet) continue;
      const cx = h.x - 15;
      mk('rect', { class: 'road lane', x: cx - 12, y: 252, width: 24, height: 48, fill: '#4a5562' }, layers.ground);
      mk('line', { class: 'lane-line', x1: cx, x2: cx, y1: 256, y2: 296, stroke: '#f4d35e', 'stroke-width': 2, 'stroke-dasharray': '8 8' }, layers.ground);
      sign(cx - 17, 0, name, `house ${h.i}`, `the street house ${h.i} is on`);
    }
}

export default {
  id: 'lane',
  roles: { requires: ['hasAddress (a house\'s address)'], supports: ['dwelling'] },
  install(scene) { S = scene; },
  drawGround,
};
