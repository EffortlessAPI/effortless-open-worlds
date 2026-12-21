// The Workflow (see index.html): the steps of a world's work as cards on a board, left to right in the order one leads to the next.
//
// What it reads, and where the words of it come from:
//  - GET /api/town, the world's own answer: who is of which class (isA), which links hold (stated or concluded, and by which rules), which values are said.
//  - GET /api/visualizers/Workflow, the platform's catalog: the widgets this visualizer implements and the TERM each of their roles reads (StepCard: the class
//    of a step, its done flag, its minutes; FlowArrows: the link that leads to the next step, and the one that says a step comes before another; SkillChips:
//    the link to a skill a step needs, and the class of a skill). This file names no term of any world: a world whose terms are other ones is drawn when the
//    catalog binds those.
//  - Every word it shows: the world's TownTexts rows (workflow-*), and the words of each link and value as the world gives them.
// What it decides is presentation of stated and concluded facts only: which column a step stands in (how many steps lead to it, at the longest), and whether a
// step is done (its done flag holds), ready (every step that leads to it or comes before it is done) or waiting. It concludes nothing: "comes before" is the
// world's own conclusion (in A Brake Job: "leads to" is a subproperty of it, and it is transitive), drawn when a step is pointed at.
// What it writes: the board is an editor (owner, 2026-12-21: "The whole thing should be a really nice workflow editor ... the bespoke editor is the conceptual
// front end for the entire ontology"), and every gesture on it is one change of the world, said as the facts it is through POST /api/town/edit, the pages'
// own way. The page decides nothing about what follows: the world's rules do, and the board draws their answer.
//  - a tick on a step states (or takes back) its done flag;
//  - a step's handle (the dot on its right edge) dragged onto another step states "<the step> leads to <that step>" (the drop hint says the fact first);
//  - the handle dragged onto the empty board asks a name there, and states "<the step> leads to <the name>" in one change: a newcomer by that name joins the
//    world (objectNamed, the server's own), and whatever the world then concludes it is (a step, by Domain and range) is what the board draws;
//  - an arrow clicked is picked, and its cross takes the stated fact away (an arrow the world concluded has no cross: what it follows from is what goes);
//  - a click on a step opens the same card the Street opens (../street/scene/card.js), where anything about it can be said or renamed.
import { esc } from '../street/scene/svg.js';
import { cardPopup } from '../street/scene/card.js';
import { worldBar } from '../street/scene/worldbar.js';
import { notesInto } from '../street/widgets/notes.js';
import { unknownsInto } from '../street/widgets/unknowns.js';
import { picking, pencils } from '../street/scene/pick.js';

const $ = (id) => document.getElementById(id);
const engine = () => new URLSearchParams(location.search).get('backend') || '';
const headers = () => (engine() ? { 'X-ERB-Backend': engine() } : {});
const say = (text) => { $('message').textContent = text || ''; };

// ---------------------------------------------------------------------------------------------- the catalog's bindings
const CATALOG = await (async () => {
  const res = await fetch('/api/visualizers/Workflow'), body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/visualizers/Workflow answered ${res.status}`);
  return body.widgets;
})();
const termOf = (widget, role) => {
  const term = CATALOG[widget]?.roles?.[role];
  if (!term) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget} of the Workflow`);
  return term;
};
const T = {
  step: termOf('StepCard', 'step'), done: termOf('StepCard', 'done'), minutes: termOf('StepCard', 'minutes'),
  next: termOf('FlowArrows', 'next'), before: termOf('FlowArrows', 'before'),
  needs: termOf('SkillChips', 'needs'), skill: termOf('SkillChips', 'skill'),
};
const BOUND = new Set(Object.values(T));

// ---------------------------------------------------------------------------------------------- the world, as the page reads it
let view = null, signature = '', focus = null, litSkill = null, writing = 0, arrowPicked = null, gesture = null;
const words = (key, values) => {
  const t = view?.texts?.[key];
  if (t == null) throw new Error(`The world has no page text ${key}`);
  return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
};
const list = (names) => names.join(', ');
// Whether the world has a term at all: a class of it, or a kind of fact of it that is in its ontology. A widget whose required term the world lacks draws nothing.
const hasTerm = (v, term) => v.classes.some((c) => c.id === term) || v.properties.some((p) => p.PropertyId === term && p.IsOutOfOntology !== true);
const active = (v, widget) => (CATALOG[widget]?.requires ?? []).every((t) => hasTerm(v, t));

function read(v) {
  const label = new Map(v.individuals.map((i) => [i.id, i.label || i.id]));
  const ofClass = (cls) => new Set(v.isA.filter((m) => m.class === cls).map((m) => m.individual));
  const steps = active(v, 'StepCard') ? v.individuals.filter((i) => ofClass(T.step).has(i.id)) : [];
  const isStep = new Set(steps.map((s) => s.id));
  const links = (property) => (hasTerm(v, property) ? v.links.filter((l) => l.property === property) : []);
  const next = active(v, 'FlowArrows') ? links(T.next).filter((l) => isStep.has(l.subject) && isStep.has(l.object) && l.subject !== l.object) : [];
  const before = links(T.before).filter((l) => isStep.has(l.subject) && isStep.has(l.object) && l.subject !== l.object);
  const needs = active(v, 'SkillChips') ? links(T.needs).filter((l) => isStep.has(l.subject)) : [];
  const valueOf = (property, id) => v.values.filter((x) => x.property === property && x.individual === id).map((x) => x.value).at(-1);
  const done = new Set(steps.filter((s) => hasTerm(v, T.done) && [true, 'true'].includes(valueOf(T.done, s.id))).map((s) => s.id));
  const minutes = new Map(steps.map((s) => [s.id, hasTerm(v, T.minutes) ? Number(valueOf(T.minutes, s.id)) : NaN]).filter(([, m]) => Number.isFinite(m)));
  // The skills: what a step needs, and whatever else the world says is of the class of a skill.
  const skillIds = new Set([...needs.map((l) => l.object), ...(hasTerm(v, T.skill) ? ofClass(T.skill) : [])]);
  const skills = v.individuals.filter((i) => skillIds.has(i.id) && !isStep.has(i.id));

  // Columns: a step stands one column right of the furthest step that leads to it. Steps in a circle have no order, and stand last, said so.
  const preds = new Map(steps.map((s) => [s.id, []])), succs = new Map(steps.map((s) => [s.id, []]));
  for (const l of next) { preds.get(l.object).push(l.subject); succs.get(l.subject).push(l.object); }
  const depth = new Map(), waitingOn = new Map(steps.map((s) => [s.id, preds.get(s.id).length]));
  let frontier = steps.filter((s) => !preds.get(s.id).length).map((s) => s.id);
  frontier.forEach((id) => depth.set(id, 0));
  while (frontier.length) {
    const later = [];
    for (const id of frontier) for (const o of succs.get(id)) {
      depth.set(o, Math.max(depth.get(o) ?? 0, depth.get(id) + 1));
      waitingOn.set(o, waitingOn.get(o) - 1);
      if (waitingOn.get(o) === 0) later.push(o);
    }
    frontier = later;
  }
  const circle = steps.filter((s) => !depth.has(s.id)).map((s) => s.id);
  const last = Math.max(-1, ...depth.values()) + 1;
  for (const id of circle) depth.set(id, last);
  const columns = [];
  for (const s of steps) (columns[depth.get(s.id)] ||= []).push(s.id);
  // Inside a column, a step stands near the steps that lead to it (the mean of their places), so arrows cross as little as they can.
  const place = new Map(), order = new Map(steps.map((s, n) => [s.id, n]));
  columns.forEach((col, c) => {
    const at = (id) => { const p = preds.get(id).filter((x) => place.has(x)); return p.length ? p.reduce((a, x) => a + place.get(x), 0) / p.length : order.get(id); };
    if (c > 0) col.sort((a, b) => at(a) - at(b) || order.get(a) - order.get(b));
    col.forEach((id, n) => place.set(id, n - (col.length - 1) / 2));
  });

  // What comes before a step: what leads to it, and what the world concludes comes before it. Ready: all of it done; waiting: not.
  const earlier = new Map(steps.map((s) => [s.id, new Set([...preds.get(s.id), ...before.filter((l) => l.object === s.id).map((l) => l.subject)])]));
  const state = new Map(steps.map((s) => [s.id, done.has(s.id) ? 'done' : [...earlier.get(s.id)].every((x) => done.has(x)) ? 'ready' : 'waiting']));
  const waitingFor = new Map(steps.map((s) => {
    const direct = preds.get(s.id).filter((x) => !done.has(x));
    return [s.id, direct.length ? direct : [...earlier.get(s.id)].filter((x) => !done.has(x))];
  }));

  // What the world says that the Workflow does not draw: whatever is neither a step nor a skill, and every kind of fact no widget of it reads.
  const drawn = new Set([...isStep, ...skillIds]);
  const carried = v.individuals.filter((i) => !drawn.has(i.id));
  const kinds = new Map();
  const count = (property, words) => { const k = kinds.get(property) || kinds.set(property, { property, words, count: 0 }).get(property); k.count += 1; };
  for (const l of v.links) if (!BOUND.has(l.property) || !drawn.has(l.subject)) count(l.property, l.words || l.property);
  for (const x of v.values) if (!BOUND.has(x.property) || !drawn.has(x.individual)) count(x.property, x.words || x.property);
  for (const m of v.isA) if (!drawn.has(m.individual)) count(`isA:${m.class}`, m.words || m.class);

  return { label, steps, skills, next, before, needs, done, minutes, columns, place, depth, circle, earlier, state, waitingFor, carried, kinds: [...kinds.values()] };
}

// ---------------------------------------------------------------------------------------------- drawing
const CARD = { min: 168, max: 236 }, GAP = { x: 76, min: 40, y: 22 }, PAD = 18, MIN_ZOOM = 0.62;
let W = null, cards = new Map();
const Card = cardPopup({ engine, keepOpenOn: '.pencil-host, .pencil', onChanged: () => { look(true); toParent(); } });
// The world's own + ⚙ ? in the corner (the graph's bar, framed: ../street/scene/worldbar.js, the same on every visualizer).
const Bar = worldBar({ engine, onChanged: () => { look(true); toParent(); } });
// The step pointed at is in focus, else the one picked: a click picks it, the graph beside the stop picks the same one, and its card is its pencil's (or
// Enter) (../street/scene/pick.js, the same in every visualizer).
const STEP = { selector: '.step[data-step]', idOf: (el) => el.dataset.step, label: (id) => W?.label.get(id) ?? id };
const Pick = picking({ ...STEP, changed: (shown) => { focus = shown; if (W) paint(); } });
const toParent = () => { if (window.parent !== window) window.parent.postMessage({ type: 'erb-changed', reload: true }, location.origin); };
const portrait = (i) => (i?.image ? `<img src="${esc(i.image)}" alt="">` : `<span class="blank"></span>`);
const ruleLabels = (ids) => ids.map((id) => view.rules.find((r) => r.RuleId === id)?.Label ?? id);

function draw() {
  W = read(view);
  for (const el of document.querySelectorAll('[data-text]')) el.textContent = words(el.dataset.text);
  document.title = `${words('workflow-title')} · ${view.world.Label}`;
  $('world-name').textContent = view.world.Label;
  const has = W.steps.length > 0;
  $('none').hidden = has;
  if (!has) $('none').textContent = words('workflow-none', { class: view.classes.find((c) => c.id === T.step)?.label ?? T.step });
  $('cycle').hidden = !W.circle.length;
  if (W.circle.length) $('cycle').textContent = words('workflow-cycle', { steps: list(W.circle.map((id) => W.label.get(id))) });
  $('progress').hidden = $('legend').hidden = !has;
  $('skills').hidden = !W.skills.length;
  $('focus').hidden = !has;
  document.body.classList.toggle('no-workflow', !has);
  drawProgress(); drawCards(); drawSkills(); drawCarried(); paint();
}

function drawProgress() {
  const n = W.steps.length, d = W.steps.filter((s) => W.done.has(s.id)).length;
  $('progress-fill').style.width = `${n ? (100 * d) / n : 0}%`;
  $('progress-steps').textContent = words('workflow-progress', { done: d, count: n });
  const total = [...W.minutes.values()].reduce((a, m) => a + m, 0), left = [...W.minutes].filter(([id]) => !W.done.has(id)).reduce((a, [, m]) => a + m, 0);
  $('progress-minutes').hidden = !W.minutes.size;
  $('progress-minutes').textContent = W.minutes.size ? words('workflow-minutes', { left, total }) : '';
}

function stepHtml(s) {
  const st = W.state.get(s.id), name = s.label || s.id;
  const chips = W.needs.filter((l) => l.subject === s.id).map((l) => {
    const k = view.individuals.find((i) => i.id === l.object);
    return `<button type="button" class="chip" data-skill="${esc(l.object)}" title="${esc(`${name} ${l.words} ${W.label.get(l.object)}`)}">${portrait(k)}<span>${esc(W.label.get(l.object))}</span></button>`;
  }).join('');
  const status = st === 'done' ? words('workflow-state-done') : st === 'ready' ? words('workflow-state-ready')
    : words('workflow-waiting-for', { steps: list(W.waitingFor.get(s.id).map((id) => W.label.get(id))) });
  const tick = words(st === 'done' ? 'workflow-mark-undone' : 'workflow-mark-done', { step: name });
  const min = W.minutes.get(s.id);
  return `<article class="step ${st}" data-step="${esc(s.id)}" data-state="${st}" tabindex="0" aria-label="${esc(`${name}: ${status}`)}" title="${esc(words('workflow-open-card', { step: name }))}">
    ${linking() ? `<button type="button" class="handle" data-handle="${esc(s.id)}" title="${esc(words('workflow-handle', { step: name, link: linkWords() }))}" aria-label="${esc(words('workflow-handle', { step: name, link: linkWords() }))}"></button>` : ''}
    <span class="tag before">${esc(words('workflow-before'))}</span><span class="tag after">${esc(words('workflow-after'))}</span>
    <div class="head">
      <span class="pic">${portrait(s)}</span>
      <h3>${esc(name)}</h3>
      <button type="button" class="tick" data-tick="${esc(s.id)}" role="checkbox" aria-checked="${st === 'done'}" aria-label="${esc(tick)}" title="${esc(tick)}"${hasTerm(view, T.done) ? '' : ' disabled'}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" /></svg>
      </button>
    </div>
    <p class="status" title="${esc(st === 'ready' ? words('workflow-ready-hint') : status)}"><i></i>${esc(status)}</p>
    ${chips ? `<div class="chips">${chips}</div>` : ''}
    ${min != null ? `<span class="minutes">${esc(words('workflow-minutes-chip', { minutes: min }))}</span>` : ''}
  </article>`;
}

function drawCards() {
  const box = $('cards');
  box.innerHTML = W.steps.map(stepHtml).join('');
  cards = new Map([...box.querySelectorAll('.step')].map((el) => [el.dataset.step, el]));
  for (const [id, el] of cards) {
    el.addEventListener('pointerenter', () => Pick.point(id));
    el.addEventListener('pointerleave', () => { if (Pick.hovered() === id) Pick.point(null); });
    el.addEventListener('focus', () => Pick.point(id));
    el.addEventListener('blur', () => { if (Pick.hovered() === id) Pick.point(null); });
    el.addEventListener('click', (e) => { if (e.target.closest('.tick, .chip, .pencil-host, .handle')) return; Pick.pick(id); });
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target === el) Card.show(id, el); });
  }
  for (const b of box.querySelectorAll('[data-tick]')) b.addEventListener('click', (e) => { e.stopPropagation(); tick(b.dataset.tick); });
  for (const b of box.querySelectorAll('.chip')) b.addEventListener('click', (e) => { e.stopPropagation(); pickSkill(b.dataset.skill); });
  for (const h of box.querySelectorAll('.handle')) h.addEventListener('pointerdown', (e) => startLink(e, h.dataset.handle));
  layout();
  Pick.sync((id) => cards.has(id));
  pencils(box, { ...STEP, open: (id, el) => Card.show(id, el) });
}

// Columns as wide as the board allows (between CARD.min and CARD.max), each column's cards stacked about the middle; then the arrows between them.
function layout() {
  const flow = $('flow'), cols = W.columns.length;
  if (!cols) { flow.style.width = flow.style.height = '0px'; return; }
  // (the gap between columns narrows, down to GAP.min, before the cards do)
  const avail = $('board').clientWidth - 2 * PAD;
  const gap = cols > 1 ? Math.max(GAP.min, Math.min(GAP.x, (avail - cols * CARD.min) / (cols - 1))) : 0;
  const w = Math.max(CARD.min, Math.min(CARD.max, (avail - (cols - 1) * gap) / cols));
  for (const el of cards.values()) el.style.width = `${w}px`;
  const heights = W.columns.map((col) => col.reduce((a, id) => a + cards.get(id).offsetHeight, 0) + (col.length - 1) * GAP.y);
  const H = Math.max(...heights);
  const at = new Map();
  W.columns.forEach((col, c) => {
    let y = PAD + (H - heights[c]) / 2;
    const x = PAD + c * (w + gap);
    for (const id of col) { const el = cards.get(id), h = el.offsetHeight; el.style.left = `${x}px`; el.style.top = `${y}px`; at.set(id, { x, y, w, h }); y += h + GAP.y; }
  });
  const fw = PAD * 2 + cols * w + (cols - 1) * gap, fh = PAD * 2 + H;
  flow.style.width = `${fw}px`; flow.style.height = `${fh}px`;
  // A board narrower than the steps at their smallest shows them smaller, down to MIN_ZOOM; past that it scrolls.
  flow.style.zoom = String(Math.max(MIN_ZOOM, Math.min(1, ($('board').clientWidth - 2) / fw)));
  const svg = $('arrows');
  for (const s of [svg, $('arrows-top')]) { s.setAttribute('width', fw); s.setAttribute('height', fh); s.setAttribute('viewBox', `0 0 ${fw} ${fh}`); }
  // An arrow leaves the right of a step and comes into the left of the next, a little apart when several leave one step or come into one.
  const outs = new Map(), ins = new Map();
  for (const l of W.next) { (outs.get(l.subject) || outs.set(l.subject, []).get(l.subject)).push(l); (ins.get(l.object) || ins.set(l.object, []).get(l.object)).push(l); }
  const spread = (group, l, box) => { const i = group.indexOf(l), n = group.length; return box.y + box.h / 2 + (i - (n - 1) / 2) * Math.min(18, (box.h - 30) / Math.max(1, n)); };
  for (const g of [...outs.values(), ...ins.values()]) g.sort((a, b) => W.place.get(a.object) - W.place.get(b.object) || W.place.get(a.subject) - W.place.get(b.subject));
  const paths = W.next.map((l) => {
    const A = at.get(l.subject), B = at.get(l.object);
    const x1 = A.x + A.w, y1 = spread(outs.get(l.subject), l, A), x2 = B.x - 3, y2 = spread(ins.get(l.object), l, B);
    const back = x2 <= x1;                                   // (a step in a circle, drawn last, may lead back)
    const bend = back ? 90 : Math.max(30, (x2 - x1) * 0.5);
    const d = back ? `M${x1} ${y1} C${x1 + bend} ${y1}, ${x2 - bend} ${y2 + 120}, ${x2} ${y2}` : `M${x1} ${y1} C${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`;
    const kind = W.done.has(l.subject) && W.done.has(l.object) ? 'done' : W.done.has(l.subject) ? 'flowing' : 'pending';
    return `<path class="arrow ${kind}${l.stated ? '' : ' concluded'}" d="${d}" marker-end="url(#wf-head)" data-from="${esc(l.subject)}" data-to="${esc(l.object)}"><title>${esc(`${W.label.get(l.subject)} ${l.words} ${W.label.get(l.object)}`)}</title></path>`;
  });
  $('arrow-paths').innerHTML = paths.join('');
  // A wide, unseen stroke over each arrow, so an arrow is easy to point at and pick; the one picked wears its cross at its middle.
  $('arrow-hits').innerHTML = W.next.map((l, n) => `<path class="arrow-hit" d="${paths[n].match(/ d="([^"]+)"/)[1]}" data-from="${esc(l.subject)}" data-to="${esc(l.object)}"><title>${esc(words('workflow-arrow-title', { from: W.label.get(l.subject), link: l.words, to: W.label.get(l.object) }))}</title></path>`).join('');
  drawPickedArrow();
}
// The arrow picked: drawn strong over the cards, with its cross (a button in the drawing) at its middle when the fact is stated; a concluded one says what
// it follows from.
function drawPickedArrow() {
  const g = $('arrow-picked');
  g.innerHTML = '';
  for (const p of document.querySelectorAll('#arrow-paths .arrow')) p.classList.toggle('picked', !!arrowPicked && p.dataset.from === arrowPicked.from && p.dataset.to === arrowPicked.to);
  if (!arrowPicked) return;
  const l = W.next.find((x) => x.subject === arrowPicked.from && x.object === arrowPicked.to);
  const path = document.querySelector(`#arrow-paths .arrow[data-from="${CSS.escape(arrowPicked.from)}"][data-to="${CSS.escape(arrowPicked.to)}"]`);
  if (!l || !path) { arrowPicked = null; return; }
  const m = path.getPointAtLength(path.getTotalLength() / 2), said = { from: W.label.get(l.subject), link: l.words, to: W.label.get(l.object) };
  const title = l.stated ? words('workflow-unstate-arrow', said) : words('workflow-arrow-concluded', { ...said, rules: list(ruleLabels(l.rules ?? [])) });
  g.innerHTML = `<path class="arrow picked" d="${path.getAttribute('d')}" marker-end="url(#wf-head)"/><g class="arrow-x${l.stated ? '' : ' concluded'}" data-from="${esc(l.subject)}" data-to="${esc(l.object)}" transform="translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})" role="button" tabindex="0" aria-label="${esc(title)}"><title>${esc(title)}</title><circle r="12"/>${l.stated ? '<path d="M-4.5 -4.5 L4.5 4.5 M4.5 -4.5 L-4.5 4.5"/>' : '<path d="M-5 0 H5"/>'}</g>`;
}

function drawSkills() {
  const box = $('skill-list');
  box.innerHTML = W.skills.map((k) => {
    const n = W.needs.filter((l) => l.object === k.id).length;
    return `<button type="button" class="skill" data-skill="${esc(k.id)}" aria-pressed="${litSkill === k.id}">${portrait(k)}<span class="name">${esc(k.label || k.id)}</span><small>${esc(words('workflow-skill-needed', { count: n }))}</small></button>`;
  }).join('');
  for (const b of box.querySelectorAll('.skill')) b.addEventListener('click', () => pickSkill(b.dataset.skill));
}
function pickSkill(id) { litSkill = litSkill === id ? null : id; for (const b of document.querySelectorAll('#skill-list .skill')) b.setAttribute('aria-pressed', String(b.dataset.skill === litSkill)); paint(); }

function drawCarried() {
  const kindsBox = $('carried-kinds');
  unknownsInto($('carried-things'), W.carried, { heading: null, itemTitle: (p) => words('workflow-open-card', { step: p.label }), onPress: (b, e) => { if (e.button === 0) Card.show(b.dataset.unknown, b); } });
  kindsBox.innerHTML = W.kinds.map((k) => `<span class="kind" data-kind="${esc(k.property)}">${esc(k.words)}<b>${k.count}</b></span>`).join('');
  $('carried-kinds-title').hidden = !W.kinds.length;
  $('carried').hidden = !W.carried.length && !W.kinds.length;
}

// What is lit: the step pointed at (its arrows, what comes before it and after it, the skills it needs), or the skill picked (the steps that need it).
function paint() {
  if (!W) return;
  const before = new Set(), after = new Set();
  if (focus) {
    for (const x of W.earlier.get(focus) ?? []) before.add(x);
    for (const [id, set] of W.earlier) if (set.has(focus)) after.add(id);
  }
  const needing = litSkill ? new Set(W.needs.filter((l) => l.object === litSkill).map((l) => l.subject)) : null;
  const focusSkills = new Set(focus ? W.needs.filter((l) => l.subject === focus).map((l) => l.object) : []);
  for (const [id, el] of cards) {
    el.classList.toggle('focus', id === focus);
    el.classList.toggle('upstream', before.has(id));
    el.classList.toggle('downstream', after.has(id));
    el.classList.toggle('skill-lit', !!needing && needing.has(id));
    el.classList.toggle('dim', (!!focus && id !== focus && !before.has(id) && !after.has(id)) || (!focus && !!needing && !needing.has(id)));
    for (const c of el.querySelectorAll('.chip')) c.classList.toggle('lit', c.dataset.skill === litSkill);
  }
  for (const p of document.querySelectorAll('#arrow-paths .arrow')) {
    const { from, to } = p.dataset;
    const touches = !!focus && (from === focus || to === focus);
    const up = (id) => id === focus || before.has(id), down = (id) => id === focus || after.has(id);
    const chain = !!focus && !touches && ((up(from) && up(to)) || (down(from) && down(to)));
    p.classList.toggle('lit', touches);
    p.classList.toggle('chain', chain);
    p.classList.toggle('dim', (!!focus && !touches && !chain) || (!focus && !!needing && !(needing.has(from) && needing.has(to))));
  }
  for (const b of document.querySelectorAll('#skill-list .skill')) b.classList.toggle('lit', focusSkills.has(b.dataset.skill));
  drawFocus(before, after);
}

function drawFocus(before, after) {
  const box = $('focus-detail');
  $('focus-hint').hidden = !!focus;
  box.hidden = !focus;
  if (!focus) return;
  const link = (s, o) => W.before.find((l) => l.subject === s && l.object === o) || W.next.find((l) => l.subject === s && l.object === o);
  const item = (id, l) => {
    const why = l && !l.stated && l.rules?.length ? words('workflow-concluded', { rules: list(ruleLabels(l.rules)) }) : '';
    return `<li data-step="${esc(id)}" class="${W.state.get(id)}"><i></i><span>${esc(W.label.get(id))}</span>${why ? `<small>${esc(why)}</small>` : ''}</li>`;
  };
  const ordered = (set) => [...set].sort((a, b) => W.depth.get(a) - W.depth.get(b) || W.place.get(a) - W.place.get(b));
  const section = (title, ids, of) => `<h4>${esc(title)}</h4>${ids.length ? `<ul>${ids.map((id) => item(id, of(id))).join('')}</ul>` : `<p class="hint">${esc(words('workflow-nothing'))}</p>`}`;
  const s = view.individuals.find((i) => i.id === focus);
  box.innerHTML = `<div class="focus-head">${portrait(s)}<b>${esc(W.label.get(focus))}</b></div>`
    + section(words('workflow-before'), ordered(before), (id) => link(id, focus))
    + section(words('workflow-after'), ordered(after), (id) => link(focus, id));
}

// ---------------------------------------------------------------------------------------------- the board as an editor: each gesture one fact
// The link a step's handle draws is the catalog's "next" (in A Brake Job, leads to), in the world's own words; with that kind of fact out of the world the
// steps have no handle.
const linking = () => !!view && active(view, 'FlowArrows');
const linkWords = () => view.properties.find((p) => p.PropertyId === T.next)?.Label ?? T.next;
// One change of the world, said as facts: written, then the board (and the graph beside it) look again.
async function change(ops) {
  writing += 1;
  try {
    const res = await fetch('/api/town/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...headers() }, body: JSON.stringify({ ops }) });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || `/api/town/edit answered ${res.status}`);
    writing -= 1;
    await look(true);
    toParent();
    return true;
  } catch (e) { writing = Math.max(0, writing - 1); console.error(e); say(e.message); return false; }
}
// Where the pointer is: a step (not the one the link is drawn from), or the empty board, or neither.
function dropAt(x, y, from) {
  const el = document.elementFromPoint(x, y);
  const step = el?.closest?.('.step[data-step]');
  if (step) return { step: step.dataset.step };
  if (el?.closest?.('#board') && !el.closest('.handle, button, .panel')) return { board: true };
  return {};
}
// What letting go there would state, in words (the drop hint), and whether it would state anything.
function dropSays(from, at) {
  const f = W.label.get(from), link = linkWords();
  if (at.step === from) return { text: words('workflow-drop-self', { step: f }) };
  if (at.step) {
    const to = W.label.get(at.step);
    if (W.next.some((l) => l.subject === from && l.object === at.step)) return { text: words('workflow-drop-has', { from: f, link, to }) };
    return { text: words('workflow-drop-link', { from: f, link, to }), ok: true };
  }
  if (at.board) return { text: words('workflow-drop-new', { from: f, link }), ok: true };
  return { text: '' };
}
const rubber = (x1, y1, x2, y2) => {
  const bend = Math.max(30, Math.abs(x2 - x1) * 0.45);
  $('rubber-path').setAttribute('d', `M${x1} ${y1} C${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`);
};
function hint(text, x, y) {
  const h = $('drop-hint');
  h.hidden = !text; h.textContent = text || '';
  if (text) { h.style.left = `${Math.min(x + 16, innerWidth - h.offsetWidth - 8)}px`; h.style.top = `${Math.max(6, y - 40)}px`; }
}
function endGesture() {
  gesture = null;
  $('rubber').hidden = true; hint('');
  $('board').classList.remove('drop-new');
  for (const el of document.querySelectorAll('.step.drop-target, .step.linking')) el.classList.remove('drop-target', 'linking');
}
// A press on a step's handle draws a link from it: the rubber band follows the pointer, the step under it (or the empty board) is lit, and the drop hint
// says the fact about to be stated. Letting go on a step states it; on the board, a new step is named there; anywhere else (or Escape), nothing.
function startLink(e, from) {
  if (e.button !== 0) return;
  e.preventDefault(); e.stopPropagation();
  const h = e.currentTarget, r = h.getBoundingClientRect(), x0 = r.left + r.width / 2, y0 = r.top + r.height / 2;
  h.setPointerCapture(e.pointerId);
  closeNewStep();
  gesture = { from, pointer: e.pointerId };
  cards.get(from)?.classList.add('linking');
  $('rubber').hidden = false; rubber(x0, y0, e.clientX, e.clientY);
  const move = (ev) => {
    if (ev.pointerId !== gesture?.pointer) return;
    rubber(x0, y0, ev.clientX, ev.clientY);
    const at = dropAt(ev.clientX, ev.clientY, from), says = dropSays(from, at);
    for (const [id, el] of cards) el.classList.toggle('drop-target', !!says.ok && id === at.step);
    $('board').classList.toggle('drop-new', !!says.ok && !!at.board);
    hint(says.text, ev.clientX, ev.clientY);
  };
  const up = (ev) => {
    if (ev.pointerId !== gesture?.pointer) return;
    h.removeEventListener('pointermove', move); h.removeEventListener('pointerup', up); h.removeEventListener('pointercancel', up);
    const at = ev.type === 'pointerup' ? dropAt(ev.clientX, ev.clientY, from) : {}, says = dropSays(from, at);
    endGesture();
    if (!says.ok) return;
    if (at.step) change([{ op: 'state', subject: from, property: T.next, object: at.step }]);
    else openNewStep(from, ev.clientX, ev.clientY);
  };
  h.addEventListener('pointermove', move); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
}
// The name of a new step, asked where the link was let go: Enter states "<from> leads to <name>" (the newcomer joins in the same change); Escape forgets it.
let newFrom = null;
function openNewStep(from, x, y) {
  newFrom = from;
  const f = $('new-step'), input = $('new-step-name');
  input.value = ''; input.placeholder = words('workflow-new-name'); input.setAttribute('aria-label', words('workflow-drop-new', { from: W.label.get(from), link: linkWords() }));
  $('new-step-add').textContent = words('workflow-new-add');
  f.hidden = false;
  f.style.left = `${Math.max(6, Math.min(x - 20, innerWidth - f.offsetWidth - 8))}px`; f.style.top = `${Math.max(6, Math.min(y - 18, innerHeight - f.offsetHeight - 8))}px`;
  input.focus();
}
function closeNewStep() { newFrom = null; $('new-step').hidden = true; }
$('new-step').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = $('new-step-name').value.trim(), from = newFrom;
  if (!name || !from) return;
  closeNewStep();
  await change([{ op: 'state', subject: from, property: T.next, objectNamed: name }]);
});
// An arrow picked (a click on it, or on its wide unseen stroke); its cross takes the stated fact away.
function pickArrow(from, to) {
  arrowPicked = from && to && !(arrowPicked?.from === from && arrowPicked?.to === to) ? { from, to } : null;
  if (W) drawPickedArrow();
}
$('arrow-hits').addEventListener('click', (e) => { const p = e.target.closest('.arrow-hit'); if (p) { e.stopPropagation(); pickArrow(p.dataset.from, p.dataset.to); } });
$('arrow-picked').addEventListener('click', (e) => {
  const x = e.target.closest('.arrow-x');
  if (!x) return;
  e.stopPropagation();
  if (x.classList.contains('concluded')) return;
  arrowPicked = null;
  change([{ op: 'unstate', subject: x.dataset.from, property: T.next, object: x.dataset.to }]);
});
// (the name asked for a new step goes when the pointer goes down anywhere else)
document.addEventListener('pointerdown', (e) => { if (!$('new-step').hidden && !e.target.closest('#new-step')) closeNewStep(); }, true);
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (gesture) endGesture();
  if (!$('new-step').hidden) closeNewStep();
  if (arrowPicked) pickArrow(null);
});

// ---------------------------------------------------------------------------------------------- writing, and looking again
async function tick(id) {
  const on = !W.done.has(id);
  const el = cards.get(id);
  el?.classList.add('busy');
  writing += 1;
  try {
    const res = await fetch('/api/town/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...headers() }, body: JSON.stringify({ ops: [{ op: on ? 'state' : 'unstate', subject: id, property: T.done, value: true }] }) });
    const body = await res.json();
    if (!res.ok) throw new Error(body.error || `/api/town/edit answered ${res.status}`);
    writing -= 1;
    await look(true);
    toParent();
  } catch (e) { writing = Math.max(0, writing - 1); el?.classList.remove('busy'); console.error(e); say(e.message); }
}

async function look(force = false) {
  const res = await fetch('/api/town', { headers: headers() });
  const v = await res.json();
  if (!res.ok) throw new Error(v.error || `/api/town answered ${res.status}`);
  if ((writing || gesture) && !force) return;
  const sig = JSON.stringify([v.individuals, v.links, v.isA, v.values, v.classes, v.properties.map((p) => [p.PropertyId, p.IsOutOfOntology]), v.rules.map((r) => r.IsEnabled), v.world.Label, v.texts]);
  view = v;
  if (sig === signature && !force) return;
  if (sig !== signature) { Bar.lookAgain(); notesInto(document.querySelector('main'), view, { words, onPick: (id) => Pick.pick(id) }); } // (what the world holds, in words, under the picture: widgets/notes.js)
  signature = sig;
  draw();
  Card.lookAgain();
  say('');
}
const guard = (force) => look(force).catch((e) => { console.error(e); say(e.message); });
window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-look') guard(true); });
window.addEventListener('resize', () => { if (W) { layout(); paint(); } });
if (window.parent !== window) document.addEventListener('pointerdown', () => parent.postMessage({ type: 'erb-pointer' }, location.origin), true);
setInterval(() => guard(false), 2500);
await guard(true);

// For the tests: what the page made of the world.
window.workflow = {
  terms: () => ({ ...T }),
  columns: () => W.columns.map((c) => [...c]),
  state: (id) => W.state.get(id),
  carried: () => W.carried.map((i) => i.id),
  kinds: () => W.kinds.map((k) => k.property),
  pick: (id) => Pick.pick(id), picked: () => Pick.picked(),
  arrows: () => W.next.map((l) => [l.subject, l.object]),
  arrowPicked: () => (arrowPicked ? [arrowPicked.from, arrowPicked.to] : null),
};
// A click on the board where no step is lets the one picked go.
$('board').addEventListener('click', (e) => {
  if (e.target.closest('.step, .skill, .chip, button, a, .arrow-hit, .arrow-x')) return;
  if (Pick.picked()) Pick.pick(null);
  if (arrowPicked) pickArrow(null);
});
