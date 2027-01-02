// The terms a visualizer can draw, and where each is defined (owner, 2026-12-31: "A world template has specific predicates ... we need to keep track of
// which ones are supported for each visualizer ... on the street, the jugglers, and schools, and empty buildings and big schools - these are all things
// that the visualizer supports. There should be a formal way to add those ... have it show those extra items to 'turn them on' and basically define
// them in the ontology").
//
// WHICH terms a visualizer draws is the catalog's say: each widget it implements states the terms it requires and supports (catalog.mjs widgetBindings).
// WHAT a term is (a class, a kind of fact, a class the world works out, with its domain, its range, its formula, its axioms) is said where the platform
// ships it: in the taxonomy of a type of world (worlds/types/) or in a built-in world's own file (worlds/). This module finds a term's definition there
// and cuts out of it the term with everything it cannot do without, as the part of a world file it is, so that a world of any type can take it in
// (routes/world.mjs: { op: 'bring', terms }, laid by the one way a world takes in terms, grow.mjs).
//
// Nothing here is a second definition of any term, and nothing is kept between two askings: the files are read each time.
import { taxonomyOf, typesWithATaxonomy } from './taxonomy.mjs';
import { classOfRow, propertyOfRow, axiomOfRow, axiomId, definitionOfRow } from './worldfile.mjs';
import { close } from './world-kinds.mjs';
import { CATALOG_TYPE } from './catalog.mjs';

// The terms a visualizer of the catalog draws (one of catalog.mjs `visualizers`): each once, { id, iri, required, widgets }, in the order its widgets state them.
// `required` is true when one widget at least cannot draw without it.
export function termsOf(visualizer) {
  const terms = new Map();
  for (const [widget, b] of Object.entries(visualizer.widgets ?? {})) {
    for (const [ids, required] of [[b.requires, true], [b.supports, false]]) for (const id of ids) {
      if (!terms.has(id)) terms.set(id, { id, iri: b.iris[id], required: false, widgets: [] });
      const t = terms.get(id);
      if (t.iri !== b.iris[id]) throw new Error(`The catalog names two terms ${id} for the visualizer ${visualizer.id}: ${t.iri} and ${b.iris[id]}`);
      t.required = t.required || required;
      if (!t.widgets.includes(widget)) t.widgets.push(widget);
    }
  }
  return [...terms.values()];
}

// What is drawn beside a term: the other terms of the widgets that draw it (`terms`: the visualizer's, termsOf). A value the world works out from a fact somebody
// states is how its widget shows that fact: the Fair's sign at a ride says the limit worked out from the ride's height boards, so a board with no limit worked out
// was a sign with no number ("max null cm": owner, 2027-01-01, "Why is the height board not showing 110?"). definitionOf brings such a value with the fact.
export const besideOf = (id, terms) => {
  const mine = terms.find((t) => t.id === id)?.widgets ?? [];
  return terms.filter((t) => t.id !== id && t.widgets.some((w) => mine.includes(w))).map((t) => t.id);
};

// A type's taxonomy as the part of a world file it is.
function taxonomyParts(type) {
  const t = taxonomyOf(type), from = `the ${type} taxonomy`;
  return { from,
    classes: t.Things.map(classOfRow), properties: t.Properties.filter((p) => p.PropertyKind !== 'type').map(propertyOfRow), axioms: t.PropertyAxioms.map(axiomOfRow),
    definitions: t.ClassDefinitions.map((d) => definitionOfRow(d, Object.keys(d).filter((k) => k !== 'Name'))) };
}

// Where terms are defined: every built-in world that is written down (with the taxonomy of its type under it, since its own terms are said over those),
// then every type's taxonomy by itself. Each is { label, views, classes, properties, definitions (Map id -> { row, from }), axioms ([{ row, from }]) }.
export function termSources(builtIns) {
  const source = (label, views, parts) => {
    const s = { label, views, classes: new Map(), properties: new Map(), definitions: new Map(), axioms: [] };
    for (const p of parts) {
      for (const c of p.classes ?? []) s.classes.set(c.id, { row: c, from: p.from });
      for (const x of p.properties ?? []) s.properties.set(x.id, { row: x, from: p.from });
      for (const d of p.definitions ?? []) s.definitions.set(d.ClassDefinitionId, { row: d, from: p.from });       // (a world's own wording of one of its type's wins: it is said last)
      for (const a of p.axioms ?? []) s.axioms.push({ row: { ...a, id: a.id ?? axiomId(a) }, from: p.from });       // (a file may leave an axiom's id out: it is what the axiom says)
    }
    return s;
  };
  const worlds = builtIns.filter((t) => !t.isRandom && t.worldType !== CATALOG_TYPE).map((t) => {
    const file = t.read();
    return source(t.label, file.views ?? [], [taxonomyParts(file.type ?? 'Town'), { from: t.label, classes: file.classes, properties: file.properties, axioms: file.axioms, definitions: file.definitions }]);
  });
  return [...worlds, ...typesWithATaxonomy().map((type) => { const parts = taxonomyParts(type); return source(parts.from, [], [parts]); })];
}

const KINDS = [['definitions', 'defined'], ['classes', 'class'], ['properties', null]];
const kindIn = (source, id) => {
  for (const [part, kind] of KINDS) if (source[part].has(id)) return kind ?? (source.properties.get(id).row.kind === 'link' ? 'link' : 'value');
  return null;
};

// The definition of a term for a visualizer: the first source that says it, looked for in the built-in worlds that are shown in that visualizer (the worlds
// it was made with), then in the taxonomies, then in every other built-in world. null: nothing the platform ships defines it.
// Returns { id, kind: class | link | value | defined, label, about, from, parts: { classes, properties, axioms, definitions }, rules: [RuleId] }: `parts` is
// the term and all it cannot do without (world-kinds.mjs `close`: a kind of fact's domain and range, the other end of its inverse, a chain's parts, what a
// formula reads, a class's broader classes, what a definition reads), each as a world file says it, in the order the source has them. `beside`: the terms drawn
// beside it (besideOf): of a fact somebody states, the values among them whose formula reads it come with it, and all they need; and of a kind of fact, the
// broader kinds among them, with the kinds between (the School view draws who is in a house from livesAt, and a home somebody has is read there through the
// house they keep); and, of a link, the kinds among them that a chain works out beginning with it, or with its other end, and that are a narrower kind of another among them
// (the School view draws who is in a house from livesAt: a spouse is there by "lives at their spouse's home", a child by "lives at a parent's home"), while `comes(kind)` says
// the world can take that kind in. `said`: every axiom of the source that names a kind of fact of the cut, for what is said BETWEEN terms (between, below).
export function definitionOf(id, sources, visualizerId = null, beside = [], comes = () => true) {
  const shown = sources.filter((s) => visualizerId && s.views.includes(visualizerId)), bare = sources.filter((s) => !s.views.length && !shown.includes(s));
  const source = [...shown, ...bare, ...sources.filter((s) => !shown.includes(s) && !bare.includes(s))].find((s) => kindIn(s, id));
  if (!source) return null;
  const kind = kindIn(source, id);
  const model = {
    properties: [...source.properties.values()].map(({ row: p }) => ({ id: p.id, kind: p.kind === 'link' ? 'object' : 'datatype', domain: p.domain ?? null, range: p.range ?? null, formula: p.formula ?? null, platform: false })),
    // (a class the source works out is a class to whatever names it: a chain goes through one, a definition is all of one)
    classes: [...[...source.classes.values()].map(({ row: c }) => ({ id: c.id, subClassOf: c.subClassOf ?? null, platform: false })), ...[...source.definitions.keys()].filter((d) => !source.classes.has(d)).map((d) => ({ id: d, subClassOf: null, platform: false }))],
    axioms: source.axioms.map(({ row: a }) => ({ kind: a.kind, property: a.property, first: a.first, second: a.second ?? null, through: a.through ?? null, from: a.from ?? null })),
    definitions: [],
  };
  const reads = (formula) => (String(formula ?? '').match(/[A-Za-z][A-Za-z0-9]*/g) ?? []).includes(id);
  const shownBy = (kind === 'link' || kind === 'value') && !source.properties.get(id).row.formula ? beside.filter((b) => reads(source.properties.get(b)?.row.formula)) : [];
  // (the kinds on the way up from it to a broader kind drawn beside it: a broader kind no widget of its own draws is not needed)
  const readAs = new Set();
  const up = (p, path) => { for (const { row: a } of source.axioms) if (a.kind === 'subproperty' && a.property === p && a.first !== id && !path.includes(a.first)) {
    const way = [...path, a.first];
    if (beside.includes(a.first)) for (const q of way) readAs.add(q);
    up(a.first, way);
  } };
  if (kind === 'link' || kind === 'value') up(id, []);
  // (begins with it: what the chain concludes is then said of the one the fact is about. One it only ends with, a home that a spouse may live in too, draws nobody new. And a
  // kind of a broader one drawn beside it: a further way for that one to hold, as a spouse's home is one for "lives at". A conclusion of its own, a picture more, is asked for by name.)
  const ends = new Set([id, ...source.axioms.filter(({ row: a }) => a.kind === 'inverse' && (a.property === id || a.first === id)).flatMap(({ row: a }) => [a.property, a.first])]);
  const broaderBeside = (b) => source.axioms.some(({ row: a }) => a.kind === 'subproperty' && a.property === b && beside.includes(a.first));
  const drawnFrom = kind !== 'link' ? [] : beside.filter((b) => b !== id && source.axioms.some(({ row: a }) => a.kind === 'chain' && a.property === b && ends.has(a.first)) && broaderBeside(b) && comes(b));
  for (const b of drawnFrom) up(b, []);
  const within = { properties: new Set(kind === 'link' || kind === 'value' ? [id, ...shownBy, ...drawnFrom, ...readAs] : []), classes: new Set(kind === 'class' || kind === 'defined' ? [id] : []) };
  const defined = new Set();
  for (let grew = true; grew;) {
    grew = false;
    for (const c of within.classes) if (source.definitions.has(c) && !defined.has(c)) { defined.add(c); grew = true; }
    model.definitions = [...defined].map((d) => { const r = source.definitions.get(d).row; return { id: d, onProperty: r.OnProperty, intersectionOf: r.IntersectionOf, unionOf: r.UnionOf, notIn: r.NotIn, onClass: r.OnClass, someValuesFrom: r.SomeValuesFrom, allValuesFrom: r.AllValuesFrom, own: true }; });
    const before = within.properties.size + within.classes.size;
    close(model, within);
    grew = grew || within.properties.size + within.classes.size !== before;
  }
  const held = (x) => x == null || within.properties.has(x), heldClass = (x) => x == null || within.classes.has(x);
  const pick = (part, ids) => [...source[part]].filter(([k]) => ids.has(k)).map(([, v]) => v);
  // (two classes that share no member say it of each other, whichever of them the source says it of: so whichever comes into a world second says it there)
  const apart = (id) => [...new Set([...(source.classes.get(id).row.disjointWith ?? []), ...[...source.classes].filter(([, v]) => v.row.disjointWith?.includes(id)).map(([k]) => k)])];
  const classes = pick('classes', within.classes).map((v) => { const { disjointWith: _, ...row } = v.row, others = apart(row.id); return { ...v, row: others.length ? { ...row, disjointWith: others } : row }; }), properties = pick('properties', within.properties), definitions = pick('definitions', defined);
  const axioms = source.axioms.filter(({ row: a }) => [a.property, a.first, a.second].every(held) && [a.through, a.from].every(heldClass));
  const rows = (items) => items.map((x) => x.row);
  const rules = new Set(axioms.map(({ row: a }) => a.kind));
  if (properties.some(({ row: p }) => p.symmetric)) rules.add('symmetric');
  if (properties.some(({ row: p }) => p.transitive)) rules.add('transitive');
  if (properties.some(({ row: p }) => p.domain || p.range)) rules.add('domain');
  if (classes.some(({ row: c }) => c.subClassOf)) rules.add('subclass');
  if (classes.some(({ row: c }) => c.disjointWith?.length)) rules.add('disjoint');
  // Whether the world works it out, so nobody states it: a class with a definition, a value with a formula, a link that a chain concludes or that a narrower kind
  // of link makes, and the other end of one of those.
  const concluded = (pid, seen = new Set()) => { if (seen.has(pid)) return false; seen.add(pid);
    return !!source.properties.get(pid)?.row.formula || source.axioms.some(({ row: a }) => (a.kind === 'chain' && a.property === pid) || (a.kind === 'subproperty' && a.first === pid) || (a.kind === 'inverse' && a.property === pid && concluded(a.first, seen))); };
  const own = source[kind === 'defined' ? 'definitions' : kind === 'class' ? 'classes' : 'properties'].get(id);
  return { id, kind, label: (kind === 'defined' ? own.row.Label : own.row.label) ?? id, about: kind === 'defined' ? own.row.Meaning ?? null : null, from: own.from, workedOut: kind === 'defined' || ((kind === 'link' || kind === 'value') && concluded(id)),
    parts: { classes: rows(classes), properties: rows(properties), axioms: rows(axioms), definitions: rows(definitions) }, rules: [...rules],
    said: rows(source.axioms.filter(({ row: a }) => [a.property, a.first, a.second].some((p) => p != null && within.properties.has(p)))) };
}

// What is said BETWEEN terms: a term is cut out of its source alone, so an axiom that names two terms, neither of which needs the other, is in neither cut (a home
// somebody has is a house they keep; nobody is the spouse of their own child). `definitions`: those of the terms a change brings and of the terms the world has
// already (definitionOf), whichever came first. An axiom comes when every term it names is in the world after the change (`after(id)`) and one of them at least
// is new to it or was asked for (`isNew(id)`): what a person took back is not said again because something else is brought. Two classes that share no member
// are read the same way: `apart(id)`, the classes that any of the definitions keeps apart from it. Returns { axioms, apart }.
export function between(definitions, { after, isNew }) {
  const axioms = new Map(), pairs = new Map();
  const pair = (a, b) => pairs.set(a, (pairs.get(a) ?? new Set()).add(b));
  for (const d of definitions) {
    for (const a of d.said) {
      const names = [a.property, a.first, a.second, a.through, a.from].filter((x) => x != null);
      if (!axioms.has(a.id) && names.every(after) && names.some(isNew)) axioms.set(a.id, a);
    }
    for (const c of d.parts.classes) for (const o of c.disjointWith ?? []) { pair(c.id, o); pair(o, c.id); }
  }
  return { axioms: [...axioms.values()], apart: (id) => [...(pairs.get(id) ?? [])] };
}
