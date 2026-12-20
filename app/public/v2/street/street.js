// Town Street (see index.html). The facts come from the town's own answer (GET /api/town); plan.js works out who lives
// with whom and who goes to which school; this file draws the street and runs the day: nothing is stored, and nothing
// about the facts is decided here. A change to the town (any tab, the graph beside this page) is picked up within a
// couple of seconds and the people walk to their new places.
import { mk, esc, clear, trim, ordinal, why } from './scene/svg.js';
import { CLOCK, GO, ARRIVE, IN_CLASS, BELL, HOME_BY, hourOf, clamp01, NIGHT_PACE, isNight, advance, phaseOf, SKY, mix, skyOf, STAND, TRANSIT, schoolTimes, DAY, daylight } from './scene/clock.js';
import { DY, H, WALK_Y, CURB_Y, LANE_Y, LAWN_Y, DOOR_Y, PARK_Y, HOUSE_TOP, DOWN_Y, INSIDE, WINDOW_ROW_Y, PALETTE } from './scene/constants.js';
import { polyLength, along, route, rounded, uTurn } from './scene/geometry.js';
import * as World from './scene/world.js';
import { Music } from './scene/music.js';
import { WIDGETS, byId } from './widgets/index.js';
// Which words the street draws are the platform's catalog's (owner, 2026-12-19): the widgets of this visualizer and the terms each reads, asked before anything is drawn.
// A catalog that does not answer is an error, never a street with words of its own.
const BINDINGS = await (async () => {
  const res = await fetch('/api/visualizers/Street'), body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/visualizers/Street answered ${res.status}`);
  return body.widgets;
})();
const termOf = (widget, role) => {
  const term = BINDINGS[widget]?.roles?.[role];
  if (!term) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}`);
  return term;
};
  const $ = (id) => document.getElementById(id);
  const Tools = window.TownTools;              // what the town offers to change it with, read from its own answer (../town-tools.js)
  // The town is computed by the engine it runs on (the app's own; nothing is kept in the browser), unless this page's address names one (?backend=).
  const engine = () => new URLSearchParams(location.search).get('backend') || '';
  const say = (text) => { $('message').textContent = text || ''; };
  // While the town is being computed (a change on its way, a look that takes the engine's time), the street says so beside its name and counts,
  // and dims the counts (../computing.js; owner, 2026-12-19: "right now, the UI just looked broken").
  const computing = window.TownComputing({ pill: () => $('town-computing'), marks: () => [$('town-facts')], label: () => lastView?.engineLabels?.[engine() || lastView.engine] ?? '' });


  // ---------------------------------------------------------------------------------------------- the street
  // People stand with their feet on the lawn's edge and the sidewalk: a head is 17 above the body's 45 below the middle of it.
  // Two rows of buildings, the houses on top and the schools and other buildings on a second row, with a U of street round the right side: a road
  // under the houses, a road down the right, and a road under the second row. The second row is the first one moved down by DY, so everything
  // of a building (a school, its playground, its lot) is drawn where it was, in a group moved down by DY.
  // Children get to school and stand at its front for a couple of seconds (so you can see who they are, and move one to another school), then
  // play, then come back to the front and stand a couple of seconds more before they go home or the bus comes. The two seconds are the clock's:
  // the day goes by 2x, 4x or 10x, so the standing is that much of the day (never more than a tenth of it).
  // Whether the note is closed is the town's (Reasoning.StreetNoteIsClosed: part of a version, an unsaved change), never the browser's (owner, 2026-12-14).
  function toggleWords(closed) {
    wordsClosed = closed;
    layout(); drawStatic(); syncPeople(); notes(); syncPicked();        // the note's slot in the row of houses comes and goes with it
    patchWorld({ StreetNoteIsClosed: closed });
  }
  let wordsClosed = true;             // the note starts closed (its ? in the corner opens it), and a town that says nothing about it has it closed (owner, 2026-12-16)
  let stopWords = null;                // a stop's own words (its number and name, and what it shows), when this page is a stop's: they take the place of one more house in the row
  let townPace = null;               // the speed the town last said (Reasoning.StreetSpeed): the day follows it when it changes
  let plan = null, L = null, playing = true, paused = false, level = 2, speed = 2, u = 0.05, day = 1, last = 0;
  const DEFAULT_PACE = 2;          // the day starts at 2x, and a town that says no speed runs at it (owner, 2026-12-16: "the speed should be 2x by default")
  const SPEEDS = [0.5, 1, 2, 5, 10];    // the day starts at DEFAULT_PACE; each press of the clock goes faster, and after the fastest it is back to 1x, with nothing shown (owner, 2026-12-13)
  const people = new Map();          // id -> { g, cur: {x, y}, lit }
  const wasBig = new Map();          // school id -> was it big when the street was last drawn (the neon sign flickers when that changes)
  const flickering = new Map();      // school id -> { on, at }: a flicker that began at `at` (performance.now())



  function layout() {
    // A child whose parents live apart may be at either house: each has a place for them (a guest where they do not live by default),
    // and which house they are at is chosen at random whenever the street is laid out and at every new day.
    const arranged = Dwelling.arrange(), houses = arranged.houses;
    let x = arranged.x;
    // To the right of the houses, a playground of the street's own (the school's are at the schools): the friends who go to a school come here after it, and play.
    const park = { x0: x, k: 1.1, w: 150 * 1.1 };
    x += park.w + 110;         // (and room beside it for the juggler)
    // The stop's words stand at the far right of the row, after the park, with room of their own so they never cover a house (owner, 2026-12-13: "on the far right of the screen. with an x").
    // Closed, it is a yellow question mark in the scene's top right corner, beside the clock and the full-screen button, and takes no room in the row.
    const words = stopWords && !wordsClosed ? { x, w: 176 } : null;
    if (words) x += words.w + 30;
    const row1End = x + 10;
    x = 70;                           // the second row starts further in: there is an alley at the side of every building, where the children cross over
    // The street's other structures, in the cast's order: a school has a playground beside it, a plain building has none.
    Sign.watch();
    const schoolOf = new Map(plan.schools.map((s) => [s.id, { ...s, big: Sign.visualBig(s.id, s.big) }]));      // a school is as big as it is drawn: see `visualBig`
    const structures = plan.structures.map((st) => (st.kind === 'school'
      ? { ...schoolOf.get(st.id), kind: 'school', w: schoolOf.get(st.id).big ? Math.max(230, schoolOf.get(st.id).students.length * 36 + 50) + 110 : Math.max(230, schoolOf.get(st.id).students.length * 36 + 50), play: schoolOf.get(st.id).big ? 150 : 100 }
      : { ...st, w: 190, play: 0 }));
    for (const st of structures) { st.x = x; st.cx = x + st.w / 2; st.zx = st.x - 24; x += st.w + (st.play ? st.play + 10 : 0) + 56; }
    const schools = structures.filter((st) => st.kind === 'school'), buildings = structures.filter((st) => st.kind !== 'school');
    // A building people work at (or are linked to) is a place they walk to by day, like a school without a playground: nobody attends it and nobody rides to it.
    for (const b of buildings) { b.students = []; b.teachers = b.workers || []; }
    const workplaces = [...schools, ...buildings.filter((b) => b.teachers.length)];
    // They stand in front of the school, to the right of the front door: the bus's place is to the left of it.
    workplaces.forEach((s) => { s.lotX = s.cx - 22 - 48; s.spots = Object.fromEntries([...s.students, ...s.teachers].map((m, j) => [m, { x: s.cx + 34 + j * 34, y: LAWN_Y + DY }])); });
    // The street's right side runs down at RX, and the picture ends where that road ends (owner, 2026-12-19: "This right margin can be clipped"): the roads
    // along the rows run off its left edge, so the road down the right is its right edge.
    const RX = Math.max(560, row1End, x) + 36, W = RX + 26;
    L = { pads: [], W, RX, DY, words, park, players: new Map(), houses, schools, buildings, home: new Map(), school: new Map(), paths: new Map(), buses: new Map() };
    Dwelling.settle();
    Trip.layout();
    Gathering.layout();
    Ride.layout();
  }


  // ---------------------------------------------------------------------------------------------- drawing
  const svg = $('street');
  const layers = {};
  for (const name of ['back', 'ground', 'places', 'row2', 'buses', 'links', 'people', 'fx', 'link-words']) layers[name] = mk('g', { id: `layer-${name}` }, svg);
  layers.row2.setAttribute('transform', `translate(0 ${DY})`);     // the second row of buildings: the first moved down
  const defs = mk('defs', {}, svg);
  const clip = mk('clipPath', { id: 'face' }, defs); mk('circle', { r: 16 }, clip);
  for (const [kind, size] of [['stated', 7], ['concluded', 6], ['bad', 5]]) {     // the arrowheads of the links the graph beside a stop asks for (showRelated): the graph's own
    const m = mk('marker', { id: `rel-arrow-${kind}`, class: `rel-arrow ${kind}`, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: size, markerHeight: size, orient: 'auto-start-reverse' }, defs);
    mk('path', { d: 'M0 0L10 5L0 10z' }, m);
  }
  // The scene every widget shares: the same plan, map, day, people and layers the rest of this file works on (read through getters, never copied).
  const { dwelling: Dwelling, gathering: Gathering, place: Place, sign: Sign, ride: Ride, trip: Trip, unknowns: Unknowns, links: Links, quarrel: Quarrel } = byId;
  const S = { svg, layers, defs, people, w: byId, say, term: termOf,
    showCard: (...a) => showCard(...a), redraw: () => { layout(); drawStatic(); syncPeople(); notes(); syncPicked(); },
    placeAt: (...a) => placeAt(...a), houseAt: (...a) => houseAt(...a), partnerAt: (...a) => partnerAt(...a), personAt: (...a) => personAt(...a),
    linkMenu: (...a) => linkMenu(...a), moveStudent: (...a) => moveStudent(...a), marryTo: (...a) => marryTo(...a), placeIdOf: (...a) => placeIdOf(...a) };
  Object.defineProperties(S, { plan: { get: () => plan, enumerable: true }, L: { get: () => L, enumerable: true }, u: { get: () => u, enumerable: true } });
  for (const w of WIDGETS) w.install(S);
  const where = (id, at) => Trip.where(id, at), busAt = (b, at) => Ride.busAt(b, at), playAt = (...a) => Place.playAt(...a);
  const schoolPath = (...a) => Trip.schoolPath(...a), windowSpot = (...a) => Trip.windowSpot(...a), playSpot = (...a) => Trip.playSpot(...a);
  // An indicator says WHY it is there in a popup of its own (owner, 2026-12-18: "not hints or tooltips ... a bespoke popup (like the user popup, but on hover) with an arrow
  // pointing to the thing itself, and an explanation"). The element carries what to say (data-why: a head, a lead sentence, chips and the people it is about); the school's size sign and count carry the school
  // (data-why-school), whose popup is drawn live from the plan and has the size stepper in it. See the popup near the end of this file.
  // `lead` is one short sentence; `facts` are small chips (what is true that makes it so); `rows` are the people it is about, each with their own chips.



  // The big-school setting sits in the field inside the U of the road (top right of it, under the road along the houses), so it takes no room of its own
  // and nothing of the sky: its place is the street's own point, followed to the screen whatever the frame's shape.
  function placeSetting() {
    const m = svg.getScreenCTM(), box = svg.parentElement.getBoundingClientRect(), pill = document.querySelector('.setting.in-scene');
    if (!m || !pill || !L) return;
    pill.style.left = `${m.a * (L.RX - 26 - 14) + m.e - box.left}px`;
    pill.style.top = `${m.d * 358 + m.f - box.top}px`;
  }
  new ResizeObserver(() => placeSetting()).observe(svg);

  function drawStatic() {
    for (const n of ['back', 'ground', 'places', 'row2', 'buses']) clear(layers[n]);
    svg.setAttribute('viewBox', `0 0 ${L.W} ${H}`);
    placeSetting();
    World.backdrop(S);
    for (const w of WIDGETS) w.drawGround?.(S);
    World.plants(S); World.trees(S); World.resetLight();
    for (const w of WIDGETS) w.draw?.(S);
    if (L.words) {
      const fo = mk('foreignObject', { class: 'stop-words', x: L.words.x, y: HOUSE_TOP - 20, width: L.words.w, height: 252 - HOUSE_TOP + 20 }, layers.places);
      // A yellow note with an x: closed, it is a yellow question mark in the same place, and the note comes back when that is pressed (kept in this browser).
      const box = document.createElement('div');
      box.className = 'stop-words-text';
      box.innerHTML = `<button type="button" class="words-toggle" aria-label="Close this note" title="Close this note: a question mark in the top right corner opens it again">×</button><b>${esc(stopWords.title)}</b> <span>${esc(stopWords.text)}</span>`;
      box.querySelector('button').addEventListener('click', () => toggleWords(true));
      fo.appendChild(box);
    }
    // The question mark that opens the note again: in the scene's top right corner, beside the clock (owner, 2026-12-13).
    const ask = $('words-open');
    ask.hidden = !(stopWords && wordsClosed);
    if (stopWords) ask.title = `${stopWords.title}: ${stopWords.text}`;
  }


  const COATS = ['#e8573b', '#3b8ee8', '#46b36b', '#f0b429', '#a05bd6', '#2fb5b0', '#e86aa6', '#8a6d3b'];
  function bodyOf(outer, id) {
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
  function syncPeople() {
    for (const [id, p] of people) if (!plan.people.some((q) => q.id === id)) { p.wrap.remove(); people.delete(id); }
    for (const q of plan.people) {
      let p = people.get(q.id);
      if (!p) {
        const wrap = mk('g', { class: 'clipper' }, layers.people);          // in the street's coordinates, so it can show only the windows of a school
        const g = mk('g', { class: 'person', 'data-person': q.id }, wrap);
        // A body under the head (the town's: a big head on a small body): a coat, arms and legs that swing when they walk. It is drawn
        // first, so the head is over it; the colour of the coat is the person's own, from their name.
        const parts = bodyOf(g, q.id);
        const body = mk('g', { class: 'body' }, g);
        mk('circle', { class: 'ring', r: 17 }, body);
        // The outside of the picture, coloured with the person's favorite color when they have one (see syncPeople).
        for (const w of WIDGETS) w.buildBody?.(body, q);
        const initial = mk('text', { class: 'initial', y: 5 }, body); initial.textContent = String(q.label).slice(0, 1);
        if (q.image) { const img = mk('image', { href: q.image, x: -16, y: -16, width: 32, height: 32, preserveAspectRatio: 'xMidYMin slice', 'clip-path': 'url(#face)' }, body); img.setAttribute('referrerpolicy', 'no-referrer'); }
        const name = mk('text', { class: 'name', y: 52 }, g); name.textContent = q.label;
        // Inside the house, where they are small, the name is bigger in proportion and white, so it stands out against the wall.
        const inside = mk('text', { class: 'name-in', y: 31 }, g); inside.textContent = q.label;
        for (const w of WIDGETS) w.buildActor?.(g, q);
        mk('title', {}, g);
        // The pencil, as on the town's graph: pointed at (or pressed), that person's card opens right here, beside them. It is the town page's
        // own card (that page, framed: ?frame=card), never a card in some other part of the screen.
        {
          const pencil = mk('g', { class: 'pencil', transform: 'translate(13 -13)' }, g);
          mk('circle', { r: 9, fill: '#17635a', stroke: '#fff', 'stroke-width': 1.5 }, pencil);
          mk('path', { d: 'M-4 4 L-3 1 L2 -4 L4 -2 L-1 3 Z M1 -3 L3 -1', fill: '#fff', stroke: '#fff', 'stroke-width': 0.8, 'stroke-linejoin': 'round' }, pencil);
          mk('title', {}, pencil).textContent = `Edit ${q.label}`;
          let wait = null;
          const open = () => showCard(q.id, g);
          pencil.addEventListener('pointerenter', () => { clearTimeout(wait); wait = setTimeout(open, 220); });
          pencil.addEventListener('pointerleave', () => clearTimeout(wait));
          pencil.addEventListener('pointerdown', (e) => { e.stopPropagation(); clearTimeout(wait); open(); });
        }
        g.addEventListener('pointerdown', (e) => startDrag(q.id, e));
        g.addEventListener('pointerenter', () => highlight(q.id, true));
        g.addEventListener('pointerleave', () => highlight(q.id, false));
        p = { g, wrap, cur: null, parts };
        people.set(q.id, p);
      }
      for (const w of WIDGETS) w.syncActor?.(q, p);
      p.g.querySelector(':scope > title').textContent = `${q.label}: ${[...(plan.why[q.id] || []), p.colorSaid].filter(Boolean).join('; ')}`;
    }
  }
  // Dragging, in two ways. Anybody dragged onto a school or any other building attends it from then on, and what is big is worked out
  // again at once (the town's own rows say so, on the engine picked in the header). Who lives in which house is who is married: a spouse
  // who is at home is dragged out of the house and the marriage is gone (the town's own row, so every tab says it); somebody who has no
  // spouse is dragged onto a house and is married to the one who lives there with no spouse. A drop anywhere else puts them back.
  let drag = null, lastView = null;
  const toSvg = (e) => { const m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const r = pt.matrixTransform(m); return { x: r.x, y: r.y }; };
  const under = (e, selector) => document.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest?.(selector)).find(Boolean) || null;
  const placeIdOf = (el) => el.dataset.school || el.dataset.building;
  const placeAt = (e) => { const el = under(e, '.school, .building'); return el ? placeIdOf(el) : null; };
  const houseAt = (e) => { const h = under(e, '.house'); return h ? Number(h.dataset.house) : null; };
  const spousesHere = (id) => (plan.spouseOf[id] || []).filter((sp) => L.home.get(sp) && L.home.get(sp).i === L.home.get(id)?.i);
  // Who somebody dropped on a house would be married to: a grown-up of that house with no spouse, who is no parent or child of theirs.
  const partnerAt = (id, house) => {
    if (house === null || !plan || !plan.households[house]) return null;
    const members = plan.households[house].members;
    const related = (a, b) => (plan.parents[a] || []).includes(b) || (plan.parents[b] || []).includes(a);
    return members.find((m) => m !== id && !(plan.spouseOf[m] || []).length && !related(id, m) && !(plan.parents[m] || []).some((q) => members.includes(q))) ?? null;
  };
  const canMarry = (id, house) => house !== null && house !== drag.home && !(plan.spouseOf[id] || []).length && partnerAt(id, house) !== null;
  const aside = new Map();       // somebody set aside by hand: id -> { x, y, mode } (held while their mode stays the mode they were in)
  function startDrag(id, e) {
    if (e.button !== 0 || drag || !L || !plan) return;
    const p = people.get(id);
    if (!p) return;
    e.preventDefault();
    drag = { id, from: plan.attends[id] ?? null, home: L.home.get(id).i, mode: where(id, u).mode, pointer: e.pointerId, pos: toSvg(e), start: toSvg(e) };
    p.g.classList.add('dragging');
    layers.people.append(p.wrap);
    svg.setPointerCapture(e.pointerId);
    svg.classList.add('dragging');
  }
  svg.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.pointer) return;
    drag.pos = toSvg(e);
    const place = placeAt(e), house = houseAt(e);
    for (const el of svg.querySelectorAll('.school, .building')) el.classList.toggle('drop', !!place && placeIdOf(el) === place && place !== drag.from);
    // A house that would take them in as a spouse lights up.
    for (const el of svg.querySelectorAll('.house')) el.classList.toggle('drop', !place && house !== null && Number(el.dataset.house) === house && canMarry(drag.id, house));
  });
  const endDrag = async (e) => {
    if (!drag || e.pointerId !== drag.pointer) return;
    const { id, from, home, mode } = drag, p = people.get(id), dropped = e.type === 'pointerup';
    // A press that did not move them is a click: it picks them (or lets them go), as a click on a person does on the town's graph.
    if (dropped && Math.hypot(drag.pos.x - drag.start.x, drag.pos.y - drag.start.y) < 5) {
      for (const el of svg.querySelectorAll('.drop')) el.classList.remove('drop');
      svg.classList.remove('dragging');
      try { svg.releasePointerCapture(e.pointerId); } catch { /* already let go */ }
      drag = null; p?.g.classList.remove('dragging');
      return pick(id);
    }
    // Dropped on somebody else: what links the two is asked there and then (a kind of link the town keeps), and they go back to where they were.
    const onto = dropped ? personAt(e, id) : null;
    if (onto) {
      for (const el of svg.querySelectorAll('.drop')) el.classList.remove('drop');
      svg.classList.remove('dragging');
      try { svg.releasePointerCapture(e.pointerId); } catch { /* already let go */ }
      drag = null; p?.g.classList.remove('dragging');
      return linkMenu(id, onto, e);
    }
    const place = dropped ? placeAt(e) : null, house = dropped ? houseAt(e) : null;
    const marry = dropped && !place && canMarry(id, house) ? partnerAt(id, house) : null;
    for (const el of svg.querySelectorAll('.drop')) el.classList.remove('drop');
    svg.classList.remove('dragging');
    try { svg.releasePointerCapture(e.pointerId); } catch { /* already let go */ }
    const done = () => { drag = null; p.hold = false; p.g.classList.remove('dragging'); };
    const putBack = () => { drag = null; p?.g.classList.remove('dragging'); };
    if (place) {                           // onto a school or a building: they attend it
      if (place === from) return putBack();
      p.hold = true;                       // stays where it was dropped until the town has answered
      try { await moveStudent(id, from, place); } catch (err) { console.error(err); say(err.message); } finally { done(); }
      return;
    }
    // Not onto a building: out of the house (a spouse who is at home, dropped anywhere but their own house), or onto the house of
    // somebody they can be married to.
    const leaving = dropped && mode === 'home' && spousesHere(id).length > 0 && house !== home;
    // Dropped on bare ground, where it changes nothing in the town: they are SET ASIDE there (owner, 2026-12-13: "we need to be able to move them out of the way if they are
    // blocking something. It can forget when they go away"): they stay where they were put for as long as they are doing what they were doing, and the street forgets it when they go.
    if (dropped && !leaving && marry === null) aside.set(id, { x: drag.pos.x, y: drag.pos.y - 6, mode });
    if (!leaving && marry === null) return putBack();
    p.hold = true;                         // stays where it was dropped until the town has answered
    try { await (leaving ? separate(id) : marryTo(id, marry)); } catch (err) { console.error(err); say(err.message); } finally { done(); }
  };
  svg.addEventListener('pointerup', endDrag);
  // Picking somebody or something, as on the town's graph (owner, 2026-12-18: "click on things in the Street view and have that become the selected node (toggle
  // the selected node) like it does in the graph view"). A click on a school or any other building picks it; on a person it is the end of a press that did not move
  // them (endDrag). The graph beside a stop is told (erb-select) and picks the same one, and what the graph picks is picked here.
  let picked = null;
  function syncPicked() {
    for (const [id, p] of people) p.g.classList.toggle('picked', id === picked);
    for (const el of svg.querySelectorAll('.school, .building')) el.classList.toggle('picked', !!picked && placeIdOf(el) === picked);
    whyRefresh();
    renderFacts();                 // the lists follow the one picked (renderFacts draws the links too)
  }
  // ---- the popup that says WHY (hover on an indicator). It is a small card of the scene's own with an arrow pointing at the indicator; it stays while the pointer is on the
  // indicator or in it, so what it holds can be used: a school's carries the size that makes a school big, and changing that makes the school big or small there and then.
  const pop = $('why-pop');
  let whyKey = null, whyEl = null, whyTimer = null;
  const keyOf = (el) => (el.dataset.whySchool ? `school:${el.dataset.whySchool}` : `el:${el.dataset.why}`);
  function whyContent() {
    if (whyKey?.startsWith('school:')) {
      const sc = plan?.schools?.find((x) => x.id === whyKey.slice(7));
      if (!sc) return null;
      const n = sc.students.length, big = !!sc.big, w = world();
      const lead = `This school is ${big ? 'big' : 'small'} because it has ${n} student${n === 1 ? '' : 's'}` + (sc.minSize != null ? (big ? `, and the town says a school with at least ${sc.minSize} is big.` : `, and the town says a school needs at least ${sc.minSize} to be big.`) : '.');
      const size = sc.minSize != null && w && w.row.BigSchoolMinSize !== undefined
        ? `<div class="why-size"><span>${esc(words('street-bigsize-before'))}</span><button type="button" data-why-step="-1" aria-label="${esc(words('street-bigsize-fewer'))}"${Number(w.row.BigSchoolMinSize) <= 1 ? ' disabled' : ''}>-</button><b>${Number(w.row.BigSchoolMinSize)}</b><button type="button" data-why-step="1" aria-label="${esc(words('street-bigsize-more'))}"${Number(w.row.BigSchoolMinSize) >= 9 ? ' disabled' : ''}>+</button><span>${esc(words('street-bigsize-after'))}</span></div>` : '';
      return { head: `${sc.label}: ${big ? 'BIG school' : 'small school'}`, lead: lead + (big ? ' A bus takes its children there and back.' : ''), facts: [`${n} student${n === 1 ? '' : 's'}`, ...(sc.minSize != null ? [`big from ${sc.minSize}`] : []), big ? 'big school' : 'small school'], rows: [], extra: size };
    }
    if (!whyEl?.dataset.why) return null;
    return { ...JSON.parse(whyEl.dataset.why), extra: '' };
  }
  // A person in a popup: their picture (or their first letter on their colour), their name and what is true of them.
  const whoHtml = (r, head) => {
    const chips = (r.chips || []).filter((c) => c !== `says ${head}`);          // the address is the popup's own head
    const q = plan?.people.find((x) => x.id === r.id); if (!q) return '';
    const av = q.image ? `<img class="why-av" src="${esc(q.image)}" alt="">` : `<span class="why-av" style="background:${esc(q.color || '#8aa0b4')}">${esc(String(q.label).slice(0, 1))}</span>`;
    return `<div class="why-who">${av}<div><b>${esc(q.label)}</b>${chips.length ? `<div class="why-chips">${chips.map((c) => `<i>${esc(c)}</i>`).join('')}</div>` : ''}</div></div>`;
  };
  function whyPlace() {
    if (pop.hidden || !whyEl) return;
    const scene = pop.parentElement.getBoundingClientRect(), a = whyEl.getBoundingClientRect();
    if (!a.width && !a.height) return;
    const w = pop.offsetWidth, h = pop.offsetHeight, cx = a.left + a.width / 2 - scene.left;
    const above = a.top - scene.top > h + 14, left = Math.max(6, Math.min(scene.width - w - 6, cx - w / 2));
    pop.style.left = `${left}px`; pop.style.top = `${above ? a.top - scene.top - h - 12 : a.bottom - scene.top + 12}px`;
    pop.classList.toggle('below', !above);
    pop.style.setProperty('--arrow-x', `${Math.max(14, Math.min(w - 14, cx - left))}px`);
  }
  function whyRefresh() {
    if (!whyKey) return;
    if (whyKey.startsWith('school:')) {                     // the sign comes and goes with the school's size: point at whichever of its indicators is there
      const id = whyKey.slice(7), now = [...svg.querySelectorAll('[data-why-school]')].filter((e) => e.dataset.whySchool === id);
      if (!whyEl?.isConnected && now.length) whyEl = now.find((e) => e.classList.contains('neon')) || now[0];
      else if (now.length && !now.includes(whyEl)) whyEl = now.find((e) => e.classList.contains('neon')) || now[0];
    } else if (!whyEl?.isConnected) return whyHide(true);
    const c = whyContent(); if (!c) return whyHide(true);
    pop.querySelector('.why-head').textContent = c.head;
    pop.querySelector('.why-lead').textContent = c.lead;
    pop.querySelector('.why-facts').innerHTML = (c.facts || []).map((f) => `<i>${esc(f)}</i>`).join('');
    pop.querySelector('.why-rows').innerHTML = (c.rows || []).map((r) => whoHtml(r, c.head)).join('');
    pop.querySelector('.why-extra').innerHTML = c.extra;
    whyPlace();
  }
  function whyShow(el) {
    clearTimeout(whyTimer);
    const key = keyOf(el);
    if (!pop.hidden && key === whyKey) { whyEl = el; return whyPlace(); }
    whyKey = key; whyEl = el; pop.hidden = false; whyRefresh();
  }
  function whyHide(now) {
    clearTimeout(whyTimer);
    const go = () => { pop.hidden = true; whyKey = null; whyEl = null; };
    if (now) go(); else whyTimer = setTimeout(go, 280);
  }
  svg.addEventListener('pointerover', (e) => { if (drag) return; const el = e.target.closest?.('.why-target'); if (el) { clearTimeout(whyTimer); whyTimer = setTimeout(() => whyShow(el), 120); } });
  // It closes when the pointer is more than about half an inch (48 px) from both the popup and the indicator, so there is room to get from one to the other, and it works like a tooltip.
  svg.addEventListener('pointerout', (e) => { if (pop.hidden && e.target.closest?.('.why-target')) clearTimeout(whyTimer); });
  document.addEventListener('pointermove', (e) => {
    if (pop.hidden || !whyEl) return;
    const near = (r) => e.clientX > r.left - 48 && e.clientX < r.right + 48 && e.clientY > r.top - 48 && e.clientY < r.bottom + 48;
    if (!near(pop.getBoundingClientRect()) && !near(whyEl.getBoundingClientRect())) whyHide(true);
  });
  pop.addEventListener('click', (e) => { const b = e.target.closest('[data-why-step]'); if (b && !b.disabled) bumpSize(Number(b.dataset.whyStep)); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') whyHide(true); });
  function pick(id, { quiet = false } = {}) {
    picked = picked === id ? null : id;
    syncPicked();
    if (!quiet) parent.postMessage({ type: 'erb-select', id: picked, label: picked ? (plan?.people.find((q) => q.id === picked)?.label ?? plan?.structures?.find((q) => q.id === picked)?.label ?? picked) : null }, location.origin);
  }
  svg.addEventListener('click', (e) => {
    if (e.target.closest('.pencil, .person')) return;
    const el = e.target.closest('.school, .building');
    if (el) pick(placeIdOf(el));
  });
  window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.source === window || e.data?.type !== 'erb-select') return;
    picked = e.data.id ? String(e.data.id) : null;
    syncPicked();
  });
  svg.addEventListener('pointercancel', endDrag);
  // One request to the town: its edits, then the street and the graph beside it look again at once.
  const postEdits = (ops, landed) => computing.track(postEditsNow(ops, landed));        // the cue is on until the street has the town's answer
  async function postEditsNow(ops, landed = () => {}) {
    const res = await fetch('/api/town/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...(engine() ? { 'X-ERB-Backend': engine() } : {}) }, body: JSON.stringify({ ops }) });
    const body = await res.json();
    landed();
    if (!res.ok) throw new Error(body.error || `/api/town/edit answered ${res.status}`);
    await refresh();
    if (window.parent !== window) window.parent.postMessage({ type: 'erb-changed', reload: true }, location.origin);       // the town's graph beside this page draws again at once
  }
  // The marriages of somebody who is at home with a spouse are taken away: they live in a house of their own from then on.
  // A link is a fact of the town: taking it away is the fact stated from either end taken back, and making one is the fact stated.
  const statedLinks = (property) => lastView.links.filter((l) => l.property === property && l.stated);
  async function separate(id) {
    const here = new Set(spousesHere(id));
    const ops = statedLinks(termOf('Dwelling', 'partner')).filter((l) => (l.subject === id && here.has(l.object)) || (l.object === id && here.has(l.subject))).map((l) => ({ op: 'unstate', subject: l.subject, property: l.property, object: l.object }));
    if (ops.length) await postEdits(ops);
  }
  async function marryTo(id, partner) {
    await postEdits([{ op: 'state', subject: partner, property: termOf('Dwelling', 'partner'), object: id }]);
  }
  async function moveStudent(id, from, to) {
    // They attend the place they were dropped on, and no other: every other place of theirs goes (a place that is no school yet counts too,
    // which `from` does not know), and this one is stated unless they attend it already. Nothing to change is no request.
    const mine = statedLinks(termOf('DailyTrip', 'goesTo')).filter((l) => l.subject === id);
    const ops = mine.filter((l) => l.object !== to).map((l) => ({ op: 'unstate', subject: id, property: termOf('DailyTrip', 'goesTo'), object: l.object }));
    if (!mine.some((l) => l.object === to)) ops.push({ op: 'state', subject: id, property: termOf('DailyTrip', 'goesTo'), object: to });
    if (!ops.length) return;
    await postEdits(ops);
  }
  // One individual's card, beside the avatar it is of: the town page in a frame (?frame=card), kept loaded and asked for the next by a message. It goes
  // with its Close, Escape or a press anywhere else, and a change made in it is the street's to look at (and the stop's graph's).
  let cardFrame = null, cardPop = null, cardReady = false, cardFor = null;
  function showCard(id, g) {
    if (!cardPop) {
      cardPop = document.createElement('div');
      cardPop.id = 'card-pop';
      cardFrame = document.createElement('iframe');
      cardFrame.title = 'A card';
      cardFrame.src = `/v2/graph.html?frame=card${engine() ? `&backend=${encodeURIComponent(engine())}` : ''}`;
      cardPop.append(cardFrame);
      document.body.append(cardPop);
      window.addEventListener('message', (e) => {
        if (e.origin !== location.origin || e.source !== cardFrame.contentWindow) return;
        if (e.data?.type === 'erb-card-ready') { cardReady = true; if (cardFor) cardFrame.contentWindow.postMessage({ type: 'erb-card', id: cardFor }, location.origin); }
        if (e.data?.type === 'erb-card-close') hideCard();
        if (e.data?.type === 'erb-changed') { guard(); if (window.parent !== window) window.parent.postMessage({ type: 'erb-changed', reload: true }, location.origin); }
      });
      document.addEventListener('pointerdown', (e) => { if (cardPop && !cardPop.hidden && !cardPop.contains(e.target) && !e.target.closest('.pencil')) hideCard(); }, true);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hideCard(); });
    }
    cardFor = id;
    const r = g.getBoundingClientRect(), w = Math.min(360, innerWidth - 16), h = Math.min(520, innerHeight - 16);
    cardPop.style.width = `${w}px`; cardPop.style.height = `${h}px`;
    cardPop.style.left = `${Math.max(8, r.right + 10 + w <= innerWidth ? r.right + 10 : Math.min(innerWidth - w - 8, r.left - 10 - w))}px`;
    cardPop.style.top = `${Math.max(8, Math.min(innerHeight - h - 8, r.top - 20))}px`;
    cardPop.hidden = false;
    // Looking again first: a card that was last drawn a while ago is made from the town as it is now, not as it was.
    if (cardReady) { cardFrame.contentWindow.postMessage({ type: 'erb-look', force: true }, location.origin); cardFrame.contentWindow.postMessage({ type: 'erb-card', id }, location.origin); }
  }
  // The card on show looks again whenever anything of the town changed (the street asks the town every few seconds, and the stop's page
  // says at once when the graph beside it changed something), so what it shows never lags what the rest of the page shows.
  const lookAgainAtCard = () => { if (cardFrame && cardReady && cardPop && !cardPop.hidden) cardFrame.contentWindow.postMessage({ type: 'erb-look', force: true }, location.origin); };
  function hideCard() { if (cardPop) cardPop.hidden = true; cardFor = null; }
  function highlight(id, on) {
    people.get(id)?.g.classList.toggle('lit', on);
    for (const li of document.querySelectorAll(`[data-lives~="${CSS.escape(id)}"]`)) li.classList.toggle('lit', on);
  }


  function notes() {
    Unknowns.list();
    const name = (id) => plan.people.find((p) => p.id === id).label;
    $('lives').innerHTML = plan.households.map((h) => `<li data-lives="${esc(h.members.join(' '))}"><b>${esc(h.label)}</b>${h.address ? `<span class="tag">${esc(h.address)}</span>` : ''}<small>${h.members.map((m) => `${esc(name(m))}: ${esc((plan.why[m] || [''])[0])}`).join(' · ')}</small></li>`).join('')
      || '<li>Nobody lives on this street yet.</li>';
    // Every school and building, with how many go there: a school by its students (and whether it sends a bus), a place somebody
    // attends that nothing says is a school, and the empty buildings: individuals nothing is known about.
    const count = (n) => `${n} student${n === 1 ? '' : 's'}`;
    const names = (ids) => ids.map((m) => esc(plan.people.find((p) => p.id === m)?.label ?? m)).join(', ');
    $('schools').innerHTML = plan.schools.map((s) => `<li data-lives="${esc(s.students.join(' '))}"><b>${esc(s.label)}</b><span class="tag ${!plan.toSchool ? 'empty' : s.students.length ? (s.bus ? '' : 'walk') : 'empty'}">${!plan.toSchool ? 'nobody goes' : !s.students.length ? 'empty building' : s.bus ? 'bus' : 'on foot'}</span>
      <small>${!plan.toSchool ? 'Going to school is switched off in the street\'s settings: everybody stays home today.' : !s.students.length ? 'A school, and nobody goes here yet: 0 students.' : `${count(s.students.length)}: ${names(s.students)}. ${s.bus ? `A big school${s.minSize != null ? ` (${esc(s.minSize)} students or more)` : ''}: a bus takes them there and back.` : `${s.students.length === 1 ? 'Walks' : 'They walk'} there and back${s.minSize != null ? ` (it takes ${esc(s.minSize)} for a bus)` : ''}.`}`}</small></li>`).join('')
      + plan.unknown.map((p) => `<li data-lives="${esc(p.students.join(' '))}"><b>${esc(p.label)}</b><span class="tag">building</span><small>${count(p.students.length)} attend${p.students.length === 1 ? 's' : ''} it (${names(p.students)}), but nothing says it is a school yet, so nobody walks there.</small></li>`).join('')
      + plan.structures.filter((b) => b.kind === 'building' && b.types.length).map((p) => `<li><b>${esc(p.label)}</b><span class="tag">${esc(p.types.join(', '))}</span><small>A ${esc(p.types.join(' and a '))}, drawn as a building: the town says it is one.</small></li>`).join('')
      || '<li>There is no school or building in town yet: a place becomes a school when somebody attends it, once the rule that concludes it is on.</li>';
  }

  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000 || 0);
    last = now;
    if (playing && !paused && plan) {
      u = advance(u, dt, speed);
      // A new day: the children whose parents live apart are at one house or the other again, by chance.
      if (u >= 1) { u -= 1; day++; if (L && Object.keys(plan.shared).length) { layout(); drawStatic(); } }
    }
    if (plan && L) render(dt);
    requestAnimationFrame(frame);
  }

  function render(dt) {
    const hour = hourOf(u), night = isNight(u);
    svg.classList.toggle('night', night);
    World.lightTheGround(daylight(hour));
    $('sky')?.setAttribute('fill', skyOf(hour));
    const sun = $('sun');
    if (sun) {
      const h = hour % 24, daytime = h >= 6 && h <= 18.5, f = daytime ? (h - 6) / 12.5 : ((h < 6 ? h + 24 : h) - 18.5) / 11.5;
      sun.setAttribute('fill', daytime ? '#ffe27a' : '#f4f1d0');
      sun.setAttribute('cx', 40 + f * (L.W - 80)); sun.setAttribute('cy', 150 - Math.sin(Math.PI * clamp01(f)) * 100);
    }
    const clock = `Day ${day} · ${String(Math.floor(hour % 24)).padStart(2, '0')}:${String(Math.floor((hour % 1) * 60)).padStart(2, '0')} · ${phaseOf(u)}`;
    $('wall-clock').title = `${clock}. ${speed === 1 ? 'The day runs at its own pace' : `The day runs at ${speed}x`}: press for ${SPEEDS[(level + 1) % SPEEDS.length] === 1 ? 'the day at its own pace again' : `${SPEEDS[(level + 1) % SPEEDS.length]}x`}.`;
    $('wall-clock').dataset.time = clock;
    musicSays(Music.follow(u));
    $('hour-hand').setAttribute('transform', `rotate(${((hour % 12) / 12) * 360})`);
    $('minute-hand').setAttribute('transform', `rotate(${(hour % 1) * 360})`);
    const alpha = 1 - Math.exp(-dt * 14), home = new Set();
    const busOf = Ride.drive(dt);
    const fights = Quarrel.find(night), fighting = new Set(fights.flat()), now = performance.now();
    for (const [id, p] of people) {
      const t = where(id, u);
      if (Ride.carry(p, t, busOf, dt, alpha)) continue;
      p.ride = null;
      if (t.mode === 'home') home.add(L.home.get(id).i);
      // At home they live in the house, small: a little version of themselves behind the wall. To go out they come to the front door and
      // come out of it, growing a body as they do; to go home they walk to the door and shrink back in. (Where they are, `where`, is the
      // street's; this is how they are drawn getting there.)
      const house = L.home.get(id), nest = house.nests[id], door = { x: house.cx, y: DOOR_Y - 2 };
      if (!p.cur) { p.cur = t.mode === 'home' ? { ...nest } : { x: t.x, y: t.y }; p.inside = t.mode === 'home'; }
      const near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < 7;
      let goal = t;
      // At school: stand at the front (to be seen, and moved), walk in through the front door, along behind the wall (they show at the
      // windows) and out at the side to the playground; play; and back the same way to stand at the front again.
      const sch = t.mode === 'school' ? L.school.get(id) : null;
      let phase = 0;
      // Whoever works at a building goes inside for the day, as a student goes into school: to a window of the hall, small, behind the wall (the clip below shows them only there).
      if (sch && sch.kind === 'building') { const k = Math.max(0, sch.teachers.indexOf(id)); goal = { x: sch.x + sch.w * (k % 2 ? 0.75 : 0.25) + ((Math.floor(k / 2) % 3) - 1) * 6, y: 230 + DY, s: 0.5 }; }
      if (sch?.play) { const { t1, t2, t3, t4 } = schoolTimes(); phase = u < t1 ? 0 : u < t2 ? 1 : u < t3 ? 2 : u < t4 ? 3 : 4; }
      const playing = phase === 2;
      if (sch?.play && phase >= 1 && phase <= 3) {
        const { t1, t2, t3, t4 } = schoolTimes(), path = schoolPath(sch, t);
        goal = phase === 1 ? along(path, (u - t1) / TRANSIT) : phase === 3 ? along([...path].reverse(), (u - t3) / TRANSIT) : playSpot(id, performance.now() / 1000);
        if (phase === 2) goal = playSpot(id, performance.now() / 1000);
        const win = windowSpot(sch, id);          // a student with a grade goes to their grade's window and stays there, not out to the yard
        if (win) goal = phase === 2 ? win : phase === 1 ? along([...path.slice(0, 4), win], (u - t1) / TRANSIT) : along([win, ...path.slice(0, 4).reverse(), path[0]], (u - t3) / TRANSIT);
      }
      if (t.mode === 'park') goal = playAt(L.players.get(id).slot, performance.now() / 1000, L.park.x0, 252, L.park.k);
      if (t.mode === 'home') { goal = p.inside ? nest : door; if (!p.inside && near(p.cur, door)) p.inside = true; }
      else if (p.inside) { goal = door; if (near(p.cur, door)) p.inside = false; }
      if (aside.has(id) && aside.get(id).mode !== t.mode) aside.delete(id);          // they have gone: the street forgets where they were put
      if (drag?.id === id) p.cur = { x: drag.pos.x, y: drag.pos.y - 6 };            // carried by the pointer
      else if (aside.has(id)) { p.cur = { x: aside.get(id).x, y: aside.get(id).y }; p.inside = false; }       // where they were put, out of the way
      else if (!p.hold) { p.cur.x += (goal.x - p.cur.x) * alpha; p.cur.y += (goal.y - p.cur.y) * alpha; }
      // How big they are comes from how far out of the house they are: small inside, full size on the lawn.
      const grown = drag?.id === id || sch || t.mode === 'park' || t.mode === 'juggle' ? 1 : Math.max(0, Math.min(1, (p.cur.y - nest.y) / (LAWN_Y - nest.y)));
      // Behind a school's wall (in it, and not yet out at the side) they show only at its windows and door.
      let clipId = null;
      for (const s2 of [...L.schools, ...L.buildings]) if (p.cur.x >= s2.x && p.cur.x <= s2.x + s2.w && p.cur.y < 246 + DY && p.cur.y > (s2.kind === 'building' ? 196 : s2.big ? 122 : 186) + DY) { clipId = s2.clipId; break; }
      if (clipId) p.wrap.setAttribute('clip-path', `url(#${clipId})`); else p.wrap.removeAttribute('clip-path');
      const yard = sch?.play && p.cur.x > sch.x + sch.w;
      // (the play spot's own size only for somebody who is at one: a child still inside the house when the day is moved into
      // play time is on the way to the front door, which has no size, and a size that is not a number stays one for good)
      const atPlay = (t.mode === 'park' || (sch && phase === 2)) && goal.s !== undefined;
      const wantSize = clipId ? 0.5 : (sch?.play && phase >= 1) && yard ? 0.5 + 0.12 * sch.play / 150 : atPlay ? goal.s : INSIDE + (1 - INSIDE) * grown;
      p.size = p.size === undefined ? wantSize : p.size + (wantSize - p.size) * alpha;
      const size = p.size;
      p.parts.torso.setAttribute('opacity', String(Math.max(0, Math.min(1, (grown - 0.45) / 0.4))));
      p.g.classList.toggle('tiny', grown < 0.6);
      const bob = t.mode === 'walk' ? Math.sin(performance.now() / 70 + id.length) * 2 : 0;
      const shake = fighting.has(id) ? Math.sin(now / 38 + id.length * 2.1) * 2.4 : 0, jump = fighting.has(id) ? Math.abs(Math.sin(now / 90 + id.length)) * -2.5 : 0;
      p.g.setAttribute('transform', `translate(${(p.cur.x + shake).toFixed(1)} ${(p.cur.y + bob + jump).toFixed(1)}) scale(${drag?.id === id ? 1.15 : size * t.s})`);
      for (const w of WIDGETS) w.tick?.(p, t, now);
      const big = grown >= 0.85 && size > 0.8;
      p.g.querySelector('.name').style.display = t.mode === 'ride' || clipId || !big ? 'none' : '';
      p.g.querySelector('.name-in').style.display = t.mode === 'ride' || clipId || big ? 'none' : '';
      p.g.dataset.mode = t.mode;
      // Walking: legs and arms swing, the other way round from each other; standing or riding, they hang still.
      const swing = t.mode === 'walk' || (sch && (phase === 1 || phase === 3)) ? Math.sin(performance.now() / 95 + id.length * 1.7) * 28 : 0;
      p.parts.legL.setAttribute('transform', `translate(-4 33) rotate(${swing})`); p.parts.legR.setAttribute('transform', `translate(4 33) rotate(${-swing})`);
      p.parts.armL.setAttribute('transform', `translate(-9 17) rotate(${-swing * 0.8})`); p.parts.armR.setAttribute('transform', `translate(9 17) rotate(${swing * 0.8})`);
    }
    Dwelling.light(home);
    Quarrel.paint(fights, now);
    Links.paint();
  }

  // ---------------------------------------------------------------------------------------------- the town
  let seen = '';
  // The street for a view of the town.
  let signature = '';
  function apply(view, mine = false) {
    lastView = view;
    const nameBox = $('town-name'), named = String(view?.world?.Label ?? '').trim();   // the town's name, top left: the world row's Label
    if (nameBox) { nameBox.hidden = !named; if (nameBox.textContent !== named) nameBox.textContent = named; }
    // The street's own settings are the town's: which features are off, whether the note is closed, how fast the day goes. `mine` is a change made here a moment
    // ago, drawn before the town has answered.
    const w = world();
    if (w && !mine && !writing) {
      if (!fromAddress) { const next = townOff(); if (next.size !== off.size || [...next].some((id) => !off.has(id))) { off = next; renderSettings(); } }
      const closed = w.row.StreetNoteIsClosed !== false; if (closed !== wordsClosed) { wordsClosed = closed; seen = ''; }
      const pace = w.row.StreetSpeed;
      if (pace !== townPace) { townPace = pace; level = pace == null ? SPEEDS.indexOf(DEFAULT_PACE) : (SPEEDS.includes(pace) ? SPEEDS.indexOf(pace) : SPEEDS.indexOf(1)); setSpeed(); if (pace != null && !SPEEDS.includes(pace)) say(`The town says the day goes by at ${pace}x, a speed the clock does not have (${SPEEDS.join(', ')}): it runs at 1x.`); }
    }
    const sig = JSON.stringify([view.individuals, view.links, view.isA, view.values, view.world]);
    if (sig !== signature) { signature = sig; lookAgainAtCard(); }
    // The town's own tools on the street (who could join, what is stated and what follows, the picks) show more than the plan reads: a rule switched, a kind
    // of fact taken out of the ontology. They are drawn again whenever what they show changed, whether or not the street itself did.
    const tools = JSON.stringify([sig, view.properties, view.rules, (view.portraits || []).length]), toolsChanged = tools !== toolsSeen;
    toolsSeen = tools;
    const next = window.StreetPlan.plan(view, { off, bindings: BINDINGS }), key = JSON.stringify(next);
    if (key === seen) { if (toolsChanged) { renderSettings(); renderTownTools(); } return; }
    seen = key; plan = next;
    $('hint').textContent = plan.unknown.length ? `${plan.unknown.map((p) => p.label).join(' and ')} ${plan.unknown.length === 1 ? 'is' : 'are'} attended, but nothing says ${plan.unknown.length === 1 ? 'it is a school' : 'they are schools'} yet: a rule concludes that (the Domain and range rule). Until then nobody walks there.` : '';
    layout(); drawStatic(); syncPeople(); notes(); syncPicked();
    renderSettings(); renderTownTools();
    say('');
  }
  let toolsSeen = '';
  async function refresh() {
    const asked = epoch;
    const [res, view] = await computing.track(fetch('/api/town', { headers: engine() ? { 'X-ERB-Backend': engine() } : {} }).then(async (r) => [r, await r.json()]));
    if (!res.ok) throw new Error(view.error || `/api/town answered ${res.status}`);
    apply(view, asked !== epoch);
  }
  // ---------------------------------------------------------------------------------------------- the street's settings (the gear)
  // What the street can draw (the town's StreetFeatures catalog, grouped by StreetFeatureGroups) is switched on and off here, and each switch is a field of the town's
  // one world row (the feature's SwitchField; owner, 2026-12-14: a town is a complete snapshot, "there don't need to be ANY browser based settings"): a change is an
  // edit of the town like any other, so it is an unsaved change, part of the version a Save makes, and undone by Undo. A feature is off only when its field says false.
  // `?features=all|none|a,b|-a,-b` (on this page or the stop's) is for a film or a test: it writes nothing, and the panel is read-only while it is in force.
  const world = () => (lastView?.world ? { row: lastView.world } : null);
  // While a change made here is on its way to the town, an answer asked for before it landed is older than the street: `writing` counts the street's own writes
  // in flight, and apply() leaves the settings as they are until the last of them has come back (its own refresh then brings the town's answer).
  // And an answer asked for before a write began or landed, arriving after it, is older too: `epoch` moves at both, and refresh() hands apply() such an answer as
  // one whose settings are not to be taken.
  let writing = 0, epoch = 0;
  const patchWorld = (values) => {
    const w = world(); if (!w) return Promise.resolve();
    let flying = true; const land = () => { if (flying) { flying = false; writing -= 1; epoch += 1; } };
    writing += 1; epoch += 1;
    return postEdits([{ op: 'set', values }], land).catch((e) => { console.error(e); say(e.message); }).finally(land);
  };
  const townOff = () => { const w = world(); return new Set(w ? catalog().features.filter((f) => w.row[f.SwitchField] === false).map((f) => f.StreetFeatureId) : []); };
  const asked = (() => { for (const w of [window, window.top]) { try { const q = new URLSearchParams(w.location.search).get('features'); if (q !== null) return q; } catch { /* another origin */ } } return null; })();
  let fromAddress = asked !== null;
  const catalog = () => ({ groups: lastView?.street?.groups || [], features: lastView?.street?.features || [] });
  const overrideOff = (q) => {
    const ids = catalog().features.map((f) => f.StreetFeatureId), words = q.split(',').map((x) => x.trim()).filter(Boolean);
    if (q === 'all' || q === '') return new Set();
    if (q === 'none') return new Set(ids);
    for (const w of words) if (!ids.includes(w.replace(/^-/, ''))) console.warn(`?features names ${w}, which the street cannot draw`);
    if (words.every((w) => w.startsWith('-'))) return new Set(words.map((w) => w.slice(1)));
    return new Set(ids.filter((id) => !words.includes(id)));
  };
  let off = new Set();
  const setOff = (next) => {
    if (fromAddress) return;
    const was = off, w = world(); off = new Set(next);
    const values = Object.fromEntries(catalog().features.filter((f) => was.has(f.StreetFeatureId) !== off.has(f.StreetFeatureId)).map((f) => [f.SwitchField, !off.has(f.StreetFeatureId)]));
    seen = ''; apply(lastView, true); renderSettings();
    if (w && Object.keys(values).length) patchWorld(values);
  };
  let settingsOpen = false;
  const words = (key, values) => { const t = lastView?.texts?.[key]; if (t == null) throw new Error(`The town has no page text ${key}`); return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t; };
  function renderSettings() {
    // A switch is offered only while what the drawing reads is in the town's ontology in the version that is open (the feature's RequiresProperty; blank:
    // always): no juggling switch while is juggler is not one of the town's properties (owner, 2026-12-18).
    const inTown = (id) => (lastView?.properties || []).some((p) => p.PropertyId === id && !p.IsOutOfOntology);
    const gear = $('street-gear'), panel = $('street-settings'), groups = catalog().groups, features = catalog().features.filter((f) => !f.RequiresProperty || inTown(f.RequiresProperty));
    if (!features.length) { gear.hidden = true; panel.hidden = true; return; }
    if (fromAddress && !renderSettings.applied) { renderSettings.applied = true; off = overrideOff(asked); apply(lastView); }
    gear.hidden = false;
    const on = features.filter((f) => !off.has(f.StreetFeatureId)).length, count = features.length;
    const switchedOff = count - on, badge = gear.querySelector('.gear-count');
    badge.hidden = switchedOff === 0; badge.textContent = String(switchedOff); badge.title = words('street-settings-off-badge', { count: switchedOff });
    gear.title = fromAddress ? words('street-settings-from-address') : words(on === count ? 'street-settings-open' : 'street-settings-open-partial', { on, count });
    gear.setAttribute('aria-label', `${words('street-settings-title')}, ${on} of ${count}`);
    gear.setAttribute('aria-expanded', String(settingsOpen));
    panel.hidden = !settingsOpen; panel.classList.toggle('locked', fromAddress);
    if (!settingsOpen) return;
    const known = new Set(groups.map((g) => g.StreetFeatureGroupId));
    const sections = [...groups.map((g) => ({ id: g.StreetFeatureGroupId, label: g.Label, about: g.Description })), ...(features.some((f) => !known.has(f.StreetFeatureGroup)) ? [{ id: '', label: words('street-settings-other'), about: '' }] : [])]
      .map((g) => ({ ...g, items: features.filter((f) => (g.id === '' ? !known.has(f.StreetFeatureGroup) : f.StreetFeatureGroup === g.id)) })).filter((g) => g.items.length);
    const offBar = switchedOff && !fromAddress ? `<div class="ss-off"><span>${esc(words('street-settings-off-count', { count: switchedOff }))}</span><button type="button" class="ss-on" data-all>${esc(words('street-settings-turn-on'))}</button></div>` : '';
    const uiHtml = offBar + `<div class="ss-head"><b>${esc(words('street-settings-title'))} <span class="ss-count">${on} of ${count}</span></b><span class="ss-bulk"><button type="button" class="linkish" data-all title="${esc(words('street-settings-all'))}">All</button><button type="button" class="linkish" data-none title="${esc(words('street-settings-none'))}">None</button></span></div>` +
      sections.map((g) => { const n = g.items.filter((f) => !off.has(f.StreetFeatureId)).length;
        return `<section data-group="${esc(g.id)}"><div class="ss-group"><label title="${esc(words('street-settings-group-hint', { description: g.about }))}"><input type="checkbox" data-group-box="${esc(g.id)}" ${n === g.items.length ? 'checked' : ''}>${esc(g.label)} <span class="ss-count">${n} of ${g.items.length}</span></label><span class="ss-bulk"><button type="button" class="linkish" data-group-all="${esc(g.id)}">All</button><button type="button" class="linkish" data-group-none="${esc(g.id)}">None</button></span></div>` +
          `<ul>${g.items.map((f) => `<li><label title="${esc(f.Description)}"><input type="checkbox" data-feature="${esc(f.StreetFeatureId)}" ${off.has(f.StreetFeatureId) ? '' : 'checked'}>${esc(f.Label)}</label></li>`).join('')}</ul></section>`; }).join('') +
      sizeRow();
    panel.innerHTML = tabsHtml() + (settingsTab() === 'ontology' ? picksHtml() + leaveHtml() : uiHtml) +
      `<div class="ss-foot">${fromAddress ? `<button type="button" class="linkish" data-saved>${esc(words('street-settings-from-address'))}</button>` : `<span>${esc(words('street-settings-footer'))}</span>`}</div>`;
    for (const box of panel.querySelectorAll('[data-group-box]')) { const g = sections.find((x) => x.id === box.dataset.groupBox); const n = g.items.filter((f) => !off.has(f.StreetFeatureId)).length; box.indeterminate = n > 0 && n < g.items.length; box.setAttribute('aria-checked', box.indeterminate ? 'mixed' : String(box.checked)); }
    for (const b of panel.querySelectorAll('input[data-feature], input[data-group-box]')) b.disabled = fromAddress;
  }
  // What the town keeps (owner, 2026-12-18: "fully do everything we want to with the town right from here without leaving ... the settings lets us pick which
  // behaviors we want"; "just say the only thing we're going to track is parents"): under the street's own features, the kinds of fact the town keeps, the rules
  // that are on and the classes it works out, grouped as the town's rows group them (TownTools.picks). Ticking one brings what it needs (a child link brings
  // Inverse); one that something ticked needs is held, and says by what. Each is a change of the town like any other.
  const pickAbout = (p) => {
    if (p.heldBy.length && p.on) return words('pick-locked', { links: p.heldBy.join(', ') });
    const needs = p.needs.map((id) => lastPicks.byId.get(id)?.label).filter(Boolean);
    const about = p.about || (p.on ? '' : words('town-off-means'));
    return [about, needs.length && p.kind !== 'rule' ? words('town-needs-hover', { rules: needs.join(', ') }) : ''].filter(Boolean).join(' ') || p.label;
  };
  let lastPicks = null;
  // The gear has two halves (owner, 2026-12-18: "the toggle between UI/UX and Ontology"): UI/UX is what the street draws (its features and how big a big school is), Ontology is what the
  // town keeps (the kinds of fact, the rules, the classes) with Everyone leaves town. Which half is open is the person's own way of looking, kept in this browser.
  const settingsTab = () => { try { return localStorage.getItem('towns.street.tab') === 'ontology' ? 'ontology' : 'ui'; } catch { return 'ui'; } };
  const tabsHtml = () => `<div class="ss-tabs" role="tablist"><button type="button" role="tab" data-ss-tab="ui" aria-selected="${settingsTab() === 'ui'}">${esc(wordsOr('street-tab-ui', 'UI/UX'))}</button><button type="button" role="tab" data-ss-tab="ontology" aria-selected="${settingsTab() === 'ontology'}">${esc(wordsOr('street-tab-ontology', 'Ontology'))}</button></div>`;
  let gearLeaveArmed = false;
  const leaveHtml = () => {
    const here = lastView?.individuals?.length ?? 0;
    if (!here) return '';
    return gearLeaveArmed
      ? `<div class="ss-leave armed"><span>${esc(words('leave-all-confirm', { count: here }))}</span><button type="button" class="danger" data-gleave-yes>${esc(words('leave-all-yes'))}</button><button type="button" data-gleave-no>${esc(words('leave-all-cancel'))}</button></div>`
      : `<div class="ss-leave"><button type="button" class="linkish" data-gleave-all title="${esc(words('leave-all-title'))}">${esc(words('leave-all'))}</button></div>`;
  };
  const wordsOr = (key, fallback) => lastView?.texts?.[key] ?? fallback;
  // Simple or advanced is the person's own way of looking at the box, so it stays in this browser (it is not the town's).
  const pickMode = () => { try { return localStorage.getItem('towns.street.picks') === 'advanced' ? 'advanced' : 'simple'; } catch { return 'simple'; } };
  const picksHtml = () => {
    if (!lastView?.properties || !lastView.rules || !lastView.definitions) return '';
    const P = lastPicks = Tools.picks(lastView), kept = P.all.filter((p) => p.kind !== 'rule');
    const chip = (p) => { const held = p.on && p.heldBy.length > 0; return `<label class="pk pk-${p.kind}${p.on ? ' on' : ''}${held ? ' held' : ''}" title="${esc(pickAbout(p))}"><input type="checkbox" data-pick="${esc(p.id)}" ${p.on ? 'checked' : ''} ${held ? 'disabled' : ''}>${p.kind === 'rule' ? `<i>${esc(p.glyph)}</i>` : p.kind === 'class' ? '<i>≡</i>' : ''}${esc(p.label)}</label>`; };
    // No labels: a link is a round teal pill, a rule a small light-blue one (80% of its size) on a blue rail, a class the town works out a small dashed lavender one on a violet
    // rail. A person who only wants the basic settings sees the links alone (the rules still apply; they are just not listed).
    const advanced = pickMode() === 'advanced';
    const band = (kind, items) => (items.length ? `<div class="pk-row pk-row-${kind}">${items.map(chip).join('')}</div>` : '');
    return `<div class="ss-picks"><div class="ss-head"><b>${esc(words('town-relationships-title').replace(/\s*\(.*\)\s*$/, ''))} <span class="ss-count">${kept.filter((p) => p.on).length} of ${kept.length}</span></b><span class="ss-bulk"><button type="button" class="linkish" data-picks-all title="${esc(words('props-all-title'))}">${esc(words('town-group-all'))}</button><button type="button" class="linkish" data-picks-none title="${esc(words('props-none-title'))}">${esc(words('town-group-none'))}</button></span></div><span class="ss-mode" role="group" aria-label="${esc(wordsOr('street-picks-mode', 'How much to show'))}"><button type="button" data-picks-mode="simple" aria-pressed="${!advanced}">${esc(wordsOr('street-picks-simple', 'Simple'))}</button><button type="button" data-picks-mode="advanced" aria-pressed="${advanced}">${esc(wordsOr('street-picks-advanced', 'Advanced'))}</button></span>` +
      P.groups.map((g) => `<div class="pk-group" data-pick-group="${esc(g.id)}"><b class="pk-name" title="${esc(g.id === P.CARRIED ? words('town-group-carried-about') : g.about)}">${esc(g.label ?? words(g.id === P.CARRIED ? 'town-group-carried' : 'town-group-other'))}</b>${band('links', g.facts)}${advanced ? band('rules', g.rules) + band('classes', g.classes) : ''}</div>`).join('') + '</div>';
  };
  const togglePicks = (ids, on) => {
    const { ops } = Tools.pickOps(lastView, ids, on);
    if (!ops.length) return renderSettings();
    return postEdits(ops).catch((e) => { console.error(e); say(e.message); renderSettings(); });
  };
  // How many students make a school big (owner, 2026-12-18: "bring back the big school size so that we can change that in the street view and see how it works"): the
  // one world row's BigSchoolMinSize, at the foot of the box and there only while the big school is drawn. A change is the town's like any other.
  const sizeRow = () => {
    const w = world();
    if (!w || w.row.BigSchoolMinSize === undefined || off.has('bigSchool') || !catalog().features.some((f) => f.StreetFeatureId === 'bigSchool' && (!f.RequiresProperty || inTownNow(f.RequiresProperty)))) return '';
    const n = Number(w.row.BigSchoolMinSize);
    return `<div class="ss-size"><span>${esc(words('street-bigsize-before'))}</span><button type="button" class="step" data-size-step="-1" aria-label="${esc(words('street-bigsize-fewer'))}"${n <= 1 ? ' disabled' : ''}>-</button><b data-size>${n}</b>` +
      `<button type="button" class="step" data-size-step="1" aria-label="${esc(words('street-bigsize-more'))}"${n >= 9 ? ' disabled' : ''}>+</button><span>${esc(words('street-bigsize-after'))}</span></div>`;
  };
  // One step of how many students make a school big: the settings box's stepper and the school's own popup both do this.
  const bumpSize = (by) => {
    const w = world(); if (!w) return undefined;
    const next = Math.max(1, Math.min(9, Number(w.row.BigSchoolMinSize) + by));
    w.row.BigSchoolMinSize = next; renderSettings(); whyRefresh();
    return patchWorld({ BigSchoolMinSize: next }).then(whyRefresh);
  };
  const inTownNow = (id) => (lastView?.properties || []).some((p) => p.PropertyId === id && !p.IsOutOfOntology);
  function openSettings(open) { settingsOpen = open; renderSettings(); if (!open) $('street-gear').focus?.(); }
  $('street-gear').addEventListener('click', () => { settingsOpen = !settingsOpen; renderSettings(); });
  $('street-settings').addEventListener('click', (e) => {
    const t = e.target, ids = catalog().features.map((f) => f.StreetFeatureId), inGroup = (g) => catalog().features.filter((f) => (g === '' ? !catalog().groups.some((x) => x.StreetFeatureGroupId === f.StreetFeatureGroup) : f.StreetFeatureGroup === g)).map((f) => f.StreetFeatureId);
    const tab = t.closest('[data-ss-tab]'); if (tab) { try { localStorage.setItem('towns.street.tab', tab.dataset.ssTab); } catch { /* not kept */ } gearLeaveArmed = false; return renderSettings(); }
    if (t.closest('[data-gleave-all]')) { gearLeaveArmed = true; return renderSettings(); }
    if (t.closest('[data-gleave-no]')) { gearLeaveArmed = false; return renderSettings(); }
    if (t.closest('[data-gleave-yes]')) { gearLeaveArmed = false; settingsOpen = false; renderSettings(); return everyoneLeaves(); }
    const mode = t.closest('[data-picks-mode]'); if (mode) { try { localStorage.setItem('towns.street.picks', mode.dataset.picksMode); } catch { /* not kept */ } return renderSettings(); }
    const pk = t.closest('input[data-pick]'); if (pk) return pk.disabled ? undefined : togglePicks([pk.dataset.pick], pk.checked);
    if (t.closest('[data-picks-all], [data-picks-none]')) return togglePicks(lastPicks.all.filter((p) => p.kind !== 'rule').map((p) => p.id), !!t.closest('[data-picks-all]'));
    if (t.closest('[data-saved]')) { fromAddress = false; off = townOff(); seen = ''; const u = new URL(location.href); u.searchParams.delete('features'); history.replaceState(null, '', u); apply(lastView); renderSettings(); return; }
    if (fromAddress) return;
    if (t.closest('[data-all]')) return setOff([]);
    if (t.closest('[data-none]')) return setOff(ids);
    const ga = t.closest('[data-group-all]'); if (ga) return setOff([...off].filter((id) => !inGroup(ga.dataset.groupAll).includes(id)));
    const gn = t.closest('[data-group-none]'); if (gn) return setOff([...new Set([...off, ...inGroup(gn.dataset.groupNone)])]);
    const gb = t.closest('[data-group-box]'); if (gb) { const mine = inGroup(gb.dataset.groupBox), allOn = mine.every((id) => !off.has(id)); return setOff(allOn ? [...new Set([...off, ...mine])] : [...off].filter((id) => !mine.includes(id))); }
    const sz = t.closest('[data-size-step]'); if (sz) return bumpSize(Number(sz.dataset.sizeStep));
    const fb = t.closest('[data-feature]'); if (fb) { const next = new Set(off); if (next.has(fb.dataset.feature)) next.delete(fb.dataset.feature); else next.add(fb.dataset.feature); return setOff(next); }
    return undefined;
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && settingsOpen) openSettings(false); });
  document.addEventListener('pointerdown', (e) => { if (settingsOpen && !e.target.closest('#street-settings, #street-gear')) { settingsOpen = false; renderSettings(); } });
  // ---------------------------------------------------------------------------------------------- the town, from the street
  // Everything a town is made with is here on the street (owner, 2026-12-18: "a settings and a plus button here where we can fully do everything we want to with
  // the town right from here without leaving"): the plus (who could still join, and everyone leaves town), the gear (above: what the street draws and what the
  // town keeps), three counts beside the town's name that open what is stated, what follows and what is defined, and one person dropped on another to say what
  // links them. What each offers is read from the town's answer by TownTools; each change is one request to the town (postEdits), an unsaved change like any other.
  const put = (el, html) => { if (el.__html !== html) { el.__html = html; el.innerHTML = html; } };       // drawn again only when it says something else (a look every few seconds must not undo a hover)
  const labelOf = (id) => plan?.people.find((q) => q.id === id)?.label ?? lastView?.individuals.find((i) => i.id === id)?.label ?? id;
  const act = (ops) => (ops.length ? postEdits(ops).catch((e) => { console.error(e); say(e.message); }) : Promise.resolve());
  // -- the plus: the portraits nobody wears yet. A click adds that one to the town and the list goes; with nothing known about them yet they wait in the list of
  // unknowns. Its foot: everyone leaves town, asked twice (Undo brings them back).
  let joinOpen = false, leaveArmed = false;
  function renderJoin() {
    const open = $('street-join'), box = $('street-join-pop');
    if (!lastView?.portraits || !lastView.texts) { open.hidden = true; box.hidden = true; return; }
    const waiting = Tools.waiting(lastView), here = lastView.individuals.length;
    open.hidden = !waiting.length && !here;
    if (open.hidden) joinOpen = false;
    if (!joinOpen || !here) leaveArmed = false;
    open.title = `${words('join-title')} (${waiting.length})`;
    open.setAttribute('aria-label', open.title); open.setAttribute('aria-expanded', String(joinOpen));
    box.hidden = !joinOpen;
    if (!joinOpen) return;
    const foot = !here ? '' : leaveArmed
      ? `<div class="join-foot armed"><span>${esc(words('leave-all-confirm', { count: here }))}</span><button type="button" class="danger" data-leave-yes>${esc(words('leave-all-yes'))}</button><button type="button" data-leave-no>${esc(words('leave-all-cancel'))}</button></div>`
      : `<div class="join-foot"><button type="button" class="linkish" data-leave-all title="${esc(words('leave-all-title'))}">${esc(words('leave-all'))}</button></div>`;
    put(box, `<h3>${esc(words(waiting.length ? 'join-title' : 'join-none'))}</h3>` + (waiting.length ? `<div class="join-grid">${waiting.map((w) => `<button type="button" class="join-item" data-join="${esc(w.id)}" title="${esc(words('join-add', { name: w.label }))}">${w.image ? `<img src="${esc(w.image)}" alt="">` : '<span class="join-blank"></span>'}<span>${esc(w.label)}</span></button>`).join('')}</div>` : '') + foot);
  }
  const join = (portraitId) => act([Tools.joinOp(portraitId)]);
  const everyoneLeaves = () => act(Tools.leaveOps(lastView));
  $('street-join').addEventListener('click', () => { joinOpen = !joinOpen; leaveArmed = false; renderJoin(); });
  $('street-join-pop').addEventListener('click', (e) => {
    const t = e.target;
    if (t.closest('[data-leave-all]')) { leaveArmed = true; return renderJoin(); }
    if (t.closest('[data-leave-no]')) { leaveArmed = false; return renderJoin(); }
    if (t.closest('[data-leave-yes]')) { joinOpen = false; leaveArmed = false; renderJoin(); return everyoneLeaves(); }
    const item = t.closest('[data-join]');
    if (item) { joinOpen = false; renderJoin(); return join(item.dataset.join); }
    return undefined;
  });
  // -- what is stated, what follows, what is defined: three counts beside the town's name, each opening its list. A line pointed at is drawn on the street (the
  // link between its two ends, as the graph draws it; everybody else steps back), and a click keeps it drawn until it is clicked again. A stated line has an x
  // that takes the statement back; a line that follows says which rules conclude a fact of its kind, and a defined one what the class is.
  const FACTS = [['stated', 'stated-title', 'stated-tag'], ['follows', 'inferences-title', 'concluded-tag'], ['defined', 'defined-title', 'defined-tag']];
  let factsOpen = null, factsNow = null, hoverFact = null, factsByHover = false, factsTimer = null;
  const ruleFilter = new Set();      // rules whose conclusions the follows list is kept to (their icons in its header)
  const pinned = new Set();
  const factOf = (key) => { for (const [kind] of FACTS) { const f = factsNow?.[kind].find((x) => x.key === key); if (f) return { ...f, list: kind }; } return null; };
  function drawFacts() {
    // Somebody (or a school, a building) picked on the street has every link they have drawn (owner, 2026-12-19: "click them individually so that their friend
    // group is shown"), with the lines of the lists pointed at or clicked.
    const ofPicked = picked && factsNow ? [...factsNow.stated, ...factsNow.follows].filter((f) => f.kind === 'link' && (f.subject === picked || f.object === picked)).map((f) => f.key) : [];
    const chosen = [...new Set([...pinned, ...(hoverFact ? [hoverFact] : []), ...ofPicked])].map(factOf).filter(Boolean);
    if (!chosen.length && !drawFacts.drew) return;                // nothing of the street's own to draw or to clear: what the graph beside it asked for stays
    drawFacts.drew = chosen.length > 0;
    Links.show(chosen.filter((f) => f.kind === 'link').map((f) => ({ s: f.subject, o: f.object, words: f.words, state: f.list === 'stated' ? 'stated' : 'concluded' })),
      chosen.length ? [...new Set(chosen.flatMap((f) => (f.kind === 'link' ? [f.subject, f.object] : [f.subject])))] : null);
  }
  // A small trash can takes a stated fact back at once (no question asked: Undo brings it back), and the form at the foot of the list states a new link between two
  // individuals: who, how, whom. The kinds of link are the ones the town offers (Tools.linkable), never a list typed here.
  const TRASH = '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.2c0 .4.4.8.8.8h4.2c.4 0 .8-.4.8-.8l.6-8.2M7 7v4M9 7v4" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const addDraft = { s: '', p: '', o: '' };
  function addFactForm() {
    const kinds = Tools.linkable(lastView), people = lastView.individuals;
    if (!kinds.length || people.length < 2) return '';
    const pick = (key, list, label) => `<select data-add="${key}" aria-label="${esc(words(label))}">${list.map(([v, l]) => `<option value="${esc(v)}"${addDraft[key] === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
    const who = people.map((i) => [i.id, i.label]);
    if (!who.some(([v]) => v === addDraft.s)) addDraft.s = who[0][0];
    if (!who.some(([v]) => v === addDraft.o)) addDraft.o = who[Math.min(1, who.length - 1)][0];
    if (!kinds.some((k) => k.id === addDraft.p)) addDraft.p = kinds[0].id;
    return `<form class="add-fact" data-add-fact><b>${esc(words('fact-add-title'))}</b><span class="add-row">${pick('s', who, 'fact-add-who')}${pick('p', kinds.map((k) => [k.id, k.label]), 'fact-add-link')}${pick('o', who, 'fact-add-whom')}<button type="submit" class="add-go" title="${esc(words('fact-add-go'))}" aria-label="${esc(words('fact-add-go'))}">+</button></span></form>`;
  }
  function renderFacts() {
    const bar = $('town-facts'), box = $('facts-pop');
    if (!lastView?.texts || !Array.isArray(lastView.links)) { bar.hidden = true; box.hidden = true; return; }
    factsNow = Tools.facts(lastView);
    for (const key of [...pinned]) if (!factOf(key)) pinned.delete(key);
    if (hoverFact && !factOf(hoverFact)) hoverFact = null;
    bar.hidden = false;
    put(bar, FACTS.map(([kind, title, tag]) => `<button type="button" class="fact-count ${kind}${factsOpen === kind ? ' open' : ''}" data-facts="${kind}" aria-expanded="${factsOpen === kind}" title="${esc(words(title))}"><b>${factsNow[kind].length}</b> ${esc(words(tag))}</button>`).join(''));
    box.hidden = !factsOpen;
    if (factsOpen) {
      const [kind, title] = FACTS.find((x) => x[0] === factsOpen), all = factsNow[kind];
      const used = kind === 'follows' ? [...new Map(all.flatMap((f) => f.rules).map((r) => [r.id, r])).values()] : [];
      for (const id of [...ruleFilter]) if (!used.some((r) => r.id === id)) ruleFilter.delete(id);
      // The lists follow the one picked (on the street or on the graph beside it; owner, 2026-12-19: "The conclusions and stated facts are not following the
      // currently selected thing"): while somebody or something is picked, each list is the facts that name it; let go, the whole town again.
      const rows = (kind === 'follows' && ruleFilter.size ? all.filter((f) => f.rules.some((r) => ruleFilter.has(r.id))) : all)
        .filter((f) => !picked || f.subject === picked || (f.kind !== 'value' && f.object === picked));
      const chips = used.length > 1 ? `<span class="rule-chips">${used.map((r) => `<button type="button" class="rule-chip${ruleFilter.has(r.id) ? ' on' : ''}" data-rule-filter="${esc(r.id)}" aria-pressed="${ruleFilter.has(r.id)}" title="${esc(`${r.label}: ${r.explanation}`)}">${esc(r.glyph || r.label)}</button>`).join('')}</span>` : '';
      const by = (f) => (kind === 'follows' ? f.rules.map((r) => `<i class="by" title="${esc(`${words('concluded-by', { rule: r.label })} ${r.explanation}`)}">${esc(r.glyph || r.label)}</i>`).join('')
        : kind === 'defined' && f.definition ? `<i class="by" title="${esc(f.definition.Meaning || '')}">≡</i>` : '');
      const more = (f) => (kind === 'follows' ? f.rules.map((r) => `${r.label}: ${r.explanation}`).join(' ') : kind === 'defined' ? f.definition?.Meaning ?? '' : '');
      put(box, `<div class="facts-head"><b>${esc(words(title))}</b><span class="ss-count">${rows.length}</span>${chips}<button type="button" class="x" data-facts-close aria-label="${esc(words('close'))}">×</button></div>` +
        (rows.length ? `<ul>${rows.map((f) => `<li class="fact ${kind}${pinned.has(f.key) ? ' pinned' : ''}" data-fact="${esc(f.key)}" data-rules="${esc(f.rules.map((r) => r.id).join(' '))}"><span class="f-line"><span class="f-text"><b>${esc(f.subjectLabel)}</b> ${esc(f.words)} <b>${esc(f.objectLabel)}</b></span>${by(f)}` +
          `${kind === 'stated' ? `<button type="button" class="trash" data-unstate="${esc(f.key)}" title="${esc(words('fact-trash'))}" aria-label="${esc(words('fact-trash'))}">${TRASH}</button>` : ''}</span>${more(f) ? `<small class="f-why">${esc(more(f))}</small>` : ''}</li>`).join('')}</ul>`
          : kind === 'follows' ? `<p class="none">${esc(words('none-concluded'))}</p>` : '') + (kind === 'stated' ? addFactForm() : ''));
    }
    drawFacts();
  }
  // Pointed at, a count opens its list (owner, 2026-12-18: "a popup or hover where we can see the facts stated, and another one for the inferences ... as 2 hovers in the street"); it
  // goes when the pointer is more than half an inch (48 px) from the count and the list, as the reasons do. A click keeps it open, and a click again closes it.
  $('town-facts').addEventListener('pointerover', (e) => {
    const b = e.target.closest?.('[data-facts]'); if (!b || factsOpen === b.dataset.facts) return;
    clearTimeout(factsTimer); factsTimer = setTimeout(() => { if (factsOpen && !factsByHover) return; factsOpen = b.dataset.facts; factsByHover = true; hoverFact = null; renderFacts(); }, 120);
  });
  $('town-facts').addEventListener('pointerout', (e) => { if (e.target.closest?.('[data-facts]')) clearTimeout(factsTimer); });
  document.addEventListener('pointermove', (e) => {
    if (!factsOpen || !factsByHover) return;
    const near = (el) => { const r = el.getBoundingClientRect(); return e.clientX > r.left - 48 && e.clientX < r.right + 48 && e.clientY > r.top - 48 && e.clientY < r.bottom + 48; };
    if (!near($('facts-pop')) && !near($('town-facts'))) { factsOpen = null; factsByHover = false; hoverFact = null; renderFacts(); }
  });
  $('town-facts').addEventListener('click', (e) => { const b = e.target.closest('[data-facts]'); if (!b) return; clearTimeout(factsTimer); if (factsOpen === b.dataset.facts && factsByHover) { factsByHover = false; return; } factsOpen = factsOpen === b.dataset.facts ? null : b.dataset.facts; factsByHover = false; hoverFact = null; renderFacts(); });
  $('facts-pop').addEventListener('change', (e) => { const k = e.target.closest?.('[data-add]')?.dataset.add; if (k) addDraft[k] = e.target.value; });
  $('facts-pop').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!addDraft.s || !addDraft.p || !addDraft.o || addDraft.s === addDraft.o) return undefined;
    return act([{ op: 'state', subject: addDraft.s, property: addDraft.p, object: addDraft.o }]);
  });
  $('facts-pop').addEventListener('click', (e) => {
    if (e.target.closest('[data-facts-close]')) { factsOpen = null; factsByHover = false; hoverFact = null; return renderFacts(); }
    const rc = e.target.closest('[data-rule-filter]');
    if (rc) { const id = rc.dataset.ruleFilter; if (ruleFilter.has(id)) ruleFilter.delete(id); else ruleFilter.add(id); return renderFacts(); }
    const un = e.target.closest('[data-unstate]');
    if (un) { const f = factOf(un.dataset.unstate); return f ? act([Tools.unstateOp(f)]) : undefined; }
    const li = e.target.closest('[data-fact]'); if (!li) return undefined;
    if (pinned.has(li.dataset.fact)) pinned.delete(li.dataset.fact); else pinned.add(li.dataset.fact);
    return renderFacts();
  });
  // A rule's icon pointed at lights the conclusions it drew (a class on the lines, so the list is not drawn again under the pointer).
  const lightRule = (id) => { const box = $('facts-pop'); box.classList.toggle('lighting', !!id); for (const li of box.querySelectorAll('.fact')) li.classList.toggle('lit', !!id && (li.dataset.rules || '').split(' ').includes(id)); };
  $('facts-pop').addEventListener('pointerover', (e) => lightRule(e.target.closest?.('[data-rule-filter]')?.dataset.ruleFilter ?? null));
  $('facts-pop').addEventListener('pointerleave', () => lightRule(null));
  $('facts-pop').addEventListener('pointerover', (e) => { const key = e.target.closest?.('[data-fact]')?.dataset.fact ?? null; if (key !== hoverFact) { hoverFact = key; drawFacts(); } });
  $('facts-pop').addEventListener('pointerleave', () => { if (hoverFact) { hoverFact = null; drawFacts(); } });
  // -- one person dropped on another (on the street or in the list of unknowns): what is the first to the second? The kinds of link the town keeps are
  // offered where they were dropped, and the one picked is stated, the way the graph beside a stop asks when an arrow is drawn from one to another.
  let linking = null;
  function linkMenu(s, o, at) {
    const box = $('link-menu'), kinds = Tools.linkable(lastView), scene = box.parentElement.getBoundingClientRect();
    linking = { s, o };
    box.innerHTML = `<b>${esc(words('link-menu-title', { s: labelOf(s), o: labelOf(o) }))}</b>${kinds.map((k) => `<button type="button" data-link="${esc(k.id)}">${esc(labelOf(s))} <i>${esc(k.label)}</i> ${esc(labelOf(o))}</button>`).join('')}<button type="button" class="linkish" data-link-cancel>${esc(words('link-cancel'))}</button>`;
    box.hidden = false;
    box.style.left = `${Math.max(6, Math.min(scene.width - box.offsetWidth - 6, at.clientX - scene.left - 20))}px`;
    box.style.top = `${Math.max(6, Math.min(scene.height - box.offsetHeight - 6, at.clientY - scene.top + 8))}px`;
  }
  const closeLinkMenu = () => { linking = null; $('link-menu').hidden = true; };
  $('link-menu').addEventListener('click', (e) => {
    const b = e.target.closest('[data-link]'), pair = linking;
    if (e.target.closest('[data-link-cancel]') || !b || !pair) return closeLinkMenu();
    closeLinkMenu();
    return act([{ op: 'state', subject: pair.s, property: b.dataset.link, object: pair.o }]);
  });
  // Whoever is under the pointer other than the one being moved: a person on the street, or somebody in the list of unknowns.
  const personAt = (e, not) => {
    for (const el of document.elementsFromPoint(e.clientX, e.clientY)) {
      const id = el.closest?.('.person')?.dataset.person ?? el.closest?.('[data-unknown]')?.dataset.unknown;
      if (id && id !== not) return id;
    }
    return null;
  };
  function renderTownTools() { renderJoin(); renderFacts(); }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (joinOpen) { joinOpen = false; renderJoin(); }
    if (factsOpen) { factsOpen = null; hoverFact = null; renderFacts(); }
    if (linking) closeLinkMenu();
  });
  document.addEventListener('pointerdown', (e) => {
    if (joinOpen && !e.target.closest('#street-join-pop, #street-join')) { joinOpen = false; renderJoin(); }
    if (linking && !e.target.closest('#link-menu')) closeLinkMenu();
  });
  // Framed in a stop, the street tells the page around it that it was pressed, as every framed page does (admin-shared.js): that is what closes the chat and the Town panel
  // when the focus was already in another frame, where no window loses its focus and nothing else says so.
  if (window.parent !== window) document.addEventListener('pointerdown', () => parent.postMessage({ type: 'erb-pointer' }, location.origin), true);
  window.townStreet = {
    picked: () => picked, pick: (id) => pick(id),
    facts: () => Tools.facts(lastView), openFacts: (kind) => { factsOpen = kind ?? null; hoverFact = null; renderFacts(); }, pinFact: (key, on = true) => { if (on) pinned.add(key); else pinned.delete(key); renderFacts(); },
    waiting: () => Tools.waiting(lastView), join: (portraitId) => join(portraitId), everyoneLeaves: () => everyoneLeaves(),
    picks: () => Tools.picks(lastView).all.map((p) => ({ id: p.id, kind: p.kind, label: p.label, on: p.on, needs: p.needs, heldBy: p.heldBy })), setPicks: (ids, on) => togglePicks(ids, on),
    link: (s, property, o) => act([{ op: 'state', subject: s, property, object: o }]),
    features: () => { const ids = catalog().features.map((f) => f.StreetFeatureId); return { on: ids.filter((id) => !off.has(id)), off: ids.filter((id) => off.has(id)) }; },
    setFeatures: ({ off: next = [] } = {}) => setOff(next),
    openSettings: (open = true) => openSettings(open),
  };
  // (a look cut short because the page is being left — its frame switched to another visualizer, a reload — is no error: the browser aborts the
  // request, and saying "Failed to fetch" then would be about a page nobody is looking at any more)
  let leaving = false;
  addEventListener('pagehide', () => { leaving = true; });
  const guard = () => refresh().catch((e) => { if (leaving) return; console.error(e); say(e.message); });
  // The day goes at 1x, and a press of the clock in the corner makes it faster (2x, 4x, 10x), shown beside the clock while it is faster; after the fastest the next press
  // is back to 1x, with nothing shown. The speed is the town's (Reasoning.StreetSpeed): part of a version, never the browser's.
  let handPace = null;             // a pace set by hand through window.street (a film, a test): kept until a pace the clock offers is picked
  const setSpeed = () => {
    speed = handPace ?? SPEEDS[level];
    const b = $('wall-clock'), badge = $('clock-speed');
    b.dataset.level = String(level);
    b.dataset.speed = String(speed);
    b.dataset.paused = String(paused);
    badge.hidden = speed === 1 && !paused;
    badge.textContent = paused ? 'paused' : speed === 0.5 ? '½x' : `${speed}x`;
    b.setAttribute('aria-label', `The time of day: ${paused ? 'paused' : `the day runs at ${speed}x`}. Press to pick the speed or the time of day.`);
    for (const x of document.querySelectorAll('#clock-pop [data-speed]')) x.setAttribute('aria-pressed', String(x.dataset.speed === 'pause' ? paused : !paused && Number(x.dataset.speed) === speed));
  };
  // The picker under the clock (owner, 2026-12-19): Pause, 0.5x, 1x, 2x, 5x, 10x, and Morning, Day, Evening, Night. A film pauses the day to talk about this
  // moment, lets the night go by at half speed, and goes to a time of day; it never loops the town to cover a cut. Only a speed is the town's; a pause is not.
  const WHEN = { morning: 0.05, day: 0.4, evening: 0.64, night: 0.86 };
  const goTo = (at) => { u = at; paused = true; for (const p of people.values()) p.cur = null; setSpeed(); };
  $('wall-clock').addEventListener('click', () => { $('clock-pop').hidden = !$('clock-pop').hidden; });
  document.addEventListener('pointerdown', (e) => { if (!$('clock-pop').hidden && !e.target.closest('#clock-pop, #wall-clock')) $('clock-pop').hidden = true; });
  for (const b of document.querySelectorAll('#clock-pop [data-speed]')) b.addEventListener('click', () => {
    if (b.dataset.speed === 'pause') { paused = !paused; setSpeed(); return; }
    paused = false; handPace = null; level = SPEEDS.indexOf(Number(b.dataset.speed)); setSpeed();
    // (the town's StreetSpeed is a whole number: half speed is a way of watching, like a pause, and is not saved)
    if (Number.isInteger(speed)) { townPace = speed; patchWorld({ StreetSpeed: speed }); }
  });
  for (const b of document.querySelectorAll('#clock-pop [data-when]')) b.addEventListener('click', () => goTo(WHEN[b.dataset.when]));
  $('words-open').addEventListener('click', () => toggleWords(false));
  // The music: a tune for each part of the day (scene/music.js). The note button switches it; what it says is the town's page text, with the tune now playing.
  let musicSaid = null;
  function musicSays(part) {
    if (!lastView?.texts) return;
    const key = `${Music.on()}|${part}`;
    if (key === musicSaid) return;
    musicSaid = key;
    const b = $('street-music'), label = Music.on() ? words('music-on', { track: words(`music-track-${part}`) }) : words('music-off');
    b.hidden = false; b.title = label; b.setAttribute('aria-label', label); b.setAttribute('aria-pressed', String(Music.on())); b.dataset.part = part;
  }
  Music.restore();
  $('street-music').addEventListener('click', () => { Music.toggle(); musicSays(Music.follow(u)); });
  document.addEventListener('visibilitychange', () => Music.hush(document.hidden));
  setSpeed();
  window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-look') { guard(); lookAgainAtCard(); } });
  setInterval(guard, 2500);
  // For the tests: the day set by hand, and where somebody is right now (not where they are being drawn on the way).
  window.street = {
    setTime(at) { u = at; playing = false; for (const p of people.values()) p.cur = null; },
    asides: () => [...aside].map(([id, a]) => ({ id, ...a })),
    speed: () => speed,
    paused: () => paused,
    pause(on = true) { paused = on; setSpeed(); },
    time: () => u,
    // a pace the clock offers, or (for a film timing the day to its words, or a test) any other: then the day goes at exactly that, and nothing is saved
    setPace(x) { handPace = SPEEDS.includes(x) || !(x > 0) ? null : x; level = SPEEDS.includes(x) ? SPEEDS.indexOf(x) : SPEEDS.indexOf(1); setSpeed(); },
    jump(at) { u = at; },                    // the day moved to a time, the way the clock's hand would be (nobody is put back at home)
    resume() { playing = true; paused = false; setSpeed(); },
    advance: (at, dt, sp = speed) => advance(at, dt, sp),
    where: (id, at = u) => where(id, at),
    fights: () => Quarrel.keys(),
    plan: () => plan,
    layout: () => L,
    music: () => Music.state(),
    busAt: (bus, at = u) => busAt(bus, at),
    drop: (id, school) => moveStudent(id, plan.attends[id] ?? null, school),
    redraw() { layout(); drawStatic(); syncPeople(); notes(); syncPicked(); },
    related: () => (Links.lines().length ? Links.lines().map((l) => ({ s: l.s, o: l.o, words: l.words, state: l.state, d: l.path.getAttribute('d') || '' })) : []),
  };
  // Framed as a stop's own page, its words are the stop's row (number, name and what it shows), standing in the row of houses as one more house; the stop's page then
  // draws no line of its own above the sides. A stop's row that does not name this page is an error to be seen, never a title made up here.
  if (document.documentElement.classList.contains('in-frame')) {
    fetch('/api/stops').then((r) => { if (!r.ok) throw new Error(`GET /api/stops answered ${r.status}`); return r.json(); }).then(({ stops }) => {
      const me = stops.find((st) => st.EditorPath.split('?')[0] === location.pathname);
      if (!me) throw new Error(`No stop shows ${location.pathname}`);
      stopWords = { title: `${me.Number} ${me.Label}`, text: me.Shows };
      frameElement?.closest('.stop-pane')?.classList.add('own-label');
      if (plan && L) { layout(); drawStatic(); syncPeople(); notes(); syncPicked(); }       // the row has one more place now
    }).catch((e) => { console.error(e); say(e.message); });
  }
  guard().then(() => requestAnimationFrame(frame));

