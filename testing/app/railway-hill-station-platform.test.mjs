// A station up in the hills has no flat platform across its track (owner, 2026-12-25, of the Valley Flyer film, a still of Pinecrest: "I'm not sure what
// that extra thing at the bottom means"): the platform is a strip in front of a track that runs level past the station, and the branch up to a station in
// the hills arrives on a slope, so the strip lay across its rails like a stray slab. Stations on the level line keep theirs.
// Run: node --test testing/app/railway-hill-station-platform.test.mjs        (port 44166)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

test('Pinecrest, up the hillside, has no platform strip across its track; Ashford, on the line, keeps its platform', { timeout: 300000 }, async () => {
  const hubPath = path.join(tempDir('railway-hill-platform-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/valley-line-day-one.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: 44166, env: { RULEBOOK_PATH: hubPath } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  const page = await openPage('http://127.0.0.1:44166/railway/', { timeoutMs: 30000 });
  try {
    await page.size(1800, 979);
    await edit(...['subclass', 'symmetric', 'domain', 'subproperty', 'transitive', 'chain', 'inverse'].map((rule) => ({ op: 'rule', rule, on: true })));
    await edit({ op: 'unstate', subject: 'Millbrook', property: 'isTrackTo', object: 'HollowEnd' });   // (the old trestle, as in the film)
    await edit({ op: 'join', label: 'Ashford', portrait: 'Ashford' }, { op: 'state', subject: 'Millbrook', property: 'isTrackTo', object: 'Ashford' });
    await edit({ op: 'state', subject: 'Ashford', property: 'isTrackTo', object: 'HollowEnd' });
    await edit({ op: 'join', label: 'Pinecrest', portrait: 'Pinecrest' }, { op: 'state', subject: 'Ashford', property: 'isTrackTo', object: 'Pinecrest' });
    await page.until(`document.querySelectorAll('.station').length === 4`, 'Millbrook, Ashford, Pinecrest and Hollow End drawn', 30000).catch(async (e) => { throw new Error(`${e.message} ${await page.run("JSON.stringify([...document.querySelectorAll('.station')].map((s) => s.dataset.station))")}`); });
    // the platform strip is the 120-wide rect, a direct child of the station
    const strips = (id) => page.run(`document.querySelectorAll('.station[data-station="${id}"] > rect[width="120"]').length`);
    assert.ok((await strips('Ashford')) >= 1, 'Ashford, on the level line, has its platform');
    assert.equal(await strips('Pinecrest'), 0, 'Pinecrest, up the hillside, has none across its sloping track');
  } finally { await page.close(); await app.stop(); }
});
