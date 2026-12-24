// The long admin actions, run in the background as jobs, and the one that rebuilds from the rulebook file (the formats' jobs
// are routes/formats.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, RUN_DIR } from '../core/env.mjs';
import { ws, engines, spawnLogged } from '../core/rows.mjs';
import { route, write, startFromFiles } from '../core/state.mjs';

// ------------------------------------------------------------------ jobs: the long admin actions, in the background
// Rebuild, and each form's export and import (Excel, LinkML), take seconds to minutes. Each is a job: its POST
// starts it and answers at once, GET /api/world-admin/jobs/<kind> says how it is going, and the
// page polls that, so the page (and every other request) stays usable while it runs. One
// job of each kind at a time; the last one's outcome stays readable until the next starts.
const JOB_KINDS = new Set(['rebuild', ...['', 'concept-', 'tables-'].flatMap((form) => ['export', 'import', 'linkml-export', 'linkml-import'].map((job) => form + job))]);
const jobs = {};
function startJob(kind, run) {
  if (jobs[kind]?.running) throw new Error(`An ${kind} is already running`);
  const job = jobs[kind] = { kind, running: true, startedAt: new Date().toISOString(), finishedAt: null, ok: null, error: null, result: null };
  const finish = (fields) => Object.assign(job, fields, { running: false, finishedAt: new Date().toISOString() });
  Promise.resolve().then(() => run(job)).then(
    (result) => finish({ ok: true, result: result ?? null }),
    (e) => { console.error(`${kind}: ${e.message}`); finish({ ok: false, error: e.message }); });
  return jobView(job);
}
function jobView(job) {
  const { downloads, ...shown } = job;   // server-side paths stay here
  const until = job.finishedAt ? Date.parse(job.finishedAt) : Date.now();
  return { ...shown, seconds: Math.round((until - Date.parse(job.startedAt)) / 1000) };
}

// ------------------------------------------------------------------ rebuild: effortless build, then the database
const BUILD_LOG = path.join(RUN_DIR, 'build.log');

export function mount(app) {
app.get('/api/world-admin/jobs/:kind', route(async (req) => {
  const kind = req.params.kind;
  if (!JOB_KINDS.has(kind)) throw new Error(`There is no job ${kind}; there are ${[...JOB_KINDS].join(', ')}`);
  const view = jobs[kind] ? jobView(jobs[kind]) : { kind, running: false, startedAt: null, finishedAt: null, ok: null, error: null, result: null, seconds: 0 };
  if (kind === 'rebuild') view.tail = fs.existsSync(BUILD_LOG) ? fs.readFileSync(BUILD_LOG, 'utf8').split('\n').filter((l) => /\*\*\*\*|rror|ailed|\$ |reset\]/.test(l)).slice(-25) : [];
  return view;
}));

app.post('/api/world-admin/jobs/rebuild', route(async () => {
  if (ws.changes().total) throw new Error('There are unsaved changes: save them to the rulebook (or discard them) before rebuilding from it');
  fs.mkdirSync(RUN_DIR, { recursive: true });
  return startJob('rebuild', async () => {
    const log = fs.createWriteStream(BUILD_LOG);
    // tools/build.sh runs every step (the database's last: tools/reset-db.py) and fails when one failed.
    const code = await spawnLogged('bash', [path.join(PROJECT, 'tools/build.sh')], PROJECT, log);
    log.end();
    if (code !== 0) throw new Error(`The build exited ${code}; see ${path.relative(PROJECT, BUILD_LOG)}`);
    // The database was loaded again from the file: the versions after 1 went with it.
    await write(async () => { startFromFiles(); engines.forgetSchema(); });
  });
}));

}

export { jobs, startJob };
