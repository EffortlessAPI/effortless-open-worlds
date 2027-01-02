// The edit pencil on a thing a visualizer draws, as on the world's graph and the street: pointed at for a moment, or pressed, it opens that
// individual's card beside it (card.js). Shared by every visualizer that draws one, never copied (owner, 2026-12-19, of the Fair: "it should have
// an edit pencil just like the main world graph").
//   pencil(parent, { x, y, label, open, title })   draws it at (x, y) inside `parent`; open(itsElement) opens the card; title, if given, is what its
//   hover says (a page's own words), else "Edit <label>". Returns the pencil's <g>.
// It shows while the pointer is on what it belongs to (the nearest `.thing`, or `parent`), or while that is picked (`.picked`), and is always there
// for a touch screen, which has no pointer to rest.
import { mk } from './svg.js';

const STYLE = 'scene-pencil-style';
// Where the pointer last really moved to, and when (a move to the same place, which a browser sends when the page moves under a still pointer, is no move).
let moved = { t: 0, x: NaN, y: NaN };
// Somebody who drags and lets go points at nothing: a pencil that comes up under the pointer there (on whoever stands where they dropped) is not pointed at until the
// pointer has gone on from where it let go (2027-01-01, the Fair: a drop beside the height board opened the card of whoever was being measured).
let pressed = null, letGo = null;
document.addEventListener('pointerdown', (e) => { pressed = { x: e.clientX, y: e.clientY, dragged: false }; letGo = null; }, { capture: true, passive: true });
for (const end of ['pointerup', 'pointercancel']) document.addEventListener(end, (e) => { if (pressed?.dragged) { letGo = { x: e.clientX, y: e.clientY }; moved.t = -Infinity; } pressed = null; }, { capture: true, passive: true });
document.addEventListener('pointermove', (e) => {
  if (e.clientX === moved.x && e.clientY === moved.y) return;
  const held = e.buttons !== 0;
  if (held && pressed && Math.hypot(e.clientX - pressed.x, e.clientY - pressed.y) > 5) pressed.dragged = true;
  if (letGo && Math.hypot(e.clientX - letGo.x, e.clientY - letGo.y) > 24) letGo = null;
  moved = { t: held || letGo ? -Infinity : performance.now(), x: e.clientX, y: e.clientY };
}, { capture: true, passive: true });
// The last real move of the pointer, a new one each time: what opens by itself when it is pointed at (a pencil's card, the street's popups) asks it, so that
// a thing drawn under a pointer that lies still opens nothing.
export const lastMove = () => moved;
function style() {
  if (document.getElementById(STYLE)) return;
  const s = document.createElement('style');
  s.id = STYLE;
  s.textContent = `.scene-pencil { opacity: 0; transition: opacity .12s; cursor: pointer; }
:hover > .scene-pencil, .picked .scene-pencil, .scene-pencil:hover, .scene-pencil:focus-visible { opacity: 1; }
@media (hover: none) { .scene-pencil { opacity: 1; } }`;
  document.head.append(s);
}

export function pencil(parent, { x, y, label, open, r = 10, title = null }) {
  style();
  const g = mk('g', { class: 'pencil scene-pencil', transform: `translate(${x} ${y})`, tabindex: 0, role: 'button', 'aria-label': `Edit ${label}` }, parent);
  mk('circle', { r, fill: '#17635a', stroke: '#fff', 'stroke-width': 1.5 }, g);
  mk('path', { d: 'M-4 4 L-3 1 L2 -4 L4 -2 L-1 3 Z M1 -3 L3 -1', fill: '#fff', stroke: '#fff', 'stroke-width': 0.8, 'stroke-linejoin': 'round' }, g);
  mk('title', {}, g).textContent = title ?? `Edit ${label}`;
  let wait = null;
  const go = () => { clearTimeout(wait); open(g); };
  // (pointed at for a moment means the pointer came to rest on it: a pencil on something moving, a train, that slides under a pointer resting
  // elsewhere is not pointed at, and opens nothing; owner, 2026-12-22, the Valley Flyer film: Old Bess's card opened as she ran under the pointer)
  const where = () => { const r = g.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  g.addEventListener('pointerenter', () => {
    clearTimeout(wait);
    if (performance.now() - moved.t > 300) return;           // (the pointer was resting: the pencil came to it, carried by a train that ran or stopped there)
    const at = where();
    wait = setTimeout(() => { const now = where(); if (Math.hypot(now.x - at.x, now.y - at.y) < 4) go(); }, 220);
  });
  g.addEventListener('pointerleave', () => clearTimeout(wait));
  g.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); go(); });
  g.addEventListener('click', (e) => e.stopPropagation());              // the press opened it: the click after it picks nothing
  g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  return g;
}
