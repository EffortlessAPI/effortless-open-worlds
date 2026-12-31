// Home's "Design a new world" list shows the newer worlds first (owner, Small Worlds films, 2026-12-21): Family Fair, Rosa's Garage, The Valley Line, The
// Corner Kitchen, Town Hall and A Brake Job above the older worlds (Bremen, Emoji and ASCII). The order
// is rows (WorldTemplates.SortOrder), never code; Bremen stays the default (IsDefault), wherever it is listed.
// Run: node --test testing/app/home-templates-order.test.mjs        (port 44838)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';

const launcher = { WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs') };
const NEWER = ['Hack-q', 'The Linden Family', 'Family Fair', 'Starter Fair', "Rosa's Garage", 'The Valley Line', 'The Corner Kitchen', 'Town Hall', 'A Brake Job'];
const OLDER = ['Bremen Musician Town', 'Emoji Town', 'ASCII Town'];

test('the newer worlds head the list of templates at home, the older worlds follow, Bremen is still the default', { timeout: 300000 }, async () => {
  const port = 44838, app = await startApp({ engine: 'typescript', port, env: launcher });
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
    const names = (await ask('GET', '/api/home')).templates.filter(t => t.builtIn).map((t) => t.name);
    for (const n of [...NEWER, ...OLDER]) assert.ok(names.includes(n), `${n} is a template`);
    assert.deepEqual(names.slice(0,6), ['An empty town', 'The Corner Kitchen', "Rosa's Garage", 'Family Fair', 'Starter Fair', 'Hack-q']);
    assert.deepEqual(names.slice(-3), ['Bremen Musician Town', 'Emoji Town', 'ASCII Town']);
    const at = (n) => names.indexOf(n);
    for (const n of NEWER) for (const o of OLDER) assert.ok(at(n) < at(o), `${n} (${at(n)}) is listed above ${o} (${at(o)}): ${names.join(', ')}`);
    assert.equal((await ask('GET', '/api/home')).templates.find((t) => t.isDefault).name, 'Bremen Musician Town');
    const { world } = await ask('POST', '/api/worlds', {from:'world:hack-q', label:'Mentor shift'});
    const made = (await ask('GET', '/api/home')).worlds.find(w => w.id === world);
    assert.equal(made.startedFrom, 'Hack-q');
    assert.equal(made.houses.length, 1);
  } finally { app.stop(); }
});
