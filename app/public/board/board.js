// The Board: boxes, arrows and lanes for any open world. It reads GET /api/world and names no class, property or table.
// The Board is an editor (owner, 2026-12-21: "the picture is the editor"): every gesture is one change of the world, said as the facts it is through
// POST /api/world/edit, with the drop hint saying the fact first:
//  - a box dragged onto another asks which kind of fact joins them (the kinds whose domain and range fit; a fact stated already is offered to be taken back);
//  - an arrow clicked is picked, and its cross takes the stated fact away (an arrow the world concluded has no cross: what it follows from is what goes);
//  - a box dragged onto the bin that shows while dragging takes the individual out of the world.
// A box of the Unknown lane (what has no class yet) is dragged out of it onto a box of any lane the same way. What the menus offer is the world's answer
// (WorldTools.statable), never typed here.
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
let world, boxes = new Map(), arrows = [], picked = null, hovered = null, all = false, arrowPicked = null, writing = 0;
const Tools = window.WorldTools;
const words = (key, values) => {
  const t = world?.texts?.[key];
  if (t == null) throw new Error(`The world has no page text ${key}`);
  return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
};
const nameOf = (id) => world.individuals.find((i) => i.id === id)?.label || id;
const say = (text) => { document.getElementById('message').textContent = text; };
// A click picks a box, and the graph beside the stop picks the same one (and the other way round): ../street/scene/pick.js, the same in every visualizer.
const Pick = picking({ selector: '.box[data-id]', idOf: (g) => g.dataset.id, label: (id) => world?.individuals.find((i) => i.id === id)?.label || id,
  changed: (_, now) => { if (now === picked) return; picked = now; if (world) { refreshLit(); showPanel(); } } });

// The Board follows the world (owner's report on video 08, 2026-12-21: "the Board never redraws after a change"): it looks at the world when it opens,
// when the page around it says the world changed (erb-look, as every visualizer hears it), and every 2.5 s; it draws again only when what the world
// holds changed, keeping the box that is picked and where the board is scrolled to.
let seen = null, looking = false;
async function load() {
  if (looking) return;
  looking = true;
  try {
    const r = await fetch('/api/world', { headers: backend ? { 'X-ERB-Backend': backend } : {} });
    const next = await r.json();
    if (next.error || !r.ok) { document.getElementById('message').textContent = next.error || `/api/world answered ${r.status}`; return; }
    const key = JSON.stringify([next.world?.Label, next.world?.WorldType, next.individuals, next.classes, next.isA, next.links, next.values, next.totals]);
    if (key === seen) return;
    seen = key; world = next;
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
window.board = { world: () => world, picked: () => picked, look: () => load() };

function lanes() {
  const broader = (id) => { const out = new Set(); let c = world.classes.find((x) => x.id === id); while (c && c.subClassOf && !out.has(c.subClassOf)) { out.add(c.subClassOf); c = world.classes.find((x) => x.id === c.subClassOf); } return out; };
  const classesOf = new Map();
  for (const m of world.isA) (classesOf.get(m.individual) || classesOf.set(m.individual, []).get(m.individual)).push(m.class);
  // A class an individual is of that the class list lacks (a defined class) follows the listed ones, in the order met.
  const order = [...world.classes.map((c) => c.id), ...new Set(world.isA.map((m) => m.class).filter((c) => !world.classes.some((x) => x.id === c)))];
  const laneOf = new Map();
  for (const i of world.individuals) {
    const mine = classesOf.get(i.id) || [];
    const specific = mine.filter((c) => !mine.some((o) => o !== c && broader(o).has(c)));
    specific.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    laneOf.set(i.id, specific[0] || null);
  }
  const used = order.filter((c) => [...laneOf.values()].includes(c));
  const out = used.map((c) => ({ id: c, label: world.classes.find((x) => x.id === c)?.label || world.isA.find((m) => m.class === c)?.words || c, members: world.individuals.filter((i) => laneOf.get(i.id) === c) }));
  const unknown = world.individuals.filter((i) => !laneOf.get(i.id));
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
      g.addEventListener('click', () => { if (Date.now() - lastDrag < 300) return; Pick.pick(m.id); });
      g.addEventListener('pointerdown', (e) => startDrag(e, m.id));
      boxes.set(m.id, { g, x, y, lane: li });
    });
  });
  all = world.individuals.length <= ALL_ARROWS_UP_TO;
  for (const l of world.links) {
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
  document.getElementById('world-type').textContent = `${world.world.Label} \u2014 a world of type ${world.world.WorldType ?? 'Town'}`;
  document.getElementById('totals').textContent = `${world.individuals.length} individuals · ${world.totals.CountOfStatedFacts} stated facts · ${world.totals.CountOfConclusions} conclusions · ${arrows.length} arrows`;
  document.getElementById('note').textContent = all ? '' : `This world has ${world.individuals.length} individuals: arrows are drawn only for the box pointed at or picked.`;
  document.getElementById('bin-words').textContent = words('board-bin');
  if (arrowPicked && !arrows.some((a) => `${a.link.subject}|${a.link.property}|${a.link.object}` === arrowPicked)) arrowPicked = null;
  Pick.sync((id) => boxes.has(id));
  refreshLit();
}

function isShown(a) { return all || arrowPicked === `${a.link.subject}|${a.link.property}|${a.link.object}` || (picked && (a.link.subject === picked || a.link.object === picked)) || (hovered && (a.link.subject === hovered || a.link.object === hovered)); }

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
    const key = `${a.link.subject}|${a.link.property}|${a.link.object}`;
    const hit = g.appendChild(el('path', { d: a.d, class: 'arrow-hit', 'data-key': key }));
    hit.addEventListener('click', (ev) => { ev.stopPropagation(); arrowPicked = arrowPicked === key ? null : key; refreshLit(); });
    if (arrowPicked === key) {
      path.classList.add('picked');
      const m = path.getPointAtLength(path.getTotalLength() / 2), stated = a.link.stated;
      const title = stated ? words('board-cross', { s: nameOf(a.link.subject), link: a.link.words || a.link.property, o: nameOf(a.link.object) })
        : words('board-cross-concluded', { s: nameOf(a.link.subject), link: a.link.words || a.link.property, o: nameOf(a.link.object) });
      const x = g.appendChild(el('g', { class: `arrow-x${stated ? '' : ' concluded'}`, 'data-key': key, transform: `translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})`, role: 'button', tabindex: 0, 'aria-label': title }));
      x.appendChild(el('title', {}, title)); x.appendChild(el('circle', { r: 12 }));
      x.appendChild(el('path', { d: stated ? 'M-4.5 -4.5 L4.5 4.5 M4.5 -4.5 L-4.5 4.5' : 'M-5 0 H5' }));
      x.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (!stated) return;
        arrowPicked = null;
        change([{ op: 'unstate', subject: a.link.subject, property: a.link.property, object: a.link.object }]);
      });
    }
    if (touches || world.links.length <= 40) g.appendChild(el('text', { x: a.lx, y: a.ly - 2, 'text-anchor': 'middle', class: 'arrow-label' }, a.link.words || a.link.property));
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
  const ind = world.individuals.find((i) => i.id === picked);
  const h = document.createElement('h2'); h.textContent = ind.label || ind.id; p.appendChild(h);
  const section = (title, items) => {
    const t = document.createElement('strong'); t.textContent = title; p.appendChild(t);
    const ul = document.createElement('ul');
    if (!items.length) { const li = document.createElement('li'); li.textContent = 'none'; ul.appendChild(li); }
    for (const [text, concluded] of items) { const li = document.createElement('li'); li.textContent = text + (concluded ? ' (concluded)' : ''); if (concluded) li.className = 'concluded'; ul.appendChild(li); }
    p.appendChild(ul);
  };
  const name = (id) => world.individuals.find((i) => i.id === id)?.label || id;
  section('Is a', world.isA.filter((m) => m.individual === picked).map((m) => [m.words || m.class, m.concluded && !m.stated]));
  section('Links', world.links.filter((l) => l.subject === picked || l.object === picked).map((l) => [l.subject === picked ? `${l.words || l.property} ${name(l.object)}` : `${name(l.subject)} ${l.words || l.property} this`, l.concluded && !l.stated]));
  section('Values', world.values.filter((v) => v.individual === picked).map((v) => [`${v.words || v.property}: ${v.value}`, false]));
}

// ---------------------------------------------------------------------------------------------- the board as an editor: each gesture one fact
let lastDrag = 0;
// One change of the world, said as facts: written, then the board (and the graph beside it) look again.
async function change(ops) {
  writing += 1;
  try {
    const res = await fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...(backend ? { 'X-ERB-Backend': backend } : {}) }, body: JSON.stringify({ ops }) });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || `/api/world/edit answered ${res.status}`);
    say('');
    writing -= 1;
    await load();
    tellParent();
    return true;
  } catch (e) { writing = Math.max(0, writing - 1); console.error(e); say(e.message); return false; }
}
// The classes an individual is of, with the classes those are kinds of.
function classesOf(id) {
  const out = new Set(world.isA.filter((m) => m.individual === id).map((m) => m.class));
  for (const c of [...out]) { let k = world.classes.find((x) => x.id === c); while (k?.subClassOf && !out.has(k.subClassOf)) { out.add(k.subClassOf); k = world.classes.find((x) => x.id === k.subClassOf); } }
  return out;
}
// The facts that could join two boxes: each kind whose domain and range fit the way round the drag went, else the way back (a kind said of anything fits both).
// A box nothing is known of (no class: the Unknown lane's) fits any domain or range: stating the fact is how the world learns what it is (the Domain and range
// rule concludes it), so "is friend of" (Person to Person, since 2026-12-21) is still offered between Zed, who is nothing yet, and Otto.
function kindsBetween(a, b) {
  const ca = classesOf(a), cb = classesOf(b), fits = (k, s, o) => (!k.domain || !s.size || s.has(k.domain)) && (!k.range || !o.size || o.has(k.range));
  const out = [];
  for (const k of Tools.statable(world)) {
    if (fits(k, ca, cb)) out.push({ ...k, s: a, o: b });
    else if (fits(k, cb, ca)) out.push({ ...k, s: b, o: a });
  }
  return out.map((k) => ({ ...k, said: world.links.some((l) => l.subject === k.s && l.property === k.id && l.object === k.o && l.stated) }));
}
const rubber = () => document.getElementById('rubber'), hintEl = () => document.getElementById('drop-hint'), binEl = () => document.getElementById('bin'), menuEl = () => document.getElementById('board-menu');
function closeMenu() { const m = menuEl(); m.hidden = true; m.replaceChildren(); }
function openMenu(x, y, heading, items) {
  const m = menuEl();
  m.replaceChildren();
  const h = document.createElement('b'); h.textContent = heading; m.appendChild(h);
  for (const it of items) { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = it.html; b.addEventListener('click', () => { closeMenu(); change(it.ops); }); m.appendChild(b); }
  const c = document.createElement('button'); c.type = 'button'; c.className = 'linkish'; c.textContent = world.texts?.['link-cancel'] ?? 'Cancel'; c.addEventListener('click', closeMenu); m.appendChild(c);
  m.hidden = false;
  const r = m.getBoundingClientRect();
  m.style.left = `${Math.max(4, Math.min(x + 8, innerWidth - r.width - 4))}px`; m.style.top = `${Math.max(4, Math.min(y + 8, innerHeight - r.height - 4))}px`;
}
const escHtml = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const factHtml = (k) => `${escHtml(nameOf(k.s))} <i>${escHtml(k.label)}</i> ${escHtml(nameOf(k.o))}`;
// What is under the pointer: a box (not the one dragged), the bin, or nothing.
function targetAt(x, y, from) {
  const e = document.elementFromPoint(x, y);
  if (e?.closest?.('#bin')) return { bin: true };
  const b = e?.closest?.('.box[data-id]');
  return b && b.dataset.id !== from ? { box: b.dataset.id } : {};
}
// What letting go there would state, in words (the drop hint).
function dropSays(from, at) {
  if (at.bin) return words('board-drop-bin', { s: nameOf(from) });
  if (!at.box) return '';
  const kinds = kindsBetween(from, at.box);
  if (!kinds.length) return words('board-drop-none', { s: nameOf(from), o: nameOf(at.box) });
  if (kinds.length === 1) return kinds[0].said ? words('board-take-back', { fact: `${nameOf(kinds[0].s)} ${kinds[0].label} ${nameOf(kinds[0].o)}` }) : words('board-drop-link', { s: nameOf(kinds[0].s), link: kinds[0].label, o: nameOf(kinds[0].o) });
  return words('board-drop-choose', { s: nameOf(from), o: nameOf(at.box) });
}
// A press on a box that moves draws a link from it; let go on another box it asks which fact (a menu), on the bin it takes the box out of the world.
function startDrag(e, from) {
  if (e.button !== 0 || !world) return;
  closeMenu();
  const g = boxes.get(from)?.g.getBoundingClientRect();
  const x0 = g.left + g.width / 2, y0 = g.top + g.height / 2, start = { x: e.clientX, y: e.clientY };
  let moved = false;
  const clear = () => {
    rubber().hidden = true; hintEl().hidden = true; binEl().hidden = true;
    for (const b of document.querySelectorAll('.box.drop-target')) b.classList.remove('drop-target');
    binEl().classList.remove('drop-target');
  };
  const move = (ev) => {
    if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > 6) { moved = true; binEl().hidden = false; rubber().hidden = false; }
    if (!moved) return;
    rubber().querySelector('line').setAttribute('x1', x0); rubber().querySelector('line').setAttribute('y1', y0);
    rubber().querySelector('line').setAttribute('x2', ev.clientX); rubber().querySelector('line').setAttribute('y2', ev.clientY);
    const at = targetAt(ev.clientX, ev.clientY, from), text = dropSays(from, at);
    for (const [id, b] of boxes) b.g.classList.toggle('drop-target', id === at.box);
    binEl().classList.toggle('drop-target', !!at.bin);
    const h = hintEl(); h.hidden = !text; h.textContent = text;
    if (text) { h.style.left = `${Math.max(6, Math.min(ev.clientX + 16, innerWidth - h.offsetWidth - 8))}px`; h.style.top = `${Math.max(6, ev.clientY - 40)}px`; }
  };
  const up = (ev) => {
    document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up); document.removeEventListener('keydown', esc, true);
    const at = moved && ev.type === 'pointerup' ? targetAt(ev.clientX, ev.clientY, from) : {};
    clear();
    if (!moved) return;
    lastDrag = Date.now();
    if (at.bin) { change([{ op: 'leave', id: from }]); return; }
    if (!at.box) return;
    const kinds = kindsBetween(from, at.box);
    if (!kinds.length) return;
    openMenu(ev.clientX, ev.clientY, words('link-menu-title', { s: nameOf(from), o: nameOf(at.box) }), kinds.map((k) => (k.said
      ? { html: escHtml(words('board-take-back', { fact: '\u0000' })).replace('\u0000', factHtml(k)), ops: [{ op: 'unstate', subject: k.s, property: k.id, object: k.o }] }
      : { html: factHtml(k), ops: [{ op: 'state', subject: k.s, property: k.id, object: k.o }] })));
  };
  const esc = (ev) => { if (ev.key === 'Escape') { moved = false; up({ type: 'cancel' }); } };
  document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up); document.addEventListener('keydown', esc, true);
}
document.addEventListener('pointerdown', (e) => { if (!document.getElementById('board-menu').hidden && !e.target.closest('#board-menu')) closeMenu(); }, true);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeMenu(); if (arrowPicked) { arrowPicked = null; refreshLit(); } } });
// A click on the empty board lets an arrow go.
document.getElementById('stage').addEventListener('click', (e) => { if (arrowPicked && !e.target.closest('.arrow-hit, .arrow-x')) { arrowPicked = null; refreshLit(); } });

load().catch((e) => { document.getElementById('message').textContent = String(e); });
