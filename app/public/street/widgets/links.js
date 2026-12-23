// Links on hover: the links the world's graph beside a stop asks for (erb-links) drawn between the people and the buildings as they move,
// the way the graph draws them (stated solid, concluded dashed, a contradiction red, several fanned apart). The links are the graph's own, handed over by message.
import { mk, clear } from '../scene/svg.js';
import { DY } from '../scene/constants.js';

let S, layers, people;
// ---- the links the world's graph beside a stop asks for (erb-links): every link of a name pointed at there, the one link of a
// predicate pointed at, and the links of the lines marked with Ctrl-click. They are drawn here between the people (and the schools
// and buildings) as they move, the way the graph draws them: a straight line with an arrow to its object and its words beside it, a
// stated link solid, a concluded one dashed, a contradiction red, and several between the same two fanned apart. The links are the
// graph's own facts, handed over with the message: the street works none of them out.
let related = null;
// A chosen set of links held lit (light below): while one is held, a person pointed at or picked, and the graph beside a stop, draw nothing over it.
let held = false, quietOn = false;
function showRelated(links, focus) {
  clear(layers.links); clear(layers['link-words']);
  for (const p of people.values()) p.g.classList.remove('related');
  // The graph steps back everybody who is not the one picked or linked to them; so does the street (focus: those who stay in view).
  const keep = focus?.length ? new Set(focus) : null;
  for (const [id, p] of people) p.g.classList.toggle('stepback', !!keep && !keep.has(id));
  for (const g of document.querySelectorAll('[data-school], [data-building]')) g.classList.toggle('stepback', !!keep && !keep.has(g.dataset.school ?? g.dataset.building));
  related = null;
  if (!links?.length) return;
  const pairs = new Map();
  const lines = links.filter((l) => l.s !== l.o).map((l) => {
    const kind = l.bad ? 'bad' : l.warn ? 'warn' : l.state === 'stated' ? 'stated' : 'concluded', [first, second] = [l.s, l.o].sort();
    const g = mk('g', { class: `relation ${kind}`, 'data-s': l.s, 'data-o': l.o }, layers.links);
    const line = { ...l, kind, first, second, g, halo: mk('path', { class: 'halo' }, g), path: mk('path', { class: 'line', 'marker-end': `url(#rel-arrow-${kind})` }, g) };
    line.text = mk('text', { class: `relation tag ${kind}` }, layers['link-words']);        // (its words over the people)
    line.text.textContent = l.words;
    const key = `${first}|${second}`;
    if (!pairs.has(key)) pairs.set(key, []);
    pairs.get(key).push(line);
    return line;
  });
  for (const group of pairs.values()) group.forEach((line, i) => { line.i = i; line.n = group.length; });
  for (const id of new Set(lines.flatMap((l) => [l.s, l.o]))) people.get(id)?.g.classList.add('related');
  related = { lines };
  drawRelated();
}
// Where a link ends: a person's head as drawn now (and how far its edge is from the middle), or the front of a school or building.
// A visualizer that draws other things than the street's (the Garage's vehicles and bays) says where each of its things is: scene.anchorOf(id) answers
// { x, y, r } or null, and the street's own reading is used where a scene says nothing (undefined).
function anchorOf(id) {
  const own = S.anchorOf?.(id);
  if (own !== undefined) return own;
  const L = S.L;
  const p = people.get(id);
  if (p?.cur) return { x: p.cur.x, y: p.cur.y, r: 17 * (p.size ?? 1) + 2 };
  const st = L && [...L.schools, ...L.buildings].find((x) => x.id === id);
  if (st) { const top = st.kind === 'school' ? (st.big ? 122 : 186) : 178; return { x: st.cx, y: (top + 252) / 2 + DY, r: 0 }; }
  return null;
}
function drawRelated() {
  if (!related) return;
  for (const line of related.lines) {
    const A = anchorOf(line.first), B = anchorOf(line.second);
    line.g.style.display = line.text.style.display = A && B ? '' : 'none';
    if (!A || !B) continue;
    // As on the graph (drawGraph in graph.js): one link between two is straight; several fan out, each bent 32 further than the last,
    // its words on the outer side of its own line.
    const vx = B.x - A.x, vy = B.y - A.y, len = Math.hypot(vx, vy) || 1, px = -vy / len, py = vx / len;
    const fan = (line.i - (line.n - 1) / 2) * 32;
    // (a scene whose things stand in one row bends each line up over them by scene.bowOf(A, B): the Family Map; none says nothing, a straight line)
    const c = { x: (A.x + B.x) / 2 + px * fan * 2, y: (A.y + B.y) / 2 + py * fan * 2 - (S.bowOf?.(A, B) ?? 0) };
    const toward = (from, to, by) => { const d = Math.hypot(to.x - from.x, to.y - from.y) || 1; return { x: from.x + ((to.x - from.x) / d) * by, y: from.y + ((to.y - from.y) / d) * by }; };
    const a = toward(A, c, A.r), b = toward(B, c, B.r), [from, to] = line.s === line.first ? [a, b] : [b, a];
    const d = `M${from.x.toFixed(1)} ${from.y.toFixed(1)}Q${c.x.toFixed(1)} ${c.y.toFixed(1)} ${to.x.toFixed(1)} ${to.y.toFixed(1)}`;
    line.halo.setAttribute('d', d); line.path.setAttribute('d', d);
    const u = line.n === 1 ? 0.5 : 0.5 + (line.i - (line.n - 1) / 2) * (0.36 / (line.n - 1)), lift = Math.sign(fan) * 7;
    line.m = { x: (1 - u) ** 2 * a.x + 2 * (1 - u) * u * c.x + u ** 2 * b.x + px * lift, y: (1 - u) ** 2 * a.y + 2 * (1 - u) * u * c.y + u ** 2 * b.y + py * lift };
    if (line.w === undefined) line.w = line.text.getComputedTextLength() + 6;
  }
  // The words of links close together are moved apart (up or down, whichever is nearer), so each can be read.
  const shown = related.lines.filter((l) => l.m && l.text.style.display !== 'none');
  for (let pass = 0; pass < 4; pass++) {
    for (let i = 0; i < shown.length; i++) for (let j = 0; j < i; j++) {
      const P = shown[j].m, Q = shown[i].m, gap = 13 - Math.abs(Q.y - P.y);
      if (Math.abs(Q.x - P.x) < (shown[i].w + shown[j].w) / 2 && gap > 0) { const k = Q.y >= P.y ? 1 : -1; Q.y += (k * gap) / 2; P.y -= (k * gap) / 2; }
    }
  }
  for (const l of shown) { l.text.setAttribute('x', l.m.x.toFixed(1)); l.text.setAttribute('y', (l.m.y + 3.5).toFixed(1)); }
}

export default {
  id: 'links',
  roles: { requires: ['the graph beside the street (erb-links messages)'], supports: ['dwelling', 'place'] },
  install(scene) {
    S = scene; layers = scene.layers; people = scene.people;
    window.addEventListener('message', (e) => { if (!held && e.origin === location.origin && e.data?.type === 'erb-links') showRelated(e.data.links, e.data.focus); });
  },
  paint: drawRelated,
  show: (links, focus) => { if (!held) showRelated(links, focus); },
  // Light a CHOSEN set of links and nothing else (owner, 2026-12-21: to explain a conclusion, light only the facts it rests on, one after the
  // other; a person's hover draws every link they have). `chosen` is [[subject, property, object], ...] and `facts` the visualizer's own
  // links ({ subject, property, object, words, stated }); each chosen fact must be one the world holds (stated or concluded), else this throws
  // naming it. Only those links are drawn, with the words and the stated (solid) or concluded (dashed) look the graph gives them, and everybody
  // they do not touch steps back. It stays lit, over a hover or a pick, until light([]) lets it go.
  // (light([], facts, true) draws nothing and keeps drawing nothing: a hover or a pick draws no links either, for a film that wants none until it lights its own)
  light(chosen, facts, quiet = false) {
    if (!chosen?.length) { held = quietOn = !!quiet; showRelated([], null); return []; }
    const lines = chosen.map(([subject, property, object]) => {
      const f = facts.find((x) => x.subject === subject && x.property === property && x.object === object);
      if (!f) throw new Error(`The world holds no fact "${subject} ${property} ${object}" to light`);
      return { s: subject, o: object, words: f.words || property, state: f.stated ? 'stated' : 'concluded' };
    });
    held = false; showRelated(lines, [...new Set(lines.flatMap((l) => [l.s, l.o]))]); held = true;
    return lines.map((l) => ({ s: l.s, o: l.o, words: l.words, state: l.state }));
  },
  // whether the last light([]) asked for quiet: a facts list's hover that lights nothing (a value line) lets go back to quiet, not to the pick's whole hover
  quiet: () => quietOn,
  lines: () => (related ? related.lines : []),
};
