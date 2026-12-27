// The editors a site started and then forgot are deleted. The site keeps its editors in memory, so each time it starts again (every publish, every wake
// after it slept) it loses the ones it had, and on 2026-12-27 seven were running in Control Plane, two since 2026-12-16 and 2026-12-19, each holding half a
// CPU and 1 GiB. Now every editor is tagged with the stage that started it, and the site runs world-copy/cpln/sweep-copies.mjs when it starts and every
// thirty minutes after.
// Holds: the sweep deletes its own stage's editors that say nobody has used them, that never answer, or that are still getting ready long after a start
// could take; it leaves alone an editor in use (a replica of the site beside this one may be using it), one the site knows, one still starting, one of an
// older image that cannot say, another stage's and an untagged one. The site runs the sweep when it starts. An editor's health says how long nobody
// but a health check has asked it anything.
// Run: node --test testing/app/forgotten-editors.test.mjs        (port 44785)
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { PROJECT, startApp, tempDir } from '../her-app/lib.mjs';
import { nameOf, COPY_TAG, STAGE_TAG } from '../../world-copy/cpln/lib.mjs';

const SWEEP = path.join(PROJECT, 'world-copy/cpln/sweep-copies.mjs');
const MIN = 60000, ago = (ms) => new Date(Date.now() - ms).toISOString();

// Control Plane's API and the editors' own addresses, stood in for. Each workload: [name, stage tag, made how long ago, what its health answers].
function standIns(workloads) {
  const deleted = [];
  const server = http.createServer((req, res) => {
    const json = (status, o) => { res.writeHead(status, { 'content-type': 'application/json' }); res.end(JSON.stringify(o)); };
    const editor = /^\/editor\/([^/]+)\/api\/health$/.exec(req.url);
    if (editor) { const w = workloads.find((x) => x[0] === editor[1]); return w[3] ? json(200, w[3]) : json(503, {}); }
    if (req.method === 'DELETE') { deleted.push(req.url.split('/').pop()); return json(200, {}); }
    if (req.method === 'GET' && req.url === '/org/org/gvc/gvc/workload') {
      return json(200, { items: workloads.map(([name, stage, age, h]) => ({ name, created: ago(age), tags: { [COPY_TAG]: 'true', ...(stage ? { [STAGE_TAG]: stage } : {}) },
        status: h === undefined ? {} : { endpoint: `${base}/editor/${name}` } })) });
    }
    return json(404, {});
  });
  let base = null;
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => { base = `http://127.0.0.1:${server.address().port}`; resolve({ base, deleted, stop: () => server.close() }); }));
}
const cplnEnv = (base) => ({ CPLN_API_URL: base, TOWN_COPY_CPLN_TOKEN: 'test-token', WORLD_COPY_CPLN_ORG: 'org', WORLD_COPY_CPLN_GVC: 'gvc' });

test('the sweep deletes only its own stage\'s editors that nobody uses or that never came up', async () => {
  const cp = await standIns([
    [nameOf('idle'), 'production', 120 * MIN, { ok: true, idleMs: 40 * MIN }],
    [nameOf('busy'), 'production', 120 * MIN, { ok: true, idleMs: 1 * MIN }],
    [nameOf('known'), 'production', 120 * MIN, { ok: true, idleMs: 40 * MIN }],
    [nameOf('starting'), 'production', 1 * MIN, undefined],
    [nameOf('dead'), 'production', 120 * MIN, undefined],
    [nameOf('silent'), 'production', 120 * MIN, null],
    [nameOf('booting'), 'production', 120 * MIN, { ok: false, booting: true }],
    [nameOf('oldimage'), 'production', 120 * MIN, { ok: true }],
    [nameOf('devs'), 'dev', 120 * MIN, { ok: true, idleMs: 40 * MIN }],
    [nameOf('untagged'), null, 120 * MIN, { ok: true, idleMs: 40 * MIN }],
  ]);
  try {
    const { stdout: out } = await promisify(execFile)(process.execPath, [SWEEP], { encoding: 'utf8', env: { ...process.env, ...cplnEnv(cp.base), STAGE: 'production', COPY_IDS_KNOWN: 'known', WORLD_COPY_IDLE_MS: String(30 * MIN), WORLD_COPY_START_LIMIT_MS: String(7 * MIN) } });
    assert.deepEqual(cp.deleted.sort(), [nameOf('booting'), nameOf('dead'), nameOf('idle'), nameOf('silent')]);
    assert.match(out, new RegExp(`^SWEPT ${nameOf('idle')}: nobody has used it for 40 min$`, 'm'), 'each deletion is said, with why');
  } finally { cp.stop(); }
});

test('a site with no stage set (Loops\' Dev) sweeps the dev editors, and the site runs the sweep when it starts', async () => {
  const cp = await standIns([
    [nameOf('devs'), 'dev', 120 * MIN, { ok: true, idleMs: 40 * MIN }],
    [nameOf('prods'), 'production', 120 * MIN, { ok: true, idleMs: 40 * MIN }],
  ]);
  const saved = { ...process.env };
  try {
    delete process.env.STAGE;
    Object.assign(process.env, cplnEnv(cp.base));
    const { createCopies } = await import('../../app/lib/copies.mjs');
    const never = path.join(tempDir('worlds-sweep-'), 'never.mjs');
    const copies = createCopies({ start: never, stop: never, sweep: SWEEP });
    await copies.swept;
    assert.deepEqual(cp.deleted, [nameOf('devs')]);
    await copies.closeAll();
  } finally { process.env = saved; cp.stop(); }
});

test('an editor\'s health says how long nobody has used it; a stranger does not count', async () => {
  const ticket = 't'.repeat(48);
  const app = await startApp({ port: 44785, env: { RUN_AS: 'world', WORLD_TOKEN: 'k'.repeat(48), WORLD_TICKET: ticket, WORLD_FRONT_ORIGIN: 'http://localhost:1' } });
  try {
    const health = async () => (await (await fetch('http://127.0.0.1:44785/api/health')).json()).idleMs;
    await new Promise((r) => setTimeout(r, 1500));
    assert.ok(await health() >= 1400, 'it grows while nobody asks');
    assert.equal((await fetch('http://127.0.0.1:44785/api/world')).status, 403);
    assert.ok(await health() >= 1400, 'a stranger turned away is not somebody using it');
    // (counted from when the browser asked, not from a fixed second: on GitHub's runner the world's answer itself can take longer than that)
    const asked = Date.now();
    assert.equal((await fetch('http://127.0.0.1:44785/api/world', { headers: { 'X-World-Ticket': ticket } })).status, 200);
    const idle = await health(), since = Date.now() - asked;
    assert.ok(idle <= since, `the person's browser asking is: idle ${idle} ms, ${since} ms after it asked`);
  } finally { app.stop(); }
});
