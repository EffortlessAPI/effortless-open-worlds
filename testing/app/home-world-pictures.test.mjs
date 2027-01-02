// Home: a person's own worlds wear the picture of the world they were started from, and the templates they started from most recently come first (owner,
// 2026-12-20: "We also need to use that world logo in the world instance. Additionally, please move the most recently used templates up to the top of the
// list so we don't always have to scroll past templates that never get used"). GET /api/home says each house's picture (what its own version says: its
// __meta__ world-picture, else its type's picture) and orders the templates by the person's own worlds' started_from and when each was made.
// Run: node --test testing/app/home-world-pictures.test.mjs        (port 44126)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';

const launcher = { WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs') };

test('a world started from Rosa\'s Garage wears its picture, and the templates last started from come first', { timeout: 300000 }, async () => {
  const port = 44126, app = await startApp({ engine: 'typescript', port, env: launcher });
  try {
    const origin = `http://localhost:${port}`;
    let cookie = null;
    const ask = async (method, url, body) => {
      const r = await fetch(origin + url, { method, headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
      const set = r.headers.get('set-cookie'); if (set) cookie = set.split(';')[0];
      const j = await r.json().catch(() => null);
      if (!r.ok) throw new Error(`${method} ${url}: ${r.status} ${j?.error ?? ''}`);
      return j;
    };
    await ask('POST', '/api/auth/simulated/sign-in', { email: 'admin@towns.test' });
    const first = await ask('GET', '/api/home');
    const picture = (home, name) => home.templates.find((t) => t.name === name).picture;
    const garage = picture(first, "Rosa's Garage"), fair = picture(first, 'Family Fair');
    assert.ok(garage && fair && garage !== fair, 'each template has a picture of its own');
    await ask('POST', '/api/worlds', { from: 'world:rosas-garage', label: 'My garage' });
    await new Promise((r) => setTimeout(r, 1100));                                     // (made a moment apart)
    await ask('POST', '/api/worlds', { from: 'world:family-fair', label: 'My fair' });
    const home = await ask('GET', '/api/home');
    const houseOf = (label) => home.worlds.find((t) => t.label === label).houses[0];
    assert.equal(houseOf('My garage').picture, garage, 'the garage started from Rosa\'s Garage wears its picture');
    assert.equal(houseOf('My fair').picture, fair, 'and the fair the fair\'s');
    assert.deepEqual(home.templates.slice(0, 3).map((t) => t.name), ['Hello World', 'Family Fair', "Rosa's Garage"], 'after the empty world, the templates started from come first: each once, so the one started last leads');
    assert.ok(home.templates.every((t) => t.builtIn), 'an admin\'s own worlds are no templates: the two just made are not offered');
    const rest = home.templates.slice(3).map((t) => t.name), before = first.templates.map((t) => t.name).filter((n) => !['Hello World', 'Family Fair', "Rosa's Garage"].includes(n));
    assert.deepEqual(rest, before, 'and the rest keep their order');
  } finally { app.stop(); }
});
