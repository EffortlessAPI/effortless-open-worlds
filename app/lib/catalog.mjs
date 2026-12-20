// The platform's catalog of visualizers, read from the built-in world of type Administration (towns/administration.town.json: "The Platform"),
// where a visualizer is an individual stated to be of the class Visualizer, with a value hasPage (its address) and hosting (in-page or external),
// links shows (the types of world it can show) and implements (widgets). Only STATED facts are read: no reasoning is needed. The world is found by
// its type through the one reader of town files (townfile.mjs), never by a file name.
import { builtInTowns } from './townfile.mjs';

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

export function visualizers(ws, townsDir, { file: given } = {}) {
  let file = given;
  if (!file) {
    const worlds = builtInTowns(ws, townsDir).filter((t) => t.worldType === CATALOG_TYPE);
    if (worlds.length !== 1) throw new Error(`The catalog of visualizers is the built-in world of type ${CATALOG_TYPE}, and the rulebook's TownTemplates rows hold ${worlds.length} of them (it needs exactly one)`);
    file = worlds[0].read();
  }
  const facts = file.facts ?? [];
  const bindings = widgetBindings(file);
  const of = (subject, property) => facts.filter(([s, p]) => s === subject && p === property).map((f) => f[2]);
  const one = (subject, property) => {
    const values = of(subject, property);
    if (values.length !== 1) throw new Error(`The catalog (${file.name}) states ${values.length} values of ${property} for the visualizer ${subject}; it needs exactly one`);
    return values[0];
  };
  const found = (file.individuals ?? []).filter((i) => facts.some(([s, p, o]) => s === i.id && p === 'isA' && o === 'Visualizer'));
  if (!found.length) throw new Error(`The catalog (${file.name}) states no individual to be a Visualizer`);
  // (a visualizer hosted outside has no page of this platform, so it states none)
  return found.map((i) => {
    const hosting = one(i.id, 'hosting');
    if (!HOSTING.includes(hosting)) throw new Error(`The catalog says the visualizer ${i.id} is hosted "${hosting}": it is ${HOSTING.join(' or ')}`);
    return { id: i.id, label: i.label, page: hosting === 'in-page' ? one(i.id, 'hasPage') : (of(i.id, 'hasPage')[0] ?? null), hosting, shows: of(i.id, 'shows'), implements: of(i.id, 'implements'),
      // the widgets it implements, each with the terms it reads
      widgets: Object.fromEntries(of(i.id, 'implements').map((w) => [w, bindings[w] ?? (() => { throw new Error(`The catalog (${file.name}) says the visualizer ${i.id} implements ${w}, which it does not state to be a Widget`); })()])) };
  });
}
