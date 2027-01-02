// The world's tables as the request's engine computes them, the world as a page asks about it, and a change to the world, said
// as what it is (POST /api/world/edit: changeWorld).
import { syncCandidates } from '../lib/candidates.mjs';
import { dropOrphans, layWorldInto, worldTables } from '../lib/layworld.mjs';
import { closedProperties, worldFile, worldRows as rowsOfWorldFile } from '../lib/worldfile.mjs';
import { grown, growthCounts, bringsNothing, GrowError } from '../lib/grow.mjs';
import { fileURLToPath } from 'node:url';
import { HUB } from '../core/env.mjs';
import { changedSince, unknownChange } from '../lib/stale-code.mjs';
import { ws, engines, explainer, tables, tablesEngine, engineOf, engineIdOf, worldTexts, metaList, worldRow, fill } from '../core/rows.mjs';
import { route, write, takeFiles, worldNow } from '../core/state.mjs';
import { rowAdd, rowChange } from './admin.mjs';
import { comesWith, leftBehind } from '../lib/left-behind.mjs';
import { changeViews, bringPortrait, wearPicture, wearWidgetPicture, picturesUsed, builtIns, worldViews } from './views.mjs';
import { termsOf, termSources, definitionOf, besideOf, between } from '../lib/terms.mjs';
import { hiddenInRows } from '../lib/world-kinds.mjs';
import { createKinds } from '../lib/kinds.mjs';

// The server's own code, and when this server read it (lib/stale-code.mjs): a change it does not know says to start the app again when the code is newer.
const STARTED = Date.now(), SERVER_CODE = ['routes', 'lib', 'core'].map((d) => fileURLToPath(new URL(`../${d}`, import.meta.url)));

const ofFact = createKinds({ ws, explainer });

// A change to the world, said as what it is: a fact stated or taken back, a rule or a kind of fact switched, a value of the one
// world row set. Each is the stored rulebook's own operation (the ones her page's Add fact form and rule switches use), all of
// a request in one write, so it is undone and saved like any other change.
//   { op: 'state' | 'unstate', subject, property, object }      a link between two individuals
//   { op: 'state' | 'unstate', subject, property, value }       a value
//   (subjectNamed in place of subject: somebody by that name, made by an earlier op of the same change; objectNamed in place of object: the same, or a newcomer)
//   { op: 'close', subject, property, on }      a closure: the links of that kind stated of the subject are all it has (on: false takes it back)
//   { op: 'rule', rule, on }    { op: 'property', property, on }    { op: 'set', values: { <a field of the world row>: value } }
//   { op: 'join', label, portrait? }    { op: 'leave', id }    { op: 'rename', id, label }    { op: 'portrait', id, portrait }
//   { op: 'rename', world: true, label }      the world itself, by another name (the header's; the front's list of worlds follows: routes/front.mjs keepSaved)
//   { op: 'clock', running?, speed?, at?, by? }    the world's clock run or stopped, sped up or slowed, set to the instant `at`, or wound on (or back) by `by` seconds
//   { op: 'derive', label, formula, datatype?, of? }    a value worked out by a formula in the ontology's own names (worlds/README.md)
//   { op: 'derive', property, formula?, label? }        one the world works out already, its formula or its words changed
//   { op: 'kind', label, inverseLabel?, from?, to?, single?, symmetric?, transitive?, datatype? }    a kind of fact: a link, or with datatype a value
//   { op: 'kind', property, <any of the same> }         one there is, changed in what is said (lib/kinds.mjs; a class by its name or id, made when there is none)
//   { op: 'axiom', kind: 'inverse' | 'subproperty' | 'chain' | 'disjoint', property, first, second?, on }    how kinds of fact relate, said or taken back
//   { op: 'class', label | class, subClassOf?, newLabel?, disjointWith? }    a class made or changed; portrait and picture take a class's id too
//   (a kind of fact is said by its id or its words in state, unstate, kind, axiom and derive; the answer's `kinds` are the ids kind and derive made or changed)
//   { op: 'grow', into }        the world grown into a bigger built-in world of the same terms (lib/grow.mjs; a change of its own)
//   { op: 'bring', terms }      terms one of the world's views can draw, taken into the world with what they need (lib/terms.mjs; a change of its own)
// What a page may set on the world row is what rows say it may: a street feature's switch, a defined class's switch and the
// setting it reads, and the street's own settings (__meta__ street-settings).
const settable = () => new Set([...ws.rows('StreetFeatures').map((r) => r.SwitchField), ...ws.rows('ClassDefinitions').flatMap((r) => [r.SwitchField, r.MinCountFrom ? String(r.MinCountFrom).split('.').pop() : null]),
  ...metaList('street-settings')].filter(Boolean));
// The ontology's own tables, which the rails may write (the rulebook says which: __meta__ ontology-tables), and the ones whose rows are the
// world's own once a world wrote them.
const railOf = (name) => { const tables = metaList('ontology-tables'); if (!tables.includes(String(name))) throw new Error(`${JSON.stringify(name)} is not one of the ontology's tables: they are ${tables.join(', ')}`); return ws.table(String(name)).name; };
const OWN_WHEN_WRITTEN = new Set(['ClassDefinitions', 'PropertyAxioms']);
// Two texts of one value of a kind of fact (its Datatype): a time by its instant, a number by its value, a yes or no by what it says, a text as it is.
function sameValue(a, b, datatype) {
  if (a == null || b == null) return a == b;
  if (datatype === 'xsd:dateTime') { const x = Date.parse(String(a).replace(' ', 'T')), y = Date.parse(String(b).replace(' ', 'T')); return Number.isFinite(x) && x === y; }
  if (datatype === 'xsd:integer' || datatype === 'xsd:decimal') return String(a).trim() !== '' && Number(a) === Number(b);
  if (datatype === 'xsd:boolean') return String(a).toLowerCase() === String(b).toLowerCase();
  return String(a) === String(b);
}
// A world grown into a bigger one (owner, 2026-12-25: "start with the Pizza-Bites world that doesn't have everything, build a bunch of pizzas and facts, and
// then upgrade them to the bigger world"). Which worlds a world can grow into is the world's own say (its file's `growsInto`, held in __meta__
// world-grows-into: a part of the saved world); what growing means is lib/grow.mjs, over the two worlds as the files they are, and nothing here knows a
// type of world or a term. The world as it stands (unsaved changes and all) is read as its file by the one mapping, grown, and laid again over this build:
// one write, so Undo takes all of it back and a Save keeps it. A term the two worlds do not say the same of refuses the whole change, by name.
const growTarget = (into) => {
  const target = builtIns().find((t) => t.id === String(into));
  if (!target) throw new Error(`There is no built-in world ${JSON.stringify(into)} to grow into (the built-in worlds are ${builtIns().map((t) => t.id).join(', ')})`);
  if (target.isRandom) throw new Error(`${target.label} begins differently each time: a world grows into a world that is written down`);
  return target;
};
// (whether a kind of fact of the platform's own, which no world file brings, has one current value)
const oneValue = (id) => ws.get('Properties', id)?.HasOneCurrentValue === true;
const growthInto = (target) => grown(worldFile(ws), target.read(), { single: oneValue });
// The worlds this one says it can grow into, each with what it would bring, or why it cannot (the gear's foot asks: GET /api/world/grows).
function growsNow() {
  const named = JSON.parse(ws.get('__meta__', 'world-grows-into')?.JsonValue ?? '[]');
  return named.map((id) => {
    const target = builtIns().find((t) => t.id === id);
    if (!target) return { id, label: id, missing: true, refused: fill(explainer.text('grow-missing'), { world: id }) };
    try {
      const { brought } = growthInto(target);
      return { id, label: target.label, description: target.description, brings: growthCounts(brought), nothing: bringsNothing(brought) };
    } catch (e) {
      if (!(e instanceof GrowError)) throw e;
      return { id, label: target.label, description: target.description, refused: e.message, differences: e.differences };
    }
  });
}
// The world laid again from a file it was grown to (`what`: what it took in, for the error that says a stated fact would be lost).
function layGrown(file, what) {
  // (who said each fact, and how it is listed, is no part of a world file: every fact this world held keeps its own)
  const KEPT = ['IsListed', 'IsBuiltIn', 'IsDetail'];
  const was = new Map(ws.rows('Statements').filter((r) => r.IsStated).map((r) => [r.StatementId, Object.fromEntries(KEPT.map((f) => [f, r[f]]))]));
  const rows = rowsOfWorldFile(file, HUB);
  layWorldInto(ws, Object.fromEntries([...worldTables(ws), 'ClassDefinitions', '__meta__'].map((name) => [name, { data: rows[name] }])));
  for (const [id, kept] of was) {
    const now = ws.get('Statements', id);
    if (!now || !now.IsStated) throw new Error(`${what} would lose the stated fact ${id}`);
    if (KEPT.some((f) => now[f] !== kept[f])) ws.patch('Statements', id, kept);
  }
  engines.forgetSchema();
}
function growWorld(into) {
  const target = growTarget(into);
  const { file, brought } = growthInto(target);
  if (bringsNothing(brought)) throw new Error(fill(explainer.text('grow-nothing'), { world: target.label }));
  layGrown(file, `Growing into ${target.label}`);
  return { into: brought.into, ...growthCounts(brought), switchedOn: brought.rules };
}

// The terms the world's views can draw (owner, 2026-12-31: "we need to keep track of which ones are supported for each visualizer ... an add more - and have
// it show those extra items to 'turn them on' and basically define them in the ontology"). Which terms a view draws is the catalog's say (its widgets'
// requiresTerm and supportsTerm); what a term is, is said where the platform ships it (lib/terms.mjs). Each term says how it stands in THIS world:
//   in          the world has it, switched on
//   off         the world has it (its type's taxonomy does, or a file brought it) and it is switched out
//   absent      the world has no such term, and the platform ships a definition of it: { op: 'bring', terms: [id] } takes it in
//   undefined   nothing the platform ships defines it (a term of before, which a saved world may still hold)
// `about` is the rulebook's own description of it (ViewTerms: every term a view draws has a row there, its name and what it is in plain words), and
// `workedOut` says that nobody states it. `brings` is what comes with it that the world lacks or has switched out (a kind of fact's classes, what a definition reads).
// Whether a kind of fact a view draws from another comes into the world with that other (terms.mjs definitionOf, `comes`): one the world does not have, whose every part the world
// takes as it is. A part that is there and kept out is somebody's say, and a part whose name a thing of the world has cannot come: the fact is stated without it.
const comesInto = (sources, visualizer) => (id) => {
  if (ws.get('Properties', id)) return false;
  const said = definitionOf(id, sources, visualizer);
  const classFits = (c) => { const t = ws.get('Things', c); return !t || (t.Kind === 'class' && t.IsOutOfOntology !== true); };
  return !!said && said.parts.properties.every((p) => ws.get('Properties', p.id)?.IsOutOfOntology !== true) && said.parts.classes.every((c) => classFits(c.id)) && said.parts.definitions.every((d) => classFits(d.ClassDefinitionId));
};
async function termsNow({ page = null, view = null } = {}) {
  const { views } = await worldViews(), sources = termSources(builtIns());
  const world = worldRow(), hidden = hiddenInRows(ws);
  const definition = (id) => ws.tables.ClassDefinitions ? ws.get('ClassDefinitions', id) : null;
  const standing = (id) => {
    const d = definition(id), p = ws.get('Properties', id), c = ws.get('Things', id);
    // (a class the world works out from a kind of fact it keeps out is not worked out)
    if (d) return { label: d.Label, kind: 'defined', on: !hidden.definitions.has(id) && (!d.SwitchField || world[d.SwitchField] !== false) && (!d.OnProperty || ws.get('Properties', d.OnProperty)?.IsOutOfOntology !== true) };
    if (p) return { label: p.Label, kind: p.PropertyKind === 'object' ? 'link' : 'value', on: p.IsOutOfOntology !== true && !hidden.properties.has(id) };
    if (c && c.Kind === 'class') return { label: c.Label, kind: 'class', on: c.IsOutOfOntology !== true && !hidden.classes.has(id) };
    return null;
  };
  // (a class the world works out on the way to something else, that no view draws, is in the world whether the pages show it or not: "has no home stated" starts hidden in every world)
  const drawn = new Set(views.filter((v) => !v.missing).flatMap((v) => termsOf(v).map((t) => t.id))), lacking = (id) => !(definition(id) && !drawn.has(id)) && standing(id)?.on !== true;
  const shown = views.filter((v) => !v.missing).map((v) => ({ id: v.id, label: v.label, page: v.page ?? null, terms: termsOf(v).map((t, _, all) => {
    const here = standing(t.id), said = definitionOf(t.id, sources, v.id, besideOf(t.id, all), comesInto(sources, v.id));
    const parts = said ? [...said.parts.definitions.map((d) => [d.ClassDefinitionId, d.Label]), ...said.parts.classes.map((c) => [c.id, c.label]), ...said.parts.properties.map((x) => [x.id, x.label])] : [];
    // (what a kind of fact is said of and what its other end is, in words, and the formula that works it out: the world's own where it has the term)
    const row = here ? ws.get('Properties', t.id) : null, parts1 = said?.parts.properties.find((x) => x.id === t.id);
    const named = (id) => (id ? ws.get('Things', id)?.Label ?? said?.parts.classes.find((c) => c.id === id)?.label ?? id : null);
    const of = named(row ? row.DomainClass : parts1?.domain), to = named(row ? row.RangeClass : parts1?.range), formula = (row ? row.ValueFormula : parts1?.formula) ?? null;
    return { ...t, label: here?.label ?? said?.label ?? ws.get('ViewTerms', t.id)?.Label ?? t.id, kind: here?.kind ?? said?.kind ?? null, about: ws.get('ViewTerms', t.id)?.Description ?? said?.about ?? null, from: said?.from ?? null, of, to, formula, workedOut: said?.workedOut ?? !!formula,
      state: here ? (here.on ? 'in' : 'off') : said ? 'absent' : 'undefined',
      brings: parts.filter(([id]) => id !== t.id && lacking(id)).map(([id, label]) => ({ id, label: label ?? id })) };
  }) }));
  // (the view a reader is in front of: the one named, or the one whose page asks, a card beside the Street; it is said only when it draws terms of its own)
  const path = page ? String(page).split('?')[0] : null;
  const here = shown.find((v) => v.id === view && v.terms.length) ?? shown.find((v) => path && v.page && String(v.page).split('?')[0] === path && v.terms.length);
  return { views: shown, here: here?.id ?? null };
}
// Terms taken into the world: each with everything it cannot do without. What the world has already (its type's taxonomy does, or its file brought it) is
// switched on where it is out; what it lacks is added to the world as its own, through the one way a world takes in terms (grow.mjs: a term the world says
// differently refuses the whole change, by name). The rules its terms read are switched on. One write: Undo takes all of it back.
async function bringTerms(ids) {
  if (!Array.isArray(ids) || !ids.length) throw new Error('Say which terms to bring: { op: \'bring\', terms: [<a term\'s id>] }');
  const { views } = await termsNow(), sources = termSources(builtIns());
  const parts = { classes: new Map(), properties: new Map(), axioms: new Map(), definitions: new Map() }, rules = new Set(), labels = [], from = new Set(), asked = new Set(ids.map(String)), definitions = [];
  for (const id of asked) {
    const view = views.find((v) => v.terms.some((t) => t.id === id));
    if (!view) throw new Error(`None of this world's views draws a term ${id} (they draw ${[...new Set(views.flatMap((v) => v.terms.map((t) => t.id)))].join(', ') || 'none'})`);
    const said = definitionOf(id, sources, view.id, besideOf(id, view.terms), comesInto(sources, view.id));
    if (!said) throw new Error(`Nothing the platform ships defines the term ${id}: it cannot be brought into a world`);
    labels.push(said.label); from.add(said.from); definitions.push(said);
    for (const c of said.parts.classes) if (!parts.classes.has(c.id)) parts.classes.set(c.id, c);
    for (const p of said.parts.properties) if (!parts.properties.has(p.id)) parts.properties.set(p.id, p);
    for (const a of said.parts.axioms) if (!parts.axioms.has(a.id)) parts.axioms.set(a.id, a);
    for (const d of said.parts.definitions) if (!parts.definitions.has(d.ClassDefinitionId)) parts.definitions.set(d.ClassDefinitionId, d);
    for (const r of said.rules) rules.add(r);
  }
  const hasDefinition = (id) => !!(ws.tables.ClassDefinitions && ws.get('ClassDefinitions', id));
  // What is said between the terms brought, and between them and the terms the views draw that the world has already (terms.mjs `between`).
  const there = new Set();
  for (const v of views) for (const t of v.terms) if (['in', 'off'].includes(t.state) && !asked.has(t.id) && !there.has(t.id)) {
    there.add(t.id);
    const said = definitionOf(t.id, sources, v.id, besideOf(t.id, v.terms), comesInto(sources, v.id));
    if (said) definitions.push(said);                     // (a term of before that nothing defines any more, which a saved world may hold, says nothing of another)
  }
  const inWorld = (id) => !!ws.get('Properties', id) || ws.get('Things', id)?.Kind === 'class' || hasDefinition(id);
  const { axioms: among, apart } = between(definitions, { after: (id) => inWorld(id) || parts.properties.has(id) || parts.classes.has(id) || parts.definitions.has(id), isNew: (id) => asked.has(id) || !inWorld(id) });
  for (const a of among) { if (!parts.axioms.has(a.id)) parts.axioms.set(a.id, a); rules.add(a.kind); }
  const lacking = {
    // (a class says it shares no member with another only where the other is in the world or comes with it: Pizza without its toppings says nothing of them)
    // (a thing of the world with a class's id, somebody's "House" in a world with no such class, is not that class: grow.mjs refuses it by name)
    classes: [...parts.classes.values()].filter((c) => ws.get('Things', c.id)?.Kind !== 'class').map((c) => { const { disjointWith: _, ...row } = c, here = apart(c.id).filter((id) => parts.classes.has(id) || ws.get('Things', id)?.Kind === 'class'); return here.length ? { ...row, disjointWith: here } : row; }),
    properties: [...parts.properties.values()].filter((p) => !ws.get('Properties', p.id)),
    axioms: [...parts.axioms.values()].filter((a) => !ws.get('PropertyAxioms', a.id)),
    definitions: [...parts.definitions.values()].filter((d) => !hasDefinition(d.ClassDefinitionId)),
  };
  // (a class worked out is shown by the pages when it was asked for or a view draws it; the ones on the way to something else are worked out and not shown)
  const showsClass = (id) => asked.has(id) || views.some((v) => v.terms.some((t) => t.id === id));
  const added = lacking.classes.length + lacking.properties.length + lacking.definitions.length;
  if (added + lacking.axioms.length) {
    const small = worldFile(ws);
    const switches = Object.fromEntries(lacking.definitions.filter((d) => d.SwitchField).map((d) => [d.SwitchField, showsClass(d.ClassDefinitionId)]));
    const big = { format: small.format, ...(small.type ? { type: small.type } : {}), id: 'terms', name: [...from].join(', '), ...lacking,
      uses: Object.fromEntries(lacking.properties.map((p) => [p.id, true])), rules: Object.fromEntries([...rules].map((r) => [r, true])), settings: switches };
    const { file } = grown(small, big, { single: oneValue });
    // (what the world can grow into is its own say still: it took in terms, not a bigger world)
    if (small.growsInto) file.growsInto = small.growsInto; else delete file.growsInto;
    file.settings = { ...file.settings, ...switches };
    layGrown(file, `Bringing ${labels.join(', ')}`);
  }
  // What the world had already and kept out is switched on.
  let switchedOn = 0;
  for (const c of parts.classes.values()) { const t = ws.get('Things', c.id); if (t?.IsOutOfOntology === true) { ws.patch('Things', t.ThingId, { IsOutOfOntology: false }); switchedOn++; } }
  for (const p of parts.properties.values()) { const r = ws.get('Properties', p.id); if (r?.IsOutOfOntology === true) { ws.patch('Properties', r.PropertyId, { IsOutOfOntology: false }); switchedOn++; } }
  const world = worldRow(), key = ws.table('Graphs').key;
  for (const d of parts.definitions.values()) { const r = ws.get('ClassDefinitions', d.ClassDefinitionId); if (r?.SwitchField && showsClass(d.ClassDefinitionId) && world[r.SwitchField] !== true) { ws.patch('Graphs', world[key], { [r.SwitchField]: true }); switchedOn++; } }
  for (const r of rules) { const row = ws.get('Rules', r); if (row && row.IsEnabled !== true) explainer.switchRule(row.RuleId, true); }
  return { terms: labels, from: [...from], added, switchedOn };
}

async function changeWorld(req, ops) {
  const engine = engineOf(req);
  if (!Array.isArray(ops) || !ops.length) throw new Error('Send the changes as a list of { op, ... }');
  // A world grows in a change of its own: the whole world is laid again, so nothing else is said in the same breath.
  if (ops.some((op) => op?.op === 'grow')) {
    if (ops.length !== 1) throw new Error('A world grows in a change of its own: send { op: \'grow\', into } alone');
    return { grown: growWorld(ops[0].into) };
  }
  // Terms are taken in by a change of their own too: the world may be laid again to hold them.
  if (ops.some((op) => op?.op === 'bring')) {
    if (ops.length !== 1) throw new Error('Terms are brought in a change of their own: send { op: \'bring\', terms } alone');
    const brought = await bringTerms(ops[0].terms);
    syncCandidates(ws, (await explainer.nextNumbers(engine)).candidate);
    return { brought };
  }
  const next = await explainer.nextNumbers(engine);
  const spaced = (id) => String(id).replace(/([a-z0-9])([A-Z])/g, '$1 $2');       // a portrait's id as a name (BremenHigh: Bremen High)
  const unwornPortrait = (typed) => {
    const k = typed.toLowerCase(), worn = new Set(ws.rows('Things').map((t) => t.Portrait).filter(Boolean));
    return ws.rows('Portraits').find((r) => !worn.has(r.PortraitId) && (spaced(r.PortraitId).toLowerCase() === k || String(r.DisplayName || '').toLowerCase() === k));
  };
  const individual = (id) => { const t = ws.need('Things', String(id)); if (t.Kind !== 'individual') throw new Error(`${id} is a ${t.Kind}, not somebody or something in the world`); return t.ThingId; };
  // (who can wear a picture: an individual, or a class of the world's own. A class of the platform's is the build's row at every opening, its picture with it)
  const pictured = (id) => {
    const t = ws.need('Things', String(id));
    if (t.Kind !== 'class') return individual(id);
    if (t.IsCarried !== true) throw new Error(`${t.Label} is one of the platform's own classes: it is the same in every world, its picture too`);
    return t.ThingId;
  };
  const factOf = (op) => {
    const prop = ofFact.kindSaid(op.property), literal = prop.PropertyKind === 'datatype';
    if (literal && op.value == null) throw new Error(`${prop.Label} is said of a value: send value`);
    const value = literal ? String(op.value).trim() : null;
    if (literal && value === '') throw new Error(`${prop.Label} needs a value`);
    if (literal && prop.Datatype === 'xsd:integer' && !/^-?\d+$/.test(value)) throw new Error(`${prop.Label} is a whole number, and "${value}" is not one`);
    // The other end may be said by a name a reader typed (objectNamed): somebody in the world by that name, or else a newcomer, made as her Add fact
    // form makes one (with the portrait that answers to the name), whose candidate rows follow at once.
    // A name that is a portrait nobody wears, whatever its case, is that individual wearing it (owner, 2026-12-13: "the dropdown when setting an
    // object should assume that it is an individual if it matches one of the named portraits in the rulebook").
    const named = (label) => {
      const text = String(label ?? '').trim();
      if (!text) throw new Error(`${prop.Label} needs somebody or something to be said of`);
      const portrait = ws.rows('Things').some((t) => t.Label === text) ? null : unwornPortrait(text);
      const { thing, created } = explainer.thingNamed(portrait ? spaced(portrait.PortraitId) : text);
      if (created) { next.candidate = syncCandidates(ws, next.candidate).nextSortOrder; if (portrait) ws.patch('Things', thing.ThingId, { Portrait: portrait.PortraitId }); }
      return thing.ThingId;
    };
    if (!literal && op.object == null && op.objectNamed == null) throw new Error(`${prop.Label} is said of somebody or something in the world: send object`);
    // (the object of is a is a class: one there is, by its id, or by its name when a reader typed it; a name the world has no class by is made one. Owner,
    // 2027-01-01, of the refusal this was until then: "This should make it a class." say-what-somebody-is.test.mjs)
    const isClass = prop.PropertyKind === 'type';
    const typed = () => {
      const there = explainer.classSaid(op.objectNamed);
      if (there) return there.ThingId;
      const made = explainer.classOfName(op.objectNamed, op.subject == null ? null : String(op.subject));
      next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
      return made.ThingId;
    };
    // (the subject may be said by its name too, subjectNamed: somebody in the world by that name, an earlier op of the same change included, as
    // when the Fair's drop makes a turn and says whose it is and on which ride in one change; never a newcomer)
    const subjectNamed = () => { const t = ws.rows('Things').find((x) => x.Label === String(op.subjectNamed ?? '').trim()); if (!t) throw new Error(`Nobody in the world is named "${op.subjectNamed}"`); return individual(t.ThingId); };
    const subject = op.subject == null && op.subjectNamed != null ? subjectNamed() : individual(op.subject), object = literal ? null : (op.object != null ? ws.need('Things', String(op.object)).ThingId : (isClass ? typed() : named(op.objectNamed)));
    if (!literal && object === subject) throw new Error(`${prop.Label} is said of two different individuals`);
    return { prop, subject, object, value };
  };
  // (a list that grows while it is read: somebody who joins may bring what is said of them, right after they come)
  const todo = [...ops], kinds = new Set();
  for (const [at, op] of todo.entries()) {
    if (op.op === 'state') { const f = factOf(op); explainer.stateFact(next, f.subject, f.prop, f.object, f.value); }
    else if (op.op === 'unstate') {
      // A value is named as a page READ it from an engine, which spells it its own way (a time "2026-12-20T14:59:20+00:00" for one stated as
      // "2026-12-20 14:59:20+00:00"): the stated fact it means is the one whose value is the same value (sameValue). One nobody stated is refused.
      const f = factOf(op), id = `${f.subject}|${f.prop.PropertyId}|${f.object ?? f.value}`;
      const row = ws.get('Statements', id)?.IsStated ? ws.get('Statements', id)
        : f.object == null ? ws.rows('Statements').find((r) => r.IsStated && r.Subject === f.subject && r.Property === f.prop.PropertyId && r.ObjectThing == null && sameValue(r.ObjectValue, f.value, f.prop.Datatype)) : null;
      if (!row) throw new Error(`"${ws.get('Things', f.subject)?.Label ?? f.subject} ${f.prop.Label} ${f.object != null ? ws.get('Things', f.object)?.Label ?? f.object : f.value}" is not stated: there is nothing to take back`);
      ws.patch('Statements', row.StatementId, { IsStated: false });
    } else if (op.op === 'close') {
      // A closure, stated or taken back (Things.ClosedProperties): "these are all of this pizza's toppings". It is a statement about one individual and
      // one kind of link, and what lets an open world conclude "only" and "none" of it (a definition's AllValuesFrom; an open-world NotIn). Nothing here
      // decides what follows: the tables read the row.
      const who = individual(op.subject ?? (() => { throw new Error("A closure is said of somebody or something in the world: send subject"); })());
      const kind = ws.need('Properties', String(op.property));
      if (kind.PropertyKind !== 'object') throw new Error(`${kind.Label} holds values: a closure says the links stated are all there are, so it is said of a kind of link`);
      if (!ws.table('Things').byName.ClosedProperties) throw new Error("This build's Things has no ClosedProperties to hold a closure");
      const had = closedProperties(ws.need('Things', who)), has = op.on === false ? had.filter((p) => p !== kind.PropertyId) : [...new Set([...had, kind.PropertyId])];
      ws.patch('Things', who, { ClosedProperties: has.length ? has.join(', ') : null });
    } else if (op.op === 'view') await changeViews(op);
    else if (op.op === 'rule') explainer.switchRule(ws.need('Rules', String(op.rule)).RuleId, op.on === true);
    else if (op.op === 'property') ws.patch('Properties', ws.need('Properties', String(op.property)).PropertyId, { IsOutOfOntology: op.on !== true });
    // What the world includes (owner, 2026-12-20: a world that is no school has no School and no Student): a class or a kind of fact, in or out of
    // its ontology. A class that is out has nobody in it, stated or concluded, and its facts are kept (the tables' <Class>ClassIsIn).
    else if (op.op === 'uses') {
      if ((op.class == null) === (op.property == null)) throw new Error('Say what the world includes or leaves out: { op: \'uses\', class, on } or { op: \'uses\', property, on }');
      if (op.property != null) ws.patch('Properties', ws.need('Properties', String(op.property)).PropertyId, { IsOutOfOntology: op.on !== true });
      else {
        const cls = explainer.classSaid(op.class);
        if (!cls) throw new Error(`"${op.class}" is not a class of this world: the classes are ${ws.rows('Things').filter((t) => t.Kind === 'class').map((t) => t.Label).join(', ')}`);
        ws.patch('Things', cls.ThingId, { IsOutOfOntology: op.on !== true });
      }
    }
    else if (op.op === 'set') {
      const may = settable(), world = worldRow(), fields = ws.table('Graphs');
      for (const [name, value] of Object.entries(op.values || {})) {
        if (!may.has(name) || !fields.byName[name]) throw new Error(`${name} is not a setting of the world a page may change`);
      }
      ws.patch('Graphs', world[fields.key], op.values);
    } else if (op.op === 'join') {
      // Somebody or something new in the world, by the name a reader gives (the stored rulebook's own way: thingNamed, as her Add fact form
      // makes one), with a portrait when one is named; a name that is in the world already is that individual.
      // A portrait of another world (portraitFrom: '<world>/<portrait>', the + after the portraits: otherWorldsPortraits) is brought into this one first.
      if (op.portraitFrom != null) Object.assign(op, bringPortrait(String(op.portraitFrom), op.label));
      // Or a picture of the platform's library (picture: '<PictureId>', GET /api/pictures), which becomes a portrait of this world (wearPicture).
      if (op.picture != null) op.portrait = wearPicture(String(op.picture));
      const label = String(op.label ?? '').trim();
      if (!label) throw new Error('Somebody new in the world needs a name');
      const { thing, created } = explainer.thingNamed(label);
      if (thing.Kind !== 'individual') throw new Error(`${label} is a ${thing.Kind} of the rulebook; an individual cannot take its name`);
      if (created) next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
      if (op.portrait != null) {
        const portrait = ws.need('Portraits', String(op.portrait));
        ws.patch('Things', thing.ThingId, { Portrait: portrait.PortraitId });
        // (somebody this world was made without comes back as who they are in the built-in world: lib/left-behind.mjs)
        const left = created ? leftBehind(portrait.Page) : null, from = left && builtIns().find((t) => t.id === left.world);
        if (from && thing.ThingId === left.id) {
          const back = comesWith(from.read(), left.id, (id) => ws.get('Things', id)?.Kind === 'individual'), isNamedLater = todo.slice(at + 1).some((o) => o.subjectNamed === label || o.objectNamed === label);
          if (back.label && !isNamedLater && !ws.rows('Things').some((t) => t.Label === back.label)) ws.patch('Things', thing.ThingId, { Label: back.label });
          const says = ([subject, property, object]) => {
            const kind = ws.get('Properties', property);
            if (!kind || kind.ValueFormula) return [];
            if (subject !== left.id && kind.HasOneCurrentValue === true && ws.rows('Statements').some((r) => r.IsStated && r.Subject === subject && r.Property === property)) return [];
            return [{ op: 'state', subject, property, ...(kind.PropertyKind === 'datatype' ? { value: object } : { object }) }];
          };
          todo.splice(at + 1, 0, ...back.facts.flatMap(says), ...back.parts.filter((id) => ws.get('Portraits', id)).map((id) => ({ op: 'join', label: spaced(id), portrait: id })));
        }
      }
    } else if (op.op === 'class') {
      // A class the world did not have (explainer.classNamed: a row like the ones a world file brings, optionally a kind of another class);
      // somebody is then stated to be one like any other class.
      // A class there is already is changed (what it is a kind of, its name in words: explainer.changeClass), when the change says which.
      const there = explainer.classSaid(op.class ?? op.label);
      // (and the classes it is never together with, disjointWith: the rule that reads it is switched on with it)
      if (there && (op.subClassOf !== undefined || op.newLabel !== undefined || op.disjointWith !== undefined)) explainer.changeClass(there.ThingId, { subClassOf: op.subClassOf, label: op.newLabel, disjointWith: op.disjointWith });
      else if (op.class != null && !there) throw new Error(`"${op.class}" is not a class of this world`);
      else {
        const made = explainer.classNamed(op.label, { subClassOf: op.subClassOf });
        if (op.disjointWith !== undefined) explainer.changeClass(made.ThingId, { disjointWith: op.disjointWith });
      }
      next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
    } else if (op.op === 'add' || op.op === 'change' || op.op === 'remove') {
      // The rails (owner, 2026-12-19: "Why can't we open up the rails, and basically train that bot to update anything about the ontology. Nothing
      // should break, right?"): a row of one of the ontology's own tables (__meta__ ontology-tables: the classes, the kinds of fact, how they relate,
      // the classes the world works out, the rules) added, changed or removed the way the ontology form does it. What keeps it from breaking is
      // whoever calls this computing the world in the same write (the route below, and each tool of the conversation): a change the world cannot be
      // computed with is refused in words and undone. A definition or an axiom written here is the world's own (IsCarried): it goes with the world.
      const table = railOf(op.table), t = ws.table(table), key = op.key == null ? null : String(op.key);
      const platforms = (row) => table === 'Things' && row && row.Kind === 'class' && row.IsCarried !== true;
      const mine = OWN_WHEN_WRITTEN.has(table) ? { IsCarried: true } : {};
      if (op.op !== 'add' && key === null) throw new Error(`Say which row of ${table}: its ${t.key}`);
      if (op.op !== 'add' && platforms(ws.need(table, key))) throw new Error(`${ws.get(table, key).Label} is one of the platform's own classes: it is the same in every world, and a world does not change or remove it`);
      if (op.op === 'add') {
        const values = { ...(op.values ?? {}), ...mine };
        if (t.stored.includes('SortOrder') && values.SortOrder == null) values.SortOrder = Math.max(0, ...ws.rows(table).map((r) => Number(r.SortOrder) || 0)) + 1;
        await rowAdd(engine, table, values, next);
      } else if (op.op === 'change') await rowChange(engine, table, key, { ...(op.values ?? {}), ...mine }, next);
      else if (table === 'Things') { if (ws.need(table, key).Kind === 'class') explainer.removeClass(key); else explainer.removeThings([key]); }
      else if (table === 'Statements') ws.patch(table, key, { IsStated: false });            // (a fact is taken back, its candidate row stays)
      else if (table === 'Properties') {
        // A kind of fact goes with the facts stated with it (owner, 2026-12-19: "removing a property and its statements"), and the rows that name it.
        for (const row of ws.rows('Statements').filter((r) => r.Property === key && r.IsStated)) ws.patch('Statements', row.StatementId, { IsStated: false });
        ws.remove(table, key);
        dropOrphans(ws, ['PropertyAxioms', 'VocabularyLinks', 'ScenarioPicks'].filter((n) => ws.tables[n]));
        // (and the closures said of it: a kind of fact that is gone is closed of nobody)
        for (const t of ws.rows('Things')) { const had = closedProperties(t); if (had.includes(key)) ws.patch('Things', t.ThingId, { ClosedProperties: had.filter((p) => p !== key).join(', ') || null }); }
      }
      else ws.remove(table, key);
      const synced = syncCandidates(ws, next.candidate);
      next.candidate = synced.nextSortOrder;
      if (synced.lostStated?.length) throw new Error(`That would leave ${synced.lostStated.length} stated fact(s) with nothing to stand on (${synced.lostStated.slice(0, 4).join(', ')}): take them back first`);
    } else if (op.op === 'rename') {
      const label = String(op.label ?? '').trim();
      if (op.world === true) {
        const world = worldRow();
        if (!label) throw new Error(fill(explainer.text('bar-world-name-blank'), { name: world.Label }));
        ws.patch('Graphs', world[ws.table('Graphs').key], { Label: label });
      } else {
        if (!label) throw new Error('A name cannot be blank');
        ws.patch('Things', individual(op.id), { Label: label });
      }
    } else if (op.op === 'portrait') {
      // The picture somebody wears: one of the rulebook's portraits, one of the platform's library (picture: '<PictureId>'), or none.
      const worn = op.picture != null ? wearPicture(String(op.picture)) : op.portrait;
      ws.patch('Things', pictured(op.id), { Portrait: worn == null || worn === '' ? null : ws.need('Portraits', String(worn)).PortraitId });
    } else if (op.op === 'picture') {
      // A picture by its address: the portrait of this individual's (or class's) own (<id>-picture), made or changed, and worn.
      const id = pictured(op.id), image = String(op.image ?? '').trim(), key = `${id}-picture`;
      if (!/^https?:\/\/\S+$/i.test(image)) throw new Error('A picture is the address of an image (https://...)');
      if (ws.get('Portraits', key)) ws.patch('Portraits', key, { Image: image });
      else ws.insert('Portraits', { PortraitId: key, DisplayName: ws.need('Things', id).Label, Page: null, Image: image, SortOrder: Math.max(0, ...ws.rows('Portraits').map((r) => Number(r.SortOrder) || 0)) + 1 });
      ws.patch('Things', id, { Portrait: key });
    } else if (op.op === 'clock') {
      // The world's clock (Graphs ClockInstant, ClockSetAt, ClockIsRunning, ClockSpeed): its time now is what the engine computed it to be
      // (the tables' WorldNow, at the instant `at` of that look), so stopping it, running it or changing its speed keeps the time where it
      // is, from that same instant on. `at` sets it to another time of the world's (winding it back puts riders back on their rides).
      // Nothing here works the world's now out: it is WorldNow's formula, computed by every engine alike.
      const clock = (await tablesEngine.facts(engine, engineIdOf(req))).clock;
      if (!clock) throw new Error("This world has no clock: its world row (Graphs) has no ClockInstant, ClockSetAt, ClockIsRunning and ClockSpeed");
      const values = { ClockInstant: clock.now ?? clock.instant, ClockSetAt: clock.at ?? new Date(Math.floor(Date.now() / 1000) * 1000).toISOString() };
      if (op.at != null) {
        const at = new Date(String(op.at));
        if (Number.isNaN(at.getTime())) throw new Error(`${JSON.stringify(op.at)} is no time to set the clock to (an ISO-8601 instant, such as 2026-12-20T15:30:00Z)`);
        values.ClockInstant = new Date(Math.floor(at.getTime() / 1000) * 1000).toISOString();
      }
      if (op.by != null) {
        const by = Number(op.by);
        if (!Number.isFinite(by)) throw new Error(`The clock is wound on or back by a number of seconds, not ${JSON.stringify(op.by)}`);
        values.ClockInstant = new Date(Date.parse(values.ClockInstant) + Math.round(by) * 1000).toISOString();
      }
      if (op.running != null) values.ClockIsRunning = op.running === true;
      if (op.speed != null) {
        const speed = Number(op.speed);
        if (!Number.isFinite(speed) || speed === 0 || Math.abs(speed) > 19200) throw new Error(`The clock's speed is a number up to 19200 either way (1: as fast as outside; 10: ten times as fast; -10: ten times as fast, backwards; stopping it is running: false), not ${JSON.stringify(op.speed)}`);
        values.ClockSpeed = speed;
      }
      ws.patch('Graphs', worldRow()[ws.table('Graphs').key], values);
    } else if (op.op === 'derive') {
      // A value worked out by a formula (Properties.ValueFormula), made, or (with property) its formula or its words changed: lib/kinds.mjs.
      // The formula names the ontology's values and links ({{heightCm}}, {{isRiding.rideSeconds}}, SUM/MIN/MAX/COUNT, NOW()); the platform writes
      // it as the tables' formulas, and a formula it cannot compute is refused in words with the whole change (the write computes the world).
      kinds.add(ofFact.derive(op));
      next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
    } else if (op.op === 'kind') {
      // A kind of fact made or changed, said as what it is: its words, the classes it runs between, one or many, both ways, carrying on, what it holds.
      kinds.add(ofFact.changeKind(op));
      next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
    } else if (op.op === 'axiom') {
      // How two kinds of fact relate: an inverse, a kind of, a chain, never together.
      ofFact.sayAxiom(op);
      next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
    } else if (op.op === 'home') {
      // A new home of the world for somebody (the street's empty lot): a House whose number is the world's next (Graphs.NextHouseNumber, worked out by
      // the engine from the houses' numbers: 101 when none is higher), on the street the page names, and the person's has home. One a change: the next
      // number is the world's answer to the rows as they were before it. It wears the picture of the widget that draws homes, as the built-in worlds' homes do.
      if (ops.filter((o) => o.op === 'home').length > 1) throw new Error('One new home a change: the next one takes the number the world works out after this one');
      const lacks = ['House', 'houseNumber', 'onStreet', 'hasHome'].filter((id) => !(ws.get('Properties', id) || ws.get('Things', id)?.Kind === 'class'));
      if (lacks.length) throw new Error(`A new home is said with what this world does not have yet: ${lacks.map((id) => ws.get('ViewTerms', id)?.Label ?? id).join(', ')}. Take that in first, from the list under a view that draws homes`);
      const who = individual(op.of), street = String(op.street ?? '').trim();
      if (!street) throw new Error('A new home is on a street: send street');
      const [g] = await engine.read('Graphs', ['NextHouseNumber']);
      const number = Number(g?.NextHouseNumber);
      if (!Number.isInteger(number)) throw new Error('The world worked out no next house number (Graphs.NextHouseNumber)');
      const { thing, created } = explainer.thingNamed(`${number} ${street}`, 'Home');
      if (!created) throw new Error(`There is something called ${number} ${street} in the world already`);
      next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
      const prop = (id) => ws.need('Properties', id), type = ws.rows('Properties').find((p) => p.PropertyKind === 'type');
      explainer.stateFact(next, thing.ThingId, type, 'House', null);
      explainer.stateFact(next, thing.ThingId, prop('houseNumber'), null, String(number));
      explainer.stateFact(next, thing.ThingId, prop('onStreet'), null, street);
      explainer.stateFact(next, who, prop('hasHome'), thing.ThingId, null);
      ws.patch('Things', thing.ThingId, { Portrait: await wearWidgetPicture('Dwelling') });
    } else if (op.op === 'leave') {
      // Whoever leaves takes the rows that name them (explainer.removeThings), and the candidate rows follow the cast.
      explainer.removeThings([individual(op.id)]);
      next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
    } else throw new Error(unknownChange(op.op, `state, unstate, close, rule, property, set, clock, kind, axiom, derive, grow, bring, join, class, rename, portrait, picture, home, leave, or add, change, remove (a row of one of the ontology's tables)`, changedSince(SERVER_CODE, STARTED)));
  }
  // The candidate rows follow what is stated now (candidates.mjs: none for a fact a stated fact rules out, a house as somebody's parent; they come back when
  // that fact is taken back).
  next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
  await picturesUsed(ops);        // (the app's list of the pictures used last: routes/views.mjs)
  return kinds.size ? { kinds: [...kinds] } : {};
}

export function mount(app) {
app.get('/api/tables/facts', route(async (req) => { await takeFiles(engineOf(req)); return tablesEngine.facts(engineOf(req), engineIdOf(req)); }));
// The world's closed-world checks as SHACL, written by the platform from the tables as they are now (the OWL stop shows them beside the ontology's Turtle).
app.get('/api/tables/shapes.ttl', async (req, res) => {
  try { res.type('text/turtle').attachment('world.shapes.ttl').send(await tables.shapes(await tablesEngine.written(engineOf(req)))); } catch (e) { console.error(e.message); res.status(500).type('text/plain').send(e.message); }
});
app.get('/api/tables/rows', route(async (req) => { await takeFiles(engineOf(req)); return tablesEngine.rows(engineOf(req), engineIdOf(req)); }));
// The tables as a page lists them (the Postgres stop): each with its fields and every value, and the property a class is said with.
app.get('/api/tables/view', route(async (req) => {
  await takeFiles(engineOf(req));
  const view = await tablesEngine.view(engineOf(req), engineIdOf(req));
  const label = ws.rows('Engines').find((e) => e.EngineId === view.by)?.Label ?? view.by;
  return { ...view, computedBy: label, engine: view.by, classProperty: ws.rows('Properties').find((r) => r.PropertyKind === 'type')?.PropertyId ?? null, texts: worldTexts() };
}));
app.post('/api/tables/conformance', route((req) => tablesEngine.compare(engineOf(req))));

app.get('/api/world', route(async (req) => { await takeFiles(engineOf(req)); return worldNow(req); }));
// The world's clock alone (what the clock on every page's band reads every few seconds): the engine's WorldNow at the instant `at`, and the clock's fields.
app.get('/api/world/clock', route(async (req) => (await takeFiles(engineOf(req)), { clock: (await tablesEngine.facts(engineOf(req), engineIdOf(req))).clock })));
// (what the change itself has to say comes back beside the world: a growth says what it brought)
app.post('/api/world/edit', route((req) => write(async () => { const said = await changeWorld(req, req.body?.ops); return { ...said, view: await worldNow(req) }; })));
// The worlds this one can grow into, with what each would bring (the gear's foot).
app.get('/api/world/grows', route(async () => ({ worlds: growsNow() })));
// The terms each of the world's views can draw, and how each stands in this world (the gear's "more this world's views can draw", a card's +). `page`: the
// address of the page that asks, or `view`: the view a reader is in front of, so the answer says which one that is (`here`).
app.get('/api/world/terms', route(async (req) => termsNow({ page: req.query.page ?? null, view: req.query.view ?? null })));
}

export { changeWorld, railOf, termsNow };
