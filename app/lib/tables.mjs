// The world as ordinary tables: written from the live rows by the platform, and taken back as what they say.
//
// What is saved is one rulebook, the ontology form (things, properties, axioms, statements). The catalog tool
// rulebook-to-ontology (its runtime is in the platform, and in app/platform/ on a published site) writes that rulebook
// as Individuals, a table for each property and the formulas that conclude what the axioms state: the same call as
// the build step `worldtables`, here on the rows as they are now. The way back is the platform's too: the tables are
// written as the ontology they state (OWL), which is laid over the live rows the way an OWL file is (lib/owl.mjs),
// and what their one Reasoning row says (which rules are on, which properties are part of the ontology, each
// setting) is read by the tool's `reasoning.py said`.
//
// Nothing is decided here: no table of the tables is named, and no rule is known. This module hands rows to the
// platform and hands back what it answers.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ensurePythonPackages } from './engines.mjs';

const RUNTIME = 'rulebook-to-ontology/runtime';
// As the build step worldtables asks for them: no rule concludes a self link, and a switch for each property.
const AS_BUILT = ['--reasoning', '--no-self-links', '--property-switches'];

export function createTables({ concepts, owl }) {
  let lastWritten = null;       // { read, text }: what the writer was handed last (a hash of it) and what it wrote
  return {
    available: concepts.available,

    // The live rows as tables with their reasoning, as rulebook text. What the platform's writer reads is the facts in effect and the rest of the ontology's own
    // rows: when those are what it read last time, its text is what it wrote then, and it is not run again (a change that is no change to them, an Undo to
    // them as they were, the same rows asked for through another engine that says the same). It is run once for what it has not read.
    rulebook: (engine) => concepts.inTemp(async (dir) => {
      const { doc } = await concepts.ontology(engine, { facts: true });
      const read = crypto.createHash('sha256').update(JSON.stringify(doc)).digest('hex');
      if (lastWritten?.read === read) return lastWritten.text;
      await ensurePythonPackages();      // the tool writes the ontology as OWL on the way, with rdflib
      const out = path.join(dir, 'tables.json');
      await concepts.platform(`${RUNTIME}/ontology_to_rulebook.py`, [concepts.put(dir, 'ontology.json', doc), out, ...AS_BUILT], { packages: true });
      const text = fs.readFileSync(out, 'utf8');
      lastWritten = { read, text };
      return text;
    }),

    // The closed-world checks of the tables (SHACL), as the platform writes them from what the tables' own Schema rows say: which table is a
    // relationship, which cell holds one value, which class a link's two ends are of. Handed the tables as rulebook text.
    shapes: (text) => concepts.inTemp(async (dir) => {
      await ensurePythonPackages();
      await concepts.platform(`${RUNTIME}/rulebook_to_ontology.py`, [concepts.put(dir, 'world.json', JSON.parse(text)), dir], { packages: true });
      const shapes = path.join(dir, 'world.shapes.ttl');
      if (!fs.existsSync(shapes)) throw new Error('rulebook-to-ontology wrote no SHACL shapes for the world\'s tables');
      return fs.readFileSync(shapes, 'utf8');
    }),

    // A tables rulebook that came back from a file format (a workbook somebody edited, LinkML data): the ontology
    // it states is laid over the live rows, and what its one Reasoning row says is returned for the caller to apply
    // (said: { rules: { rule: on? }, properties: { property: part of the ontology? }, settings: { setting: value } }).
    take: (engine, file) => concepts.inTemp(async (dir) => {
      await ensurePythonPackages();
      await concepts.platform(`${RUNTIME}/rulebook_to_ontology.py`, [file, dir], { packages: true });
      const turtle = path.join(dir, `${path.basename(file).replace(/\.json$/, '')}.ttl`);
      if (!fs.existsSync(turtle)) throw new Error(`rulebook-to-ontology wrote no ${path.basename(turtle)} for the tables it was handed`);
      const said = JSON.parse(await concepts.platform(`${RUNTIME}/reasoning.py`, ['said', file]));
      // (laid over every row, as `rulebook` above writes the tables from every row: owl.mjs `take`)
      return { ...(await owl.take(engine, fs.readFileSync(turtle, 'utf8'), { everyRow: true })), said };
    }),
  };
}
