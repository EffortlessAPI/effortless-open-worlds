// Sign: the neon BIG sign of a big school, the neon EMPTY sign of a school or building nobody attends, and the boards over the windows of an empty one.
// It also stages a change (a school becoming big or small, a building becoming empty) so it reads in order. Words kept here: BIG, EMPTY, plan.big, plan.empty.
import { mk, why } from '../scene/svg.js';

let S;
const GROW_MS = 700;
const staging = new Map(), seenBig = new Map(), stageTimers = new Map();
function watchBig() {
  const { plan } = S;
  const now = performance.now();
  for (const s of plan.schools) {
    const was = seenBig.get(s.id);
    if (was !== undefined && was !== s.big) {
      staging.set(s.id, { kind: s.big ? 'up' : 'down', at: now });
      for (const t of stageTimers.get(s.id) || []) clearTimeout(t);
      const again = () => { if (S.plan && S.L) S.redraw(); };
      stageTimers.set(s.id, (s.big ? [GROW_MS + 20, GROW_MS + FLICKER_MS + 40] : [FLICKER_MS + 40]).map((ms) => setTimeout(again, ms)));
    }
    seenBig.set(s.id, s.big);
  }
}
function visualBig(id, planBig) {
  const st = staging.get(id), e = st ? performance.now() - st.at : Infinity;
  if (st?.kind === 'down') { if (e < FLICKER_MS) return true; staging.delete(id); return false; }
  if (st?.kind === 'up' && e >= GROW_MS + FLICKER_MS) staging.delete(id);
  return planBig;
}
// An empty school or building (the world's EmptyBuilding) has its windows boarded up: two planks of light wood across each (owner, 2026-12-19: "The boards should be a lighter color").
// Planks hammered over a window, haphazard and uneven (owner, 2026-12-19: "make them not an exact X, it should be more haphazard and not even so that it looks like they were
// hammered up"; "the boards on the building need to be a different color than the house"): three or four planks at different slants, lengths and thicknesses, each sticking out
// a little differently, in a weathered silver-grey that no wall of the street is, with a nail at each end. The same window always gets the same planks (from where it is).
const boardUp = (g, x, y, w, h) => {
  let seed = Math.floor(x * 31 + y * 17 + w * 7) % 2147483647 || 1;
  const rnd = () => { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
  const jit = (n) => (rnd() - 0.5) * 2 * n;
  const greys = ['#b9c1c4', '#a6aeb2', '#c7cdd0', '#9fa8ac'];
  const count = 3 + (rnd() > 0.55 ? 1 : 0);
  for (let k = 0; k < count; k++) {
    const down = k % 2 === 0, third = (k + 0.5) / count;
    const x1 = x - 3 + jit(2.5), x2 = x + w + 3 + jit(2.5);
    const y1 = y + h * third - h * 0.45 + jit(4), y2 = y + h * third + h * 0.45 + jit(4);
    const [ya, yb] = down ? [y1, y2] : [y2, y1];
    const planks = mk('g', { class: 'board' }, g), width = 3.6 + rnd() * 2.6;
    mk('line', { x1, y1: ya, x2, y2: yb, stroke: '#2b3036', 'stroke-width': width + 1.4, 'stroke-linecap': 'butt', opacity: 0.35 }, planks);           // its shadow
    mk('line', { x1, y1: ya, x2, y2: yb, stroke: greys[Math.floor(rnd() * greys.length)], 'stroke-width': width, 'stroke-linecap': 'butt' }, planks);
    for (const [nx, ny] of [[x1 + (x2 - x1) * 0.08, ya + (yb - ya) * 0.08], [x1 + (x2 - x1) * 0.92, ya + (yb - ya) * 0.92]]) mk('circle', { cx: nx, cy: ny, r: 0.9, fill: '#3a3f45' }, planks);
  }
};
// BIG is a neon sign in the middle of the building. When the school becomes big it flickers on, when it stops being big it flickers
// out (and stays dark until the street is drawn again): for FLICKER_MS, and a drawing of the street while it is going on joins it
// part way, so the flicker is not cut short by whatever else changed. The first drawing shows the sign as it is, with no flicker.
const FLICKER_MS = 1500;
function neon(parent, s, top = 178) {
  // Down: flickering out over the building that is still big. Up: not there while the building grows, then flickering on.
  const st = staging.get(s.id), e = st ? performance.now() - st.at : Infinity;
  let flicker = null;
  if (st?.kind === 'down' && e < FLICKER_MS) flicker = { on: false, at: e };
  else if (st?.kind === 'up') { if (e < GROW_MS) return; if (e < GROW_MS + FLICKER_MS) flicker = { on: true, at: e - GROW_MS }; }
  if (!flicker && !s.big) return;
  const lit = flicker ? flicker.on : s.big;
  const n = mk('g', { class: `neon${flicker ? (lit ? ' flicker-on' : ' flicker-off') : ''}`, 'data-neon': lit ? 'on' : 'off' }, parent);
  if (flicker) n.style.animationDelay = `-${Math.round(flicker.at)}ms`;
  mk('rect', { class: 'plate', x: s.cx - 25, y: top, width: 50, height: 28, rx: 4 }, n);
  mk('rect', { class: 'tube', x: s.cx - 22, y: top + 3, width: 44, height: 22, rx: 3 }, n);
  const word = mk('text', { x: s.cx, y: top + 20 }, n); word.textContent = 'BIG';
  n.classList.add('why-target'); n.dataset.whySchool = s.id;
}
// EMPTY is a neon sign too (owner, 2026-12-11: "Just like we get the BIG sign, we need an EMPTY sign"), across the front of a school
// nobody attends: the world's Empty building (Individuals.IsEmptyBuilding, the plan's `empty`). It flickers on when the school becomes
// empty (after the BIG sign has flickered out, when the last student of a big school goes) and out when somebody attends it again, for
// FLICKER_MS; a drawing of the street while it flickers joins it part way, as the BIG sign does. The first drawing shows it as it is.
const emptyStage = new Map(), seenEmpty = new Map();
function watchEmpty() {
  const { plan } = S;
  const now = performance.now();
  for (const s of [...plan.schools, ...plan.structures.filter((x) => x.kind === 'building')]) {
    const was = seenEmpty.get(s.id);
    if (was !== undefined && was !== s.empty) {
      const wait = s.empty && staging.get(s.id)?.kind === 'down' ? FLICKER_MS : 0;
      emptyStage.set(s.id, { on: s.empty, at: now + wait });
      setTimeout(() => { if (S.plan && S.L) S.redraw(); }, wait + FLICKER_MS + 40);      // drawn as it is, after
    }
    seenEmpty.set(s.id, s.empty);
  }
}
function emptyNeonShows(s) {
  const st = emptyStage.get(s.id);
  return st && performance.now() - st.at < FLICKER_MS ? true : s.empty;
}
function emptyNeon(parent, s, top) {
  const st = emptyStage.get(s.id), e = st ? performance.now() - st.at : Infinity;
  const flicker = st && e < FLICKER_MS ? st : null;
  if (st && !flicker) emptyStage.delete(s.id);
  if (!flicker && !s.empty) return;
  const lit = flicker ? flicker.on : true;
  const n = mk('g', { class: `empty-neon${flicker ? (lit ? ' flicker-on' : ' flicker-off') : ''}`, 'data-empty-neon': lit ? 'on' : 'off' }, parent);
  if (flicker) n.style.animationDelay = `${Math.round(-e)}ms`;          // later than now (after the BIG sign has gone out), or part way
  mk('rect', { class: 'plate', x: s.cx - 38, y: top, width: 76, height: 28, rx: 4 }, n);
  mk('rect', { class: 'tube', x: s.cx - 35, y: top + 3, width: 70, height: 22, rx: 3 }, n);
  const word = mk('text', { x: s.cx, y: top + 20 }, n); word.textContent = 'EMPTY';
  why(n, S.words('street-empty-head', { place: s.label }), s.emptyMeaning ? S.words('street-empty-lead', { meaning: s.emptyMeaning }) : S.words('street-empty-lead-plain'), { facts: [S.words('street-notes-students', { count: 0 }), ...(s.workers ? [S.words('street-chip-nobody-works')] : [])] });
}

export default {
  id: 'sign',
  roles: { requires: ['a school or building the world says is big or empty (plan.big, plan.empty)'], supports: ['place'] },
  install(scene) { S = scene; },
  watch() { watchBig(); watchEmpty(); },
  visualBig, neon, emptyNeon, emptyNeonShows, boardUp, staging, GROW_MS, FLICKER_MS,
};
