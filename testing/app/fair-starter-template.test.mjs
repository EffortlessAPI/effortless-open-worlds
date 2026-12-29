// Owner, 2026-12-29: "the current fair should be the full fair - but there should be a starter fair template that is just the ferris wheel, rollercoaster and dots dogs."
// Run: node --test testing/app/fair-starter-template.test.mjs        (port 44882)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp } from '../her-app/lib.mjs';

const launcher = { WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs') };
const attractions = (file) => { const w = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8')); return w.facts.filter(([s, p]) => s === 'TheFairground' && p === 'hasAttraction').map(([, , o]) => o).sort(); };
test('the Family Fair is the full fair and the Starter Fair is a Ferris wheel, a roller coaster and a hot dog stand, listed beside it at home', { timeout: 300000 }, async () => {
  assert.deepEqual(attractions('family-fair.world.json'), ['BigWheel', 'CloudNine', 'Comet', 'DotsDogs', 'MerryGoRound']);
  assert.deepEqual(attractions('starter-fair.world.json'), ['BigWheel', 'Comet', 'DotsDogs']);
  const starter = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/starter-fair.world.json'), 'utf8'));
  assert.equal(starter.views[0], 'Fair');
  assert.equal(starter.views[1], 'Validator');
  assert.equal(starter.individuals.some((i) => /MerryGoRound|CloudNine/.test(i.id)), false, 'nothing of the carousel or the candy cart is left in it');
  const port = 44882, app = await startApp({ engine: 'typescript', port, env: launcher });
  try {
    let cookie = null;
    const ask = async (method, url, body) => {
      const r = await fetch(`http://localhost:${port}${url}`, { method, headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
      const set = r.headers.get('set-cookie'); if (set) cookie = set.split(';')[0];
      const j = await r.json().catch(() => null);
      if (!r.ok) throw new Error(`${method} ${url}: ${r.status} ${j?.error ?? ''}`);
      return j;
    };
    await ask('POST', '/api/auth/simulated/sign-in', { email: 'admin@towns.test' });
    const names = (await ask('GET', '/api/home')).templates.filter((t) => t.builtIn).map((t) => t.name);
    assert.ok(names.includes('Starter Fair') && names.includes('Family Fair'), `both are templates: ${names.join(', ')}`);
    assert.equal(names.indexOf('Starter Fair'), names.indexOf('Family Fair') + 1, 'the Starter Fair is listed right after the Family Fair');
  } finally { app.stop(); }
});
