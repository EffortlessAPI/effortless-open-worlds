// When a person's editor does not start on Control Plane, the person is told WHY, in what Control Plane said of the workload, and the start command
// deletes the workload itself. On 2026-12-26 the published site said only "/srv/bundle/project/world-copy/cpln/start-copy.mjs did not finish in 420 s":
// the front and world-copy/cpln/start-copy.mjs were given the same limit (WORLD_COPY_START_LIMIT_MS), so the front always killed the command a few seconds
// before it would have said what Control Plane reported, and nothing of the reason reached the page or the log.
// Holds: the real start command, against a stand-in for Control Plane's API whose workload never comes up, ends before the front's limit with the
// deployment's own message and the workload deleted; the copy's error is that reason.
// Run: node --test testing/app/copy-start-says-why.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import path from 'node:path';
import { PROJECT, tempDir } from '../her-app/lib.mjs';
import { nameOf } from '../../world-copy/cpln/lib.mjs';

const MESSAGE = 'Back-off pulling image "//image/southpark-town-copy:2026-12-26a"';

// Control Plane, as far as the start command uses it: the workload is made, its deployment never becomes ready, and it is never given an address.
function standInControlPlane() {
  const heard = [];
  const server = http.createServer((req, res) => {
    let body = '';
    req.on('data', (d) => { body += d; });
    req.on('end', () => {
      heard.push(`${req.method} ${req.url}`);
      const json = (o) => { res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify(o)); };
      if (req.method === 'PUT' || req.method === 'DELETE') return json({});
      if (req.url.endsWith('/deployment')) return json({ items: [{ name: 'aws-us-east-2', status: { ready: false, message: MESSAGE, versions: [{ containers: { world: { ready: false, message: MESSAGE } } }] } }] });
      return json({ name: 'w', status: {} });
    });
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve({ server, heard, url: `http://127.0.0.1:${server.address().port}` })));
}

test('an editor that does not start on Control Plane says what Control Plane said, and is deleted by its own start command', async () => {
  const cp = await standInControlPlane();
  const stops = tempDir('worlds-copy-stop-');
  Object.assign(process.env, {
    WORLD_COPY_START_LIMIT_MS: '8000', CPLN_API_URL: cp.url, TOWN_COPY_CPLN_TOKEN: 'test-token', WORLD_COPY_CPLN_ORG: 'org', WORLD_COPY_CPLN_GVC: 'gvc',
    WORLD_COPY_IMAGE: '//image/southpark-town-copy:2026-12-26a',
  });
  const { createCopies } = await import('../../app/lib/copies.mjs');
  // The stop command is the test's own: what is checked here is that the START command cleaned up after itself, whatever the front does after.
  const stop = path.join(stops, 'stop.mjs');
  (await import('node:fs')).writeFileSync(stop, 'process.exit(0)\n');
  const copies = createCopies({ start: path.join(PROJECT, 'world-copy/cpln/start-copy.mjs'), stop, steps: ['foundations'] });
  try {
    const copy = copies.warm('someone@towns.test', 'http://localhost:1');
    const began = Date.now();
    await assert.rejects(copy.ready);
    const status = copies.status(copy);
    assert.equal(status.state, 'failed');
    assert.doesNotMatch(status.error, /did not finish in/, `the front killed the start command before it could say why: ${status.error}`);
    assert.match(status.error, /did not answer within/);
    assert.ok(status.error.includes(MESSAGE), `what Control Plane said of the deployment is in the reason: ${status.error}`);
    assert.ok(Date.now() - began < 8000 + 45000, 'the start command gave up before the front would have killed it');
    assert.ok(cp.heard.some((h) => h.startsWith('DELETE ') && h.includes(`/workload/${nameOf('')}`)), `the start command deleted its workload (heard: ${cp.heard.join(', ')})`);
  } finally {
    await copies.closeAll();
    cp.server.close();
  }
});
