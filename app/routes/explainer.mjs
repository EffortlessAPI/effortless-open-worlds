// The explainer's page and its actions (a fact, a rule, a scenario, the engine), the world a copy of the site is handed by the
// front and what it gives back, and a copy getting ready.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { HERE, SLUG, START_SCRIPT, FRONT, AS_WORLD } from '../core/env.mjs';
import { ws, engines, explainer, pictureUses, viewUses, tablesEngine, runningEngine, runOn, engineOf, fill, cliEnv } from '../core/rows.mjs';
import { route, action, takeFiles, layHere, savedAfter, rowsNow, worldNow } from '../core/state.mjs';
import { fromFront, signIn, idleFor } from './door.mjs';

// ------------------------------------------------------------------ the explainer
// (The front's door is drawn before anybody is signed in: its few words are said here, with the health check, which is open.) The landing page around the
// door (owner, 2026-12-15: the designer's own landing page, with its film and its shorts) is every PageTexts row whose key starts landing-: a short more is
// a row (landing-short-<n>-title and -url), never code.
const DOOR_WORDS = ['brand', 'brand-tagline', 'home-join-title', 'home-join-hint', 'home-join-go', 'home-join-done'];
const doorWords = () => ({ ...Object.fromEntries(DOOR_WORDS.map((k) => [k, explainer.text(k)])),
  ...Object.fromEntries(ws.rows('PageTexts').filter((r) => r.PageTextId.startsWith('landing-')).map((r) => [r.PageTextId, r.Text])) });
// The landing page's tour of the ten forms is the Stops rows themselves (owner, 2026-12-17: "a full how to on the world"), never a second list of them.
const doorStops = () => [...ws.rows('Stops')].sort((a, b) => a.Number - b.Number).map(({ StopId, Number: number, Label, Shows }) => ({ id: StopId, number, label: Label, shows: Shows }));
let catalogHanded = null;                // a copy: { file, from } or { error } handed by the front; null: no admin has saved a catalog
// ------------------------------------------------------------------ a copy getting ready (the person's world engine)
// Once it answers, a copy checks each thing a world needs, one after another, and says how each went: the front shows the list while the person waits
// (owner, 2026-12-15: "a status at the bottom of the page, explaining that it is starting their world: moving them in, setting up ontologies: postgres,
// owl/shacl, ontology & concept editors, excel integration, documentation, street view"). Each check does the real thing where it can: an engine computes
// the whole world once (which is also its warm-up), the documentation and the street are the files this copy serves, the editors and Excel are the
// command they run. What the container did before this app started (its Postgres, the two databases) the entrypoint writes to WORLD_BOOT_LOG, one
// JSON line a step. A check that fails is said on its step and does not stop the world. The words are `boot-*` in PageTexts.
// Four steps, in words a person reads (owner, 2026-12-15: "about 5 steps ... With moving everyone in as the last step"; the first, breaking ground, is the
// front's: the workload made and its container started). Each step does the real things behind it, one after another, and its note says how they went.
const BOOT_STEPS = ['foundations', 'rules', 'tools', 'moving-in'];
const BOOT = { steps: new Map(BOOT_STEPS.map((id) => [id, { id, state: 'waiting', note: '' }])), done: false };
const bootLog = () => {
  const file = process.env.WORLD_BOOT_LOG;
  if (!file || !fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((line) => JSON.parse(line));
};
const hasCommand = (name) => String(cliEnv().PATH || '').split(path.delimiter).some((f) => f && fs.existsSync(path.join(f, name)));
const seconds = (ms) => `${(ms / 1000).toFixed(1)} s`;
async function bootChecks() {
  // A step's parts: each [words, check]; the note is each part's words and its time, or why it failed. One failed part fails the step, never the world.
  const step = async (id, parts) => {
    const at = BOOT.steps.get(id);
    at.state = 'working';
    const said = [];
    let failed = false;
    for (const [words, check] of parts) {
      const began = Date.now();
      try { await check(); said.push(`${words} ${seconds(Date.now() - began)}`); }
      catch (e) { failed = true; said.push(`${words}: ${e.message}`); console.error(`getting ready, ${id}, ${words}: ${e.message}`); }
      at.note = said.join(' · ');
    }
    at.state = failed ? 'failed' : 'done';
  };
  const label = (id) => explainer.text(`engine-short-${id}`);
  const computes = (id) => async () => {
    await explainer.page(engines.get(id));                              // the ontology, on this engine
    await tablesEngine.facts(engines.get(id), id);                      // and the world's tables
  };
  await step('foundations', [[label('postgres'), computes('postgres')]]);
  await step('rules', [[label('typescript'), computes('typescript')], [label('owl'), computes('owl')]]);
  await step('tools', [
    [explainer.text('boot-part-editors'), async () => {
      if (!fs.existsSync(START_SCRIPT)) throw new Error(`${START_SCRIPT} is not in this copy: the editors start from it`);
      if (!hasCommand('effortless')) throw new Error('the effortless command is not in this copy: the editors build with it');
    }],
    [explainer.text('boot-part-excel'), () => new Promise((resolve, reject) => {
      if (!hasCommand('effortless')) return reject(new Error('the effortless command is not in this copy: Excel goes out and in through it'));
      const child = spawn('effortless', ['-version'], { env: cliEnv(), stdio: ['ignore', 'ignore', 'ignore'] });
      const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new Error('effortless -version did not answer within 30 s')); }, 30000);
      child.on('error', (e) => { clearTimeout(timer); reject(e); });
      child.on('close', (code) => { clearTimeout(timer); code === 0 ? resolve() : reject(new Error(`effortless -version ended with ${code}`)); });
    })],
    [explainer.text('boot-part-docs'), async () => {
      const missing = ['public/rulespeak/documentation.html', 'public/world-docs/documentation.html'].filter((f) => !fs.existsSync(path.join(HERE, f)));
      if (missing.length) throw new Error(`${missing.join(' and ')} ${missing.length === 1 ? 'is' : 'are'} not in this copy`);
    }],
  ]);
  await step('moving-in', [[explainer.text('boot-part-street'), async () => {
    if (!fs.existsSync(path.join(HERE, 'public', 'street', 'street.js'))) throw new Error('the street\'s pages are not in this copy');
    await worldNow({ get: () => undefined, query: {} });
  }]]);
  BOOT.done = true;
}

export function mount(app) {
app.get('/api/health', route(async () => ({ ok: true, project: SLUG, engines: await engines.list(), front: FRONT, ...(AS_WORLD ? { idleMs: idleFor() } : {}),
  ...(FRONT ? { door: { mode: signIn.mode, words: doorWords(), stops: doorStops() } } : {}) })));
app.get('/api/page', route(async (req) => { await takeFiles(engineOf(req)); return explainer.page(engineOf(req)); }));
app.get('/api/rows', route(async () => ws.data));        // stored rows, for the explainer's witness
app.get('/api/engines', route(async () => ({ engines: await engines.list(), defaultId: engines.defaultId(), engine: runningEngine() })));
// A copy is handed its world by the front: a rulebook (a version of a person's world) laid over this build's own files as their version 1, by the one
// function that does that (layworld.mjs), and the app begins again from its files. Whatever was saved or changed in the copy before is gone: it is that world now.
app.post('/api/world', route(async (req) => {
  if (!fromFront(req)) throw new Error('Only the site that started this copy hands it a world');
  // the platform's catalog as the front read it when the house was opened (savedCatalog): null while no admin has saved one
  // The catalog comes with the world and goes with it: it is taken before the world is laid (laying reads it), and given back when the laying fails, as write() gives back the rows.
  const catalogWas = catalogHanded;
  if (req.body && 'catalog' in req.body) catalogHanded = req.body.catalog ?? null;
  if (req.body && 'pictureUses' in req.body) pictureUses.handed(req.body.pictureUses);        // (what the whole app used last, lib/uses.mjs)
  if (req.body && 'viewUses' in req.body) viewUses.handed(req.body.viewUses);
  try { return await layHere(req.body ?? {}, { files: true, engine: engineOf(req) }); } catch (e) { catalogHanded = catalogWas; throw e; }
}));
// What was saved in this copy since it was handed its world: each version after 1, with its rows, for the front to keep in the person's own list.
app.get('/api/world/saved', route(async (req) => {
  if (!fromFront(req)) throw new Error('Only the site that started this copy reads what was saved in it');
  return { ...await savedAfter(Number(req.query.after ?? 1)), pictureUses: await pictureUses.own(), viewUses: await viewUses.own() };       // (and the pictures and views used here, for the app's own lists)
}));
// The world as it is in this copy when it is not all saved: the front parks it when another world is opened in this copy, and lays it back when this one
// is opened again (owner, 2026-12-15: unsaved changes are kept for later).
app.get('/api/world/now', route(async (req) => {
  if (!fromFront(req)) throw new Error('Only the site that started this copy reads its rows');
  return rowsNow();
}));
app.get('/api/world/boot', route(async (req) => {
  if (!fromFront(req)) throw new Error('Only the site that started this copy asks how it is getting ready');
  const container = new Map(bootLog().map((x) => [x.id, x]));
  return { done: BOOT.done, steps: BOOT_STEPS.map((id) => (BOOT.steps.get(id).state === 'waiting' && container.has(id) ? { ...container.get(id), id } : BOOT.steps.get(id))) };
}));
// The engine the world runs on from now on (the header's settings, a house's own pick). An engine that is not available is refused, with its reason.
app.post('/api/engine', route(async (req) => {
  const id = String(req.body?.id ?? ''), mine = (await engines.list()).find((e) => e.id === id);
  if (!mine) throw new Error(`The rulebook has no engine ${JSON.stringify(id)}`);
  if (!mine.ok) throw new Error(fill(explainer.text('engine-unavailable'), { engine: mine.label, reason: mine.reason }));
  return { engine: runOn(id) };
}));
app.post('/api/facts/:id/switch', action((req, engine) => explainer.switchFact(engine, req.params.id, !!req.body.on)));
app.post('/api/facts/:id/remove', action((req, engine) => explainer.removeFact(engine, req.params.id)));
app.post('/api/facts', action((req, engine) => explainer.addFact(engine, req.body)));
app.post('/api/rules/:id/switch', action((req) => explainer.switchRule(req.params.id, !!req.body.on)));
app.post('/api/scenarios/:id/run', action((req, engine) => explainer.runScenario(engine, req.params.id)));
app.post('/api/conformance', route(() => engines.compare()));
// The line of stops, where the app opens: the rulebook's Stops rows in their order (/ draws one; the
// header of a stop draws the line). A rulebook with no stops says so.
app.get('/api/stops', route(async (req) => {
  const stops = (await engineOf(req).read('Stops', ['StopId', 'Number', 'Name', 'Label', 'ChipLabel', 'Shows', 'Adds', 'EditorPath', 'Form', 'FileKind', 'OpensAlone'])).sort((a, b) => a.Number - b.Number);
  if (!stops.length) throw new Error('The rulebook has no Stops rows: there is no line of stops to show');
  return { stops };
}));
app.get('/api/tools', route(async (req) => ({ tools: explainer.tools(String(req.query.form ?? '')) })));   // one form's tools panel

}

export { BOOT_STEPS, bootChecks, catalogHanded };
