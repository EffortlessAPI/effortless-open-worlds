// The Family Map (see index.html): where a family lives, drawn as a map from the world's own answer (GET /api/town). What it draws is plan.js's, from the
// terms the catalog binds to its widgets (GET /api/visualizers/FamilyMap); this file draws the plan and keeps it moving: whoever is visiting a place walks
// to the car of their home, the car drives them along the road and they step out at the place (a visitor who is no person stays in the car, asleep), and
// back again when the visit is over. The sky and the light follow the world's own clock, and a place with visiting hours wears a clock and a sign that says
// open or closed, as the world works it out from that clock. Nothing is stored here and nothing about the family is decided here: who lives where, who is
// visiting where, whether a place is open, who is an ancestor of whom and the year somebody's oldest ancestor was born are the world's, and a change to
// the world (any page, the graph beside a stop) is picked up within a couple of seconds.
//
// What it writes, through POST /api/town/edit, the pages' own way: somebody dragged onto a place opens a small menu (lives in, is visiting, goes home), and
// onto another person (a parent, a child, a spouse); the one picked is stated (a new visit takes the person's other visits back, in the same change). A click
// picks somebody: every ancestor the world says they have lights gold wherever they live, and a line is drawn from each to them.
//
// Shared with the other visualizers, never copied: the drawing helpers (../street/scene/svg.js), a person's body (../street/scene/person.js), the world's
// time and the sky's colour (../street/scene/clock.js), one individual's card (../street/scene/card.js) and its pencil (../street/scene/pencil.js), the
// world's bar (../street/scene/worldbar.js), the notes under the picture (../street/widgets/notes.js), picking (../street/scene/pick.js), the links drawn on
// hover (the LinksOnHover widget, ../street/widgets/links.js) and the list of what is not drawn (the Unknowns widget's unknownsInto).
import { mk, esc, clear } from '../street/scene/svg.js';
import { bodyOf } from '../street/scene/person.js';
import { skyOf, daylight, worldNowOf } from '../street/scene/clock.js';
import { cardPopup } from '../street/scene/card.js';
import { worldBar } from '../street/scene/worldbar.js';
import { notesInto } from '../street/widgets/notes.js';
import { pencil } from '../street/scene/pencil.js';
import Links from '../street/widgets/links.js';
import { picking } from '../street/scene/pick.js';
import { unknownsInto } from '../street/widgets/unknowns.js';
import { familyMapPlan, mapLayout } from './plan.js';

const $ = (id) => document.getElementById(id);
const engine = () => new URLSearchParams(location.search).get('backend') || '';
const say = (text) => { $('message').textContent = text || ''; };
const headers = () => (engine() ? { 'X-ERB-Backend': engine() } : {});

// Which terms the map draws are the catalog's: its widgets and the role each term plays in them, asked before anything is drawn.
const BINDINGS = await (async () => {
  const res = await fetch('/api/visualizers/FamilyMap'), body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/visualizers/FamilyMap answered ${res.status}`);
  return body.widgets;
})();

// ------------------------------------------------------------------------------------------------ the scene's measures
const H = 700, HORIZON = 340, BASE = 500, FEET = 578, ROAD = 640, SLOT = 72, PERSON = 1.2, HEAD = 47 * PERSON, CLOUD_FEET = 158, CAR_SPEED = 300, WALK = 150;
const svg = $('map');
const layers = {};
for (const name of ['sky', 'land', 'places', 'road', 'cars', 'cloud', 'people', 'clashes', 'links', 'link-words', 'night', 'drag']) layers[name] = mk('g', { id: `layer-${name}` }, svg);
const defs = mk('defs', {}, svg);
mk('circle', { r: 16 }, mk('clipPath', { id: 'face' }, defs));
mk('circle', { r: 9 }, mk('clipPath', { id: 'face-small' }, defs));
for (const [kind, size] of [['stated', 7], ['concluded', 6], ['bad', 5]]) {       // the arrowheads of the links widget (the graph's own)
  const m = mk('marker', { id: `rel-arrow-${kind}`, class: `rel-arrow ${kind}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: size, markerHeight: size, orient: 'auto-start-reverse' }, defs);
  mk('path', { d: 'M0 0L10 5L0 10z' }, m);
}
{
  const water = mk('linearGradient', { id: 'lake', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  mk('stop', { offset: '0', 'stop-color': '#5fb3d9' }, water); mk('stop', { offset: '1', 'stop-color': '#2f7fb0' }, water);
}

// ------------------------------------------------------------------------------------------------ what the world says, and the plan
let view = null, plan = null, L = null, seen = '', readAt = 0;
const words = (key, values) => {
  const t = view?.texts?.[key];
  if (t == null) throw new Error(`The world has no page text ${key}`);
  return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
};
const labelOf = (id) => view.individuals.find((i) => i.id === id)?.label ?? id;
const classLabel = (id) => view.classes?.find((c) => c.id === id)?.label ?? id;
const wordsOf = (property) => view.properties?.find((p) => p.PropertyId === property)?.Label ?? property;
const placeOf = (id) => plan.places.find((p) => p.id === id);
const personOf = (id) => plan.people.find((p) => p.id === id);
// A time of the world as a page shows it: the hour and minute of an instant (the world's clock is said in UTC, as the clock on the band says it).
const hm = (iso) => { const d = new Date(iso); return Number.isNaN(d.getTime()) ? String(iso) : d.toISOString().slice(11, 16); };
const nowHour = () => { const n = worldNowOf(view?.clock, readAt); if (!n) return 12; const d = new Date(n); return d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600; };

// Where everything stands: each part of the map and its places across, each person in front of the place they live, visitors beside them.
function layout() {
  const lay = mapLayout(plan, { slot: SLOT, gap: 90, margin: 40, minWidth: 1500, roomFor: 1 });
  const W = lay.width;
  const cloud = { x: W / 2, w: Math.max(240, plan.cloud.length * SLOT + 90) };
  const target = new Map();
  plan.cloud.forEach((id, i) => target.set(id, { x: cloud.x - ((plan.cloud.length - 1) * SLOT) / 2 + i * SLOT, y: CLOUD_FEET }));
  L = { W, lay, cloud, target, roadX: (id) => lay.place.get(id) };
}

// ------------------------------------------------------------------------------------------------ the static scene: the sky, the land, the places, the road
const REGION_LOOK = {
  city: { ground: '#9fbf8a', far: '#8e9fb5' }, country: { ground: '#9fd07e', far: '#8cc47a' }, lake: { ground: '#a7d38a', far: '#7fb9a8' }, elsewhere: { ground: '#b6c98f', far: '#9fb59a' },
};
function drawStatic() {
  for (const n of ['sky', 'land', 'places', 'road', 'cloud']) clear(layers[n]);
  const { W } = L;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const sky = mk('rect', { id: 'sky', x: 0, y: 0, width: W, height: H, fill: '#8ecbff' }, layers.sky);
  sky.dataset.sky = '1';
  mk('circle', { id: 'sun', cx: 90, cy: 80, r: 30, fill: '#ffe27a', opacity: 0.95 }, layers.sky);
  for (let i = 0; i < 3; i++) {
    const c = mk('g', { class: 'drift', 'data-speed': String(6 + i * 2.5), 'data-x': String(((i * 0.37 + 0.2) % 1) * W), 'data-y': String(46 + i * 30) }, layers.sky);
    for (const [dx, dy, r] of [[0, 0, 15], [18, -7, 19], [37, 0, 14], [18, 6, 15]]) mk('circle', { cx: dx, cy: dy, r, fill: '#fff', opacity: 0.8 }, c);
  }
  const land = layers.land;
  mk('rect', { class: 'ground', x: 0, y: HORIZON, width: W, height: H - HORIZON, fill: '#a3c98a' }, land);
  for (const r of L.lay.regions) {
    const look = REGION_LOOK[r.region];
    const g = mk('g', { class: `region ${r.region}`, 'data-region': r.region }, land);
    // far away: the skyline of the city, the hills of the country, the trees round the lake
    if (r.region === 'city') {
      for (let x = r.x0 + 10, i = 0; x < r.x1 - 30; x += 46, i++) {
        const h = 70 + ((i * 37) % 90), w = 34 + ((i * 13) % 14);
        mk('rect', { x, y: HORIZON - h, width: w, height: h + 4, fill: look.far, opacity: 0.85 }, g);
        for (let wy = HORIZON - h + 10; wy < HORIZON - 8; wy += 16) for (let wx = x + 6; wx < x + w - 8; wx += 10) mk('rect', { class: 'far-window', x: wx, y: wy, width: 4, height: 6, fill: '#dfe8f3' }, g);
      }
    } else if (r.region === 'lake') {
      for (let x = r.x0 + 20; x < r.x1 - 20; x += 34) mk('path', { d: `M${x} ${HORIZON + 2}l14 -46l14 46z`, fill: look.far }, g);
    } else {
      const pts = [`${r.x0},${HORIZON + 4}`];
      for (let x = r.x0; x <= r.x1; x += 24) pts.push(`${x},${HORIZON - 24 - 20 * Math.sin((x - r.x0) / 70)}`);
      pts.push(`${r.x1},${HORIZON + 4}`);
      mk('polygon', { points: pts.join(' '), fill: look.far }, g);
    }
    mk('rect', { x: r.x0, y: HORIZON, width: r.x1 - r.x0, height: H - HORIZON, fill: look.ground }, g);
    if (r.region === 'country') {
      for (let y = HORIZON + 22, k = 0; y < BASE - 40; y += 22, k++) mk('path', { d: `M${r.x0 + 12} ${y}H${r.x1 - 12}`, stroke: k % 2 ? '#c9b25a' : '#86b866', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: 0.7 }, g);
    }
    if (r.region === 'lake') {
      const cx = (r.x0 + r.x1) / 2;
      mk('ellipse', { cx, cy: HORIZON + 62, rx: (r.x1 - r.x0) / 2 - 20, ry: 50, fill: 'url(#lake)' }, g);
      for (let i = 0; i < 6; i++) mk('path', { class: 'ripple', d: `M${cx - 150 + i * 52} ${HORIZON + 50 + (i % 3) * 18}q8 -4 16 0`, stroke: '#d8f0fb', 'stroke-width': 2, fill: 'none', style: `animation-delay:${-i * 0.7}s` }, g);
    }
    // the part's name on a signpost
    const sign = mk('g', { class: 'region-sign', transform: `translate(${r.x0 + 26} ${ROAD + 40})` }, g);
    const text = words(`map-region-${r.region}`), tw = text.length * 7.6 + 20;
    mk('rect', { x: 0, y: -14, width: tw, height: 22, rx: 5, fill: '#fffaf0', stroke: '#6b4a2b', 'stroke-width': 1.5 }, sign);
    mk('text', { x: tw / 2, y: 1.5 }, sign).textContent = text;
  }
  // The road along the bottom of the map, and a drive from it up to each place.
  const R = layers.road;
  mk('rect', { x: 0, y: ROAD - 18, width: W, height: 36, fill: '#5d6670' }, R);
  mk('path', { d: `M0 ${ROAD}H${W}`, stroke: '#f3d36b', 'stroke-width': 3, 'stroke-dasharray': '18 14' }, R);
  for (const p of plan.places) mk('rect', { x: L.roadX(p.id) - 13, y: FEET + 6, width: 26, height: ROAD - 18 - FEET - 6, fill: '#c9c2b2' }, R);
  for (const p of plan.places) drawPlace(p);
  // The cloud of those the map cannot place: people the world says nothing of where they live.
  if (plan.cloud.length) {
    const { x, w } = L.cloud, g = mk('g', { class: 'not-on-map', transform: `translate(${x} ${CLOUD_FEET})` }, layers.cloud);
    for (const [dx, dy, r] of [[-w / 2 + 30, 0, 30], [-w / 4, -8, 38], [0, 2, 36], [w / 4, -6, 40], [w / 2 - 30, 2, 30]]) mk('circle', { cx: dx, cy: dy + 14, r, fill: '#ffffff', opacity: 0.86 }, g);
    mk('rect', { x: -w / 2 + 6, y: 4, width: w - 12, height: 30, rx: 15, fill: '#ffffff', opacity: 0.9 }, g);
    const t = mk('text', { class: 'cloud-words', y: 52 }, g); t.textContent = words('map-cloud');
    mk('title', {}, g).textContent = words('map-cloud-title');
  }
}

// One place: a block of flats in the city, a farmhouse in the country, a long low home by the lake, a house anywhere else. Its name on a plaque, and,
// if the world says when its visiting hours are, a clock (the world's time) and a sign that says whether it is open for visits now.
const places = new Map();       // id -> { g, clock, sign, signText, windows }
function drawPlace(p) {
  const x = L.lay.place.get(p.id), g = mk('g', { class: `place ${p.region}`, 'data-place': p.id, transform: `translate(${x} ${BASE})` }, layers.places);
  const ink = { stroke: '#3b2d22', 'stroke-width': 2, 'stroke-linejoin': 'round' };
  const windows = mk('g', { class: 'windows' });
  const win = (wx, wy, w = 14, h = 16) => mk('rect', { class: 'win', x: wx, y: wy, width: w, height: h, rx: 2 }, windows);
  let top = -150;
  if (p.region === 'city') {
    mk('rect', { x: -64, y: -190, width: 128, height: 190, fill: '#c0703a', ...ink }, g);
    mk('rect', { x: -70, y: -198, width: 140, height: 10, fill: '#8a4b26', ...ink }, g);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) win(-52 + c * 28, -178 + r * 32);
    mk('rect', { x: -14, y: -34, width: 28, height: 34, fill: '#5a3a22', ...ink }, g);
    top = -198;
  } else if (p.region === 'country') {
    mk('path', { d: 'M-80 0V-80L-40 -118L0 -80V0Z', fill: '#f4ead2', ...ink }, g);
    mk('path', { d: 'M-88 -76L-40 -124L8 -76', fill: 'none', stroke: '#8a3324', 'stroke-width': 9, 'stroke-linecap': 'round' }, g);
    mk('path', { d: 'M4 0V-92L44 -126L84 -92V0Z', fill: '#b5462f', ...ink }, g);
    mk('path', { d: 'M24 0V-46H64V0M24 -46L64 0M64 -46L24 0', fill: 'none', stroke: '#fff', 'stroke-width': 3 }, g);
    win(-66, -64); win(-28, -64); mk('rect', { x: -50, y: -30, width: 20, height: 30, fill: '#6b4a2b', ...ink }, g);
    mk('rect', { x: 92, y: -110, width: 26, height: 110, rx: 4, fill: '#d6d2c4', ...ink }, g);
    mk('path', { d: 'M90 -110Q105 -132 120 -110Z', fill: '#8a3324', ...ink }, g);
    top = -126;
  } else if (p.region === 'lake') {
    mk('rect', { x: -110, y: -92, width: 220, height: 92, fill: '#efe2c8', ...ink }, g);
    mk('path', { d: 'M-124 -88L0 -138L124 -88Z', fill: '#8a6d4b', ...ink }, g);
    for (let c = 0; c < 6; c++) mk('rect', { x: -96 + c * 38, y: -78, width: 8, height: 78, fill: '#fffaf0', ...ink, 'stroke-width': 1 }, g);
    for (let c = 0; c < 5; c++) win(-84 + c * 38, -64, 18, 22);
    mk('rect', { x: -16, y: -44, width: 32, height: 44, rx: 3, fill: '#5a3a22', ...ink }, g);
    top = -138;
  } else {
    mk('rect', { x: -60, y: -80, width: 120, height: 80, fill: '#e6d3a8', ...ink }, g);
    mk('path', { d: 'M-72 -76L0 -122L72 -76Z', fill: '#9b4d3a', ...ink }, g);
    win(-44, -60); win(30, -60); mk('rect', { x: -12, y: -36, width: 24, height: 36, fill: '#5a3a22', ...ink }, g);
    top = -122;
  }
  g.append(windows);
  const plaque = mk('g', { class: 'plaque', transform: `translate(0 ${top - 18})` }, g);
  const pw = p.label.length * 8 + 22;
  mk('rect', { x: -pw / 2, y: -13, width: pw, height: 24, rx: 6, fill: '#fffaf0', stroke: '#3b2d22', 'stroke-width': 1.6 }, plaque);
  mk('text', { y: 4 }, plaque).textContent = p.label;
  pencil(g, { x: pw / 2 + 4, y: top - 22, r: 9, label: p.label, open: (el) => Card.show(p.id, el) });
  mk('title', {}, g).textContent = describe(p.id);
  let clock = null, sign = null;
  if (p.hours) {
    // the world's clock on the wall, and the visiting hours with whether the world says it is open now
    clock = mk('g', { class: 'wall-clock', transform: `translate(0 ${top + 44})` }, g);
    mk('circle', { r: 17, fill: '#fffaf0', stroke: '#3b2d22', 'stroke-width': 2.4 }, clock);
    for (let k = 0; k < 12; k++) mk('path', { d: `M0 -14V-11`, stroke: '#3b2d22', 'stroke-width': 1.6, transform: `rotate(${k * 30})` }, clock);
    clock.hour = mk('path', { class: 'hand hour', d: 'M0 2V-8', stroke: '#1c2a3a', 'stroke-width': 3, 'stroke-linecap': 'round' }, clock);
    clock.minute = mk('path', { class: 'hand minute', d: 'M0 2V-13', stroke: '#1c2a3a', 'stroke-width': 2, 'stroke-linecap': 'round' }, clock);
    sign = mk('g', { class: `hours-sign ${p.open === true ? 'open' : p.open === false ? 'closed' : 'unknown'}`, 'data-open': String(p.open), transform: `translate(0 ${top - 52})` }, g);
    const hours = words('map-hours', { from: p.hours.from ? hm(p.hours.from) : '?', until: p.hours.until ? hm(p.hours.until) : '?' });
    const sw = Math.max(170, hours.length * 6.8 + 110);
    mk('rect', { x: -sw / 2, y: -12, width: sw, height: 24, rx: 12, class: 'sign-back' }, sign);
    mk('text', { class: 'sign-hours', x: -sw / 2 + 12, y: 4 }, sign).textContent = hours;
    const state = mk('text', { class: 'sign-state', x: sw / 2 - 12, y: 4.5 }, sign);
    state.textContent = p.open === true ? words('map-open') : p.open === false ? words('map-closed') : '';
    mk('title', {}, sign).textContent = words('map-open-title', { place: p.label, property: wordsOf(plan.terms.open) });
  }
  places.set(p.id, { g, clock, sign, windows });
}

// ------------------------------------------------------------------------------------------------ the people
const things = new Map();         // id -> { g, parts, x, y, hidden, sig }
const people = new Map();         // what the links widget lights and steps back
function makePerson(q) {
  const g = mk('g', { class: `thing person${q.isPerson ? '' : ' pet'}`, 'data-thing': q.id, 'data-person': q.id }, layers.people);
  const inner = mk('g', { class: 'figure', transform: `scale(${PERSON})` }, g);
  const parts = q.isPerson ? bodyOf(inner, q.id) : null;
  const head = mk('g', { class: 'head' }, inner);
  mk('circle', { class: 'halo', r: 22 }, head);
  mk('circle', { class: 'ring', r: 17 }, head);
  const initial = mk('text', { class: 'initial', y: 5 }, head); initial.textContent = String(q.label).slice(0, 1);
  if (q.image) { const img = mk('image', { href: q.image, x: -16, y: -16, width: 32, height: 32, preserveAspectRatio: 'xMidYMin slice', 'clip-path': 'url(#face)' }, head); img.setAttribute('referrerpolicy', 'no-referrer'); }
  for (const [k, dy] of [['ancestor', -31], ['visitor', -31]]) {
    const tag = mk('g', { class: `tag ${k}`, transform: `translate(0 ${dy})` }, inner);
    const text = words(k === 'ancestor' ? 'tree-ancestor' : 'map-visiting'), w = text.length * 5.4 + 12;
    mk('rect', { x: -w / 2, y: -7, width: w, height: 13, rx: 6.5 }, tag);
    mk('text', { y: 3 }, tag).textContent = text;
  }
  const name = mk('text', { class: 'name', y: q.isPerson ? 56 : 32 }, inner); name.textContent = q.label;
  const born = q.isPerson ? mk('text', { class: 'born', y: 67, 'data-born': q.id }, inner) : null;
  if (born) { mk('title', {}, born); born.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); askYear(q.id, born); }); }
  pencil(inner, { x: 15, y: -15, r: 8, label: q.label, open: (el) => Card.show(q.id, el) });
  mk('title', {}, g);
  return { g, parts, born };
}
function syncPeople() {
  const want = new Map(plan.people.map((q) => [q.id, q]));
  for (const [id, t] of things) if (!want.has(id) || t.sig !== `${want.get(id).label}|${want.get(id).image}|${want.get(id).isPerson}`) { t.g.remove(); things.delete(id); people.delete(id); }
  for (const [id, q] of want) {
    let t = things.get(id);
    if (!t) {
      const at = restingPlace(q) ?? { x: L.W / 2, y: FEET };
      t = { ...makePerson(q), sig: `${q.label}|${q.image}|${q.isPerson}`, x: at.x, y: at.y, hidden: false };
      things.set(id, t); people.set(id, t); wire(id, t);
    }
    t.g.querySelector(':scope > title').textContent = describe(id);
    t.g.classList.toggle('visiting', !!q.visiting);
    if (t.born) { t.born.lastChild.textContent = words('map-born-title', { name: q.label }); setBorn(t.born, q.born); }
  }
}
// The year somebody was born, as the world says it (the OldestAncestor widget's born), under their name; a click on it types it in place, and what is
// typed is stated (the year stated before, taken back in the same change). A blank stated nothing.
function setBorn(el, year) {
  const text = year == null ? words('map-born-unknown') : words('map-born', { year });
  let node = [...el.childNodes].find((n) => n.nodeType === 3);
  if (!node) { node = document.createTextNode(''); el.prepend(node); }
  node.nodeValue = text;
  el.classList.toggle('unknown', year == null);
}
const yearBox = document.createElement('input');
yearBox.id = 'year-box'; yearBox.type = 'number'; yearBox.hidden = true; yearBox.className = 'year-box';
document.querySelector('.scene').append(yearBox);
let yearFor = null;
function askYear(id, el) {
  const r = el.getBoundingClientRect(), box = svg.parentElement.getBoundingClientRect();
  yearFor = id;
  yearBox.value = personOf(id)?.born ?? '';
  yearBox.placeholder = words('map-born-unknown');
  yearBox.style.left = `${r.left - box.left + r.width / 2 - 38}px`; yearBox.style.top = `${r.top - box.top - 6}px`;
  yearBox.hidden = false; yearBox.focus(); yearBox.select();
}
async function sayYear() {
  const id = yearFor, value = yearBox.value.trim();
  yearFor = null; yearBox.hidden = true;
  if (!id || value === '' || String(personOf(id)?.born ?? '') === value) return;
  const T = plan.terms, year = Number(value);
  const was = view.values.filter((v) => v.individual === id && v.property === T.born && v.stated).map((v) => ({ op: 'unstate', subject: id, property: T.born, value: v.value }));
  try { await edit([...was, { op: 'state', subject: id, property: T.born, value: Number.isInteger(year) ? year : value }]); } catch (err) { console.error(err); say(err.message); }
}
yearBox.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); sayYear(); } if (e.key === 'Escape') { yearFor = null; yearBox.hidden = true; } });
yearBox.addEventListener('blur', () => { if (yearFor) sayYear(); });

// What a thing's hover says: every fact about it that holds, in the world's words.
function describe(id) {
  const lines = [labelOf(id)];
  for (const m of view.isA.filter((x) => x.individual === id)) lines.push(`is a ${m.words || classLabel(m.class)}${m.stated ? '' : ' (concluded)'}`);
  for (const l of view.links.filter((x) => x.subject === id)) lines.push(`${l.words || l.property} ${labelOf(l.object)}${l.stated ? '' : ' (concluded)'}`);
  for (const v of view.values.filter((x) => x.individual === id)) lines.push(`${v.words || v.property}: ${v.value}`);
  return lines.join('\n');
}
// Where somebody stands when no car has them: in front of their home, beside the place they visit (once their car is there), or on the cloud.
function restingPlace(q) {
  if (q.visiting && !q.home) { const x = L.lay.slots.get(`visit:${q.id}`); if (x != null) return { x, y: FEET }; }
  if (q.home && !q.isPerson) return { x: L.lay.place.get(q.home) + 2, y: BASE + 2 };      // (a pet waits at its own front door)
  if (q.home) return { x: L.lay.slots.get(q.id), y: FEET };
  return L.target.get(q.id) ?? null;
}

// ------------------------------------------------------------------------------------------------ the cars: one for each home somebody visits from
// A car stands on the road in front of its home. When the world says somebody of that home is visiting a place, they walk to the car and get in, and the
// car drives along the road to the place; a person steps out and stands beside it, and a visitor who is no person stays in the car. When the visit is
// over (taken back, or changed to another place), whoever is there gets back in and the car drives on, or home, where everybody gets out.
const cars = new Map();           // home id -> { g, x, dir, at, aboard: Set, faces }
function carOf(home) {
  let c = cars.get(home);
  if (c) return c;
  const g = mk('g', { class: 'car', 'data-car': home }, layers.cars);
  const body = mk('g', { class: 'car-body' }, g);
  mk('path', { d: 'M-44 4V-12Q-42 -18 -34 -19L-22 -34Q-18 -38 -10 -38H18Q26 -38 30 -32L38 -20Q46 -18 46 -10V4Z', fill: '#e2553f', stroke: '#3b2d22', 'stroke-width': 2, 'stroke-linejoin': 'round' }, body);
  mk('path', { d: 'M-18 -21L-10 -32H2V-21Z M7 -21V-32H17Q21 -32 24 -28L30 -21Z', fill: '#cfe9f7', stroke: '#3b2d22', 'stroke-width': 1.4 }, body);
  for (const wx of [-26, 26]) { mk('circle', { cx: wx, cy: 5, r: 10, fill: '#2b2b2b' }, body); mk('circle', { cx: wx, cy: 5, r: 4, fill: '#bfc6cc' }, body); }
  mk('circle', { cx: 42, cy: -8, r: 3, fill: '#ffe27a' }, body);
  const faces = mk('g', { class: 'car-faces' }, g);
  const zz = mk('text', { class: 'zz', x: -40, y: -42 }, g); zz.textContent = 'z z z';
  mk('title', {}, g).textContent = words('map-car-title', { home: labelOf(home) });
  const x = L.roadX(home);
  c = { g, body, faces, zz, x, dir: 1, at: home, aboard: new Set(), out: new Set(), drawn: '' };
  cars.set(home, c);
  return c;
}
// What each car should do now: the trip the world says its home has (where to, who rides), or home with nobody to take. Whoever stepped out at a place
// gets back in before the car leaves it (`out`).
const boardersOf = (c, home, trip) => new Set([...(trip ? trip.riders : []), ...(c.at !== home ? c.out : [])]);
function carsStep(dt) {
  for (const t of plan.trips) carOf(t.home);
  for (const [home, c] of cars) {
    if (!placeOf(home)) { c.g.remove(); cars.delete(home); continue; }
    const trip = plan.trips.find((t) => t.home === home);
    const goal = trip ? trip.place : home;
    const riders = new Set(trip ? trip.riders : []);
    if (c.at !== goal) {
      // Boarding: everybody the car takes walks to it; it leaves when all of them are in.
      let ready = true;
      for (const id of boardersOf(c, home, trip)) {
        if (c.aboard.has(id)) continue;
        const t = things.get(id);
        if (!t) continue;
        if (t.hidden || Math.hypot(t.x - c.x, t.y - FEET) < 4) { c.aboard.add(id); t.hidden = true; } else ready = false;
      }
      if (!ready) continue;
      c.out.clear();
      const to = L.roadX(goal);
      const d = to - c.x, step = Math.min(Math.abs(d), dt * CAR_SPEED);
      if (Math.abs(d) > 0.5) { c.dir = Math.sign(d); c.x += c.dir * step; c.moving = true; continue; }
      c.x = to; c.at = goal;
    }
    c.moving = false;
    // There: a person steps out (and gets back in before the car leaves); a visitor who is no person stays in the car, unless the car is home.
    for (const id of [...c.aboard]) {
      const q = personOf(id), t = things.get(id);
      if (q && !q.isPerson && c.at !== home && riders.has(id)) continue;
      c.aboard.delete(id);
      if (c.at !== home) c.out.add(id);
      if (t) { t.hidden = false; t.x = c.x; t.y = FEET; }
    }
  }
}
// Where each person is headed this frame: into a car that is waiting to take them, else where they rest.
function targetOf(id) {
  const q = personOf(id);
  if (!q) return null;
  for (const [home, c] of cars) {
    const trip = plan.trips.find((t) => t.home === home), goal = trip ? trip.place : home;
    if (c.aboard.has(id)) return { x: c.x, y: FEET };
    if (c.at !== goal && boardersOf(c, home, trip).has(id)) return { x: c.x, y: FEET };
    if (c.out.has(id) && c.at === goal) { const x = L.lay.slots.get(`visit:${id}`); if (x != null) return { x, y: FEET }; }
  }
  return restingPlace(q);
}
function paintCars() {
  for (const c of cars.values()) {
    c.g.setAttribute('transform', `translate(${c.x.toFixed(1)} ${ROAD - 8 + (c.moving ? Math.sin(performance.now() / 60) * 0.8 : 0)})`);
    c.body.setAttribute('transform', `scale(${c.dir} 1)`);
    const key = [...c.aboard].join();
    if (key !== c.drawn) {
      c.drawn = key; clear(c.faces);
      [...c.aboard].forEach((id, i) => {
        const q = personOf(id), f = mk('g', { class: 'car-face', 'data-rider': id, transform: `translate(${-14 + i * 15} -26)` }, c.faces);
        mk('circle', { r: 9.5, fill: '#fff', stroke: '#3b2d22', 'stroke-width': 1.2 }, f);
        if (q?.image) { const img = mk('image', { href: q.image, x: -9, y: -9, width: 18, height: 18, preserveAspectRatio: 'xMidYMin slice', 'clip-path': 'url(#face-small)' }, f); img.setAttribute('referrerpolicy', 'no-referrer'); }
        else mk('text', { y: 3.5, class: 'initial small' }, f).textContent = String(q?.label ?? id).slice(0, 1);
      });
    }
    // a visitor left in the car at the place it drove to sleeps there
    const asleep = !c.moving && c.at !== [...cars.keys()].find((h) => cars.get(h) === c) && c.aboard.size > 0;
    c.zz.style.display = asleep ? '' : 'none';
    c.g.classList.toggle('asleep', asleep);
  }
}

// ------------------------------------------------------------------------------------------------ pointing, picking, dragging
const Card = cardPopup({ engine, keepOpenOn: '.scene-pencil, .unknown', onChanged: () => { look(); tellParent(); } });
const Bar = worldBar({ engine, onChanged: () => { look(); tellParent(); } });
const tellParent = () => { if (window.parent !== window) window.parent.postMessage({ type: 'erb-changed', reload: true }, location.origin); };
const linkLine = (l) => ({ s: l.subject, o: l.object, words: l.words || l.property, state: l.stated ? 'stated' : 'concluded' });
const drawnIds = () => new Set([...people.keys(), ...places.keys()]);
// The one picked, pointed at nothing: a line to them from each ancestor the world says they have (lit gold), else their links.
const lineageLines = (id) => view.links.filter((l) => l.property === plan.terms.ancestorOf && l.object === id && people.has(l.subject)).map(linkLine);
const linksOf = (id) => { const ids = drawnIds(); return view.links.filter((l) => (l.subject === id || l.object === id) && ids.has(l.subject) && ids.has(l.object)).map(linkLine); };
// A contradiction the world finds between two people it draws (a check that fails: two kinds of fact that cannot both hold of them): a red line between
// them and its words, and both wear a red ring, for as long as the world says so.
function paintClashes() {
  clear(layers.clashes);
  const failing = (view.checks ?? []).filter((c) => people.has(c.subject) && people.has(c.object));
  for (const t of things.values()) t.g.classList.remove('clash');
  for (const c of failing) {
    const a = anchorOf(c.subject), b = anchorOf(c.object);
    if (!a || !b) continue;
    things.get(c.subject)?.g.classList.add('clash'); things.get(c.object)?.g.classList.add('clash');
    const g = mk('g', { class: 'clash-line', 'data-clash': `${c.subject}|${c.object}` }, layers.clashes);
    g.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); clashMenu(c, e); });
    const lift = 40 + Math.abs(b.x - a.x) * 0.2, mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - lift;
    mk('path', { d: `M${a.x.toFixed(1)} ${(a.y - a.r).toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${(b.y - b.r).toFixed(1)}` }, g);
    const [first, second] = String(c.terms ?? '').split(',').map((x) => wordsOf(x.trim()));
    const text = words('map-clash', { a: labelOf(c.subject), b: labelOf(c.object), first, second: second ?? '' });
    const w = text.length * 6.2 + 20, ty = (a.y + b.y) / 4 + my / 2;
    mk('rect', { x: mx - w / 2, y: ty - 13, width: w, height: 22, rx: 11 }, g);
    mk('text', { x: mx, y: ty + 2 }, g).textContent = text;
  }
}
let picked = null;
const Pick = picking({ root: svg, label: (id) => labelOf(id), changed: (on, now) => {
  if (now !== picked) { picked = now; if (plan) syncPicked(); }
  const lineage = !!on && on === picked && !Pick.hovered() && lineageOf(on).ancestors.length > 0;
  document.body.classList.toggle('lineage-on', lineage);
  if (!on) return Links.show([], null);
  const lines = lineage ? lineageLines(on) : linksOf(on);
  Links.show(lines, [on, ...lines.flatMap((l) => [l.s, l.o])]);
} });
const point = (id) => Pick.point(id);
const lineageOf = (id) => (id && plan?.lineage[id]) || { ancestors: [], grandparents: [], descendants: [] };
function syncPicked() {
  const lin = lineageOf(picked);
  for (const [id, t] of things) {
    t.g.classList.toggle('picked', id === picked);
    t.g.classList.toggle('ancestor', !!picked && lin.ancestors.includes(id));
  }
  for (const b of document.querySelectorAll('#carried-things [data-unknown]')) b.classList.toggle('ancestor', !!picked && lin.ancestors.includes(b.dataset.unknown));
  const box = $('lineage');
  box.hidden = false;
  if (!picked || !plan.lineage[picked]) { box.innerHTML = `<span class="none">${esc(words('map-lineage-hint'))}</span>`; return; }
  const chips = (ids) => (ids.length ? ids.map((x) => `<span class="chip ancestor" data-ancestor="${esc(x)}">${esc(labelOf(x))}</span>`).join('') : `<span class="none">${esc(words('tree-lineage-none'))}</span>`);
  const oldest = personOf(picked)?.oldest;
  box.innerHTML = `<b>${esc(labelOf(picked))}</b> · ${esc(words('tree-lineage-ancestors'))} ${chips(lin.ancestors)} · ${esc(words('map-oldest'))} `
    + `<span class="oldest${oldest == null ? ' unknown' : ''}" data-oldest="${esc(oldest ?? '')}" title="${esc(words('map-oldest-title', { property: wordsOf(plan.terms.oldest) }))}">${esc(oldest ?? words('map-oldest-none'))}</span>`
    + (plan.lineageIn.ancestorOf ? '' : ` <button type="button" class="bring-in" data-bring-in="${esc(plan.terms.ancestorOf)}" title="${esc(words('tree-out', { kind: wordsOf(plan.terms.ancestorOf) }))}">${esc(words('tree-bring-in', { kind: wordsOf(plan.terms.ancestorOf) }))}</button>`);
  for (const b of box.querySelectorAll('[data-bring-in]')) b.addEventListener('click', () => edit([{ op: 'property', property: b.dataset.bringIn, on: true }]).catch((e) => { console.error(e); say(e.message); }));
}
const pick = (id) => Pick.pick(id);
const toSvg = (e) => { const m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const r = pt.matrixTransform(m); return { x: r.x, y: r.y }; };
const under = (e, not) => {
  for (const el of document.elementsFromPoint(e.clientX, e.clientY)) {
    const p = el.closest?.('[data-person]'); if (p && p.dataset.person !== not) return { person: p.dataset.person };
    const q = el.closest?.('[data-place]'); if (q) return { place: q.dataset.place };
  }
  return null;
};
function wire(id, t) {
  t.g.addEventListener('pointerenter', () => { if (!drag) point(id); });
  t.g.addEventListener('pointerleave', () => { if (!drag && Pick.hovered() === id) point(null); });
  t.g.addEventListener('pointerdown', (e) => startDrag(id, t, e));
}
svg.addEventListener('click', (e) => { if (e.target.closest?.('.person, .scene-pencil, .place')) return; if (picked) pick(null); });

let drag = null;
function startDrag(id, t, e) {
  if (e.button !== 0 || drag || e.target.closest('.scene-pencil')) return;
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
  const onto = under(e, drag.id);
  for (const [id, t] of things) t.g.classList.toggle('drop', id === onto?.person);
  for (const [id, p] of places) p.g.classList.toggle('drop', id === onto?.place);
});
async function endDrag(e) {
  if (!drag || e.pointerId !== drag.pointer) return;
  const { id, t, moved } = drag;
  try { svg.releasePointerCapture(e.pointerId); } catch { /* let go already */ }
  for (const x of things.values()) x.g.classList.remove('drop');
  for (const p of places.values()) p.g.classList.remove('drop');
  t.g.classList.remove('dragging'); layers.people.append(t.g);
  drag = null;
  if (!moved) { if (e.type === 'pointerup') pick(id); return; }
  const onto = e.type === 'pointerup' ? under(e, id) : null;
  if (onto) showMenu(id, onto, e);
}
svg.addEventListener('pointerup', endDrag);
svg.addEventListener('pointercancel', endDrag);

// Somebody dropped on a place: they live there, they are visiting it (their other visits taken back in the same change), or, dropped on their own home
// while visiting, they go home (their visits taken back). Dropped on a person: the links the family is drawn by, each in the world's words.
const menu = $('link-menu');
function showMenu(a, onto, e) {
  const T = plan.terms, A = labelOf(a), q = personOf(a);
  const visits = view.links.filter((l) => l.property === T.visiting && l.subject === a && l.stated).map((l) => ({ op: 'unstate', subject: a, property: T.visiting, object: l.object }));
  let title, choices;
  if (onto.place) {
    const B = labelOf(onto.place);
    title = words('tree-menu-title', { a: A, b: B });
    choices = q?.home === onto.place
      ? [['home', words('map-menu-home', { a: A, b: B }), visits]]
      : [['visits', words('map-menu-visits', { a: A, b: B }), [...visits.filter((v) => v.object !== onto.place), { op: 'state', subject: a, property: T.visiting, object: onto.place }]],
        ['lives', words('map-menu-lives', { a: A, b: B }), [{ op: 'state', subject: a, property: T.livesIn, object: onto.place }]]];
    choices = choices.filter((c) => c[2].length && c[2].every((o) => o.property));     // (a word the catalog does not bind is not offered)
  } else {
    const b = onto.person, B = labelOf(b);
    title = words('tree-menu-title', { a: A, b: B });
    choices = [
      ['parent', words('tree-menu-parent', { a: A, b: B }), [{ op: 'state', subject: a, property: T.parentOf, object: b }]],
      ['child', words('tree-menu-child', { a: A, b: B }), [{ op: 'state', subject: b, property: T.parentOf, object: a }]],
      ['spouse', words('tree-menu-spouse', { a: A, b: B }), [{ op: 'state', subject: a, property: T.spouseOf, object: b }]],
    ].filter((c) => c[2].every((o) => o.property));     // (a word the catalog does not bind is not offered)
  }
  menu.innerHTML = `<h3>${esc(title)}</h3>` + choices.map(([k, text]) => `<button type="button" data-choice="${k}">${esc(text)}</button>`).join('')
    + `<button type="button" class="cancel" data-choice="">${esc(words('tree-menu-cancel'))}</button>`;
  const box = svg.parentElement.getBoundingClientRect();
  menu.style.left = `${Math.max(4, Math.min(box.width - 240, e.clientX - box.left + 8))}px`;
  menu.style.top = `${Math.max(4, Math.min(box.height - 40 * (choices.length + 2), e.clientY - box.top + 8))}px`;
  menu.hidden = false;
  for (const btn of menu.querySelectorAll('[data-choice]')) btn.addEventListener('click', async () => {
    const c = choices.find((x) => x[0] === btn.dataset.choice);
    hideMenu();
    if (!c) return;
    try { await edit(c[2]); } catch (err) { console.error(err); say(err.message); }
  });
  menu.querySelector('button')?.focus();
}
// A contradiction pressed: the facts stated between the two of them, of the kinds that clash, each to take back with one press.
function clashMenu(c, e) {
  const terms = String(c.terms ?? '').split(',').map((x) => x.trim());
  const facts = view.links.filter((l) => l.stated && terms.includes(l.property) && ((l.subject === c.subject && l.object === c.object) || (l.subject === c.object && l.object === c.subject)));
  const choices = facts.map((l, i) => [`f${i}`, words('map-take-back', { fact: `${labelOf(l.subject)} ${l.words || wordsOf(l.property)} ${labelOf(l.object)}` }), [{ op: 'unstate', subject: l.subject, property: l.property, object: l.object }]]);
  menu.innerHTML = `<h3>${esc(words('tree-menu-title', { a: labelOf(c.subject), b: labelOf(c.object) }))}</h3>` + choices.map(([k, text]) => `<button type="button" data-choice="${k}">${esc(text)}</button>`).join('')
    + `<button type="button" class="cancel" data-choice="">${esc(words('tree-menu-cancel'))}</button>`;
  const box = svg.parentElement.getBoundingClientRect();
  menu.style.left = `${Math.max(4, Math.min(box.width - 260, e.clientX - box.left + 8))}px`;
  menu.style.top = `${Math.max(4, e.clientY - box.top + 8)}px`;
  menu.hidden = false;
  for (const btn of menu.querySelectorAll('[data-choice]')) btn.addEventListener('click', async () => {
    const ch = choices.find((x) => x[0] === btn.dataset.choice);
    hideMenu();
    if (ch) try { await edit(ch[2]); } catch (err) { console.error(err); say(err.message); }
  });
}
function hideMenu() { menu.hidden = true; }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideMenu(); });
document.addEventListener('pointerdown', (e) => { if (!menu.hidden && !menu.contains(e.target)) hideMenu(); }, true);
async function edit(ops) {
  const res = await fetch('/api/town/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...headers() }, body: JSON.stringify({ ops }) });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/town/edit answered ${res.status}`);
  await look();
  tellParent();
}

// ------------------------------------------------------------------------------------------------ the list of what is not drawn
// Somebody in the list is dragged out of it onto the map as a person on the map is: dropped on somebody, the family links; on a place, lives in and
// is visiting. Whatever is stated, the world decides whether they are then drawn (a parent is a person). A press that does not move opens their card.
function fromList(b, e) {
  if (e.button !== 0) return;
  e.preventDefault();
  const id = b.dataset.unknown, start = { x: e.clientX, y: e.clientY };
  const ghost = b.cloneNode(true); ghost.className = 'unknown ghost'; ghost.hidden = true; document.body.append(ghost);
  let moved = false;
  const lit = (ev) => { const onto = under(ev, id); for (const [k, t] of things) t.g.classList.toggle('drop', k === onto?.person); for (const [k, p] of places) p.g.classList.toggle('drop', k === onto?.place); return onto; };
  const move = (ev) => {
    if (!moved && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) > 5) { moved = true; ghost.hidden = false; hideMenu(); }
    if (moved) { ghost.style.left = `${ev.clientX - 16}px`; ghost.style.top = `${ev.clientY - 16}px`; lit(ev); }
  };
  const up = (ev) => {
    document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
    ghost.remove();
    if (!moved || ev.type !== 'pointerup') { if (!moved) Card.show(id, b); return; }
    const onto = lit(ev);
    for (const el of svg.querySelectorAll('.drop')) el.classList.remove('drop');
    if (onto) showMenu(id, onto, ev);
  };
  document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
}
function carriedList() {
  const aside = $('carried'), kinds = $('carried-kinds');
  unknownsInto($('carried-things'), plan.carried, {
    heading: words('map-carried'), headingTitle: words('map-carried-title'),
    itemTitle: (p) => words('map-carried-item', { name: p.label }), onPress: fromList,
  });
  kinds.innerHTML = plan.carriedKinds.length ? `<h3 class="not-drawn" title="${esc(words('map-carried-kinds-title'))}">${esc(words('map-carried-kinds'))}</h3>`
    + plan.carriedKinds.map((k) => `<div class="carried-kind" data-kind="${esc(k.property)}"><span>${esc(k.words)}</span><b>${k.count}</b></div>`).join('') : '';
  aside.hidden = !plan.carried.length && !plan.carriedKinds.length;
}

// ------------------------------------------------------------------------------------------------ the world, looked at every couple of seconds
let first = true;
async function look() {
  const res = await fetch('/api/town', { headers: headers() });
  const next = await res.json();
  if (!res.ok) throw new Error(next.error || `/api/town answered ${res.status}`);
  view = next; readAt = Date.now();
  const p = familyMapPlan(view, BINDINGS), key = JSON.stringify([p, view.world?.Label, view.texts?.['map-title'], view.properties?.map((x) => x.Label)]);
  Card.lookAgain();
  if (key === seen) return;
  Bar.lookAgain();
  notesInto(document.querySelector('main'), view, { words, onPick: (id) => Pick.pick(id) });
  seen = key; plan = p;
  $('title').textContent = words('map-title');
  $('lede').textContent = words('map-lede');
  document.title = `${words('map-title')}: ${view.world?.Label ?? ''}`;
  const note = $('note');
  note.hidden = !plan.none;
  note.textContent = plan.none ? words('map-none', { world: view.world?.Label ?? '', place: classLabel(plan.terms.place) }) : '';
  places.clear();
  layout(); drawStatic(); syncPeople(); carriedList();
  // The first look finds every car where the world says it is already: at the place its riders visit, the visitors beside it.
  if (first) {
    first = false;
    for (const t of plan.trips) {
      const c = carOf(t.home); c.x = L.roadX(t.place); c.at = t.place;
      for (const id of t.riders) (personOf(id) && !personOf(id).isPerson ? c.aboard : c.out).add(id);
    }
    for (const [id, t] of things) { const at = targetOf(id); if (at) { t.x = at.x; t.y = at.y; } t.hidden = [...cars.values()].some((c) => c.aboard.has(id)); }
  } else for (const c of cars.values()) { if (!placeOf(c.at)) c.at = [...cars.entries()].find(([, x]) => x === c)[0]; c.x = Math.min(c.x, L.W); }
  Pick.sync((id) => things.has(id));
  syncPicked();
  say('');
}
const guard = () => look().catch((e) => { console.error(e); say(e.message); });
window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-look') guard(); });
setInterval(guard, 2500);

// ------------------------------------------------------------------------------------------------ the scene's motion
// (the people stand in one row, so a line between two of them bends up over the others: the links widget's bow)
const scene = { svg, layers, defs, people, anchorOf, L: null, bowOf: (A, B) => 24 + Math.abs(B.x - A.x) * 0.26 };
function anchorOf(id) {
  const t = things.get(id);
  if (t && !t.hidden) return { x: t.x, y: t.y - HEAD - (personOf(id)?.isPerson ? 0 : -26 * PERSON), r: 19 * PERSON };
  for (const c of cars.values()) if (c.aboard.has(id)) return { x: c.x, y: ROAD - 34, r: 12 };
  const p = places.get(id);
  if (p) return { x: L.lay.place.get(id), y: BASE - 60, r: 40 };
  return null;
}
Links.install(scene);
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (plan && L) {
    // the sky, the light and the clocks follow the world's own time
    const hour = nowHour(), day = daylight(hour);
    $('sky')?.setAttribute('fill', skyOf(hour));
    const sun = $('sun');
    if (sun) { const a = ((hour - 6) / 12) * Math.PI; sun.setAttribute('cx', (L.W * ((hour - 6) / 12)).toFixed(0)); sun.setAttribute('cy', (HORIZON - Math.max(-40, Math.sin(a) * 300)).toFixed(0)); sun.setAttribute('opacity', day > 0.05 ? 0.95 : 0); }
    svg.style.setProperty('--night', (1 - day).toFixed(3));
    svg.classList.toggle('dark', day < 0.45);
    for (const p of places.values()) if (p.clock) { const m = (hour % 1) * 60; p.clock.hour.setAttribute('transform', `rotate(${((hour % 12) * 30).toFixed(1)})`); p.clock.minute.setAttribute('transform', `rotate(${(m * 6).toFixed(1)})`); }
    for (const c of svg.querySelectorAll('.drift')) {
      const x = ((Number(c.dataset.x) + (now / 1000) * Number(c.dataset.speed)) % (L.W + 160)) - 80;
      c.setAttribute('transform', `translate(${x.toFixed(1)} ${c.dataset.y})`);
    }
    carsStep(dt);
    for (const [id, t] of things) {
      let walking = false;
      if (drag?.t !== t) {
        const to = targetOf(id);
        if (to) {
          const d = Math.hypot(to.x - t.x, to.y - t.y), step = Math.min(d, dt * WALK);
          if (d > 0.3) { t.x += ((to.x - t.x) / d) * step; t.y += ((to.y - t.y) / d) * step; walking = true; } else { t.x = to.x; t.y = to.y; }
        }
      }
      t.g.style.display = t.hidden && drag?.t !== t ? 'none' : '';
      const q = personOf(id), lift = q && !q.isPerson ? -26 * PERSON : 0;
      const bob = walking ? Math.abs(Math.sin(now / 120)) * -2 : Math.sin(now / 800 + id.length) * 0.7;
      t.g.setAttribute('transform', `translate(${t.x.toFixed(1)} ${(t.y - HEAD - lift + bob).toFixed(1)})`);
      if (t.parts) {
        const swing = walking ? Math.sin(now / 120) * 24 : 0;
        t.parts.legL.setAttribute('transform', `translate(-4 33) rotate(${swing.toFixed(1)})`);
        t.parts.legR.setAttribute('transform', `translate(4 33) rotate(${(-swing).toFixed(1)})`);
        const wave = t.g.classList.contains('picked') && !walking ? -150 + Math.sin(now / 170) * 20 : walking ? -swing : -12;
        t.parts.armL.setAttribute('transform', `translate(-9 17) rotate(${(walking ? swing : 12).toFixed(1)})`);
        t.parts.armR.setAttribute('transform', `translate(9 17) rotate(${wave.toFixed(1)})`);
      }
    }
    paintCars();
    paintClashes();
  }
  Links.paint();
  requestAnimationFrame(frame);
}

// For the tests: the plan, where each person stands now and is headed, who is lit, the cars, the signs, and what is drawn on hover.
window.familyMap = {
  plan: () => plan,
  at: (id) => { const t = things.get(id); if (!t) return null; const to = targetOf(id) ?? { x: t.x, y: t.y }; return { x: t.x, y: t.y, tx: to.x, ty: to.y, hidden: !!t.hidden }; },
  pick: (id) => { if (picked !== id) pick(id); },
  unpick: () => { if (picked) pick(null); },
  picked: () => Pick.picked(),
  lit: () => ({ lines: Links.lines().filter((l) => l.o === picked && l.words === wordsOf(plan.terms.ancestorOf)).map((l) => l.s).sort(), ancestors: [...svg.querySelectorAll('.person.ancestor')].map((g) => g.dataset.person).sort(), oldest: document.querySelector('#lineage .oldest')?.textContent ?? null }),
  cars: () => [...cars.entries()].map(([home, c]) => ({ home, at: c.at, x: Math.round(c.x), moving: !!c.moving, aboard: [...c.aboard].sort() })),
  clashes: () => [...svg.querySelectorAll('.clash-line')].map((g) => g.dataset.clash),
  signs: () => Object.fromEntries([...places.entries()].filter(([, p]) => p.sign).map(([id, p]) => [id, { open: p.sign.dataset.open, text: p.sign.textContent }])),
  placeX: (id) => L?.lay.place.get(id) ?? null,
  born: (id) => document.querySelector(`[data-born="${id}"]`)?.firstChild?.nodeValue ?? null,
  hour: () => nowHour(),
  point,
  related: () => Links.lines().map((l) => ({ s: l.s, o: l.o, words: l.words, state: l.state })),
};
guard().then(() => requestAnimationFrame(frame));
