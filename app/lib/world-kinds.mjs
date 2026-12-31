// What a world HOLDS of the platform's own kinds of fact and kinds of thing (owner, 2026-12-21: "get rid of all the unused predicates like families,
// parent of, grandparent of ... from the first world's ontology ... they just clutter up the board. Remove them from the templates themselves").
//
// Every world is laid over the platform's own rows (is parent of, attends, has role ...; Person, Building, School, Student; the classes Big school ...).
// A world uses some of them and not others. One that it does not use is NOT PART OF THE WORLD: not in the gear, not on the graph or the Board, not in
// the world's file when it goes out, not in its OWL. This module is the ONE place that says which (lay time: worldfile.mjs `worldRows`; view time:
// core/state.mjs `worldNow`; the file out: `worldFile`; the OWL out and back in: owl.mjs `turtle` and `take`, through `withoutHidden`), over plain rows,
// so they cannot drift apart.
//
// A platform kind is the world's own when ANY of these holds:
//   - its file says `uses: true` (a person bringing it in on purpose);
//   - a fact of it is stated (a class: somebody is stated to be of it);
//   - it is needed by a kind that is in (the closure below: a kind's domain and range, the other end of its inverse, the parts of its chain and the class it goes through, the kinds a derived value's formula and a defined class of the world read, a class's broader classes);
// A world that brings no kinds of fact of its own (a blank one, a family's) has only the platform's to work with: it hides nothing, and a kind is in unless its
// file says no (as it was before this module). What is none of the above, in a world with kinds of its own, and is switched out, is hidden. The rows stay in the rulebook (the engines' tables are written from them, and
// `{ op: 'property' | 'uses', on: true }` brings one back); only the view and the file leave them out.
import { taxonomyIds, typeOfRows } from './taxonomy.mjs';

const blank = (v) => v === null || v === undefined || v === '';
// The classes a column of a definition lists (IntersectionOf, UnionOf, NotIn: separated by commas).
const parts = (v) => String(v ?? '').split(/,\s*/).filter(Boolean);

// model: { properties: [{ id, kind, group, domain, range, formula, platform }], classes: [{ id, subClassOf, platform }], axioms: [{ kind, property, first, second, through }],
//          definitions: [{ onProperty, intersectionOf, unionOf, notIn, onClass, someValuesFrom, allValuesFrom, own }], groups: Set (the platform's PickGroups) }
// `in`: { properties: Set, classes: Set } seeds, grown to everything they need (an id in `except` is never brought in by need: the file said no).
export function close(model, within, except = new Set()) {
  const props = new Map(model.properties.map((p) => [p.id, p])), classes = new Map(model.classes.map((c) => [c.id, c]));
  const ids = new Set([...props.keys()]);
  const addProperty = (id) => { if (props.has(id) && !within.properties.has(id) && !except.has(id)) { within.properties.add(id); return true; } return false; };
  const addClass = (id) => { if (!blank(id) && classes.has(id) && !within.classes.has(id) && !except.has(id)) { within.classes.add(id); return true; } return false; };
  for (let changed = true; changed;) {
    changed = false;
    for (const id of [...within.properties]) {
      const p = props.get(id);
      changed = addClass(p.domain) || changed;
      changed = addClass(p.range) || changed;
      for (const word of String(p.formula ?? '').match(/[A-Za-z][A-Za-z0-9]*/g) ?? []) if (ids.has(word)) changed = addProperty(word) || changed;
    }
    // An axiom needs only what a kind that is IN cannot do without: an inverse's other end, and a chain's parts for the kind the chain concludes. What a kind
    // is a part of (grandparent over parent), a subproperty's broader kind, a disjoint or transitive partner are not needed by it: switched off and unstated
    // they stay out of the world (bringing one in is a deliberate act).
    for (const a of model.axioms) {
      if (a.kind === 'inverse') { const mates = [a.property, a.first]; if (mates.some((m) => within.properties.has(m))) for (const m of mates) changed = addProperty(m) || changed; }
      else if (a.kind === 'chain' && within.properties.has(a.property)) {
        for (const m of [a.first, a.second]) changed = addProperty(m) || changed;
        changed = addClass(a.through) || changed;         // (a chain through a class cannot do without the class: the Fair's turns that are on the ride)
        changed = addClass(a.from) || changed;
      }
    }
    for (const id of [...within.classes]) changed = addClass(classes.get(id).subClassOf) || changed;
    for (const d of model.definitions) if (d.own) {
      for (const p of [d.onProperty]) if (!blank(p)) changed = addProperty(p) || changed;
      // (every class the definition reads: the ones it is all of, one of, none of, and the class its property's values are of)
      for (const c of [...parts(d.intersectionOf), ...parts(d.unionOf), ...parts(d.notIn), d.onClass, d.someValuesFrom, d.allValuesFrom]) changed = addClass(c) || changed;
    }
  }
  return within;
}

// At lay time: which of the platform's kinds a file's world holds. `uses` is the file's own say (id: true | false), `stated` what its facts state.
// Returns { properties, classes }: the ids that are in (a carried kind is in only when `uses` says true; a carried class is in unless it says false).
export function inWorld(model, uses, stated) {
  const within = { properties: new Set(), classes: new Set() };
  const ownKinds = model.properties.some((p) => !p.platform);
  const no = new Set(Object.entries(uses).filter(([, said]) => said === false).map(([id]) => id));
  for (const p of model.properties) if (p.kind === 'type' || uses[p.id] === true || (p.platform && (!ownKinds || stated.properties.has(p.id)) && !no.has(p.id))) within.properties.add(p.id);
  for (const c of model.classes) if (uses[c.id] === true || (!c.platform && !no.has(c.id)) || (c.platform && (!ownKinds || stated.classes.has(c.id)) && !no.has(c.id))) within.classes.add(c.id);
  close(model, within, no);
  return within;
}

// At view time (and for the file): which platform kinds the world does NOT hold. `in`: what the rows say is in (IsOutOfOntology is not true).
export function hiddenOf(model, held, stated) {
  if (!model.properties.some((p) => !p.platform)) return { properties: new Set(), classes: new Set(), definitions: new Set() };
  const within = { properties: new Set(held.properties), classes: new Set(held.classes) };
  for (const id of stated.properties) within.properties.add(id);
  for (const id of stated.classes) within.classes.add(id);
  close(model, within);
  const properties = new Set(model.properties.filter((p) => p.platform && p.kind !== 'type' && !within.properties.has(p.id)).map((p) => p.id));
  const classes = new Set(model.classes.filter((c) => c.platform && !within.classes.has(c.id)).map((c) => c.id));
  // a defined class of the platform's is hidden with the kinds it reads (Big school reads attends, School and Student)
  // (and with a class it intersects that is hidden, the platform's or another definition: Child at home is Has no home stated and Not a parent)
  const definitions = new Set();
  for (let grew = true; grew;) {
    grew = false;
    for (const d of model.definitions) {
      if (d.own || definitions.has(d.id)) continue;
      if ((!blank(d.onProperty) && properties.has(d.onProperty)) || [...parts(d.intersectionOf), ...parts(d.unionOf), d.onClass, d.allValuesFrom].some((c) => !blank(c) && (classes.has(c) || definitions.has(c)))) { definitions.add(d.id); grew = true; }
    }
  }
  return { properties, classes, definitions };
}

// The model of a workspace's rows (the world as it is now).
export function modelOfRows(ws) {
  // (the platform's own are the taxonomy of the world's type: a row a world brought under one of its ids, IsCarried, is the world's)
  const ids = taxonomyIds(typeOfRows(ws));
  const carried = (table, key) => new Set(ws.rows(table).filter((r) => r.IsCarried === true).map((r) => r[key]));
  const ownProperties = carried('Properties', 'PropertyId'), ownClasses = carried('Things', 'ThingId');
  const platformProperties = new Set([...ids.properties].filter((id) => !ownProperties.has(id))), platformClasses = new Set([...ids.classes].filter((id) => !ownClasses.has(id)));
  const properties = ws.rows('Properties'), type = properties.find((p) => p.PropertyKind === 'type')?.PropertyId;
  const model = {
    properties: properties.map((p) => ({ id: p.PropertyId, kind: p.PropertyKind, group: p.PickGroup ?? null, domain: p.DomainClass ?? null, range: p.RangeClass ?? null, formula: p.ValueFormula ?? null, platform: platformProperties.has(p.PropertyId) })),
    classes: ws.rows('Things').filter((t) => t.Kind === 'class').map((t) => ({ id: t.ThingId, subClassOf: t.SubClassOf ?? null, platform: platformClasses.has(t.ThingId) })),
    axioms: ws.rows('PropertyAxioms').map((a) => ({ kind: a.Kind, property: a.Property, first: a.First, second: a.Second, through: a.Through ?? null, from: a.From ?? null })),
    definitions: (ws.tables.ClassDefinitions ? ws.rows('ClassDefinitions') : []).map((d) => ({ id: d.ClassDefinitionId, onProperty: d.OnProperty, intersectionOf: d.IntersectionOf, onClass: d.OnClass, someValuesFrom: d.SomeValuesFrom, unionOf: d.UnionOf, allValuesFrom: d.AllValuesFrom, notIn: d.NotIn, own: d.IsCarried === true })),
    groups: new Set(ws.rows('PickGroups').map((g) => g.PickGroupId)),
  };
  const stated = { properties: new Set(), classes: new Set() };
  for (const s of ws.rows('Statements')) if (s.IsStated === true) { if (s.Property === type) { if (s.ObjectThing) stated.classes.add(s.ObjectThing); } else stated.properties.add(s.Property); }
  const held = { properties: new Set(properties.filter((p) => p.IsOutOfOntology !== true).map((p) => p.PropertyId)), classes: new Set(ws.rows('Things').filter((t) => t.Kind === 'class' && t.IsOutOfOntology !== true).map((t) => t.ThingId)) };
  return { model, stated, held };
}

// What of the platform's the world holds NOT, read from a workspace's rows.
export function hiddenInRows(ws) {
  const { model, stated, held } = modelOfRows(ws);
  return hiddenOf(model, held, stated);
}

// What a world's OWL leaves out (owl.mjs `turtle` and `take`, tools/publish-namespace.py). Owner, 2026-12-28: "Each domain should keep that taxonomy.
// Towns. fairs. garages. etc." The platform's own rows are the taxonomy of the Town, the type a world is when its file names none (worldfile.mjs), so a
// Town declares every one of them in its OWL, the kinds it switched off among them (Bremen's grandparent and ancestor); a world of another type leaves
// out what it does not hold of them (a Pizza world declares no school and no spouse). Its gear, its graph and its world file leave out what it does not
// hold either way (hiddenInRows). From 846f8fa (2026-12-27) to this date a Town's file left its switched-off kinds out too.
export const PLATFORM_TYPE = 'Town';
export function hiddenFromOwl(ws) {
  if ((ws.rows('Graphs')[0]?.WorldType || PLATFORM_TYPE) === PLATFORM_TYPE) return { properties: new Set(), classes: new Set(), definitions: new Set() };
  return hiddenInRows(ws);
}

// A rulebook document of the world's rows (rulebookWithRows: what the platform's tools are handed) without what the world does not hold (`hidden`, from
// hiddenInRows): each such kind of fact with the facts of it, every axiom that names it and its links to other vocabularies; each such class and defined
// class with the facts that something is one, the chains through or from it and its links; a vocabulary only those links name. So the OWL a world is written as declares only what the world
// holds (until 2026-12-27 a Pizza world's file declared the Town's schools, spouses and jugglers, and foaf:Person, schema:School, rel:spouseOf).
// Returns { doc, left }: `left` is, per table, the rows left out, which `withHidden` gives back to a document read back over `doc` (an OWL import), so the
// platform's rows stay in the rulebook as they were. `doc` is not changed.
export function withoutHidden(doc, hidden) {
  const classes = new Set([...hidden.classes, ...hidden.definitions]), properties = hidden.properties;
  const type = new Set((doc.Properties?.data || []).filter((p) => p.PropertyKind === 'type').map((p) => p.PropertyId));
  const out = {
    Things: (t) => classes.has(t.ThingId),
    Properties: (p) => properties.has(p.PropertyId),
    PropertyAxioms: (a) => [a.Property, a.First, a.Second].some((id) => id != null && properties.has(id)) || [a.Through, a.From].some((id) => id != null && classes.has(id)),
    ClassDefinitions: (d) => classes.has(d.ClassDefinitionId),
    Statements: (s) => properties.has(s.Property) || (type.has(s.Property) && classes.has(s.ObjectThing)) || classes.has(s.Subject),
    VocabularyLinks: (l) => (l.Thing != null && classes.has(l.Thing)) || (l.Property != null && properties.has(l.Property)),
  };
  // (a vocabulary no link that stays names is no part of the file either: its prefix would be the one thing of it the file said. The vocabularies are the
  // build's, there for a world to link a term to, and a world of a type whose taxonomy links to none, a pizzeria, has no link to name one until somebody makes it.)
  const linksIn = (doc.VocabularyLinks?.data || []).filter((l) => !out.VocabularyLinks(l));
  out.Vocabularies = (v) => !linksIn.some((l) => l.Vocabulary === v.VocabularyId);
  const kept = { ...doc }, left = {};
  for (const [name, isOut] of Object.entries(out)) {
    if (!Array.isArray(doc[name]?.data)) continue;
    left[name] = doc[name].data.filter(isOut);
    if (left[name].length) kept[name] = { ...doc[name], data: doc[name].data.filter((r) => !isOut(r)) };
  }
  return { doc: kept, left };
}
// A document read back over withoutHidden's `doc`, with the rows it left out given back (each table's own rows first, then the ones left out). A row the
// document has under the same key is the file's own (it declared the term, so the world holds it now) and stays.
export function withHidden(doc, left) {
  const whole = { ...doc };
  for (const [name, rows] of Object.entries(left)) if (rows.length) {
    if (!Array.isArray(doc[name]?.data)) throw new Error(`The document that came back has no table ${name} to give its ${rows.length} rows of kinds the world does not hold back to`);
    const key = doc[name].schema?.[0]?.name;
    if (!key) throw new Error(`The document that came back says no key of its table ${name}`);
    const there = new Set(doc[name].data.map((r) => r[key]));
    whole[name] = { ...doc[name], data: [...doc[name].data, ...rows.filter((r) => !there.has(r[key]))] };
  }
  return whole;
}
