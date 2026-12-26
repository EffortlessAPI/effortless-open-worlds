// The Class tree (see index.html): every class of a world under the class it is a kind of, with who is in it, drawn from the world's own answer (GET
// /api/world). What it draws is plan.js's; this file draws the plan and lets a person change the world on it. Nothing about the facts is decided here: a
// name is solid because the world says it was stated, dashed because a rule that is on concluded it, red because the world's own check found a clash.
//
// What it writes, each through POST /api/world/edit, one change a gesture:
//   somebody dragged onto a class            <individual> is a <class>            (onto a class that shares no member with one of theirs: the world objects)
//   the cross on a stated member             that fact taken back
//   the + of a class                         somebody new by a name, stated to be of the class
//   the "kind" + of a class                  a new class, a kind of that one       ({ op: 'class', label, subClassOf })
//
// Shared with the Street and the Pizzeria, never copied: one individual's card (../street/scene/card.js), the world's bar and the three counts (worldbar.js,
// factsbar.js), picking and the edit pencils (pick.js), the list of whom it does not draw (../street/widgets/unknowns.js), the drag that states a fact, the
// name asked beside a button and the explainer's marks (dropfact.js).
import { esc } from '../street/scene/svg.js';
import { cardPopup } from '../street/scene/card.js';
import { worldBar } from '../street/scene/worldbar.js';
import { factsBar, loadTools } from '../street/scene/factsbar.js';
import { picking, pencils } from '../street/scene/pick.js';
import { unknownsInto } from '../street/widgets/unknowns.js';
import { dropFact, ask, explainMarks, whyIcon } from '../street/scene/dropfact.js';
import { classTreePlan } from './plan.js';
import { worldChanged, onWorldChanged } from '../world-changes.js';

const $ = (id) => document.getElementById(id);
const engine = () => new URLSearchParams(location.search).get('backend') || '';
const say = (text) => { $('message').textContent = text || ''; };
const api = async (method, url, body) => {
  const res = await fetch(url, { method, headers: { 'content-type': 'application/json', ...(engine() ? { 'X-ERB-Backend': engine() } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const answer = await res.json();
  if (!res.ok) throw new Error(answer.error || `${url} answered ${res.status}`);
  return answer;
};
// Which of its widgets the Class tree draws is the catalog's, asked before anything is drawn.
const BINDINGS = (await api('GET', '/api/visualizers/ClassTree')).widgets;
const Tools = await loadTools();

let view = null, plan = null, seen = '', show = 'all';
const folded = new Set();
const words = (key, values) => {
  const t = view?.texts?.[key];
  if (t == null) throw new Error(`The world has no page text ${key}`);
  return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
};
const main = document.querySelector('main');
const labelOf = (id) => view.individuals.find((i) => i.id === id)?.label ?? id;
const classLabel = (id) => plan?.nodes.find((n) => n.id === id)?.label ?? view.classes?.find((c) => c.id === id)?.label ?? id;
const typeProperty = () => view.properties.find((p) => p.PropertyKind === 'type');
const isA = (individual, cls) => `${labelOf(individual)} ${Tools.isWording(typeProperty().Label, classLabel(cls))} ${classLabel(cls)}`;
// (the explainer's mark: a small i of its own after what the world worked out, never part of the words or the count: dropfact.js whyIcon)
const why = (at) => whyIcon(at, words('explain-icon'));
const face = (image, label) => (image ? `<img src="${esc(image)}" alt="" draggable="false">` : `<span class="face">${esc(String(label).slice(0, 1))}</span>`);
const a = (text, ...names) => names.reduce((t, n) => Tools.articled(t, n), text);
// The mark of each rule that put somebody in a class, as the world's own rows draw it (a rule's glyph); a class's own definition is the sign for "is defined as".
const glyphs = (rules) => rules.map((r) => (r === 'definition' ? '≡' : view.rules?.find((x) => x.RuleId === r)?.Glyph ?? '')).join('');
const ruleNames = (rules) => rules.map((r) => (r === 'definition' ? words('class-tree-defined') : view.rules?.find((x) => x.RuleId === r)?.Label ?? r)).join(', ');

function member(m, node) {
  const title = m.stated ? a(words('class-tree-stated', { name: m.label, class: node.label }), node.label) : a(words('class-tree-concluded', { name: m.label, class: node.label, rules: ruleNames(m.rules) }), node.label);
  return `<span class="chip thing ${m.stated ? 'stated' : 'concluded'}${m.clash ? ' clash' : ''}" data-thing="${esc(m.id)}" data-member="${esc(m.id)}" data-in="${esc(node.id)}" data-drag="member" title="${esc(title)}">`
    + `${face(m.image, m.label)}<b>${esc(m.label)}</b>${m.stated ? '' : `<i class="by" aria-hidden="true">${esc(glyphs(m.rules))}</i>${why(m.at)}`}`
    + (m.stated ? `<button type="button" class="off" data-take-back="${esc(m.id)}" data-of="${esc(node.id)}" title="${esc(a(words('class-tree-take-back', { name: m.label, class: node.label }), node.label))}" aria-label="${esc(a(words('class-tree-take-back', { name: m.label, class: node.label }), node.label))}">×</button>` : '') + '</span>';
}
function nodeHtml(n) {
  const kids = plan.nodes.filter((k) => k.parent === n.id), shut = folded.has(n.id);
  // (under a class: whoever is stated to be in it, and whoever the world puts in it and in no class under it; everybody in it is counted)
  const here = n.members.filter((m) => m.stated || m.narrowest).filter((m) => show === 'all' || m.stated);
  const apart = n.disjointWith.length ? `<span class="apart" title="${esc(words('class-tree-disjoint', { classes: n.disjointWith.map((c) => c.label).join(', ') }))}">⊥ ${n.disjointWith.length}</span>` : '';
  const tag = n.defined ? `<span class="defined" title="${esc(n.defined.meaning)}">≡ ${esc(words(n.defined.closedWorld ? 'class-tree-closed-world' : 'class-tree-defined'))}</span>` : '';
  const never = n.impossible ? `<span class="never">${esc(a(words('class-tree-impossible', { class: n.label }), n.label))}</span>${why(n.impossible.at)}` : '';
  const count = BINDINGS.ClassMembers ? `<span class="count" title="${esc(words('class-tree-count-title', { count: n.count, stated: n.statedCount }))}">${n.count}</span>` : '';
  const add = n.defined ? '' : `<button type="button" class="new" data-new-member="${esc(n.id)}" title="${esc(a(words('class-tree-new-member', { class: n.label }), n.label))}">+</button>`
    + `<button type="button" class="new kind" data-new-kind="${esc(n.id)}" title="${esc(words('class-tree-new-kind', { class: n.label }))}">⊑+</button>`;
  return `<li class="node${n.defined ? ' is-defined' : ''}${n.impossible ? ' impossible' : ''}${n.members.some((m) => m.clash) ? ' clash' : ''}" data-class="${esc(n.id)}"${n.defined ? '' : ' data-drop="class"'}>`
    + `<div class="row">${kids.length ? `<button type="button" class="fold" data-fold="${esc(n.id)}" aria-expanded="${!shut}">${shut ? '▸' : '▾'}</button>` : '<span class="leaf"></span>'}`
    + `<span class="name">${esc(n.label)}</span>${tag}${apart}${never}${count}${add}</div>`
    + (here.length ? `<div class="members">${here.map((m) => member(m, n)).join('')}</div>` : '')
    + (kids.length && !shut ? `<ul>${kids.map(nodeHtml).join('')}</ul>` : '') + '</li>';
}
function clashList() {
  const box = $('clashes');
  box.hidden = !plan.clashes.length;
  if (box.hidden) return;
  box.innerHTML = `<h2>${esc(words(plan.clashes.length === 1 ? 'class-tree-clash-one' : 'class-tree-clash-many', { count: plan.clashes.length }))}</h2><ul>`
    + plan.clashes.map((c) => `<li data-clash="${esc(c.subject)}"><span>${esc(a(words('class-tree-clash', { name: labelOf(c.subject), a: c.labels[0] ?? '', b: c.labels[1] ?? '' }), c.labels[0] ?? '', c.labels[1] ?? ''))}</span>${why(c.at)}</li>`).join('')
    + `</ul><p class="hint">${esc(words('class-tree-clash-how'))}</p>`;
}

const tellParent = () => worldChanged();      // (the page around this one, or the browser's other pages: ../world-changes.js)
const Card = cardPopup({ engine, keepOpenOn: '.pencil, .unknown', onChanged: () => { guard(); tellParent(); } });
const Bar = worldBar({ engine, onChanged: () => { guard(); tellParent(); } });
const Facts = factsBar({ tools: Tools, words, view: () => view, picked: () => Pick.picked(), watch: true });
// Somebody stands in several classes, so a pick marks every place they stand.
const Pick = picking({ root: main, label: (id) => labelOf(id), changed: (id) => {
  for (const el of main.querySelectorAll('.lit')) el.classList.remove('lit');
  if (id) for (const el of main.querySelectorAll(`[data-member="${CSS.escape(id)}"]`)) el.classList.add('lit');
} });
main.addEventListener('pointerover', (e) => { const el = e.target.closest?.('[data-thing]'); if (el && !Drag.active()) Pick.point(el.dataset.thing); });
main.addEventListener('pointerout', (e) => { const el = e.target.closest?.('[data-thing]'); if (el && !el.contains(e.relatedTarget) && Pick.hovered() === el.dataset.thing) Pick.point(null); });

async function edit(ops) {
  if (!ops?.length) return;
  try { await api('POST', '/api/world/edit', { ops }); say(''); } catch (e) { console.error(e); say(e.message); }
  await guard();
  tellParent();
}
const stated = (individual, cls) => view.isA.some((m) => m.individual === individual && m.class === cls && m.stated);
// What somebody dropped on a class would state: that they are of it, in the world's words; nothing where that is stated already.
function dropOf(src, target) {
  if (target?.dataset.drop !== 'class' || !target.dataset.class) return null;
  const cls = target.dataset.class;
  return stated(src.id, cls) ? { ops: [], says: words('class-tree-drop-already', { fact: isA(src.id, cls) }) } : { ops: [{ op: 'state', subject: src.id, property: typeProperty().PropertyId, object: cls }], says: isA(src.id, cls) };
}
const Drag = dropFact({ root: document.body, hint: $('drop-hint'), dropOf, onDrop: (ops) => edit(ops), started: () => Pick.point(null),
  sourceOf: (el) => { const id = el.dataset.member ?? el.dataset.unknown; return id ? { kind: 'member', id } : null; },
  ghost: (src) => `${face(view.individuals.find((i) => i.id === src.id)?.image, labelOf(src.id))}<b>${esc(labelOf(src.id))}</b>` });
document.addEventListener('click', async (e) => {
  if (Drag.justEnded() || !plan) return;
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.takeBack) await edit([{ op: 'unstate', subject: d.takeBack, property: typeProperty().PropertyId, object: d.of }]);
  else if (d.fold) { if (folded.has(d.fold)) folded.delete(d.fold); else folded.add(d.fold); draw(); }
  else if (d.show) { show = d.show; draw(); }
  else if (d.newMember) {
    const name = await ask(b, a(words('class-tree-new-member-ask', { class: classLabel(d.newMember) }), classLabel(d.newMember)));
    if (name) await edit([{ op: 'join', label: name }, { op: 'state', subjectNamed: name, property: typeProperty().PropertyId, object: d.newMember }]);
  } else if (d.newKind) {
    const name = await ask(b, words('class-tree-new-kind-ask', { class: classLabel(d.newKind) }));
    if (name) await edit([{ op: 'class', label: name, subClassOf: d.newKind }]);
  }
});

function draw() {
  $('title').textContent = words('class-tree-title');
  $('world-name').textContent = view.world?.Label ?? '';
  $('lede').textContent = words('class-tree-lede');
  document.title = `${words('class-tree-title')}: ${view.world?.Label ?? ''}`;
  const note = $('note');
  note.hidden = !plan.none;
  note.textContent = plan.none ? words('class-tree-none', { world: view.world?.Label ?? '' }) : '';
  $('show').hidden = plan.none || !BINDINGS.ClassMembers;
  for (const b of document.querySelectorAll('#show button')) { b.textContent = words(`class-tree-show-${b.dataset.show}`); b.setAttribute('aria-pressed', String(b.dataset.show === show)); }
  $('tree').innerHTML = `<ul class="roots">${plan.nodes.filter((n) => !n.parent).map(nodeHtml).join('')}</ul>`;
  clashList();
  unknownsInto($('carried-things'), plan.carried, { heading: words('class-tree-carried'), headingTitle: words('class-tree-carried-title'),
    itemTitle: (p) => words('class-tree-carried-item', { name: p.label }),
    // (a press that does not move opens their card; one that moves is a drag onto a class: dropfact.js)
    onPress: (b, e) => { const at = [e.clientX, e.clientY]; b.addEventListener('pointerup', (up) => { if (Math.hypot(up.clientX - at[0], up.clientY - at[1]) < 6) Card.show(b.dataset.unknown, b); }, { once: true }); } });
  for (const b of document.querySelectorAll('#carried .unknown')) { b.dataset.drag = 'member'; }
  $('carried').hidden = !plan.carried.length; $('carried').dataset.placed = '1';
  Pick.sync((id) => !!main.querySelector(`[data-thing="${CSS.escape(id)}"]`));
  pencils(main, { label: (id) => labelOf(id), open: (id, el) => Card.show(id, el) });
  explainMarks(api).catch((e) => console.error(e));
}
async function look() {
  view = await api('GET', '/api/world');
  const p = classTreePlan(view, BINDINGS);
  const key = JSON.stringify([p, view.texts?.['class-tree-title'], engine()]);
  Card.lookAgain(); Facts.render();
  if (key === seen) { plan = p; return; }
  Bar.lookAgain();
  seen = key; plan = p;
  draw();
}
const guard = () => look().catch((e) => { console.error(e); say(e.message); });
onWorldChanged(() => guard());      // (the page around says look, or another page of the browser changed the world: ../world-changes.js)
(function again() { setTimeout(() => { guard().then(again); }, 2500); })();
await guard();

// For the tests and the films: the plan, what a drop would say, and the shared pieces' own handles.
window.classTree = {
  plan: () => plan, bindings: () => BINDINGS,
  point: (id) => Pick.point(id), pick: (id) => Pick.pick(id), picked: () => Pick.picked(),
  wouldSay: (id, cls) => dropOf({ kind: 'member', id }, document.querySelector(`[data-class="${CSS.escape(cls)}"]`))?.says ?? null,
  show: (which) => { show = which; draw(); },
  facts: { open: (kind) => Facts.open(kind), pin: (key, on) => Facts.pin(key, on), chosen: () => Facts.chosen(), all: () => Facts.facts() },
  look: guard,
};
