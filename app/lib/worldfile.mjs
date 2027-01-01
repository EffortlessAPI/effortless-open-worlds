// A world as one file (worlds/README.md), in and out.
//
// A world file says who and what is in the world and what is true of them, in a form a person can write by hand. It holds
// no rule: the rules are this build's, and a world says which of them are on. This module is the one mapping between
// such a file and the rows a world is here (lib/layworld.mjs: the rows of the tables version 1 names as a world's):
//
//   worldRows(file, hubPath)  the file laid over this build's rulebook, as a whole version's rows: what a new world's
//                            first house holds, and what a copy of the site is handed;
//   worldFile(ws)             the rows of a world, as its file again.
//
// THE THREE LAYERS (owner, 2026-12-17: "the rulebook stores all facts even if it does not model them beyond that").
// A world may say more than the platform knows: a class it has no table for (a Teacher, a Courthouse), a kind of link no
// rule reads (teaches). Such a kind is CARRIED: it becomes a row like any other (Things, Properties) marked IsCarried,
// its facts are stated like any others, and a carried kind of fact arrives out of the world's ontology (IsOutOfOntology:
// kept, none in effect, one tick away), so nothing of this app has to know it for the world to be whole. It goes out
// again with the world. Nothing here decides what a fact means; candidates.mjs still makes every candidate row.
import fs from 'node:fs';
import { Workspace } from './workspace.mjs';
import { layWorldInto, worldTables } from './layworld.mjs';
import { portraitImage, portraitSpec } from './portraits.mjs';
import { inWorld, modelOfRows } from './world-kinds.mjs';
import { upgradedFile } from './upgrades.mjs';
import { taxonomyOf, taxonomyIds, TYPE_OF_BEFORE } from './taxonomy.mjs';

export const FORMAT = 'effortless-world/1';
const ID = /^[A-Za-z][A-Za-z0-9]*$/, WORLD_ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const XSD = { string: 'xsd:string', integer: 'xsd:integer', number: 'xsd:decimal', boolean: 'xsd:boolean', datetime: 'xsd:dateTime' };
const fromXsd = Object.fromEntries(Object.entries(XSD).map(([k, v]) => [v, k]));
// The fields of the world row that are the page's own wording, the number of rounds the build was made with, and the
// world's name and file: every other stored field of it is a setting a world may say.
const NOT_SETTINGS = ['Label', 'WorldId', 'WorldDescription', 'WorldSource', 'WorldType', 'LiteralQuote', 'LiteralTypeMarker', 'BuiltInSourceText', 'UserSourceText', 'NoConclusionsText', 'Rounds'];
// The types of world (the rulebook's __meta__ type-namespaces gives each its namespace, and the catalog states each a WorldType: namespaces.test.mjs holds the three level).
// World is a world started from scratch: of no domain, standing on no taxonomy but its own terms (2026-12-31).
export const WORLD_TYPES = ['Town', 'Administration', 'Process', 'Garages', 'Pizza', 'Railways', 'World'];
const KNOWN = ['format', 'type', 'id', 'name', 'description', 'source', 'classes', 'properties', 'axioms', 'definitions', 'individuals', 'portraits', 'facts', 'closed', 'rules', 'uses', 'settings', 'questions', 'random', 'views', 'picture', 'groups', 'growsInto'];

const fail = (what) => { throw new Error(`The world file ${what}`); };
const list = (v, name) => { if (v === undefined) return []; if (!Array.isArray(v)) fail(`says "${name}" is something other than a list`); return v; };
const map = (v, name) => { if (v === undefined) return {}; if (!v || typeof v !== 'object' || Array.isArray(v)) fail(`says "${name}" is something other than { name: value }`); return v; };

// The file, read and checked for what can be checked without a rulebook: its shape, its ids, nothing said twice.
export function readWorldFile(given) {
  let file = given;
  if (typeof given === 'string') { try { file = JSON.parse(given); } catch (e) { fail(`is not JSON: ${e.message}`); } }
  if (!file || typeof file !== 'object' || Array.isArray(file)) fail('is not a world: a world is one JSON object (worlds/README.md)');
  // (the format was named effortless-town/1 until 2026-12-22, when a town became one type of world: a file written before is the same format)
  if (file.format !== FORMAT && file.format !== 'effortless-town/1') fail(`says its format is ${JSON.stringify(file.format)}; this build reads ${JSON.stringify(FORMAT)}`);
  // (a file of before says some things in the platform's old words, a person's address among them: they are read in today's, upgrades.mjs, the one place that says how)
  file = upgradedFile(file);
  const extra = Object.keys(file).filter((k) => !KNOWN.includes(k));
  if (extra.length) fail(`has ${extra.map((k) => JSON.stringify(k)).join(', ')}, which a world file does not have (it has ${KNOWN.join(', ')})`);
  if (file.type !== undefined && !WORLD_TYPES.includes(file.type)) fail(`says its type is ${JSON.stringify(file.type)}: a world is of type ${WORLD_TYPES.slice(0, -1).join(', ')} or ${WORLD_TYPES.at(-1)}`);
  if (!WORLD_ID.test(String(file.id ?? ''))) fail(`needs an "id" of lower case words joined by hyphens, not ${JSON.stringify(file.id)}`);
  if (typeof file.name !== 'string' || !file.name.trim()) fail('needs a "name"');
  const seen = new Set();
  const once = (id, what) => {
    if (!ID.test(String(id ?? ''))) fail(`names ${what} ${JSON.stringify(id)}: an id is letters and digits, starting with a letter`);
    if (seen.has(id)) fail(`names ${JSON.stringify(id)} twice: an individual, a class, a property and a spare portrait each have an id of their own`);
    seen.add(id);
  };
  for (const c of list(file.classes, 'classes')) once(c?.id, 'a class');
  for (const p of list(file.properties, 'properties')) {
    once(p?.id, 'a property');
    if (!['link', 'value'].includes(p.kind)) fail(`says the property ${p.id} is of kind ${JSON.stringify(p.kind)}: a property is a "link" between two individuals or a "value"`);
    if (p.kind === 'value' && !XSD[p.datatype]) fail(`says the value ${p.id} has the datatype ${JSON.stringify(p.datatype)}: it is ${Object.keys(XSD).join(', ')}`);
    // (a value worked out by a formula, in the ontology's own names: worlds/README.md, "A value worked out by a formula")
    if (p.formula !== undefined && (p.kind !== 'value' || typeof p.formula !== 'string' || !p.formula.trim())) fail(`gives ${p.id} a formula: a formula is the text that works out a value, and only a "value" has one`);
  }
  for (const i of list(file.individuals, 'individuals')) { once(i?.id, 'an individual'); if (typeof i.label !== 'string' || !i.label.trim()) fail(`has no "label" for ${i.id}`); }
  for (const p of list(file.portraits, 'portraits')) once(p?.id, 'a spare portrait');
  for (const f of list(file.facts, 'facts')) if (!Array.isArray(f) || f.length !== 3) fail(`has a fact that is not [subject, property, object]: ${JSON.stringify(f)}`);
  // closed: [individual, property], a closure: the facts of that kind of link stated of the individual are all it has (Things.ClosedProperties)
  for (const c of list(file.closed, 'closed')) if (!Array.isArray(c) || c.length !== 2 || !c.every((x) => typeof x === 'string' && ID.test(x))) fail(`has a closure that is not [individual, property]: ${JSON.stringify(c)}`);
  for (const a of list(file.axioms, 'axioms')) {
    if (!a || typeof a !== 'object' || typeof a.kind !== 'string' || typeof a.property !== 'string' || typeof a.first !== 'string') fail(`has an axiom that is not { kind, property, first }: ${JSON.stringify(a)}`);
    // (a chain may go through a class: it holds only where the individual between its two links is one; PropertyAxioms.Through)
    if (a.through !== undefined && (a.kind !== 'chain' || typeof a.through !== 'string' || !ID.test(a.through))) fail(`has an axiom that goes through ${JSON.stringify(a.through)}: only a chain goes through a class, named by its id`);
    // (or begin from a class: it holds only where the individual it begins at is one, and then it may be of one link; PropertyAxioms.From)
    if (a.from !== undefined && (a.kind !== 'chain' || typeof a.from !== 'string' || !ID.test(a.from))) fail(`has an axiom that begins from ${JSON.stringify(a.from)}: only a chain begins from a class, named by its id`);
  }
  for (const d of list(file.definitions, 'definitions')) if (!d || typeof d !== 'object' || !ID.test(String(d.ClassDefinitionId ?? ''))) fail(`has a definition with no ClassDefinitionId of letters and digits: ${JSON.stringify(d)}`);
  // views: the visualizers of the platform's catalog the world is shown in, in order (catalog.mjs viewsOf); none said: the ones its type suggests
  const views = list(file.views, 'views');
  for (const v of views) if (!ID.test(String(v ?? ''))) fail(`names the view ${JSON.stringify(v)}: a view is the id of a visualizer of the catalog, letters and digits, starting with a letter`);
  if (new Set(views).size !== views.length) fail('names one view twice in "views"');
  // picture: the world's own picture, a portrait description (what home's card of it shows; none: its type's picture, from the catalog)
  if (file.picture !== undefined) { try { portraitImage(file.picture, file.id); } catch (e) { fail(`has a "picture" that cannot be drawn: ${e.message}`); } }
  // growsInto: the built-in worlds this one can grow into (lib/grow.mjs), each by its id: a bigger world of the same terms, whose classes, kinds of fact,
  // axioms, definitions and stock are brought in with one change while everything this world holds stays as it is
  const grows = list(file.growsInto, 'growsInto');
  for (const id of grows) if (!WORLD_ID.test(String(id ?? ''))) fail(`says it grows into ${JSON.stringify(id)}: a world it can grow into is named by its id, lower case words joined by hyphens`);
  if (new Set(grows).size !== grows.length) fail('names one world twice in "growsInto"');
  if (grows.includes(file.id)) fail('says it grows into itself');
  map(file.rules, 'rules'); map(file.uses, 'uses'); map(file.settings, 'settings'); list(file.questions, 'questions');
  return file;
}

// A whole number between two, drawn by chance.
const between = (random, lo, hi) => lo + Math.floor(random() * (hi - lo + 1));
const shuffled = (random, items) => { const a = [...items]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// A world that begins differently each time (its file says "random"): who of its spare portraits is in the world, and how
// they are related, is drawn by chance into an ordinary world file. What is drawn is a world like any written by hand: a
// couple and their children, a grandparent, a neighbour with a child, a friendship, a school the children go to. The
// places the file names (its individuals) are always in the world.
export function drawWorld(file, random = Math.random) {
  if (!file.random) return file;
  const ageOf = (p) => p.portrait?.face?.age ?? 'adult';
  const pool = (age) => shuffled(random, list(file.portraits, 'portraits').filter((p) => ageOf(p) === age));
  const elders = pool('elder'), adults = pool('adult'), children = pool('child');
  if (elders.length < 1 || adults.length < 3 || children.length < 3) fail(`is a world drawn by chance, and its spare portraits need at least 1 elder, 3 adults and 3 children (it has ${elders.length}, ${adults.length} and ${children.length})`);
  const places = list(file.individuals, 'individuals');
  const schools = places.filter((p) => p.portrait?.building === 'school').map((p) => p.id);
  if (!schools.length) fail('is a world drawn by chance, and needs a school among its individuals (a portrait { "building": "school" })');
  const [gran] = elders, [a, b, c] = adults;
  const kids = children.slice(0, between(random, 2, Math.min(3, children.length - 1))), other = children[kids.length];
  const here = [gran, a, b, ...kids, c, other];
  const facts = [[gran.id, 'isParentOf', a.id], [a.id, 'isSpouseOf', b.id]];
  for (const k of kids) facts.push([a.id, 'isParentOf', k.id]);
  facts.push([c.id, 'isParentOf', other.id], [kids[0].id, 'isFriendOf', other.id], [kids[0].id, 'isSiblingOf', kids[1].id]);
  const pupils = shuffled(random, [...kids, other]).slice(0, between(random, 2, kids.length + 1));
  pupils.forEach((k) => facts.push([k.id, 'attends', schools[0]], [k.id, 'hasGradeLevel', between(random, 1, 6)]));
  facts.push([pupils[0].id, 'hasRole', 'Class monitor']);
  for (const s of schools.slice(1)) facts.push([s, 'isA', 'School']);
  facts.push([shuffled(random, [...kids, other])[0].id, 'isJuggler', true]);
  const colors = shuffled(random, ['teal', 'tomato', 'goldenrod', 'orchid', 'seagreen', 'royalblue']);
  [...kids, other].slice(0, 2).forEach((k, i) => facts.push([k.id, 'hasFavoriteColor', colors[i]]));
  // Three homes on one street, each a House of the world with its number and street; the grandparent, the parent and the neighbour say which is theirs, and
  // the spouse and the children live where the world concludes they do (the home a spouse states; the home a parent keeps house at).
  const street = shuffled(random, ['Elm St', 'Oak St', 'Mill Rd', 'Park Ave'])[0];
  const homes = [gran, a, c].map((head, i) => ({ head, id: `Home${11 + i * 2}${street.replace(/\W/g, '')}`, label: `${11 + i * 2} ${street}`, number: 11 + i * 2 }));
  for (const h of homes) facts.push([h.id, 'isA', 'House'], [h.id, 'houseNumber', h.number], [h.id, 'onStreet', street], [h.head.id, 'hasHome', h.id]);
  const rest = list(file.portraits, 'portraits').filter((p) => !here.includes(p));
  const drawn = { ...file, individuals: [...here.map((p) => ({ id: p.id, label: p.label ?? p.name, name: p.name, portrait: p.portrait })), ...homes.map((h) => ({ id: h.id, label: h.label, portrait: { emoji: '🏠' } })), ...places],
    portraits: rest, facts: [...facts, ...list(file.facts, 'facts')] };
  delete drawn.random;
  return drawn;
}

// The file, laid over this build's rulebook file (hubPath): a whole version's rows { Table: rows }.
export const AXIOM_KINDS = ['inverse', 'subproperty', 'chain', 'disjoint'];
// The id an axiom has, by what it says ({ kind, property, first }): the ontology form's own (any other is refused when the world's tables are written).
export const axiomId = (a) => (['inverse', 'chain'].includes(a.kind) ? `${a.kind}:${a.property}` : `${a.kind}:${a.property}~${a.first}`);
export function worldRows(given, hubPath, { random = Math.random } = {}) {
  const file = drawWorld(readWorldFile(given), random);
  const ws = new Workspace(hubPath);
  const worldRow = ws.rows('Graphs')[0], graph = worldRow.GraphId;
  const their = { classes: list(file.classes), properties: list(file.properties), individuals: list(file.individuals) };
  // (a world may have nobody in it yet: one started from scratch begins so, 2026-12-31)

  // What the world stands on before it says a word: the taxonomy of its type (lib/taxonomy.mjs: a town's people, schools and homes; nothing but the kind of
  // fact that states a class for a pizzeria, a process or a world started from scratch). "The platform's" below is that: the type's, never another type's.
  const taxonomy = taxonomyOf(file.type ?? TYPE_OF_BEFORE);
  const rowOf = (name, row) => Object.fromEntries(ws.table(name).stored.map((f) => [f, row[f] ?? null]));
  const platformClasses = taxonomy.Things.map((t) => rowOf('Things', t));
  const platformProperties = taxonomy.Properties.map((p) => rowOf('Properties', p));
  const platformAxioms = taxonomy.PropertyAxioms.map((a) => rowOf('PropertyAxioms', a));
  const platformDefinitions = ws.tables.ClassDefinitions ? taxonomy.ClassDefinitions.map((d) => rowOf('ClassDefinitions', d)) : [];
  for (const c of their.classes) if (platformClasses.some((t) => t.ThingId === c.id)) fail(`brings the class ${c.id}, which the platform has: say only the classes it does not have`);
  for (const p of their.properties) if (platformProperties.some((x) => x.PropertyId === p.id)) fail(`brings the property ${p.id}, which the platform has: say only the kinds of fact it does not have`);
  const classIds = new Set([...platformClasses.map((t) => t.ThingId), ...their.classes.map((c) => c.id)]);
  for (const c of their.classes) if (c.subClassOf != null && !classIds.has(c.subClassOf)) fail(`says ${c.id} is a kind of ${c.subClassOf}, which is no class of the platform's or of the world's`);

  // A class says which classes it shares no member with (owl:disjointWith): ids of the platform's or of the world's classes, never itself.
  const disjointOf = (c) => {
    const named = c.disjointWith == null ? [] : Array.isArray(c.disjointWith) ? c.disjointWith : fail(`says ${c.id} is disjoint with ${JSON.stringify(c.disjointWith)}: a list of class ids`);
    for (const other of named) {
      if (!classIds.has(other)) fail(`says ${c.id} is disjoint with ${other}, which is no class of the platform's or of the world's`);
      if (other === c.id) fail(`says ${c.id} is disjoint with itself: a class with no member`);
    }
    if (new Set(named).size !== named.length) fail(`says ${c.id} is disjoint with a class twice`);
    return named.length ? named.join(', ') : null;
  };
  const disjointCells = new Map(their.classes.map((c) => [c.id, disjointOf(c)]));
  if ([...disjointCells.values()].some((v) => v !== null) && !ws.table('Things').byName.DisjointWith) fail("says a class is disjoint with another, and this build's Things has no DisjointWith to hold it");

  const world = {};
  const people = new Set(their.individuals.map((i) => i.id));
  const pictured = [...their.individuals.filter((i) => i.portrait), ...list(file.portraits)], classPictures = their.classes.filter((c) => c.portrait);
  // (a class of the world's own may wear a picture too, as an individual does: a portrait by the class's id)
  world.Portraits = [...pictured, ...classPictures].map((p, i) => portraitRow(p, file.id, i + 1));
  // A name typed where a person is added finds their picture (PortraitAliases): the label and the full name, in lower case.
  const aliases = new Map();
  for (const p of pictured) for (const words of [p.label, p.name, p.id]) if (words && !aliases.has(String(words).toLowerCase())) aliases.set(String(words).toLowerCase(), p.id);
  world.PortraitAliases = [...aliases].map(([alias, portrait]) => ({ PortraitAliasId: alias, Portrait: portrait }));
  const order = Math.max(0, ...platformClasses.map((t) => t.SortOrder ?? 0));
  // Which kinds of thing are part of the world's ontology (owner, 2026-12-20: a world that is no school has no School and no Student): every class,
  // the platform's and the world's, is in unless the file's "uses" says false; one that is out has nobody in it, stated or concluded, and its facts are kept.
  const uses = map(file.uses, 'uses');
  // Which of the PLATFORM's kinds this world holds (world-kinds.mjs, the one place): the ones its file says `uses: true`, the ones it states a fact of, the ones
  // those need, and the kinds of a group it uses (a family keeps "is grandparent of" beside "is parent of"). The rest are out, and the file need not say so.
  const typeId = platformProperties.find((p) => p.PropertyKind === 'type')?.PropertyId;
  const heldHere = inWorld({
    properties: [...platformProperties.map((p) => ({ id: p.PropertyId, kind: p.PropertyKind, group: p.PickGroup ?? null, domain: p.DomainClass ?? null, range: p.RangeClass ?? null, formula: p.ValueFormula ?? null, platform: true })),
      ...their.properties.map((p) => ({ id: p.id, kind: p.kind === 'link' ? 'object' : 'datatype', group: null, domain: p.domain ?? null, range: p.range ?? null, formula: p.formula ?? null, platform: false }))],
    classes: [...platformClasses.map((t) => ({ id: t.ThingId, subClassOf: t.SubClassOf ?? null, platform: true })), ...their.classes.map((c) => ({ id: c.id, subClassOf: c.subClassOf ?? null, platform: false }))],
    axioms: [...platformAxioms, ...list(file.axioms).map((a) => ({ Kind: a.kind, Property: a.property, First: a.first, Second: a.second, Through: a.through, From: a.from }))].map((a) => ({ kind: a.Kind, property: a.Property, first: a.First, second: a.Second, through: a.Through ?? null, from: a.From ?? null })),
    definitions: [...platformDefinitions.map((d) => ({ id: d.ClassDefinitionId, onProperty: d.OnProperty, intersectionOf: d.IntersectionOf, onClass: d.OnClass, someValuesFrom: d.SomeValuesFrom, unionOf: d.UnionOf, allValuesFrom: d.AllValuesFrom, notIn: d.NotIn, own: false })),
      ...list(file.definitions).map((d) => ({ id: d.ClassDefinitionId, onProperty: d.OnProperty, intersectionOf: d.IntersectionOf, onClass: d.OnClass, someValuesFrom: d.SomeValuesFrom, unionOf: d.UnionOf, allValuesFrom: d.AllValuesFrom, notIn: d.NotIn, own: true }))],
    groups: new Set(ws.rows('PickGroups').map((g) => g.PickGroupId)),
  }, Object.fromEntries(Object.entries(uses).filter(([, v]) => v === true || v === false)), {
    properties: new Set(list(file.facts).filter(([, p]) => p !== typeId).map(([, p]) => p)),
    classes: new Set(list(file.facts).filter(([, p]) => p === typeId).map(([, , o]) => o)),
  });
  const classIn = (id) => (heldHere.classes.has(id) ? {} : { IsOutOfOntology: true });
  // closed: which kinds of link are closed of each individual (the ones stated of it are all it has), laid as its Things row's ClosedProperties.
  const closures = new Map();
  for (const [who, kind] of list(file.closed)) {
    if (!their.individuals.some((i) => i.id === who)) fail(`says ${kind} is closed of ${who}, who is not one of its individuals`);
    const link = their.properties.find((p) => p.id === kind) ?? platformProperties.find((p) => p.PropertyId === kind);
    if (!link || (link.kind ?? (link.PropertyKind === 'object' ? 'link' : 'value')) !== 'link') fail(`says ${kind} is closed of ${who}, and ${kind} is no kind of link of the platform's or of the world's (a closure says the links stated are all there are)`);
    if (!ws.table('Things').byName.ClosedProperties) fail(`says ${kind} is closed of ${who}, and this build's Things has no ClosedProperties to hold it`);
    if ((closures.get(who) ?? []).includes(kind)) fail(`says twice that ${kind} is closed of ${who}`);
    closures.set(who, [...(closures.get(who) ?? []), kind]);
  }
  const closedOf = (id) => (ws.table('Things').byName.ClosedProperties ? { ClosedProperties: closures.has(id) ? closures.get(id).join(', ') : null } : {});
  world.Things = [
    ...their.individuals.map((i, n) => ({ ThingId: i.id, Label: i.label, Kind: 'individual', SortOrder: n + 1, Portrait: i.portrait ? i.id : null, SubClassOf: null, IsCarried: false, ...closedOf(i.id) })),
    ...platformClasses.map((t) => ({ ...t, IsOutOfOntology: null, ...classIn(t.ThingId) })),
    ...their.classes.map((c, n) => ({ ThingId: c.id, Label: c.label ?? c.id, Kind: 'class', SortOrder: order + their.individuals.length + n + 1, Portrait: c.portrait ? c.id : null, SubClassOf: c.subClassOf ?? null, ...(ws.table('Things').byName.DisjointWith ? { DisjointWith: disjointCells.get(c.id) } : {}), IsCarried: true, ...(uses[c.id] === false ? { IsOutOfOntology: true } : {}) })),
  ];
  if (world.Things.some((t) => t.IsOutOfOntology === true) && !ws.table('Things').byName.IsOutOfOntology) fail("says a class is out of its ontology, and this build's Things has no IsOutOfOntology to hold it");

  // Which kinds of fact are part of the world's ontology: every one of the platform's unless the file says no, and a
  // kind the world brought only when the file says yes (it arrives switched off, its facts kept). (A class is in unless it says no: above.)
  const known = new Set([...platformProperties.map((p) => p.PropertyId), ...their.properties.map((p) => p.id), ...classIds]);
  for (const id of Object.keys(uses)) if (!known.has(id)) fail(`says whether it uses ${id}, which is no kind of fact, and no class, of the platform's or of the world's`);
  for (const [id, said] of Object.entries(uses)) if (classIds.has(id) && said !== false && said !== true) fail(`says whether it uses the class ${id} with ${JSON.stringify(said)}: true or false`);
  const last = Math.max(0, ...platformProperties.map((p) => p.SortOrder ?? 0));
  // (what a kind of fact is said of, and what its other end is: a class of the platform's or of the world's)
  const classOf = (p, end) => { if (p[end] == null) return null; if (!classIds.has(p[end])) fail(`says the ${end} of ${p.id} is ${p[end]}, which is no class of the platform's or of the world's`); return p[end]; };
  const blankRow = Object.fromEntries(ws.table('Properties').stored.map((f) => [f, null]));
  world.Properties = [
    ...platformProperties.map((p) => ({ ...p, IsOutOfOntology: p.PropertyKind === 'type' ? false : !heldHere.properties.has(p.PropertyId), IsCarried: false })),
    ...their.properties.map((p, n) => ({ ...blankRow, PropertyId: p.id, Label: p.label ?? p.id, PropertyKind: p.kind === 'link' ? 'object' : 'datatype', Datatype: p.kind === 'link' ? null : XSD[p.datatype],
      IsUserAddable: true, HasOneCurrentValue: p.single === true, IsSymmetric: p.symmetric === true, IsTransitive: p.transitive === true, DomainClass: classOf(p, 'domain'), RangeClass: classOf(p, 'range'),
      IsOutOfOntology: uses[p.id] !== true, IsCarried: true, SortOrder: last + n + 1,
      ...('IsAWorking' in blankRow ? { IsAWorking: p.working === true } : p.working !== undefined ? fail(`marks ${p.id} as a working, and this build's Properties has no IsAWorking to hold it`) : {}),
      ...('ValueFormula' in blankRow ? { ValueFormula: p.formula ?? null } : p.formula !== undefined ? fail(`gives ${p.id} a formula, and this build's Properties has no ValueFormula to hold it`) : {}) })),
  ];
  const property = new Map(world.Properties.map((p) => [p.PropertyId, p]));
  // The axioms: the platform's own (this build's rows no world wrote) between kinds of fact the world has, and the world's own, each a row marked so. An
  // axiom the file gives no id has the id the ontology form gives it (inverse:P, chain:P, subproperty:P~Q, disjoint:P~Q): any other is refused when the
  // world's tables are written ("would come back as chain:P").
  // (the kinds are the form's own four, PropertyAxioms.Kind's description: never the kinds the running world's rows happen to have, which for a world with
  // inverses alone refused the file of a bigger world it grows into, 2026-12-31)
  const axiomKinds = new Set(AXIOM_KINDS);
  const axiomRow = Object.fromEntries(ws.table('PropertyAxioms').stored.map((f) => [f, null]));
  // (the class a chain goes through: a class of the platform's or of the world's, or one a definition of either works out)
  const definedIds = new Set([...platformDefinitions.map((d) => d.ClassDefinitionId), ...list(file.definitions).map((d) => d.ClassDefinitionId)]);
  world.PropertyAxioms = [
    ...platformAxioms.filter((x) => [x.Property, x.First, x.Second].every((id) => id == null || property.has(id))),
    ...list(file.axioms).map((a) => {
      if (!axiomKinds.has(a.kind)) fail(`has an axiom of kind ${JSON.stringify(a.kind)}: an axiom is ${[...axiomKinds].join(', ')}`);
      for (const id of [a.property, a.first, a.second]) if (id != null && !property.has(id)) fail(`has an axiom about ${id}, which is no kind of fact of the platform's or of the world's`);
      if (a.through !== undefined) {
        if (!('Through' in axiomRow)) fail(`has a chain of ${a.property} through ${a.through}, and this build's PropertyAxioms has no Through to hold it`);
        if (!classIds.has(a.through) && !definedIds.has(a.through)) fail(`has a chain of ${a.property} through ${a.through}, which is no class of the platform's or of the world's, and no class either works out`);
      }
      if (a.from !== undefined) {
        if (!('From' in axiomRow)) fail(`has a chain of ${a.property} from ${a.from}, and this build's PropertyAxioms has no From to hold it`);
        if (!classIds.has(a.from) && !definedIds.has(a.from)) fail(`has a chain of ${a.property} from ${a.from}, which is no class of the platform's or of the world's, and no class either works out`);
      }
      return { ...axiomRow, PropertyAxiomId: a.id ?? axiomId(a), Kind: a.kind, Property: a.property, First: a.first, Second: a.second ?? null,
        ...(a.through !== undefined ? { Through: a.through } : {}), ...(a.from !== undefined ? { From: a.from } : {}), IsCarried: true };
    }),
  ];
  // The classes the world works out for itself (its own definitions, or its own wording of one of the platform's): rows as the rulebook holds them.
  const definitionFields = ws.table('ClassDefinitions').stored;
  world.ClassDefinitions = list(file.definitions).map((d) => {
    const extra = Object.keys(d).filter((k) => !definitionFields.includes(k) || k === 'IsCarried');
    if (extra.length) fail(`has a definition of ${d.ClassDefinitionId} that says ${extra.join(', ')}, which a definition does not have (it has ${definitionFields.filter((f) => f !== 'IsCarried').join(', ')})`);
    return { ...Object.fromEntries(definitionFields.map((f) => [f, d[f] ?? null])), IsCarried: true };
  });
  world.Vocabularies = ws.rows('Vocabularies');
  world.VocabularyLinks = taxonomy.VocabularyLinks.map((l) => rowOf('VocabularyLinks', l)).filter((l) => (l.Thing == null || classIds.has(l.Thing)) && (l.Property == null || platformProperties.some((p) => p.PropertyId === l.Property)));

  const rules = map(file.rules, 'rules');
  for (const id of Object.keys(rules)) if (!ws.get('Rules', id)) fail(`switches the rule ${id}, which the platform does not have (it has ${ws.rows('Rules').map((r) => r.RuleId).join(', ')})`);
  // (each rule in the words of the world's type: the taxonomy's Rules row laid over the build's, lib/taxonomy.mjs)
  const ruleWords = new Map(taxonomy.Rules.map((r) => [r.RuleId, r]));
  for (const id of ruleWords.keys()) if (!ws.get('Rules', id)) fail(`is of type ${taxonomy.type}, whose taxonomy words the rule ${id}, which the platform does not have`);
  world.Rules = ws.rows('Rules').map((r) => ({ ...r, ...(ruleWords.get(r.RuleId) ?? {}), IsEnabled: rules[r.RuleId] === true }));
  // groups: the world's own headings for its gear (owner, 2026-12-21: a world's gear is grouped in its own words, never another world's Family and
  // School). Each is { label, picks }: its kinds of fact (a property's id) and rules ("rule:<RuleId>"), in order; laid as their PickGroup, the label
  // itself (a label of the platform's PickGroups rows is the platform's group, not the world's).
  const platformGroups = new Set(ws.rows('PickGroups').map((g) => g.PickGroupId));
  const grouped = new Set();
  for (const g of list(file.groups, 'groups')) {
    if (!g || typeof g !== 'object' || typeof g.label !== 'string' || !g.label.trim() || !Array.isArray(g.picks)) fail(`has a group that is not { label, picks }: ${JSON.stringify(g)}`);
    if (platformGroups.has(g.label)) fail(`names its group ${JSON.stringify(g.label)}, which is a group of the platform's: a world's own group has a label of its own`);
    for (const id of g.picks) {
      if (grouped.has(id)) fail(`puts ${id} in two groups`);
      grouped.add(id);
      const row = String(id).startsWith('rule:') ? world.Rules.find((r) => `rule:${r.RuleId}` === id) : world.Properties.find((p) => p.PropertyId === id);
      if (!row) fail(`puts ${JSON.stringify(id)} in the group ${g.label}: a group holds kinds of fact (a property's id) and rules ("rule:<RuleId>") of the platform's or of the world's`);
      row.PickGroup = g.label;
    }
  }

  const settings = { ...map(file.settings, 'settings') }, fields = ws.table('Graphs');       // (a copy: the clock below is set on it, never on the file)
  for (const name of Object.keys(settings)) {
    if (!fields.stored.includes(name) || name === fields.key || NOT_SETTINGS.includes(name)) fail(`sets ${name}, which is no setting of a world (a world's settings are ${fields.stored.filter((f) => f !== fields.key && !NOT_SETTINGS.includes(f)).join(', ')})`);
  }
  // A world whose clock RUNS starts at the time its file says when it is laid, not at some time long gone: the file's ClockSetAt is when its clock was last set
  // (the day the file was written), and a clock that runs from then reads the wall clock's day, not the world's (Small Worlds films, 2026-12-21: the Fair's
  // band said 20:06 where the world began at 14:00). The instant of laying is when a running clock starts.
  if (settings.ClockIsRunning === true && settings.ClockInstant) settings.ClockSetAt = new Date(Math.floor(Date.now() / 1000) * 1000).toISOString();
  world.Graphs = [{ ...worldRow, ...settings, Label: file.name, WorldId: file.id, WorldDescription: file.description ?? null, WorldSource: file.source ?? null, WorldType: file.type ?? TYPE_OF_BEFORE }];

  // The facts, each stated in the order the file says them.
  const typeProperty = world.Properties.find((p) => p.PropertyKind === 'type').PropertyId;
  const said = new Map();
  list(file.facts).forEach(([s, p, o], n) => {
    const words = `[${JSON.stringify(s)}, ${JSON.stringify(p)}, ${JSON.stringify(o)}]`;
    if (!people.has(s)) fail(`states ${words}, and ${s} is no individual of the world`);
    const kind = property.get(p);
    if (!kind) fail(`states ${words}, and ${p} is no kind of fact of the platform's or of the world's (a kind the platform lacks is listed under "properties")`);
    const row = { Graph: graph, Subject: s, Property: p, ObjectThing: null, ObjectValue: null, IsListed: true, IsBuiltIn: true, IsDetail: false, IsStated: true, ActivationSeq: n + 1, SortOrder: n + 1 };
    if (p === typeProperty) { if (!classIds.has(o)) fail(`states ${words}, and ${o} is no class of the platform's or of the world's (a class the platform lacks is listed under "classes")`); row.ObjectThing = o; }
    else if (kind.PropertyKind === 'object') { if (!people.has(o)) fail(`states ${words}, and ${o} is no individual of the world`); if (o === s) fail(`states ${words}: a link is between two individuals`); row.ObjectThing = o; }
    else {
      if (kind.ValueFormula) fail(`states ${words}, and ${p} is worked out by its formula (${kind.ValueFormula}): nobody states it`);
      const datatype = fromXsd[kind.Datatype] ?? 'string';
      const fits = datatype === 'integer' ? Number.isInteger(o) : datatype === 'number' ? typeof o === 'number' && Number.isFinite(o) : datatype === 'boolean' ? typeof o === 'boolean'
        : datatype === 'datetime' ? typeof o === 'string' && !Number.isNaN(Date.parse(o)) && /^\d{4}-\d{2}-\d{2}T/.test(o) : typeof o === 'string' && o.trim() !== '';
      if (!fits) fail(`states ${words}, and ${p} takes ${{ integer: 'a whole number', number: 'a number', boolean: 'true or false', datetime: 'a time (2026-12-20T15:30:00Z)' }[datatype] ?? 'text'}`);
      row.ObjectValue = String(o);
    }
    row.StatementId = [s, p, row.ObjectThing ?? row.ObjectValue].join('|');
    said.set(row.StatementId, row);        // said twice: the later saying is the one that counts
  });
  world.Statements = [...said.values()];
  world.CompetencyQuestions = list(file.questions).map((q, n) => ({ CompetencyQuestionId: `cq-${String(n + 1).padStart(2, '0')}`, Question: q.question, Subject: q.subject, Property: q.property, Object: q.object,
    Expected: q.expected ?? 'holds', RulesOn: q.rulesOn ?? null, Source: q.source ?? null, SortOrder: n + 1 }));

  const tables = worldTables(ws);
  const missing = tables.filter((name) => !world[name]);
  if (missing.length) throw new Error(`worldfile.mjs makes no rows for ${missing.join(', ')}, which this build says are part of a world (__meta__ version-fact-tables, version-rule-tables)`);
  // (how the world is shown: the views it names, in this build's __meta__ row world-views)
  if (!ws.get('__meta__', 'world-views') && list(file.views).length) fail('names views, and this build has no __meta__ row world-views to hold them');
  if (!ws.get('__meta__', 'world-picture') && file.picture !== undefined) fail('has a picture, and this build has no __meta__ row world-picture to hold it');
  if (!ws.get('__meta__', 'world-grows-into') && list(file.growsInto).length) fail('names worlds it grows into, and this build has no __meta__ row world-grows-into to hold them');
  const shown = [...(list(file.views).length ? [{ MetaKey: 'world-views', JsonValue: JSON.stringify(list(file.views)) }] : []),
    ...(file.picture !== undefined ? [{ MetaKey: 'world-picture', JsonValue: JSON.stringify(file.picture) }] : []),
    ...(list(file.growsInto).length ? [{ MetaKey: 'world-grows-into', JsonValue: JSON.stringify(list(file.growsInto)) }] : [])];
  const shownIn = shown.length ? { __meta__: { data: shown } } : {};
  layWorldInto(ws, { ...Object.fromEntries(tables.map((name) => [name, { data: world[name] }])), ClassDefinitions: { data: world.ClassDefinitions }, ...shownIn });
  return structuredClone(ws.data);
}

// The kinds of link that are closed of an individual (its Things row's ClosedProperties, a list separated by ', '): the ones stated of it are all it has.
export const closedProperties = (thing) => String(thing?.ClosedProperties ?? '').split(',').map((x) => x.trim()).filter(Boolean);

// The world a workspace holds, as its file. `as`: a type (a world of type Town says none), an id, name, description or source to say in place of the world's own.
// A row of the rulebook as a world file says it: a class, a kind of fact, an axiom, a class the world works out. The ONE mapping of a term from rows to a
// file: worldFile below (a world's own terms) and terms.mjs (a term of a type's taxonomy, brought into a world of another type) both say a term with these.
export const classOfRow = (t) => ({ id: t.ThingId, label: t.Label, ...(t.SubClassOf ? { subClassOf: t.SubClassOf } : {}), ...(t.DisjointWith ? { disjointWith: String(t.DisjointWith).split(',').map((x) => x.trim()).filter(Boolean) } : {}) });
export const propertyOfRow = (p) => ({ ...(p.PropertyKind === 'object'
  ? { id: p.PropertyId, label: p.Label, kind: 'link', ...(p.HasOneCurrentValue ? { single: true } : {}), ...(p.IsSymmetric ? { symmetric: true } : {}), ...(p.IsTransitive ? { transitive: true } : {}) }      // (single: a link with one current value, a pizza's base: said of a link as of a value)
  : { id: p.PropertyId, label: p.Label, kind: 'value', datatype: fromXsd[p.Datatype] ?? 'string', ...(p.HasOneCurrentValue ? { single: true } : {}), ...(p.ValueFormula ? { formula: p.ValueFormula } : {}), ...(p.IsAWorking ? { working: true } : {}) }),
  ...(p.DomainClass ? { domain: p.DomainClass } : {}), ...(p.RangeClass ? { range: p.RangeClass } : {}) });
export const axiomOfRow = (x) => ({ id: x.PropertyAxiomId, kind: x.Kind, property: x.Property, first: x.First, ...(x.Second != null ? { second: x.Second } : {}), ...(x.Through ? { through: x.Through } : {}), ...(x.From ? { from: x.From } : {}) });
export const definitionOfRow = (d, fields) => Object.fromEntries(fields.filter((f) => f !== 'IsCarried' && d[f] !== null && d[f] !== undefined).map((f) => [f, d[f]]));
export function worldFile(ws, as = {}) {
  const world = ws.rows('Graphs')[0], things = ws.rows('Things'), properties = ws.rows('Properties');
  const bySort = (a, b) => (a.SortOrder ?? 0) - (b.SortOrder ?? 0);
  const name = as.name ?? world.Label;
  const portraits = new Map(ws.rows('Portraits').map((p) => [p.PortraitId, p]));
  const pictureOf = (p) => { const spec = portraitSpec(p.Image); if (spec?.url && p.Page && p.Page !== spec.url && !String(p.Page).startsWith('world:')) spec.page = p.Page; return spec; };
  const individuals = things.filter((t) => t.Kind === 'individual').sort(bySort);
  const typeTaxonomy = taxonomyIds(world.WorldType || TYPE_OF_BEFORE), platforms = typeTaxonomy.properties;
  const ownClass = (t) => t.IsCarried === true || !typeTaxonomy.classes.has(t.ThingId);
  const ownClasses = things.filter((t) => t.Kind === 'class' && ownClass(t)).sort(bySort);
  const worn = new Set([...individuals, ...ownClasses].map((t) => t.Portrait).filter(Boolean));
  // The picture an individual or a class wears, as the file says it, with the portrait's own name where that is another.
  const wears = (t) => { const p = t.Portrait ? portraits.get(t.Portrait) : null; return { ...(p && p.DisplayName !== t.Label ? { name: p.DisplayName } : {}), ...(p ? { portrait: pictureOf(p) } : {}) }; };
  const property = new Map(properties.map((p) => [p.PropertyId, p]));
  const valueOf = (row) => {
    if (row.ObjectThing != null) return row.ObjectThing;
    const datatype = fromXsd[property.get(row.Property)?.Datatype];
    return datatype === 'integer' && /^-?\d+$/.test(row.ObjectValue) ? Number(row.ObjectValue) : datatype === 'number' && Number.isFinite(Number(row.ObjectValue)) && row.ObjectValue !== '' ? Number(row.ObjectValue)
      : datatype === 'boolean' && /^(true|false)$/.test(row.ObjectValue) ? row.ObjectValue === 'true' : row.ObjectValue;
  };
  const fields = ws.table('Graphs');
  // A kind of fact is the world's own when a world file brought it (IsCarried) or somebody added it while the world ran (a row the platform's
  // own, marked IsCarried false in every build, is not): both go out in the file, so a property the conversation added is not lost with it.
  // (a world saved before kinds of fact were marked has no mark on the platform's own: those are known by the build's file)
  // (the platform's own are the taxonomy of the world's type, lib/taxonomy.mjs: a class or a kind of fact that is not in it is the world's, whatever it is called)
  const own = (p) => p.IsCarried === true || (!platforms.has(p.PropertyId) && p.PropertyKind !== 'type');
  // A spare portrait's id in the file: its own, or the next free one where an individual, a class or a kind of fact of the world's own has that id (a class named Library
  // beside the spare portrait Library). A file names each id once (readWorldFile), and until 2027-01-01 such a world's own file was refused when it came back.
  const spare = [...portraits.values()].filter((p) => !worn.has(p.PortraitId)).sort(bySort);
  const named = new Set([...individuals, ...ownClasses].map((t) => t.ThingId).concat(properties.filter(own).map((p) => p.PropertyId))), held = new Set([...named, ...portraits.keys()]);
  const spareId = (p) => { let id = p.PortraitId; if (named.has(id)) for (let n = 2; held.has(id); n++) id = `${p.PortraitId}${n}`; held.add(id); return id; };
  const file = {
    format: FORMAT,
    ...((as.type ?? world.WorldType) && (as.type ?? world.WorldType) !== 'Town' ? { type: as.type ?? world.WorldType } : {}),
    id: as.id ?? world.WorldId ?? (String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'world'),
    name,
    description: as.description ?? world.WorldDescription ?? undefined,
    source: as.source ?? world.WorldSource ?? undefined,
    classes: ownClasses.map((t) => ({ ...classOfRow(t), ...wears(t) })),
    properties: properties.filter(own).sort(bySort).map(propertyOfRow),
    axioms: ws.rows('PropertyAxioms').filter((x) => x.IsCarried === true).map(axiomOfRow),
    definitions: (ws.tables.ClassDefinitions ? ws.rows('ClassDefinitions') : []).filter((d) => d.IsCarried === true).sort(bySort).map((d) => definitionOfRow(d, ws.table('ClassDefinitions').stored)),
    individuals: individuals.map((t) => ({ id: t.ThingId, label: t.Label, ...wears(t) })),
    portraits: spare.map((p) => ({ id: spareId(p), name: p.DisplayName, portrait: pictureOf(p) })),
    facts: ws.rows('Statements').filter((r) => r.IsStated).sort((a, b) => (a.ActivationSeq - b.ActivationSeq) || bySort(a, b)).map((r) => [r.Subject, r.Property, valueOf(r)]),
    closed: individuals.flatMap((t) => closedProperties(t).map((kind) => [t.ThingId, kind])),
    rules: Object.fromEntries(ws.rows('Rules').sort(bySort).map((r) => [r.RuleId, !!r.IsEnabled])),
    uses: (() => {
      // What the file says of the platform's kinds is only where the world differs from what its facts and its own kinds already give (world-kinds.mjs inWorld):
      // a platform kind the world does not hold is simply not there, and one it holds because it states a fact of it needs no line either.
      const { model, stated } = modelOfRows(ws), out = {};
      // (the default is what the file would give WITHOUT lines about the platform's kinds: the kinds the world brought and holds count as `uses: true`)
      const byDefault = inWorld(model, Object.fromEntries(properties.filter((p) => own(p) && p.IsOutOfOntology !== true).map((p) => [p.PropertyId, true])), stated);
      for (const p of properties.slice().sort(bySort)) {
        const here = p.IsOutOfOntology !== true;
        if (own(p)) { if (here) out[p.PropertyId] = true; }
        else if (p.PropertyKind !== 'type' && here !== byDefault.properties.has(p.PropertyId)) out[p.PropertyId] = here;
      }
      const platformClass = typeTaxonomy.classes;
      for (const t of things.filter((x) => x.Kind === 'class').sort(bySort)) {
        const here = t.IsOutOfOntology !== true;
        if (!ownClass(t) ? here !== byDefault.classes.has(t.ThingId) : !here) out[t.ThingId] = here;
      }
      return out;
    })(),
    settings: Object.fromEntries(fields.stored.filter((f) => f !== fields.key && !NOT_SETTINGS.includes(f) && world[f] !== null && world[f] !== undefined).map((f) => [f, world[f]])),
    views: JSON.parse(ws.get('__meta__', 'world-views')?.JsonValue ?? '[]'),
    picture: JSON.parse(ws.get('__meta__', 'world-picture')?.JsonValue ?? 'null') ?? undefined,
    growsInto: JSON.parse(ws.get('__meta__', 'world-grows-into')?.JsonValue ?? '[]'),
    groups: (() => {
      const platformGroups = new Set(ws.rows('PickGroups').map((g) => g.PickGroupId)), out = new Map();
      for (const [id, g] of [...properties.slice().sort(bySort).map((p) => [p.PropertyId, p.PickGroup]), ...ws.rows('Rules').slice().sort(bySort).map((r) => [`rule:${r.RuleId}`, r.PickGroup])]) {
        if (g == null || g === '' || platformGroups.has(g)) continue;
        if (!out.has(g)) out.set(g, { label: g, picks: [] });
        out.get(g).picks.push(id);
      }
      return [...out.values()];
    })(),
    questions: ws.rows('CompetencyQuestions').sort(bySort).map((q) => ({ question: q.Question, subject: q.Subject, property: q.Property, object: q.Object, expected: q.Expected, ...(q.RulesOn ? { rulesOn: q.RulesOn } : {}), ...(q.Source ? { source: q.Source } : {}) })),
  };
  for (const k of ['description', 'source', 'picture']) if (file[k] === undefined) delete file[k];
  for (const k of ['classes', 'properties', 'axioms', 'definitions', 'closed', 'portraits', 'questions', 'views', 'groups', 'growsInto']) if (!file[k].length) delete file[k];
  return file;
}

// The worlds this build ships with: the rulebook's WorldTemplates rows, each with the file it names.
// A portrait of a world file (an individual's, or a spare one) as the row of Portraits it is laid as: its picture drawn from its description.
export function portraitRow(p, worldId, sortOrder) {
  let image;
  try { image = portraitImage(p.portrait, p.id); } catch (e) { fail(`has a portrait for ${p.id} that cannot be drawn: ${e.message}`); }
  return { PortraitId: p.id, DisplayName: p.name ?? p.label ?? p.id, Page: p.portrait.page ?? (p.portrait.url ? p.portrait.url : `world:${worldId}`), Image: image, SortOrder: sortOrder };
}
// Every portrait a world file has (who is in it with a picture, and its spare ones), each with the name its person goes by there.
export function portraitsOf(file) {
  return [...list(file.individuals).filter((i) => i.portrait), ...list(file.portraits)].map((p) => ({ label: p.label ?? null, row: portraitRow(p, file.id, 0) }));
}

export function builtInWorlds(ws, worldsDir) {
  return ws.rows('WorldTemplates').sort((a, b) => a.SortOrder - b.SortOrder).map((t) => {
    const path = `${worldsDir}/${t.File}`;
    if (!fs.existsSync(path)) throw new Error(`The rulebook's WorldTemplates row ${t.WorldTemplateId} names ${t.File}, and there is no ${path}`);
    return { id: t.WorldTemplateId, worldType: t.WorldType ?? 'Town', label: t.Label, description: t.Description, isDefault: t.IsDefault === true, isRandom: t.IsRandom === true, path, read: () => readWorldFile(fs.readFileSync(path, 'utf8')) };
  });
}
