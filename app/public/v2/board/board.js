// The Board: boxes, arrows and lanes for any open world. It reads GET /api/town and names no class, property or table.
// Rules of the drawing:
//  - A lane is a class something is of, in the order the class list gives; individuals of no class are in the "Unknown" lane (last).
//  - An individual is a box in ONE lane: the lane of its most specific class (a class of it that is no broader class of another class of it;
//    if several remain, the first in the class list's order).
//  - A link is an arrow from the subject's box to the object's box, labelled with the property's words: solid when stated, dashed when only concluded.
//  - Up to ALL_ARROWS_UP_TO individuals every arrow is drawn; beyond that only the links of the box pointed at or picked (the page says so).
import { picking } from '../street/scene/pick.js';
import { worldBar } from '../street/scene/worldbar.js';

const ALL_ARROWS_UP_TO = 100;
const BOX_W = 150, BOX_H = 26, GAP = 8, LANE_W = 260, TOP = 40, PAD = 12;
const NS = 'http://www.w3.org/2000/svg';
const el = (name, attrs = {}, text) => {
  const e = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e;
};

const params = new URLSearchParams(location.search);
const backend = params.get('backend');
let town, boxes = new Map(), arrows = [], picked = null, hovered = null, all = false;
// A click picks a box, and the graph beside the stop picks the same one (and the other way round): ../street/scene/pick.js, the same in every visualizer.
const Pick = picking({ selector: '.box[data-id]', idOf: (g) => g.dataset.id, label: (id) => town?.individuals.find((i) => i.id === id)?.label || id,
  changed: (_, now) => { if (now === picked) return; picked = now; if (town) { refreshLit(); showPanel(); } } });

// The Board follows the world (owner's report on video 08, 2026-12-21: "the Board never redraws after a change"): it looks at the world when it opens,
// when the page around it says the world changed (erb-look, as every visualizer hears it), and every 2.5 s; it draws again only when what the world
// holds changed, keeping the box that is picked and where the board is scrolled to.
let seen = null, looking = false;
async function load() {
  if (looking) return;
  looking = true;
  try {
    const r = await fetch('/api/town', { headers: backend ? { 'X-ERB-Backend': backend } : {} });
    const next = await r.json();
    if (next.error || !r.ok) { document.getElementById('message').textContent = next.error || `/api/town answered ${r.status}`; return; }
    const key = JSON.stringify([next.world?.Label, next.world?.WorldType, next.individuals, next.classes, next.isA, next.links, next.values, next.totals]);
    if (key === seen) return;
    seen = key; town = next;
    document.getElementById('message').textContent = '';
    draw();
    if (picked) showPanel();
    Bar.lookAgain();
  } finally { looking = false; }
}
// The world's bar (+ ⚙ ?) in the top right corner, as on every other visualizer: a change made in it is drawn at once.
const Bar = worldBar({ engine: () => backend || '', onChanged: () => { load(); tellParent(); } });
function tellParent() { if (window.parent !== window) window.parent.postMessage({ type: 'erb-changed' }, location.origin); }
window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-look') load().catch((err) => { document.getElementById('message').textContent = String(err); }); });
setInterval(() => load().catch((err) => { document.getElementById('message').textContent = String(err); }), 2500);
// (for a test or a film: the world as the Board last drew it)
window.board = { town: () => town, picked: () => picked, look: () => load() };

function lanes() {
  const broader = (id) => { const out = new Set(); let c = town.classes.find((x) => x.id === id); while (c && c.subClassOf && !out.has(c.subClassOf)) { out.add(c.subClassOf); c = town.classes.find((x) => x.id === c.subClassOf); } return out; };
  const classesOf = new Map();
  for (const m of town.isA) (classesOf.get(m.individual) || classesOf.set(m.individual, []).get(m.individual)).push(m.class);
  // A class an individual is of that the class list lacks (a defined class) follows the listed ones, in the order met.
  const order = [...town.classes.map((c) => c.id), ...new Set(town.isA.map((m) => m.class).filter((c) => !town.classes.some((x) => x.id === c)))];
  const laneOf = new Map();
  for (const i of town.individuals) {
    const mine = classesOf.get(i.id) || [];
    const specific = mine.filter((c) => !mine.some((o) => o !== c && broader(o).has(c)));
    specific.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    laneOf.set(i.id, specific[0] || null);
  }
  const used = order.filter((c) => [...laneOf.values()].includes(c));
  const out = used.map((c) => ({ id: c, label: town.classes.find((x) => x.id === c)?.label || town.isA.find((m) => m.class === c)?.words || c, members: town.individuals.filter((i) => laneOf.get(i.id) === c) }));
  const unknown = town.individuals.filter((i) => !laneOf.get(i.id));
  if (unknown.length) out.push({ id: null, label: 'Unknown', members: unknown, unknown: true });
  return out;
}

function draw() {
  const svg = document.getElementById('board');
  svg.replaceChildren();
  boxes = new Map(); arrows = [];
  const ls = lanes();
  const rows = Math.max(1, ...ls.map((l) => l.members.length));
  const W = ls.length * LANE_W + PAD, H = TOP + rows * (BOX_H + GAP) + PAD;
  svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const gLanes = svg.appendChild(el('g')), gArrows = svg.appendChild(el('g', { id: 'arrows' })), gBoxes = svg.appendChild(el('g'));
  ls.forEach((l, li) => {
    const x0 = PAD + li * LANE_W;
    gLanes.appendChild(el('rect', { x: x0, y: 0, width: LANE_W - PAD, height: H, class: `lane-bg${l.unknown ? ' unknown' : ''}` }));
    gLanes.appendChild(el('text', { x: x0 + 8, y: 24, class: 'lane-title', 'data-lane': l.id ?? 'unknown' }, `${l.label} (${l.members.length})`));
    l.members.forEach((m, k) => {
      const x = x0 + (LANE_W - PAD - BOX_W) / 2, y = TOP + k * (BOX_H + GAP);
      const g = gBoxes.appendChild(el('g', { class: 'box', 'data-id': m.id }));
      g.appendChild(el('rect', { x, y, width: BOX_W, height: BOX_H }));
      g.appendChild(el('text', { x: x + 8, y: y + 17 }, m.label || m.id));
      g.appendChild(el('title', {}, m.label || m.id));
      g.addEventListener('mouseenter', () => { hovered = m.id; refreshLit(); });
      g.addEventListener('mouseleave', () => { hovered = null; refreshLit(); });
      g.addEventListener('click', () => Pick.pick(m.id));
      boxes.set(m.id, { g, x, y, lane: li });
    });
  });
  all = town.individuals.length <= ALL_ARROWS_UP_TO;
  for (const l of town.links) {
    const a = boxes.get(l.subject), b = boxes.get(l.object);
    if (!a || !b) continue;
    const concluded = l.concluded && !l.stated;
    const sameLane = a.lane === b.lane;
    const y1 = a.y + BOX_H / 2, y2 = b.y + BOX_H / 2;
    let d, lx, ly;
    if (sameLane || a.lane > b.lane && false) {
      const x1 = a.x + BOX_W, bow = 40 + Math.min(80, Math.abs(y2 - y1) / 4);
      d = `M${x1},${y1} C${x1 + bow},${y1} ${x1 + bow},${y2} ${b.x + BOX_W},${y2}`;
      lx = x1 + bow * 0.75; ly = (y1 + y2) / 2;
    } else {
      const right = b.lane > a.lane;
      const x1 = right ? a.x + BOX_W : a.x, x2 = right ? b.x : b.x + BOX_W, mx = (x1 + x2) / 2;
      d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
      lx = mx; ly = (y1 + y2) / 2;
    }
    arrows.push({ link: l, d, lx, ly, concluded, path: null, label: null });
  }
  document.getElementById('world-type').textContent = `${town.world.Label} \u2014 a world of type ${town.world.WorldType ?? 'Town'}`;
  document.getElementById('totals').textContent = `${town.individuals.length} individuals · ${town.totals.CountOfStatedFacts} stated facts · ${town.totals.CountOfConclusions} conclusions · ${arrows.length} arrows`;
  document.getElementById('note').textContent = all ? '' : `This world has ${town.individuals.length} individuals: arrows are drawn only for the box pointed at or picked.`;
  Pick.sync((id) => boxes.has(id));
  refreshLit();
}

function isShown(a) { return all || (picked && (a.link.subject === picked || a.link.object === picked)) || (hovered && (a.link.subject === hovered || a.link.object === hovered)); }

function refreshLit() {
  const g = document.getElementById('arrows');
  const focus = new Set([picked, hovered].filter(Boolean));
  const lit = new Set();
  g.replaceChildren();
  for (const a of arrows) {
    const touches = focus.has(a.link.subject) || focus.has(a.link.object);
    if (touches) { lit.add(a.link.subject); lit.add(a.link.object); }
    if (!isShown(a)) continue;
    const path = el('path', { d: a.d, class: `arrow${a.concluded ? ' concluded' : ''}${touches ? ' lit' : ''}`, 'data-subject': a.link.subject, 'data-object': a.link.object, 'data-property': a.link.property });
    path.appendChild(el('title', {}, `${a.link.subject} ${a.link.words || a.link.property} ${a.link.object}${a.concluded ? ' (concluded)' : ''}`));
    g.appendChild(path);
    if (touches || town.links.length <= 40) g.appendChild(el('text', { x: a.lx, y: a.ly - 2, 'text-anchor': 'middle', class: 'arrow-label' }, a.link.words || a.link.property));
  }
  for (const [id, b] of boxes) {
    b.g.classList.toggle('picked', id === picked);
    b.g.classList.toggle('lit', lit.has(id) || id === hovered);
    b.g.classList.toggle('dim', focus.size > 0 && !lit.has(id) && !focus.has(id));
  }
}

function showPanel() {
  const p = document.getElementById('panel');
  p.replaceChildren();
  if (!picked) { p.appendChild(el('p', { class: 'hint' })).textContent = 'Click a box to see its facts.'; return; }
  const ind = town.individuals.find((i) => i.id === picked);
  const h = document.createElement('h2'); h.textContent = ind.label || ind.id; p.appendChild(h);
  const section = (title, items) => {
    const t = document.createElement('strong'); t.textContent = title; p.appendChild(t);
    const ul = document.createElement('ul');
    if (!items.length) { const li = document.createElement('li'); li.textContent = 'none'; ul.appendChild(li); }
    for (const [text, concluded] of items) { const li = document.createElement('li'); li.textContent = text + (concluded ? ' (concluded)' : ''); if (concluded) li.className = 'concluded'; ul.appendChild(li); }
    p.appendChild(ul);
  };
  const name = (id) => town.individuals.find((i) => i.id === id)?.label || id;
  section('Is a', town.isA.filter((m) => m.individual === picked).map((m) => [m.words || m.class, m.concluded && !m.stated]));
  section('Links', town.links.filter((l) => l.subject === picked || l.object === picked).map((l) => [l.subject === picked ? `${l.words || l.property} ${name(l.object)}` : `${name(l.subject)} ${l.words || l.property} this`, l.concluded && !l.stated]));
  section('Values', town.values.filter((v) => v.individual === picked).map((v) => [`${v.words || v.property}: ${v.value}`, false]));
}

load().catch((e) => { document.getElementById('message').textContent = String(e); });
