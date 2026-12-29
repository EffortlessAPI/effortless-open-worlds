// The Family Tree (see index.html): the world's families drawn as a family tree, from the world's own answer (GET /api/world). What it draws is plan.js's,
// from the terms the catalog binds to its widgets (GET /api/visualizers/FamilyTree); this file draws the plan and keeps it gently moving: the tree's canopy
// sways, a leaf falls, the people breathe, and somebody whose place in the tree changed walks to it. Nothing is stored here and nothing about the facts is
// decided here: who is a parent of whom, who is married to whom, who is an ancestor or a grandparent of whom are the world's (stated, or concluded by its
// rules), and a change to the world (any page, the graph beside a stop) is picked up within a couple of seconds.
//
// What it writes, through POST /api/world/edit, the pages' own way: one person dragged onto another opens a small menu of the links the tree draws (a parent,
// a child, a spouse, a sibling), and the one picked is stated. A click picks somebody: every ancestor the world says they have lights gold, a grandparent
// is marked, their descendants light green. Taking a link back is the card's (the pencil on a head).
//
// Shared with the Street, never copied: the drawing helpers (../street/scene/svg.js), a person's body (../street/scene/person.js), one individual's card
// (../street/scene/card.js) and its pencil (../street/scene/pencil.js), the links drawn on hover (the LinksOnHover widget, ../street/widgets/links.js)
// and the list of what is not drawn (the Unknowns widget's unknownsInto, ../street/widgets/unknowns.js).
import { mk, esc, clear } from '../street/scene/svg.js';
import { bodyOf } from '../street/scene/person.js';
import { cardPopup } from '../street/scene/card.js';
import { worldBar } from '../street/scene/worldbar.js';
import { factsBar, lightFacts, loadTools } from '../street/scene/factsbar.js';
import { notesInto } from '../street/widgets/notes.js';
import { pencil } from '../street/scene/pencil.js';
import Links from '../street/widgets/links.js';
import { picking } from '../street/scene/pick.js';
import { unknownsInto, dragOutOfList } from '../street/widgets/unknowns.js';
import { familyTreePlan, treeLayout } from './plan.js';
import { worldChanged, onWorldChanged } from '../world-changes.js';

const $ = (id) => document.getElementById(id);
const engine = () => new URLSearchParams(location.search).get('backend') || '';
const say = (text) => { $('message').textContent = text || ''; };
const headers = () => (engine() ? { 'X-ERB-Backend': engine() } : {});

// Which terms the tree draws are the catalog's: its widgets and the role each term plays in them, asked before anything is drawn. A catalog that does not
// answer is an error, never a tree with words of its own.
const BINDINGS = await (async () => {
  const res = await fetch('/api/visualizers/FamilyTree'), body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/visualizers/FamilyTree answered ${res.status}`);
  return body.widgets;
})();

// ------------------------------------------------------------------------------------------------ the scene's measures
const SLOT = 118, TOP = 92, ROW_H = 160, FEET = 106, PERSON = 1.2, HEAD = 45 * PERSON + 2, TRUNK = 130, GROUND = 64, MIN_W = 1300, PET_DX = 54, PET_UP = 17;
const feetOf = (g) => TOP + g * ROW_H + FEET;

const svg = $('tree');
const layers = {};
for (const name of ['back', 'tree', 'branches', 'lines', 'bonds', 'people', 'links', 'link-words', 'drag']) layers[name] = mk('g', { id: `layer-${name}` }, svg);
const defs = mk('defs', {}, svg);
mk('circle', { r: 16 }, mk('clipPath', { id: 'face' }, defs));
mk('circle', { r: 12 }, mk('clipPath', { id: 'pet-face' }, defs));
for (const [kind, size] of [['stated', 7], ['concluded', 6], ['bad', 5]]) {       // the arrowheads of the links widget (the graph's own)
  const m = mk('marker', { id: `rel-arrow-${kind}`, class: `rel-arrow ${kind}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: size, markerHeight: size, orient: 'auto-start-reverse' }, defs);
  mk('path', { d: 'M0 0L10 5L0 10z' }, m);
}
{
  const m = mk('marker', { id: 'bond-arrow', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto' }, defs);
  mk('path', { class: 'bond-arrow', d: 'M0 0L10 5L0 10z' }, m);
  const sky = mk('linearGradient', { id: 'tree-sky', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk('stop', { offset: '0', 'stop-color': '#8fd0f5' }, sky); mk('stop', { offset: '0.7', 'stop-color': '#e4f4fb' }, sky); mk('stop', { offset: '1', 'stop-color': '#fbf3dc' }, sky);
  const bark = mk('linearGradient', { id: 'bark', x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
  mk('stop', { offset: '0', 'stop-color': '#5e3b1f' }, bark); mk('stop', { offset: '0.45', 'stop-color': '#8a5a32' }, bark); mk('stop', { offset: '1', 'stop-color': '#4e3019' }, bark);
  const wood = mk('linearGradient', { id: 'branch-wood', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk('stop', { offset: '0', 'stop-color': '#a0703f' }, wood); mk('stop', { offset: '1', 'stop-color': '#6b4a2b' }, wood);
}

// ------------------------------------------------------------------------------------------------ what the world says, and the plan
let view = null, plan = null, L = null, seen = '';
const words = (key, values) => {
  const t = view?.texts?.[key];
  if (t == null) throw new Error(`The world has no page text ${key}`);
  return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
};
const labelOf = (id) => view.individuals.find((i) => i.id === id)?.label ?? id;
const classLabel = (id) => view.classes?.find((c) => c.id === id)?.label ?? id;
const ordinalWord = (n) => `${n}${[11, 12, 13].includes(n % 100) ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'}`;

// Where everything stands: each generation on a branch (the layout's x), whoever nothing places on the bench under the tree.
function layout() {
  const lay = treeLayout(plan, { slot: SLOT, gap: 34, margin: 0 });
  const benchW = plan.loose.length * SLOT, xs = [...lay.x.values()];
  const [lo, hi] = xs.length ? [Math.min(...xs) - SLOT / 2, Math.max(...xs) + SLOT / 2] : [0, 0];
  const W = Math.max(MIN_W, hi - lo + 420, benchW + 360);
  // The tree is centred in the picture: every x moves by the same amount.
  const shift = W / 2 - (lo + hi) / 2;
  const rowsH = Math.max(1, plan.rows.length) * ROW_H;
  const H = TOP + rowsH + TRUNK + GROUND;
  const target = new Map();
  for (const p of plan.people) target.set(p.id, { x: lay.x.get(p.id) + shift, y: feetOf(p.generation) });
  const bench = { x: 70, w: benchW + 80, y: TOP + rowsH + 92 };
  plan.loose.forEach((p, i) => target.set(p.id, { x: bench.x + 40 + SLOT / 2 + i * SLOT, y: bench.y }));
  // A pet sits at the feet of the one it is the pet of, a little to their right (Pets, when the catalog says the tree implements it).
  for (const q of plan.pets) { const o = target.get(q.of); if (o) target.set(q.id, { x: o.x + PET_DX, y: o.y }); }
  const branches = lay.rows.map((r) => { const xs = r.ids.map((id) => target.get(id).x); return { generation: r.generation, x0: Math.min(...xs) - SLOT / 2 - 10, x1: Math.max(...xs) + SLOT / 2 + 10, y: feetOf(r.generation) }; });
  L = { W, H, target, branches, bench, trunk: W / 2 };
}

// ------------------------------------------------------------------------------------------------ the static scene: the sky, the tree, its branches
function drawStatic() {
  for (const n of ['back', 'tree', 'branches']) clear(layers[n]);
  svg.setAttribute('viewBox', `0 0 ${L.W} ${L.H}`);
  const back = layers.back, { W, H } = L;
  mk('rect', { x: 0, y: 0, width: W, height: H, fill: 'url(#tree-sky)' }, back);
  mk('circle', { cx: 90, cy: 70, r: 30, fill: '#ffe27a', opacity: 0.9 }, back);
  for (let i = 0; i < 3; i++) {
    const c = mk('g', { class: 'cloud', 'data-speed': String(5 + i * 2.5), 'data-x': String(((i * 0.41 + 0.15) % 1) * W), 'data-y': String(40 + i * 24) }, back);
    for (const [dx, dy, r] of [[0, 0, 16], [18, -7, 20], [38, 0, 15], [18, 6, 16]]) mk('circle', { cx: dx, cy: dy, r, fill: '#fff', opacity: 0.85 }, c);
  }
  // Rolling hills and the ground the tree stands in.
  const hills = (colour, base, height, step, phase) => {
    const pts = [`0,${H}`];
    for (let x = -step; x <= W + step; x += step / 2) pts.push(`${x},${base - height * (0.5 + 0.5 * Math.sin(x / step * 2.1 + phase))}`);
    pts.push(`${W},${H}`);
    mk('polygon', { points: pts.join(' '), fill: colour }, back);
  };
  hills('#b9dfb0', H - GROUND - 40, 50, 300, 0.4); hills('#93c98a', H - GROUND + 6, 30, 200, 2.1);
  mk('rect', { x: 0, y: H - GROUND + 20, width: W, height: GROUND, fill: '#7db56f' }, back);
  for (let x = 14; x < W; x += 37) mk('path', { d: `M${x} ${H - 10}l4 -12l3 12M${x + 9} ${H - 14}l3 -9l3 9`, stroke: '#5f9a52', 'stroke-width': 1.6, fill: 'none' }, back);

  // The tree: a trunk from the ground up to the top branch, its canopy behind the rows (it grows with the family), roots at its foot.
  const T = layers.tree, cx = L.trunk, topY = TOP - 30, footY = H - GROUND + 30;
  const crown = mk('g', { class: 'crown' }, T);
  const spread = Math.max(...L.branches.map((b) => Math.max(cx - b.x0, b.x1 - cx)), 260) + 70;
  const blobs = [];
  for (let row = 0; row < Math.max(1, plan.rows.length); row++) {
    const y = TOP + row * ROW_H + 50, n = Math.max(3, Math.round(spread / 120));
    for (let k = -n; k <= n; k++) blobs.push({ x: cx + (k / n) * spread * (0.82 + 0.12 * Math.cos(row)), y: y + 22 * Math.sin(k * 1.7 + row), r: 70 + 18 * Math.cos(k * 2.3 + row * 1.1), shade: (((k + row) % 3) + 3) % 3 });
  }
  const shades = ['#6fb768', '#5ea85a', '#80c477'];
  for (const [cls, list] of [['canopy', blobs.filter((b, i) => i % 2 === 0)], ['canopy b', blobs.filter((b, i) => i % 2 === 1)]]) {
    const g = mk('g', { class: cls }, crown);
    for (const b of list) mk('circle', { cx: b.x.toFixed(1), cy: b.y.toFixed(1), r: b.r.toFixed(1), fill: shades[b.shade], opacity: 0.55 }, g);
  }
  const trunkTop = L.branches.length ? Math.max(...L.branches.map((b) => b.y)) + 14 : footY - 120;
  mk('path', { d: `M${cx - 40} ${footY}C${cx - 30} ${footY - 50} ${cx - 26} ${trunkTop + 40} ${cx - 20} ${trunkTop}L${cx + 20} ${trunkTop}C${cx + 26} ${trunkTop + 40} ${cx + 30} ${footY - 50} ${cx + 40} ${footY}Z`, fill: 'url(#bark)', stroke: '#3e2614', 'stroke-width': 2 }, T);
  for (let y = trunkTop + 30; y < footY - 20; y += 40) mk('path', { d: `M${cx - 8} ${y}q6 8 0 18`, stroke: '#3e2614', 'stroke-width': 1.6, fill: 'none', opacity: 0.6 }, T);
  // A few leaves falling (each its own delay, so they never fall together).
  for (let i = 0; i < 5; i++) {
    const leaf = mk('g', { transform: `translate(${(cx - spread + ((i * 0.37) % 1) * spread * 2).toFixed(0)} ${TOP + 10})` }, T);
    mk('path', { class: 'leaf', d: 'M0 0q7 -6 12 0q-5 6 -12 0z', fill: i % 2 ? '#e0a82e' : '#6fb768', style: `animation-delay:${-i * 2.3}s` }, leaf);
  }

  // A branch for each generation, from the trunk out to its people, with a sign at its left saying which generation it is.
  const B = layers.branches;
  for (const b of L.branches) {
    const x0 = b.x0, x1 = b.x1, mx = (x0 + x1) / 2;
    mk('path', { d: `M${x0} ${b.y + 3}Q${(x0 + mx) / 2} ${b.y - 6} ${mx} ${b.y + 2}Q${(x1 + mx) / 2} ${b.y - 6} ${x1} ${b.y + 3}L${x1 + 8} ${b.y + 8}L${x1} ${b.y + 13}Q${(x1 + mx) / 2} ${b.y + 6} ${mx} ${b.y + 16}Q${(x0 + mx) / 2} ${b.y + 6} ${x0} ${b.y + 13}L${x0 - 8} ${b.y + 8}Z`, fill: 'url(#branch-wood)', stroke: '#4e3019', 'stroke-width': 1.6 }, B);
    for (const tx of [x0 + 18, x1 - 18]) { mk('ellipse', { cx: tx, cy: b.y - 2, rx: 9, ry: 5, fill: '#5ea85a', transform: `rotate(-25 ${tx} ${b.y - 2})` }, B); }
    const sign = mk('g', { class: 'gen-sign', transform: `translate(${Math.min(84, x0 - 60)} ${b.y - 30})` }, B);
    mk('rect', { x: -3, y: 16, width: 6, height: 38, fill: '#6b4a2b' }, sign);
    mk('rect', { x: -58, y: -14, width: 116, height: 30, rx: 6, fill: '#8a5a32', stroke: '#4e3019', 'stroke-width': 1.6 }, sign);
    const t = mk('text', { y: 6 }, sign); t.textContent = words('tree-generation', { n: ordinalWord(b.generation + 1) });
  }
  // The family's name on a banner over the tree.
  const banner = mk('g', { class: 'title-banner', transform: `translate(${cx} 46)` }, B);
  const name = view.world?.Label ?? '', bw = Math.max(220, name.length * 14 + 70);
  mk('path', { d: `M${-bw / 2 - 26} -14L${-bw / 2} -18L${-bw / 2} 22L${-bw / 2 - 26} 18L${-bw / 2 - 14} 2Z M${bw / 2 + 26} -14L${bw / 2} -18L${bw / 2} 22L${bw / 2 + 26} 18L${bw / 2 + 14} 2Z`, fill: '#c9872f', stroke: '#6b3d14', 'stroke-width': 1.6 }, banner);
  mk('rect', { x: -bw / 2, y: -22, width: bw, height: 40, rx: 6, fill: '#fff4d6', stroke: '#6b3d14', 'stroke-width': 2.4 }, banner);
  const bt = mk('text', { y: 6 }, banner); bt.textContent = name;
  // The bench under the tree, for whoever nothing places in it.
  if (plan.loose.length) {
    const { x, w, y } = L.bench, g = mk('g', { class: 'bench' }, B);
    mk('rect', { x, y: y - 26, width: w, height: 9, rx: 3, fill: '#a0703f', stroke: '#6b4a2b', 'stroke-width': 1.4 }, g);
    mk('rect', { x, y: y - 58, width: w, height: 8, rx: 3, fill: '#a0703f', stroke: '#6b4a2b', 'stroke-width': 1.4 }, g);
    for (const lx of [x + 10, x + w - 16]) mk('rect', { x: lx, y: y - 58, width: 6, height: 62, fill: '#5a3d22' }, g);
    const t = mk('text', { class: 'bench-words', x: x + w / 2, y: y + 46 }, g); t.textContent = words('tree-bench');
  }
  if (plan.none) {
    const t = mk('text', { class: 'none-words', x: L.trunk, y: TOP + 60 }, B);
    t.textContent = words('tree-none', { world: name, person: classLabel(plan.terms.person) }).split(':')[0];
  }
}

// ------------------------------------------------------------------------------------------------ the people
const things = new Map();         // id -> { g, parts, x, y, tx, ty }
const people = new Map();         // what the links widget lights and steps back
function makePerson(q) {
  const g = mk('g', { class: 'thing person', 'data-thing': q.id, 'data-person': q.id }, layers.people);
  const inner = mk('g', { class: 'figure', transform: `scale(${PERSON})` }, g);
  const parts = bodyOf(inner, q.id);
  const head = mk('g', { class: 'head' }, inner);
  mk('circle', { class: 'halo', r: 22 }, head);
  mk('circle', { class: 'ring', r: 17 }, head);
  const initial = mk('text', { class: 'initial', y: 5 }, head); initial.textContent = String(q.label).slice(0, 1);
  if (q.image) { const img = mk('image', { href: q.image, x: -16, y: -16, width: 32, height: 32, preserveAspectRatio: 'xMidYMin slice', 'clip-path': 'url(#face)' }, head); img.setAttribute('referrerpolicy', 'no-referrer'); }
  // What the picked one's lineage makes of them: a tag over the head (shown by the class the person is given).
  for (const [k, dy] of [['ancestor', -31], ['grandparent', -44], ['descendant', -31]]) {
    const tag = mk('g', { class: `tag ${k}`, transform: `translate(0 ${dy})` }, inner);
    const text = words(`tree-${k}`), w = text.length * 5.4 + 12;
    mk('rect', { x: -w / 2, y: -7, width: w, height: 13, rx: 6.5 }, tag);
    const t = mk('text', { y: 3 }, tag); t.textContent = text;
  }
  const name = mk('text', { class: 'name', y: 54 }, inner); name.textContent = q.label;
  const born = mk('text', { class: 'born', y: 65 }, inner); born.textContent = q.born != null ? words('tree-born', { year: q.born }) : '';
  pencil(inner, { x: 15, y: -15, r: 8, label: q.label, open: (el) => Card.show(q.id, el) });
  mk('title', {}, g);
  return { g, parts, born };
}
function syncPeople() {
  const want = new Map([...plan.people, ...plan.loose, ...plan.pets.map((q) => ({ ...q, pet: true }))].map((q) => [q.id, q]));
  const sigOf = (q) => `${q.pet ? 'pet' : 'person'}|${q.label}|${q.image}`;
  for (const [id, t] of things) if (!want.has(id) || t.sig !== sigOf(want.get(id))) { t.g.remove(); things.delete(id); people.delete(id); }
  for (const [id, q] of want) {
    let t = things.get(id);
    const to = L.target.get(id);
    if (!t) { t = { ...(q.pet ? makePet(q) : makePerson(q)), sig: sigOf(q), x: to.x, y: to.y }; things.set(id, t); people.set(id, t); if (!q.pet) wire(id, t); }
    t.tx = to.x; t.ty = to.y;
    if (t.born) t.born.textContent = q.born != null ? words('tree-born', { year: q.born }) : '';
    t.g.querySelector(':scope > title').textContent = describe(id);
  }
}
// A pet: its face in a small ring at its person's feet, its name under it, and a pencil to its card (Pets: when the catalog says the tree implements it).
function makePet(q) {
  const g = mk('g', { class: 'thing pet', 'data-thing': q.id, 'data-pet': q.id, 'data-pet-of': q.of }, layers.people);
  const head = mk('g', { class: 'head' }, g);
  mk('circle', { class: 'halo', r: 17 }, head);
  mk('circle', { class: 'ring', r: 13 }, head);
  const initial = mk('text', { class: 'initial', y: 4 }, head); initial.textContent = String(q.label).slice(0, 1);
  if (q.image) { const img = mk('image', { href: q.image, x: -12, y: -12, width: 24, height: 24, preserveAspectRatio: 'xMidYMin slice', 'clip-path': 'url(#pet-face)' }, head); img.setAttribute('referrerpolicy', 'no-referrer'); }
  const name = mk('text', { class: 'name', y: 26 }, g); name.textContent = q.label;
  pencil(g, { x: 11, y: -11, r: 7, label: q.label, open: (el) => Card.show(q.id, el) });
  mk('title', {}, g);
  return { g, parts: null, born: null, pet: true };
}
// What a person's hover says: every fact about them that holds, in the world's words.
function describe(id) {
  const lines = [labelOf(id)];
  for (const m of view.isA.filter((x) => x.individual === id)) lines.push(`is a ${m.words || classLabel(m.class)}${m.stated ? '' : ' (concluded)'}`);
  for (const l of view.links.filter((x) => x.subject === id)) lines.push(`${l.words || l.property} ${labelOf(l.object)}${l.stated ? '' : ' (concluded)'}`);
  for (const v of view.values.filter((x) => x.individual === id)) lines.push(`${v.words || v.property}: ${v.value}`);
  return lines.join('\n');
}

// ------------------------------------------------------------------------------------------------ the lines of the tree, drawn from where people stand now
// Each family: a line down from each parent (stated or concluded, as the world holds that parent link), a bar over the children, and a drop to each
// child (a dotted one for a sibling who hangs here by their own sibling link). Each couple: a bond between their heads, both ways round (rings) or one
// way only (dashed, an arrow from the one who holds it). They follow the people as they move.
const lineEls = [];
function drawLines() {
  clear(layers.lines); clear(layers.bonds); lineEls.length = 0;
  // Families whose parents stand in one row have their bars at a few heights, so two bars never lie on one line.
  const byRow = new Map();
  for (const f of plan.families) {
    const row = Math.min(...(f.parents.length ? f.parents : f.children).map((p) => plan.people.find((q) => q.id === p)?.generation ?? 0));
    byRow.set(row, (byRow.get(row) ?? 0) + 1);
    f.offset = (byRow.get(row) - 1) * 12;
    const half = new Set(plan.halves.filter((h) => h.family === f.key).map((h) => h.person));
    const stubs = f.parents.map((p) => {
      const state = f.lines.filter((l) => l.parent === p).every((l) => l.state === 'stated') ? 'stated' : 'concluded';
      const el = mk('path', { class: `kin-line ${state}`, 'data-parent': p, 'data-family': f.key }, layers.lines);
      const why = f.lines.filter((l) => l.parent === p).map((l) => `${labelOf(p)} ${wordsOf(plan.terms.parentOf)} ${labelOf(l.child)}${l.state === 'stated' ? '' : ` (${words('tree-concluded-by', { rules: l.rules.join(', ') })})`}`);
      mk('title', {}, el).textContent = why.join('\n');
      return { el, parent: p };
    });
    const bar = mk('path', { class: 'kin-line bar', 'data-family': f.key }, layers.lines);
    // The bar's lit stretch (never the whole bar: a picked one's gold goes only between their drop and their parents' lines, not out to their siblings)
    const barLit = mk('path', { class: 'kin-line bar-lit', 'data-family': f.key }, layers.lines);
    // A child's drop: stated when every one of its parent links here is, concluded when one is a rule's; dotted for a sibling who hangs here by their own link.
    const drops = f.children.map((c) => {
      const state = f.lines.filter((l) => l.child === c).every((l) => l.state === 'stated') ? 'stated' : 'concluded';
      return { el: mk('path', { class: `kin-line drop ${half.has(c) ? 'half' : state}`, 'data-child': c, 'data-family': f.key }, layers.lines), child: c };
    });
    lineEls.push({ f, stubs, bar, barLit, drops });
  }
  for (const c of plan.couples) {
    const both = c.ab && c.ba, state = [c.ab, c.ba].includes('concluded') ? 'concluded' : 'stated';
    const g = mk('g', { class: 'bond-group', 'data-couple': `${c.a}+${c.b}` }, layers.bonds);
    const el = mk('path', { class: `bond ${both ? 'both' : 'one-way'} ${both ? 'stated' : state}`, ...(both ? {} : { 'marker-end': 'url(#bond-arrow)' }) }, g);
    const rings = both ? mk('g', { class: `bond-rings ${c.ab === 'concluded' || c.ba === 'concluded' ? 'concluded' : ''}` }, g) : null;
    if (rings) { mk('circle', { cx: -4, r: 6 }, rings); mk('circle', { cx: 4, r: 6 }, rings); }
    const said = [[c.a, c.b, c.ab], [c.b, c.a, c.ba]].filter((x) => x[2]).map(([s, o, st]) => `${labelOf(s)} ${wordsOf(plan.terms.spouseOf)} ${labelOf(o)}${st === 'stated' ? '' : ` (${words('tree-concluded-by', { rules: rulesOf(plan.terms.spouseOf, s, o) })})`}`);
    mk('title', {}, g).textContent = said.join('\n');
    lineEls.push({ couple: c, el, rings, from: c.ab ? c.a : c.b, to: c.ab ? c.b : c.a });
  }
  litLines();
}
const wordsOf = (property) => view.properties?.find((p) => p.PropertyId === property)?.Label ?? property;
const rulesOf = (property, s, o) => (view.links.find((l) => l.property === property && l.subject === s && l.object === o)?.rules ?? []).join(', ');
const at = (id) => { const t = things.get(id); return t ? { x: t.x, y: t.y } : null; };
function paintLines() {
  for (const e of lineEls) {
    if (e.couple) {
      const A = at(e.from), B = at(e.to);
      if (!A || !B) continue;
      const y = A.y - HEAD, dir = Math.sign(B.x - A.x) || 1, r = 17 * PERSON + 4;
      e.el.setAttribute('d', `M${(A.x + dir * r).toFixed(1)} ${y.toFixed(1)}L${(B.x - dir * (r + 3)).toFixed(1)} ${(B.y - HEAD).toFixed(1)}`);
      if (e.rings) e.rings.setAttribute('transform', `translate(${((A.x + B.x) / 2).toFixed(1)} ${(y - 0).toFixed(1)})`);
      continue;
    }
    const ps = e.stubs.map((s) => ({ s, p: at(s.parent) })).filter((x) => x.p), cs = e.drops.map((d) => ({ d, p: at(d.child) })).filter((x) => x.p);
    if (!cs.length) continue;
    const childTop = Math.min(...cs.map((c) => c.p.y)) - HEAD - 17 * PERSON - 8;
    const parentFoot = ps.length ? Math.max(...ps.map((x) => x.p.y)) + 40 : childTop - 40;
    const barY = (ps.length ? (parentFoot + childTop) / 2 + 2 : childTop - 22) + (e.f.offset ?? 0);
    // A couple's lines meet in the middle of them before going down; a parent alone goes straight down.
    for (const { s, p } of ps) s.el.setAttribute('d', `M${p.x.toFixed(1)} ${(p.y + 38).toFixed(1)}V${barY.toFixed(1)}`);
    const xs = [...ps.map((x) => x.p.x), ...cs.map((c) => c.p.x)];
    e.bar.setAttribute('d', `M${Math.min(...xs).toFixed(1)} ${barY.toFixed(1)}H${Math.max(...xs).toFixed(1)}`);
    e.bar.style.display = xs.length > 1 ? '' : 'none';
    e.barY = barY; paintBarLit(e);
    for (const { d, p } of cs) d.el.setAttribute('d', `M${p.x.toFixed(1)} ${barY.toFixed(1)}V${(p.y - HEAD - 17 * PERSON - 4).toFixed(1)}`);
  }
}

// ------------------------------------------------------------------------------------------------ pointing, picking, dragging
const Card = cardPopup({ engine, keepOpenOn: '.pencil, .unknown', onChanged: () => { look(); tellParent(); } });
// The world's own + ⚙ ? in the corner (the graph's bar, framed: ../street/scene/worldbar.js, the same on every visualizer).
const Bar = worldBar({ engine, onChanged: () => { look(); tellParent(); } });
const tellParent = () => worldChanged();      // (the page around this one, or the browser's other pages: ../world-changes.js)
const linksOf = (id) => view.links.filter((l) => (l.subject === id || l.object === id) && people.has(l.subject) && people.has(l.object)).map((l) => ({ s: l.subject, o: l.object, words: l.words || l.property, state: l.stated ? 'stated' : 'concluded' }));
// What the pointer is on has its links drawn, else the one picked; a click picks, and the graph beside the stop picks the same one, both ways
// (../street/scene/pick.js, the same in every visualizer). `picked` is its pick, as the lineage reads it.
let picked = null;
const Pick = picking({ root: svg, label: (id) => labelOf(id), changed: (on, now) => {
  if (now !== picked) { picked = now; if (plan) syncPicked(); }
  if (!on) return Links.show([], null);
  const lines = linksOf(on);
  Links.show(lines, [on, ...lines.flatMap((l) => [l.s, l.o])]);
} });
const point = (id) => Pick.point(id);
// What is stated, what follows and what is defined (scene/factsbar.js): while somebody is picked (on the tree or on the graph), the facts that name them; a line pointed at is lit on the picture.
const Facts = factsBar({ tools: await loadTools(), words, view: () => view, picked: () => Pick.picked(), draw: lightFacts({ Links, pick: () => Pick, view: () => view }), watch: true });
// The picked one's lineage, as the world says it (the Lineage widget): their ancestors gold, grandparents marked, descendants green, and the tree's own
// lines between the picked one and their ancestors lit.
function lineageOf(id) { return (id && plan?.lineage[id]) || { ancestors: [], grandparents: [], descendants: [], grandchildren: [] }; }
// The gold stretch of a family's bar: from the lit child's drop to the lit parents' lines, and no further.
let litSet = new Set();
function paintBarLit(e) {
  if (!e.barLit) return;
  const on = !!picked && e.f.parents.some((p) => litSet.has(p)) && e.f.children.some((c) => litSet.has(c));
  e.barLit.classList.toggle('lit', on);
  if (!on || e.barY === undefined) return;
  const xs = [...e.f.parents.filter((p) => litSet.has(p)), ...e.f.children.filter((c) => litSet.has(c))].map((id) => at(id)?.x).filter((x) => x !== undefined);
  if (xs.length) e.barLit.setAttribute('d', `M${Math.min(...xs).toFixed(1)} ${e.barY.toFixed(1)}H${Math.max(...xs).toFixed(1)}`);
}
function litLines() {
  const lin = lineageOf(picked), up = new Set([picked, ...lin.ancestors]);
  litSet = up;
  for (const e of lineEls) {
    if (e.couple) continue;
    for (const s of e.stubs) s.el.classList.toggle('lit', !!picked && up.has(s.parent) && e.f.children.some((c) => up.has(c)));
    paintBarLit(e);
    for (const d of e.drops) d.el.classList.toggle('lit', !!picked && up.has(d.child) && e.f.parents.some((p) => up.has(p)));
  }
}
function syncPicked() {
  const lin = lineageOf(picked);
  for (const [id, t] of things) {
    t.g.classList.toggle('picked', id === picked);
    t.g.classList.toggle('ancestor', !!picked && lin.ancestors.includes(id));
    t.g.classList.toggle('grandparent', !!picked && lin.grandparents.includes(id));
    t.g.classList.toggle('descendant', !!picked && lin.descendants.includes(id));
  }
  litLines();
  const box = $('lineage');
  box.hidden = false;
  if (!picked || !plan.lineage[picked]) { box.innerHTML = `<span class="none">${esc(words('tree-lineage-hint'))}</span>`; return; }
  const chips = (ids, k) => (ids.length ? ids.map((x) => `<span class="chip ${k}" data-${k}="${esc(x)}">${esc(labelOf(x))}</span>`).join('') : `<span class="none">${esc(words('tree-lineage-none'))}</span>`);
  // The strip offers no bring-in button: a world shows only its own kinds of fact, and bringing a kind in is the gear's job (owner, 2026-12-22).
  box.innerHTML = `<b>${esc(labelOf(picked))}</b> · ${esc(words('tree-lineage-ancestors'))} ${chips(lin.ancestors, 'ancestor')} · ${esc(words('tree-lineage-grandparents'))} ${chips(lin.grandparents, 'grandparent')} · ${esc(words('tree-lineage-descendants'))} ${chips(lin.descendants, 'descendant')}`;
}
const pick = (id) => Pick.pick(id);
const toSvg = (e) => { const m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const r = pt.matrixTransform(m); return { x: r.x, y: r.y }; };
const personUnder = (e, not) => document.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest?.('[data-person]')).find((el) => el && el.dataset.person !== not)?.dataset.person ?? null;
function wire(id, t) {
  t.g.addEventListener('pointerenter', () => { if (!drag) point(id); });
  t.g.addEventListener('pointerleave', () => { if (!drag && Pick.hovered() === id) point(null); });
  t.g.addEventListener('pointerdown', (e) => startDrag(id, t, e));
}
// (a press on a person is the scene's until it ends, so the click after it is the scene's own: that press picked, or was a drag)
svg.addEventListener('click', (e) => { if (e.target === svg || e.target.closest?.('.person, .pencil')) return; if (picked) pick(null); });

let drag = null;
function startDrag(id, t, e) {
  if (e.button !== 0 || drag || e.target.closest('.pencil')) return;
  e.preventDefault(); e.stopPropagation();
  hideMenu();
  drag = { id, t, pointer: e.pointerId, start: toSvg(e), from: { x: t.x, y: t.y }, moved: false };
  svg.setPointerCapture(e.pointerId);
}
svg.addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.pointer) return;
  const p = toSvg(e), dx = p.x - drag.start.x, dy = p.y - drag.start.y;
  if (!drag.moved && Math.hypot(dx, dy) > 5) { drag.moved = true; drag.t.g.classList.add('dragging'); point(null); layers.drag.append(drag.t.g); }
  if (!drag.moved) return;
  drag.t.x = drag.from.x + dx; drag.t.y = drag.from.y + dy;
  const onto = personUnder(e, drag.id);
  for (const [id, t] of things) t.g.classList.toggle('drop', id === onto);
});
async function endDrag(e) {
  if (!drag || e.pointerId !== drag.pointer) return;
  const { id, t, moved } = drag;
  try { svg.releasePointerCapture(e.pointerId); } catch { /* let go already */ }
  for (const x of things.values()) x.g.classList.remove('drop');
  t.g.classList.remove('dragging'); layers.people.append(t.g);
  drag = null;
  if (!moved) { if (e.type === 'pointerup') pick(id); return; }
  const onto = e.type === 'pointerup' ? personUnder(e, id) : null;
  if (onto) showMenu(id, onto, e);
}
svg.addEventListener('pointerup', endDrag);
svg.addEventListener('pointercancel', endDrag);

// One person dropped on another: the links the tree draws, each said in the world's words; the one pressed is stated. (The parent link is the one kind
// of fact a child is placed by; "a child of" is that link stated from the other end, never the inverse kind: the tree reads one term, the catalog's.)
const menu = $('link-menu');
function showMenu(a, b, e) {
  const T = plan.terms, A = labelOf(a), B = labelOf(b);
  const choices = [
    ['parent', words('tree-menu-parent', { a: A, b: B }), { subject: a, property: T.parentOf, object: b }],
    ['child', words('tree-menu-child', { a: A, b: B }), { subject: b, property: T.parentOf, object: a }],
    ['spouse', words('tree-menu-spouse', { a: A, b: B }), { subject: a, property: T.spouseOf, object: b }],
    ['sibling', words('tree-menu-sibling', { a: A, b: B }), { subject: a, property: T.siblingOf, object: b }],
  ];
  menu.innerHTML = `<h3>${esc(words('tree-menu-title', { a: A, b: B }))}</h3>`
    + choices.map(([k, text]) => `<button type="button" data-choice="${k}">${esc(text)}</button>`).join('')
    + `<button type="button" class="cancel" data-choice="">${esc(words('tree-menu-cancel'))}</button>`;
  const box = svg.parentElement.getBoundingClientRect();
  menu.style.left = `${Math.max(4, Math.min(box.width - 230, e.clientX - box.left + 8))}px`;
  menu.style.top = `${Math.max(4, e.clientY - box.top + 8)}px`;
  menu.hidden = false;
  for (const btn of menu.querySelectorAll('[data-choice]')) btn.addEventListener('click', async () => {
    const c = choices.find((x) => x[0] === btn.dataset.choice);
    hideMenu();
    if (!c) return;
    try { await edit([{ op: 'state', ...c[2] }]); } catch (err) { console.error(err); say(err.message); }
  });
  menu.querySelector('button')?.focus();
}
function hideMenu() { menu.hidden = true; }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideMenu(); });
document.addEventListener('pointerdown', (e) => { if (!menu.hidden && !menu.contains(e.target)) hideMenu(); }, true);
async function edit(ops) {
  const res = await fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...headers() }, body: JSON.stringify({ ops }) });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/world/edit answered ${res.status}`);
  await look();
  tellParent();
}

// ------------------------------------------------------------------------------------------------ the list of what is not drawn
// Somebody in the list is dragged out of it onto the tree as a person on the tree is: dropped on somebody, the tree's menu of links opens, and whatever is
// stated, the world decides whether they are then drawn (a parent is a person). A press that does not move opens their card.
function fromList(b, e) {
  dragOutOfList(b, e, {
    onto: (ev, id) => personUnder(ev, id),
    show: (onto) => { for (const [k, t] of things) t.g.classList.toggle('drop', k === onto); },
    start: hideMenu,
    drop: (id, onto, ev) => showMenu(id, onto, ev),
    press: (id, el) => Card.show(id, el),
  });
}
function carriedList() {
  const aside = $('carried'), kinds = $('carried-kinds');
  unknownsInto($('carried-things'), plan.carried, {
    heading: words('tree-carried'), headingTitle: words('tree-carried-title'),
    itemTitle: (p) => words('tree-carried-item', { name: p.label }), onPress: fromList,
  });
  kinds.innerHTML = plan.carriedKinds.length ? `<h3 class="not-drawn" title="${esc(words('tree-carried-kinds-title'))}">${esc(words('tree-carried-kinds'))}</h3>`
    + plan.carriedKinds.map((k) => `<div class="carried-kind" data-kind="${esc(k.property)}"><span>${esc(k.words)}</span><b>${k.count}</b></div>`).join('') : '';
  aside.hidden = !plan.carried.length && !plan.carriedKinds.length;
}

// ------------------------------------------------------------------------------------------------ the world, looked at every couple of seconds
async function look() {
  const res = await fetch('/api/world', { headers: headers() });
  const next = await res.json();
  if (!res.ok) throw new Error(next.error || `/api/world answered ${res.status}`);
  view = next;
  const p = familyTreePlan(view, BINDINGS), key = JSON.stringify([p, view.world?.Label, view.texts?.['tree-title'], view.properties?.map((x) => x.Label)]);
  Card.lookAgain();
  Facts.render();
  if (key === seen) return;
  Bar.lookAgain();                                   // (the world changed: the bar's counts and who could join with it)
  notesInto(document.querySelector('main'), view, { words, onPick: (id) => Pick.pick(id) });      // (what the world holds, in words, under the picture: widgets/notes.js)
  seen = key; plan = p;
  $('title').textContent = words('tree-title');
  $('lede').textContent = words('tree-lede');
  document.title = `${words('tree-title')}: ${view.world?.Label ?? ''}`;
  const note = $('note');
  note.hidden = !plan.none;
  note.textContent = plan.none ? words('tree-none', { world: view.world?.Label ?? '', person: classLabel(plan.terms.person) }) : '';
  layout(); drawStatic(); syncPeople(); drawLines(); carriedList();
  Pick.sync((id) => things.has(id));
  syncPicked();
  say('');
}
const guard = () => look().catch((e) => { console.error(e); say(e.message); });
onWorldChanged(() => guard());      // (the page around says look, or another page of the browser changed the world: ../world-changes.js)
setInterval(guard, 2500);

// ------------------------------------------------------------------------------------------------ the scene's motion
const scene = { svg, layers, defs, people, anchorOf, L: null };
function anchorOf(id) { const t = things.get(id); return t ? (t.pet ? { x: t.x, y: t.y - PET_UP, r: 15 } : { x: t.x, y: t.y - HEAD, r: 17 * PERSON + 2 }) : null; }
Links.install(scene);
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  for (const c of svg.querySelectorAll('.cloud')) {
    const x = ((Number(c.dataset.x) + (now / 1000) * Number(c.dataset.speed)) % (L ? L.W + 160 : 1200)) - 80;
    c.setAttribute('transform', `translate(${x.toFixed(1)} ${c.dataset.y})`);
  }
  for (const [id, t] of things) {
    let walking = false;
    if (drag?.t !== t) {
      const d = Math.hypot(t.tx - t.x, t.ty - t.y), step = Math.min(d, dt * 160);
      if (d > 0.3) { t.x += ((t.tx - t.x) / d) * step; t.y += ((t.ty - t.y) / d) * step; walking = true; } else { t.x = t.tx; t.y = t.ty; }
    }
    const bob = walking ? Math.abs(Math.sin(now / 120)) * -2 : Math.sin(now / 800 + id.length) * 0.7;
    if (t.pet) { t.g.setAttribute('transform', `translate(${t.x.toFixed(1)} ${(t.y - PET_UP + bob * 1.5).toFixed(1)})`); continue; }
    t.g.setAttribute('transform', `translate(${t.x.toFixed(1)} ${(t.y - HEAD + bob).toFixed(1)})`);
    const swing = walking ? Math.sin(now / 120) * 24 : 0;
    t.parts.legL.setAttribute('transform', `translate(-4 33) rotate(${swing.toFixed(1)})`);
    t.parts.legR.setAttribute('transform', `translate(4 33) rotate(${(-swing).toFixed(1)})`);
    const wave = t.g.classList.contains('picked') && !walking ? -150 + Math.sin(now / 170) * 20 : walking ? -swing : -12;
    t.parts.armL.setAttribute('transform', `translate(-9 17) rotate(${(walking ? swing : 12).toFixed(1)})`);
    t.parts.armR.setAttribute('transform', `translate(9 17) rotate(${wave.toFixed(1)})`);
  }
  paintLines();
  Links.paint();
  requestAnimationFrame(frame);
}

// For the tests: the plan, where each person stands now and is meant to be, who is lit, and what is drawn on hover.
window.familyTree = {
  plan: () => plan,
  at: (id) => { const t = things.get(id); return t ? { x: t.x, y: t.y, tx: t.tx, ty: t.ty } : null; },
  pick: (id) => { if (picked !== id) pick(id); },
  unpick: () => { if (picked) pick(null); },
  picked: () => Pick.picked(),
  lit: () => ({ ancestors: [...svg.querySelectorAll('.person.ancestor')].map((g) => g.dataset.person).sort(), grandparents: [...svg.querySelectorAll('.person.grandparent')].map((g) => g.dataset.person).sort(),
    descendants: [...svg.querySelectorAll('.person.descendant')].map((g) => g.dataset.person).sort(), lines: svg.querySelectorAll('.kin-line.lit').length }),
  point,
  // light exactly the chosen facts, [[subject, property, object], ...], and nothing else, until lightLinks([]) lets them go (street/widgets/links.js, as the Fair, the Garage and the Family Map have it)
  lightLinks: (chosen, quiet) => Links.light(chosen, view.links, quiet),
  related: () => Links.lines().map((l) => ({ s: l.s, o: l.o, words: l.words, state: l.state })),
  // the three counts' lists (street/scene/factsbar.js): open('stated' | 'follows' | 'defined') opens one, pin(key) keeps a line lit, all() is what they hold
  facts: { open: (kind) => Facts.open(kind), place: (side) => Facts.place(side), pin: (key, on) => Facts.pin(key, on), chosen: () => Facts.chosen(), all: () => Facts.facts() },
};
guard().then(() => requestAnimationFrame(frame));
