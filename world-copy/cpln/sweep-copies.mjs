#!/usr/bin/env node
// Deletes the editors this stage started and no longer uses (app/lib/copies.mjs: WORLD_COPY_SWEEP, run when the site starts and again every
// WORLD_COPY_IDLE_MS). The site keeps its editors in memory, so a site that starts again (every publish, every wake after it slept) forgot the ones it had,
// and they ran on: seven were running on 2026-12-27, two of them since 2026-12-16 and 2026-12-19 (testing/app/forgotten-editors.test.mjs).
//
// An editor is this stage's when its workload's tag southpark-copy-stage says the stage (start-copy.mjs writes it: STAGE, or `dev` where the platform
// sets none, as Loops' Dev does). Dev and every published stage start their editors in the one GVC, so another stage's are never touched, and neither is
// a workload of no stage (made before the tag). A stage can run more than one replica of the site, each with editors of its own that the others do not
// know, so an editor is deleted only when the editor ITSELF says nobody has used it for WORLD_COPY_IDLE_MS (`idleMs` in its /api/health), or when it is
// older than a start may take and still does not answer as ready. The editors the site that runs this knows (COPY_IDS_KNOWN) are its own to close: it keeps
// what was saved in them first.
// Prints one line `SWEPT <name>: <why>` per editor deleted.
import { settings, nameOf, call, STAGE_TAG } from './lib.mjs';

const s = settings();
const stage = process.env.STAGE || 'dev';
const idleMs = Number(process.env.WORLD_COPY_IDLE_MS || 30 * 60 * 1000);
const startMs = Number(process.env.WORLD_COPY_START_LIMIT_MS || 240000) + 60000;
const known = new Set((process.env.COPY_IDS_KNOWN || '').split(',').filter(Boolean).map(nameOf));

const health = async (endpoint) => {
  if (!endpoint) return null;
  try {
    const r = await fetch(`${endpoint.replace(/\/$/, '')}/api/health`, { signal: AbortSignal.timeout(10000) });
    return r.ok ? await r.json() : null;
  } catch { return null; }
};
const listed = await call(s, 'GET', `/org/${s.org}/gvc/${s.gvc}/workload`);
let failed = false;
for (const w of listed?.items ?? []) {
  if (w.tags?.[STAGE_TAG] !== stage || known.has(w.name)) continue;
  const age = Date.now() - Date.parse(w.created);
  if (!(age > startMs)) continue;                                           // it may be starting, for a replica of the site beside this one
  const h = await health(w.status?.endpoint);
  let why = null;
  if (!h) why = `it does not answer (made ${Math.round(age / 60000)} min ago)`;
  else if (h.booting) why = `it is still getting ready ${Math.round(age / 60000)} min after it was made`;
  else if (typeof h.idleMs !== 'number') continue;                          // an older image, which cannot say: it may be in use
  else if (h.idleMs >= idleMs) why = `nobody has used it for ${Math.round(h.idleMs / 60000)} min`;
  if (!why) continue;
  try { await call(s, 'DELETE', `/org/${s.org}/gvc/${s.gvc}/workload/${w.name}`); console.log(`SWEPT ${w.name}: ${why}`); } catch (e) { console.error(`${w.name}: ${e.message}`); failed = true; }
}
process.exit(failed ? 1 : 0);
