// The taxonomy of a type of world: the classes, kinds of fact, axioms, defined classes and links to other vocabularies that every world of
// the type stands on, before its own file says a word (worlds/types/<Type>.taxonomy.json).
//
// Owner, 2026-12-31: "Any time I see 'towns' or 'big school' I know that is a legacy holdover", and of a world started from scratch: "100% of the
// town stuff should be gone". Until this date the Town's taxonomy (is parent of, attends, has role ...; Person, Building, School, Student; Big
// school, Empty building) was "the platform's own": rows of the build's rulebook, laid under EVERY world and hidden where a world did not use
// them (world-kinds.mjs). A Pizza world carried a school it could not see. Now a type has its taxonomy and a world is laid over its type's
// only: a Pizza world, a Process, the platform's own catalog and a world started from scratch (type World) stand on nothing but the one kind of
// fact that states a class (isA). The Town's is what the build's rows were; a garage's is the person, the building and the friend it uses.
//
// This module is the ONE reader. worldfile.mjs (a file laid, and written out), layworld.mjs (a saved world's rows laid), world-kinds.mjs (what a
// world holds of it) and owl.mjs ask it, by the world's type; nobody reads "the platform's own" out of whichever world the rulebook file holds.
// The rows are rulebook rows, field for field (a taxonomy's row is no world's: IsCarried is never true).
import fs from 'node:fs';

export const TAXONOMY_FORMAT = 'effortless-taxonomy/1';
// The tables a taxonomy has rows of, each with its key.
export const TAXONOMY_TABLES = { Things: 'ThingId', Properties: 'PropertyId', PropertyAxioms: 'PropertyAxiomId', ClassDefinitions: 'ClassDefinitionId', VocabularyLinks: 'VocabularyLinkId' };
// ... and how the type's gear reads (a file may leave them out): the headings its picks stand under (PickGroups) and what ticking one brings with it (PickLinks),
// which a world's page is given in place of the build's rows; and the rules in the type's own words (Rules: each a RuleId with the fields laid over the
// build's row, its Explanation and its PickGroup), so that outside a town "Inverse" is not explained with a parent and a child, under the heading Family.
export const GEAR_TABLES = { PickGroups: 'PickGroupId', PickLinks: 'PickLinkId', Rules: 'RuleId' };
const DIR = new URL('../../worlds/types/', import.meta.url);

// The type a world is when its file, or its saved world row, names none: a file written before a world had a type is a town.
export const TYPE_OF_BEFORE = 'Town';
export const typeOfRows = (ws) => ws.rows('Graphs')[0]?.WorldType || TYPE_OF_BEFORE;

// The taxonomy of a type: { type, Things, Properties, PropertyAxioms, ClassDefinitions, VocabularyLinks }, each the rows as the file has them (a fresh
// copy each time: a caller may change what it is given). A type with no file is refused by name: nothing stands in for a taxonomy.
export function taxonomyOf(type) {
  const path = new URL(`${type}.taxonomy.json`, DIR);
  if (!fs.existsSync(path)) throw new Error(`There is no taxonomy for the world type ${type}: worlds/types/${type}.taxonomy.json says what every world of a type stands on (it has ${typesWithATaxonomy().join(', ')})`);
  const file = JSON.parse(fs.readFileSync(path, 'utf8'));
  const where = `worlds/types/${type}.taxonomy.json`;
  if (file.format !== TAXONOMY_FORMAT) throw new Error(`${where} says its format is ${JSON.stringify(file.format)}; this build reads ${JSON.stringify(TAXONOMY_FORMAT)}`);
  if (file.type !== type) throw new Error(`${where} says it is the taxonomy of ${JSON.stringify(file.type)}`);
  for (const [name, key] of Object.entries(TAXONOMY_TABLES)) {
    if (!Array.isArray(file[name])) throw new Error(`${where} has no list ${name}: a taxonomy has ${Object.keys(TAXONOMY_TABLES).join(', ')}`);
    for (const row of file[name]) {
      if (row?.[key] == null || row[key] === '') throw new Error(`${where} has a row of ${name} with no ${key}`);
      if (row.IsCarried === true) throw new Error(`${where} marks ${name} ${row[key]} as carried: a taxonomy's row is the type's, never one world's`);
    }
    if (new Set(file[name].map((row) => row[key])).size !== file[name].length) throw new Error(`${where} has one ${key} twice in ${name}`);
  }
  for (const [name, key] of Object.entries(GEAR_TABLES)) {
    if (file[name] === undefined) file[name] = [];
    if (!Array.isArray(file[name]) || file[name].some((row) => row?.[key] == null || row[key] === '')) throw new Error(`${where} has a ${name} that is not a list of rows, each with its ${key}`);
  }
  if (file.Things.some((t) => t.Kind !== 'class')) throw new Error(`${where} has a row of Things that is no class: a taxonomy has no individuals`);
  if (file.Properties.filter((p) => p.PropertyKind === 'type').length !== 1) throw new Error(`${where} needs exactly one kind of fact of PropertyKind type (the one that states a class)`);
  return file;
}

export function typesWithATaxonomy() {
  return fs.readdirSync(DIR).filter((f) => f.endsWith('.taxonomy.json')).map((f) => f.slice(0, -'.taxonomy.json'.length)).sort();
}

// The ids of a type's taxonomy: { classes, properties, axioms, definitions } (each a Set).
export function taxonomyIds(type) {
  const t = taxonomyOf(type);
  return { classes: new Set(t.Things.map((c) => c.ThingId)), properties: new Set(t.Properties.map((p) => p.PropertyId)), axioms: new Set(t.PropertyAxioms.map((a) => a.PropertyAxiomId)), definitions: new Set(t.ClassDefinitions.map((d) => d.ClassDefinitionId)) };
}
