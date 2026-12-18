// The town's tables, computed in the running app by their own engine.
//
// The tables are written from the live rows by the platform (lib/tables.mjs), formulas included. Their engine is the
// TypeScript the catalog's rulebook-to-typescript writes for those tables, as the stored rulebook's own engine is the
// TypeScript written for it. Which tables there are follows the ontology: a kind of fact somebody adds is a new table,
// so the engine is made for the tables' fields, and made again when they change. The one the build made
// (town-tables/engine/) is used while the fields are the build's; any other is written and compiled once into a
// folder of this running app's own, named for what the fields say, and kept for the process: it is a pure function of
// those fields, so the same fields give the same engine however often they come back.
//
// What the engine says is read through the tables' own ERBFactSources and ERBCheckSources rows (which table and field
// hold each kind of fact): no table of the tables is named here, and nothing here decides what follows from what.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { compileEngine } from './compile-engine.mjs';

const isTable = (t) => t && typeof t === 'object' && Array.isArray(t.schema);
const STORED = new Set(['raw', 'relationship']);
// What the tables' fields say, as one name: every table's fields with their formulas, and nothing of the rows.
const fieldsHash = (model) => crypto.createHash('sha256')
  .update(JSON.stringify(Object.entries(model).filter(([, t]) => isTable(t)).map(([name, t]) => [name, t.schema]))).digest('hex');

export function createTablesEngine({ tables, ws, projectDir, workDir, effortless }) {
  const built = path.join(projectDir, 'town-tables');
  const compilerHome = path.join(projectDir, 'effortless-typescript');
  let builtHash = null;
  const hashOfBuild = () => (builtHash ??= fieldsHash(JSON.parse(fs.readFileSync(path.join(built, 'effortless-rulebook.rulebook.json'), 'utf8'))));
  const engines = new Map();      // what the fields say -> the engine made for them (a promise, so two askers share one making)
  let last = null;                // the answer for the rows as they are, until a row changes (as the stored rulebook's engines keep theirs)

  function engineFor(model) {
    const key = fieldsHash(model);
    if (!engines.has(key)) {
      engines.set(key, (async () => {
        let file = path.join(built, 'engine', 'dist', 'erb_sdk.js');
        let made = 'the build';
        if (key !== hashOfBuild() || !fs.existsSync(file)) {
          const dir = path.join(workDir, key.slice(0, 16));
          file = path.join(dir, 'dist', 'erb_sdk.js');
          made = 'this app';
          if (!fs.existsSync(file)) {
            fs.mkdirSync(dir, { recursive: true });
            fs.writeFileSync(path.join(dir, 'tables.json'), JSON.stringify(model));
            await effortless(['rulebook-to-typescript', '-i', 'tables.json'], dir);
            compileEngine(dir, compilerHome);
          }
        }
        const sdk = await import(pathToFileURL(file).href);
        if (typeof sdk.evaluate !== 'function') throw new Error(`${file} has no evaluate(): it was written by a rulebook-to-typescript older than 2026-11-26`);
        return { sdk, key, made };
      })());
      engines.get(key).catch(() => engines.delete(key));      // a making that failed is tried again by the next asker
    }
    return engines.get(key);
  }

  // The tables for the rows as they are, and every value their engine computes.
  async function answer(engine) {
    const version = ws.version;
    if (last && last.version === version && last.engine === engine) return last;
    const model = JSON.parse(await tables.rulebook(engine));
    const { sdk, key, made } = await engineFor(model);
    const rows = Object.fromEntries(Object.entries(model).filter(([, t]) => isTable(t)).map(([name, t]) => {
      const kept = t.schema.filter((f) => STORED.has(f.type || 'raw')).map((f) => f.name);
      return [name, t.data.map((r) => Object.fromEntries(kept.map((f) => [f, r[f] ?? null])))];
    }));
    const started = performance.now();
    const computed = sdk.evaluate(rows);
    const ms = Math.round((performance.now() - started) * 10) / 10;
    // The rows moved while the tables were written: this answer is for rows that are gone, so it is not kept.
    const mine = { version, engine, model, computed, ms, fields: key.slice(0, 16), madeBy: made };
    if (ws.version === version) last = mine;
    return mine;
  }

  return {
    // The facts that hold in the tables, the checks that fail and the totals, read through the tables' own contract.
    async facts(engine) {
      const { model, computed, ms, fields, madeBy } = await answer(engine);
      const links = [], classes = [], checks = [];
      for (const s of model.ERBFactSources.data) {
        for (const row of computed[s.TableName]) {
          if (row[s.HoldsField] !== true) continue;
          const said = { words: s.Words, stated: s.StatedField ? row[s.StatedField] === true : false,
            concluded: s.ConcludedField ? row[s.ConcludedField] === true : false, rules: s.Rules ? s.Rules.split(', ') : [] };
          if (s.Kind === 'class') classes.push({ class: s.Term, individual: row[s.SubjectField], ...said });
          else links.push({ property: s.Term, subject: row[s.SubjectField], object: row[s.ObjectField], ...said });
        }
      }
      for (const c of model.ERBCheckSources.data) {
        for (const row of computed[c.TableName]) if (row[c.FlagField] === true) checks.push({ kind: c.Kind, terms: c.Terms, subject: row[c.SubjectField], object: c.ObjectField ? row[c.ObjectField] : null });
      }
      const world = computed.Reasoning[0];
      const totals = Object.fromEntries(['CountOfStatedFacts', 'CountOfConclusions', 'CountOfContradictions', 'CountOfViolations', 'IsConsistent'].map((f) => [f, world[f]]));
      return { ms, fields, madeBy, links, classes, checks, totals, gaps: model.ERBReasoningGaps.data.map((g) => ({ axiom: g.Axiom, why: g.Why })) };
    },
    // Every table of the tables with every computed value, for a page that lists them.
    async rows(engine) { const { model, computed, ms } = await answer(engine); return { ms, tables: Object.keys(model).filter((name) => isTable(model[name])), rows: computed }; },
  };
}
