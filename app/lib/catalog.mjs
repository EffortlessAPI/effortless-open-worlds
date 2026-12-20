// The platform's catalog of visualizers, read from the built-in world of type Administration (towns/administration.town.json: "The Platform"),
// where a visualizer is an individual stated to be of the class Visualizer, with a value hasPage (its address) and hosting (in-page or external),
// links shows (the types of world it can show) and implements (widgets). Only STATED facts are read: no reasoning is needed. The world is found by
// its type through the one reader of town files (townfile.mjs), never by a file name.
import { builtInTowns } from './townfile.mjs';

export const CATALOG_TYPE = 'Administration';
const HOSTING = ['in-page', 'external'];

export function visualizers(ws, townsDir) {
  const worlds = builtInTowns(ws, townsDir).filter((t) => t.worldType === CATALOG_TYPE);
  if (worlds.length !== 1) throw new Error(`The catalog of visualizers is the built-in world of type ${CATALOG_TYPE}, and the rulebook's TownTemplates rows hold ${worlds.length} of them (it needs exactly one)`);
  const file = worlds[0].read();
  const facts = file.facts ?? [];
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
    return { id: i.id, label: i.label, page: hosting === 'in-page' ? one(i.id, 'hasPage') : (of(i.id, 'hasPage')[0] ?? null), hosting, shows: of(i.id, 'shows'), implements: of(i.id, 'implements') };
  });
}
