// A person as every visualizer draws one: a big head on a small body (the world's look). The body is a coat of the person's own colour (from their id),
// with arms and legs a visualizer swings as it likes; the head (a ring and the picture) is the visualizer's own, drawn after it so it is over the body.
import { mk } from './svg.js';

export const COATS = ['#e8573b', '#3b8ee8', '#46b36b', '#f0b429', '#a05bd6', '#2fb5b0', '#e86aa6', '#8a6d3b'];
export function bodyOf(outer, id) {
  const parent = mk('g', { class: 'torso' }, outer);
  const sum = [...String(id)].reduce((n, c) => n + c.charCodeAt(0), 0), coat = COATS[sum % COATS.length], ink = { stroke: '#1c2a3a', 'stroke-width': 1.4, 'stroke-linejoin': 'round' };
  const limb = (name, x, y, rect, fill) => { const l = mk('g', { class: name, transform: `translate(${x} ${y})` }, parent); for (const r of rect) mk(r[0], { ...r[1], fill, ...ink }, l); return l; };
  // legs first (behind the coat), then the coat, then the arms over it
  const legL = limb('leg', -4, 33, [['rect', { x: -2.5, y: 0, width: 5, height: 9, rx: 1.5 }], ['rect', { x: -3.5, y: 8, width: 8, height: 4, rx: 2 }]], '#34495e');
  const legR = limb('leg', 4, 33, [['rect', { x: -2.5, y: 0, width: 5, height: 9, rx: 1.5 }], ['rect', { x: -3.5, y: 8, width: 8, height: 4, rx: 2 }]], '#34495e');
  mk('rect', { class: 'coat', x: -10, y: 14, width: 20, height: 22, rx: 7, fill: coat, ...ink }, parent);
  const armL = limb('arm', -9, 17, [['rect', { x: -3, y: -1, width: 5, height: 13, rx: 2.5 }], ['circle', { cx: -0.5, cy: 13, r: 2.6 }]], coat);
  const armR = limb('arm', 9, 17, [['rect', { x: -2, y: -1, width: 5, height: 13, rx: 2.5 }], ['circle', { cx: 0.5, cy: 13, r: 2.6 }]], coat);
  return { torso: parent, legL, legR, armL, armR };
}
