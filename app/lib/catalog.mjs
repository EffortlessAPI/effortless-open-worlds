// The platform's catalog of visualizers, read from the built-in world of type Administration (worlds/administration.world.json: "The Platform"),
// where a visualizer is an individual stated to be of the class Visualizer, with a value hasPage (its address) and hosting (in-page or external),
// links shows (the types of world it can show) and implements (widgets). Only STATED facts are read: no reasoning is needed. The world is found by
// its type through the one reader of world files (worldfile.mjs), never by a file name.
import fs from 'node:fs';
import { builtInWorlds } from './worldfile.mjs';

export const CATALOG_TYPE = 'Administration';
const HOSTING = ['in-page', 'external'];

// The words a widget reads, as the catalog states them (owner, 2026-12-19: the street's widgets take WHICH words they draw from the catalog, never from code).
// A widget (an individual of class Widget) states the terms it needs (requiresTerm: the world must have them, or the widget draws nothing) and the ones it
// can use (supportsTerm), each the IRI of a term; and a `binds` value for each ROLE it reads a term in, written `role=Term` (the term's local name), a term
// the widget states it requires or supports. The binding of a widget is
//   { requires: [term ids], supports: [term ids], iris: { term id: IRI }, roles: { role: term id } }
// where a term's id is the local name of its IRI (what follows the #). Two roles of one widget may name one term; a role naming a term the widget does not
// state, or two terms of one name, is an error that says so.
const localName = (iri) => { const i = iri.lastIndexOf('#'); if (i < 0 || i === iri.length - 1) throw new Error(`The term ${iri} has no local name (nothing after a #)`); return iri.slice(i + 1); };
export function widgetBindings(file) {
  const facts = file.facts ?? [];
  const of = (subject, property) => facts.filter(([s, p]) => s === subject && p === property).map((f) => f[2]);
  const widgets = facts.filter(([, p, o]) => p === 'isA' && o === 'Widget').map(([s]) => s);
  return Object.fromEntries(widgets.map((id) => {
    const requires = of(id, 'requiresTerm'), supports = of(id, 'supportsTerm'), iris = {};
    for (const iri of [...requires, ...supports]) {
      const name = localName(iri);
      if (iris[name] && iris[name] !== iri) throw new Error(`The catalog (${file.name}) names two terms ${name} for the widget ${id}: ${iris[name]} and ${iri}`);
      iris[name] = iri;
    }
    const roles = {};
    for (const bind of of(id, 'binds')) {
      const m = /^([^=\s]+)=(\S+)$/.exec(bind);
      if (!m) throw new Error(`The catalog (${file.name}) says the widget ${id} binds "${bind}": it is written role=Term`);
      if (roles[m[1]]) throw new Error(`The catalog (${file.name}) binds the role ${m[1]} of the widget ${id} twice`);
      if (!iris[m[2]]) throw new Error(`The catalog (${file.name}) binds the role ${m[1]} of the widget ${id} to ${m[2]}, which the widget neither requires nor supports`);
      roles[m[1]] = m[2];
    }
    return [id, { requires: requires.map(localName), supports: supports.map(localName), iris, roles }];
  }));
}

// The catalog's own file: the one built-in world of type Administration.
function catalogFile(ws, worldsDir) {
  const worlds = builtInWorlds(ws, worldsDir).filter((t) => t.worldType === CATALOG_TYPE);
  if (worlds.length !== 1) throw new Error(`The catalog of visualizers is the built-in world of type ${CATALOG_TYPE}, and the rulebook's WorldTemplates rows hold ${worlds.length} of them (it needs exactly one)`);
  return worlds[0].read();
}

// The catalog an admin saved, as it reads on today's platform (owner, 2026-12-25: "the pizza ontology doesn't load": the catalog was the admin's The Platform
// as begun on 2026-12-21, and a type of world shipped after that day was in no catalog). The catalog is the built-in one as it is TODAY with what the admin
// CHANGED laid over it: what their saved version says that the version their world was begun from (its version 1, the built-in catalog of that day) does
// not, and what it no longer says. So a type, a visualizer or a widget the platform ships later is in the catalog, and a fact the admin took away stays away
// though the built-in catalog states it. Each part of the file is merged by its items: a fact by what it says, an individual or a row by its id; a part that
// is no list (rules, settings, picture) is the saved one when the admin changed it, else today's.
const itemKey = (x) => (x && typeof x === 'object' && !Array.isArray(x) && ('id' in x || 'ClassDefinitionId' in x) ? `id:${x.id ?? x.ClassDefinitionId}` : JSON.stringify(x));
export function catalogOverBuiltIn(builtIn, began, saved) {
  const out = { ...builtIn };
  for (const part of new Set([...Object.keys(builtIn), ...Object.keys(saved), ...Object.keys(began)])) {
    const today = builtIn[part], then = began[part], now = saved[part];
    if (!Array.isArray(today) && !Array.isArray(then) && !Array.isArray(now)) {
      if (JSON.stringify(now) !== JSON.stringify(then)) { if (now === undefined) delete out[part]; else out[part] = now; }
      continue;
    }
    const was = new Map((then ?? []).map((x) => [itemKey(x), x])), is = new Map((now ?? []).map((x) => [itemKey(x), x]));
    const gone = new Set([...was.keys()].filter((k) => !is.has(k)));
    const changed = new Map([...is].filter(([k, x]) => !was.has(k) || JSON.stringify(was.get(k)) !== JSON.stringify(x)));
    const kept = (today ?? []).filter((x) => !gone.has(itemKey(x))).map((x) => changed.get(itemKey(x)) ?? x);
    const there = new Set(kept.map(itemKey));
    out[part] = [...kept, ...[...changed].filter(([k]) => !there.has(k)).map(([, x]) => x)];
  }
  return out;
}

// What a reading of a saved catalog is kept under: the saved version, and the built-in catalog's file it is laid over as that file is now.
export function readingOf(versionKey, builtInPath) {
  const { mtimeMs, size } = fs.statSync(builtInPath);
  return `${versionKey}@${mtimeMs}@${size}`;
}

// The visualizers a world of one type is shown in (each states `shows <type>`), the one the type opens in first: the catalog states
// `<type> opensIn <visualizer>` of every type of world (a Process opens in the Workflow, a Town in the Street). Stop 1 has a tab for each, in this order.
export function visualizersFor(ws, worldsDir, type, { file: given } = {}) {
  const file = given ?? catalogFile(ws, worldsDir);
  const shown = visualizers(ws, worldsDir, { file }).filter((v) => v.shows.includes(type));
  const opens = (file.facts ?? []).filter(([s, p]) => s === type && p === 'opensIn').map((f) => f[2]);
  if (opens.length !== 1) throw new Error(`The catalog (${file.name}) states ${opens.length} visualizers a world of type ${type} opens in (opensIn); it needs exactly one`);
  const first = shown.find((v) => v.id === opens[0]);
  if (!first) throw new Error(`The catalog (${file.name}) says a world of type ${type} opens in ${opens[0]}, which is no visualizer that shows ${type} (those are ${shown.map((v) => v.id).join(', ') || 'none'})`);
  return [first, ...shown.filter((v) => v !== first)];
}

export function visualizers(ws, worldsDir, { file: given } = {}) {
  const file = given ?? catalogFile(ws, worldsDir);
  const facts = file.facts ?? [];
  const bindings = widgetBindings(file);
  const of = (subject, property) => facts.filter(([s, p]) => s === subject && p === property).map((f) => f[2]);
  const one = (subject, property) => {
    const values = of(subject, property);
    if (values.length !== 1) throw new Error(`The catalog (${file.name}) states ${values.length} values of ${property} for the visualizer ${subject}; it needs exactly one`);
    return values[0];
  };
  const found = (file.individuals ?? []).filter((i) => facts.some(([s, p, o]) => s === i.id && p === 'isA' && o === 'Visualizer')), groups = new Set(viewGroups(file).map((g) => g.id));
  if (!found.length) throw new Error(`The catalog (${file.name}) states no individual to be a Visualizer`);
  // A visualizer hosted outside the platform states the address of its page (hasPage) once it has one: a whole http(s) address, of another site. Until it
  // states one it is listed and cannot be shown (canShow false). Shown, it is framed by the stop's page, whose bridge (bridge.js) is its only connection.
  return found.map((i) => {
    const hosting = one(i.id, 'hosting');
    if (!HOSTING.includes(hosting)) throw new Error(`The catalog says the visualizer ${i.id} is hosted "${hosting}": it is ${HOSTING.join(' or ')}`);
    const page = hosting === 'in-page' ? one(i.id, 'hasPage') : outsidePage(file, i.id, of(i.id, 'hasPage'));
    const atMostOne = (property) => { const values = of(i.id, property); if (values.length > 1) throw new Error(`The catalog (${file.name}) states ${values.length} values of ${property} for the visualizer ${i.id}; it needs one at most`); return values[0] ?? null; };
    return { id: i.id, label: i.label, page, hosting, canShow: hosting === 'in-page' || page !== null, origin: hosting === 'external' && page ? new URL(page).origin : null,
      shows: of(i.id, 'shows'), implements: of(i.id, 'implements'),
      // what a person reads of it in the + of the line of views: what it reads and writes (facts, tables, a form, a file), and a line of what it is;
      // stop: the Stops row of the platform's own page it wears in the line (its form, its file buttons), when it is one of the platform's own pages
      reads: of(i.id, 'reads'), writes: of(i.id, 'writes'), description: atMostOne('hasDescription'), stop: atMostOne('wearsStop'),
      // the group the view picker (view-pick.js) files it under; one an admin added may say none: it is then among the other views
      group: (() => { const said = atMostOne('inGroup'); if (said !== null && !groups.has(said)) throw new Error(`The catalog (${file.name}) says the visualizer ${i.id} is inGroup ${said}, which it does not state to be a ViewGroup (those are ${[...groups].join(', ') || 'none'})`); return said; })(),
      // whether the world's graph stands beside it (owner, 2026-12-20: "The visualizer should be able to choose if it needs the world graph on the right
      // or not"): its maker says showsGraphBeside false (the Graph view, which IS that graph); none said, it does
      graphBeside: (() => { const said = atMostOne('showsGraphBeside'); if (said === null) return true; if ([true, 'true'].includes(said)) return true; if ([false, 'false'].includes(said)) return false;
        throw new Error(`The catalog (${file.name}) says the visualizer ${i.id} showsGraphBeside "${said}": it is true or false`); })(),
      // the widgets it implements, each with the terms it reads
      widgets: Object.fromEntries(of(i.id, 'implements').map((w) => [w, bindings[w] ?? (() => { throw new Error(`The catalog (${file.name}) says the visualizer ${i.id} implements ${w}, which it does not state to be a Widget`); })()])) };
  });
}

// The groups the view picker files the visualizers under (owner, 2027-01-01: "they should be groupable, filtered"): the catalog's individuals of class
// ViewGroup, in its order; a visualizer says which it is in (inGroup).
const viewGroups = (file) => (file.individuals ?? []).filter((i) => (file.facts ?? []).some(([s, p, o]) => s === i.id && p === 'isA' && o === 'ViewGroup')).map((i) => ({ id: i.id, label: i.label }));

// The views a world is shown in, in order (owner, 2026-12-20: "Not every world will need/use the same visualizers. We should be able to add any ... So a
// demo can start with one world, and add the [visualizers] themselves - rather than having them pre-installed"; then: a world starts with 2 or 3 views,
// "its domain-specific visualizer and the Graph, and the Ontology view", and "That list would then become part of both the world, but also each specific
// instance of that world"). The world names them (its __meta__ row world-views, the view part of a saved world: installed by the + of the line, saved,
// undone, carried out in its file as `views`, which a built-in world states); a world that names none is shown in what the catalog says its type starts
// with: the visualizer it `opensIn`, then each it `startsWith`, in the catalog's order. A view the world names and the catalog does not have (a world
// brought from a platform with another catalog) is kept, as missing, and its tab says so. available: the catalog's visualizers not installed, the ones
// the type `offersNext` first (Docs, Discuss), then the rest in the catalog's order. `shows` says only which visualizers may be suggested for a type: any
// visualizer can be installed in any world.
export function viewsOf(ws, worldsDir, type, named, { file: given } = {}) {
  const file = given ?? catalogFile(ws, worldsDir);
  const all = visualizers(ws, worldsDir, { file });
  const byId = new Map(all.map((v) => [v.id, v]));
  const [opens, ...rest] = visualizersFor(ws, worldsDir, type, { file });
  // (the opener said again among what the type starts with is the first view either way, and no second one: 2026-12-31, a catalog somebody had saved said
  // World opens in the Graph and starts with it, and a world of that type did not open)
  const said = (property) => (file.facts ?? []).filter(([s, p, o]) => s === type && p === property && o !== opens.id).map(([, , o]) => {
    if (!rest.some((v) => v.id === o)) throw new Error(`The catalog (${file.name}) says a world of type ${type} ${property} ${o}, which is no other visualizer that shows ${type} (those are ${rest.map((v) => v.id).join(', ') || 'none'})`);
    return o;
  });
  // (HermiT's validator is the second tab of every world that names no views, as it is of every built-in world: owner, 2026-12-28, "HermiT should be a standard 2nd tab on every starter world")
  const own = [opens.id, ...said('startsWith')], ids = named.length ? named : rest.some((v) => v.id === 'Validator') ? [own[0], 'Validator', ...own.slice(1).filter((id) => id !== 'Validator')] : own;
  const views = ids.map((id) => byId.get(id) ?? { id, label: id, missing: true, canShow: false, reads: [], writes: [], description: null, stop: null, group: null, graphBeside: true, shows: [], implements: [], widgets: {} });
  const next = said('offersNext'), left = all.filter((v) => !ids.includes(v.id));
  return { type, named: named.length > 0, groups: viewGroups(file), views, available: [...next.map((id) => byId.get(id)).filter((v) => left.includes(v)), ...left.filter((v) => !next.includes(v.id))] };
}

// The picture of a type of world: the portrait the catalog's individual of that WorldType wears (a world that states no picture of its own is shown
// with it, on home's cards). A type the catalog draws no picture for is an error that says so.
export function typePicture(ws, worldsDir, type, { file: given } = {}) {
  const file = given ?? catalogFile(ws, worldsDir);
  const isType = (file.facts ?? []).some(([s, p, o]) => s === type && p === 'isA' && o === 'WorldType');
  const spec = (file.individuals ?? []).find((i) => i.id === type)?.portrait;
  if (!isType || !spec) throw new Error(`The catalog (${file.name}) has no picture for the type of world ${type}: its individual ${type}, a WorldType, wears no portrait`);
  return spec;
}

// The portrait each individual of the catalog wears, by its id: the large picture of a visualizer in the view picker is its individual's.
export const portraitsInCatalog = (ws, worldsDir, { file: given } = {}) => Object.fromEntries(((given ?? catalogFile(ws, worldsDir)).individuals ?? []).filter((i) => i.portrait).map((i) => [i.id, i.portrait]));

// The page of a visualizer hosted outside: none yet, or exactly one whole http(s) address.
function outsidePage(file, id, pages) {
  if (!pages.length) return null;
  if (pages.length > 1) throw new Error(`The catalog (${file.name}) states ${pages.length} values of hasPage for the visualizer ${id}; it needs one at most`);
  let url;
  try { url = new URL(pages[0]); } catch { url = null; }
  if (!url || !['http:', 'https:'].includes(url.protocol)) throw new Error(`The catalog (${file.name}) says the visualizer ${id} is hosted outside the platform at "${pages[0]}": that is a whole http(s) address (https://example.org/visualizer/)`);
  return url.href;
}
