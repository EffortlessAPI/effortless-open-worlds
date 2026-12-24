// Each form of the rulebook (the ontology form, the concept form, the world's tables) out to a file format and back, by the
// catalog's own tools: Excel and LinkML (FORMS), and each form as a rulebook file.
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { rulebookWithRows, readHub, storedRows, layOut } from '../lib/hub.mjs';
import { SLUG, RUN_DIR, PORT } from '../core/env.mjs';
import { ws, concepts, tables, explainer, engineOf, fill, effortless, saidByTables } from '../core/rows.mjs';
import { route, write, madeSince } from '../core/state.mjs';
import { jobs, startJob } from './jobs.mjs';

// What a job makes (a workbook to download, a file being imported) is in a folder of this running app's own, named for its port. Until 2026-12-17 every
// app started from this folder shared .run/<kind>, and each job began by emptying it: an app a test started emptied the folder under the owner's app
// between "exported" and the download, so the page said a workbook was downloaded and there was no file (exports-are-each-apps-own.test.mjs).
const freshDir = (name) => { const dir = path.join(RUN_DIR, String(PORT), name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true }); return dir; };
// The live rows as a rulebook, taken when the job is asked for (not when it gets round to it).
const liveRulebookText = () => JSON.stringify(rulebookWithRows(ws.hub, ws.data), null, 1);

// ------------------------------------------------------------------ a rulebook out to a file format, and back
// Excel and LinkML, both ways, for each form: the routes are with the forms, further down (FORMS).
// Tables, fields and formulas a workbook changed are reported, not applied: an import loads stored rows.
function schemaDifferences(tables, imported) {
  const differs = [];
  for (const [name, table] of Object.entries(tables)) {
    const other = imported.tables[name];
    if (!other) throw new Error(`The synced rulebook has no table ${name}`);
    for (const f of table.fields) {
      const o = other.byName[f.name];
      if (!o) differs.push(`${name}.${f.name} is missing`);
      else if ((o.formula || '') !== (f.formula || '')) differs.push(`${name}.${f.name}: formula changed`);
    }
    for (const o of other.fields) if (!table.byName[o.name]) differs.push(`${name}.${o.name} is new`);
  }
  return differs;
}

const IMPORT_TIMEOUT_MS = Number(process.env.XLSX_IMPORT_TIMEOUT_MS || 240000);   // a tool answers this rulebook in about 2 s; a cold start adds up to a minute

// ------------------------------------------------------------------ each form out to a file format, and back (the catalog's own tools)
// A form (the ontology form, the concept form, the world's model) is handed to a catalog tool as a rulebook file,
// and a rulebook a tool writes back is taken the form's own way. One description of each form, used by every
// format: Excel (rulebook-to-xlsx, xlsx-to-rulebook) and LinkML (rulebook-to-linkml, linkml-to-rulebook).
//   rulebook(engine): the live rows as a rulebook, taken when the job is asked for (not when it gets round to it).
//   take(engine, file, version, words, more): the rulebook a tool wrote, loaded as unsaved changes. The tool runs
//   outside the write queue, so edits are not held up meanwhile; if the rows changed while it ran, loading its
//   answer would undo that change, so the import refuses. Tables, fields and formulas a file changed are
//   reported, not applied: an import loads stored rows.

const FORMS = {
  ontology: {
    jobs: '', working: 'working-rulebook.json', name: () => SLUG, engine: () => null,
    rulebook: async () => liveRulebookText(),
    take(engine, file, version, words, more) {
      const imported = readHub(file);
      const schemaDiffers = schemaDifferences(ws.tables, imported);
      return write(async () => {
        if (ws.version !== version) throw new Error(explainer.text(words.stale));
        const before = ws.snapshot();
        ws.replaceAll(storedRows(imported));
        const changes = ws.changes();
        return { message: fill(explainer.text(words.imported), { rows: madeSince(before) }), changes, schemaDiffers, ...more };
      });
    },
  },
  // The concept rulebook: an edit made in the file comes back as the matching change of the ontology's rows.
  concept: {
    jobs: 'concept-', working: 'working-concepts.json', name: () => `${SLUG}-concepts`, engine: (req) => engineOf(req),
    rulebook: async (engine) => JSON.stringify((await concepts.view(engine)).concepts, null, 1),
    take(engine, file, version, words) {
      const synced = JSON.parse(fs.readFileSync(file, 'utf8'));
      return write(async () => {
        if (ws.version !== version) throw new Error(explainer.text(words.stale));
        const before = ws.snapshot();
        const result = await concepts.lay(engine, synced);
        const changes = ws.changes();
        return { ...result, message: fill(explainer.text(words.imported), { rows: madeSince(before) }), changes };
      });
    },
  },
  // The world as tables, written from the live rows by the platform with the formulas that conclude what the axioms
  // state (lib/tables.mjs). What a file of them says comes back as the ontology it states, laid over the rows the way
  // an OWL file is, and as what its one Reasoning row says: the platform reads both, and saidByTables applies the row.
  tables: {
    jobs: 'tables-', working: 'working-tables.json', name: () => `${SLUG}-tables`, engine: (req) => engineOf(req),
    rulebook: (engine) => tables.rulebook(engine),
    take(engine, file, version, words, more) {
      return write(async () => {
        if (ws.version !== version) throw new Error(explainer.text(words.stale));
        const before = ws.snapshot();
        const result = await tables.take(engine, file);
        saidByTables(result.said);
        return { message: fill(explainer.text(words.imported), { rows: madeSince(before) }), changes: ws.changes(), imported: result.imported, schemaDiffers: [], ...more };
      });
    },
  },
};
// The rulebook as the rows here make it now, unsaved changes included, laid out the way its file is saved (the file page shows this first, and the file as it is
// saved on request: owner, 2026-12-13, "the rulebook does NOT match the current world"). Each form's own `rulebook` is the one writer of it, as for Excel and LinkML.
// What an import says when it is done, or refused because the rows moved on.
const WORDS = {
  xlsx: { imported: 'admin-imported', stale: 'admin-import-stale' },
  linkml: { imported: 'linkml-imported', stale: 'linkml-import-stale' },
};

export function mount(app) {
for (const [route, form] of [['/api/rulebook.json', FORMS.ontology], ['/api/tables/rulebook.json', FORMS.tables]]) {
  app.get(route, async (req, res) => {
    try { res.type('application/json').send(layOut(JSON.parse(await form.rulebook(engineOf(req))))); } catch (e) { console.error(e.message); res.status(400).json({ error: e.message }); }
  });
}
for (const form of Object.values(FORMS)) {
  const kind = (name) => `${form.jobs}${name}`;

  // Excel out: the live rows through rulebook-to-xlsx; when the job is done the page downloads the workbook.
  app.post(`/api/world-admin/jobs/${kind('export')}`, route(async (req) => {
    const rulebook = await form.rulebook(form.engine(req));
    return startJob(kind('export'), async (job) => {
      const dir = freshDir(kind('xlsx-export'));
      fs.writeFileSync(path.join(dir, form.working), rulebook);
      await effortless(['rulebook-to-xlsx', '-i', form.working], dir);
      const made = fs.readdirSync(dir).filter((f) => f.endsWith('.xlsx'));
      if (made.length !== 1) throw new Error(`rulebook-to-xlsx left ${made.length} workbooks in ${dir}, expected one`);
      const file = `${form.name()}.xlsx`;
      job.downloads = { workbook: { path: path.join(dir, made[0]), name: file } };
      return { file, bytes: fs.statSync(job.downloads.workbook.path).size };
    });
  }));
  // Excel in: the catalog's xlsx-to-rulebook syncs a workbook INTO a rulebook, so it is handed the workbook and a
  // copy of the live rulebook. The body is the workbook whatever its content-type, or none: a browser sends an
  // ArrayBuffer with NO content-type, and express.raw's '*/*' matches only a request that has one.
  app.post(`/api/world-admin/jobs/${kind('import')}`, express.raw({ type: () => true, limit: '30mb' }), route(async (req) => {
    if (!Buffer.isBuffer(req.body) || req.body.length === 0) throw new Error('Send the workbook as the request body');
    const engine = form.engine(req);
    const version = ws.version;     // before the rows are read: a change that lands meanwhile makes the import stale
    const workbook = req.body, rulebook = await form.rulebook(engine);
    return startJob(kind('import'), async () => {
      const dir = freshDir(kind('xlsx-import'));
      const target = path.join(dir, form.working);
      fs.writeFileSync(path.join(dir, 'upload.xlsx'), workbook);
      fs.writeFileSync(target, rulebook);
      await effortless(['xlsx-to-rulebook', '-i', `upload.xlsx,${form.working}`], dir, IMPORT_TIMEOUT_MS);
      // The tool replaces the rulebook it was handed with the synced one and says what it did
      // in xlsx-sync-summary.json (the same contract the generated rulebook editor's import uses).
      const summaryFile = path.join(dir, 'xlsx-sync-summary.json');
      if (!fs.existsSync(summaryFile)) throw new Error('xlsx-to-rulebook returned no xlsx-sync-summary.json: the installed tool predates workbook-into-rulebook sync');
      const summary = JSON.parse(fs.readFileSync(summaryFile, 'utf8'));
      return form.take(engine, target, version, WORDS.xlsx, { summary });
    });
  }));

  // LinkML out: the form's rulebook as a LinkML schema (a class per table, each formula carried as it is written),
  // and its rows as LinkML data of that schema. The page downloads whichever of the two it asked for.
  app.post(`/api/world-admin/jobs/${kind('linkml-export')}`, route(async (req) => {
    const rulebook = await form.rulebook(form.engine(req));
    return startJob(kind('linkml-export'), async (job) => {
      const dir = freshDir(kind('linkml-export'));
      fs.writeFileSync(path.join(dir, form.working), rulebook);
      await effortless(['rulebook-to-linkml', '-i', form.working], dir);
      const stem = form.working.replace(/\.json$/, '');
      job.downloads = {
        schema: { path: path.join(dir, `${stem}.linkml.yaml`), name: `${form.name()}.linkml.yaml` },
        data: { path: path.join(dir, `${stem}.data.json`), name: `${form.name()}.data.json` },
      };
      for (const made of Object.values(job.downloads)) if (!fs.existsSync(made.path)) throw new Error(`rulebook-to-linkml did not write ${path.basename(made.path)} in ${dir}`);
      return { files: { schema: job.downloads.schema.name, data: job.downloads.data.name } };
    });
  }));
  // LinkML data in: linkml-to-rulebook lays LinkML data INTO a rulebook in place of its rows, so it is handed the
  // data (JSON, or YAML when ?name= says so) and a copy of the live rulebook. The data file is the whole data.
  app.post(`/api/world-admin/jobs/${kind('linkml-import')}`, express.raw({ type: () => true, limit: '30mb' }), route(async (req) => {
    if (!Buffer.isBuffer(req.body) || req.body.length === 0) throw new Error('Send the LinkML data as the request body');
    const upload = /\.ya?ml$/i.test(String(req.query.name ?? '')) ? 'upload.data.yaml' : 'upload.data.json';
    const engine = form.engine(req);
    const version = ws.version;
    const data = req.body, rulebook = await form.rulebook(engine);
    return startJob(kind('linkml-import'), async () => {
      const dir = freshDir(kind('linkml-import'));
      const target = path.join(dir, form.working);
      fs.writeFileSync(path.join(dir, upload), data);
      fs.writeFileSync(target, rulebook);
      await effortless(['linkml-to-rulebook', '-i', `${upload},${form.working}`], dir, IMPORT_TIMEOUT_MS);
      return form.take(engine, target, version, WORDS.linkml, {});
    });
  }));
}
// A finished export's file: the workbook, or (?file=schema | data) one of the two LinkML files.
app.get('/api/world-admin/jobs/:kind/download', (req, res) => {
  const kind = req.params.kind, job = jobs[kind];
  const file = job && !job.running && job.ok ? job.downloads?.[String(req.query.file ?? 'workbook')] : null;
  if (!file) return res.status(400).json({ error: job?.running ? 'The export is still running' : `There is no finished export of that file: start one with POST /api/world-admin/jobs/${kind}` });
  res.download(file.path, file.name);
});

}
