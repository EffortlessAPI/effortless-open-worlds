// A world's gear speaks the world's own words (owner, 2026-12-21, of video 08: The Platform's gear said Family, Friends and siblings, School and About a
// person over the catalog's rules and kinds of fact, every chip unticked). A group of the platform's is listed only while a kind of fact in it is in the
// world; what else it holds goes under Other. A world names groups of its own in its file ("groups"): The Platform's are Pictures, Stories, Engines,
// Parts of a picture and Kinds of world, with the rules where they work. The world file says them again (the round trip).
// Run: node --test testing/app/gear-is-the-worlds-own.test.mjs        (port 43454)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows, worldFile } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { openPage } from './browser.mjs';

// (world-tools.js is a page's script that also answers Node: read as the page reads it, since the app's folder is a package of ES modules)
const WorldTools = (() => { const module = { exports: {} }; new Function('module', fs.readFileSync(path.join(PROJECT, 'app/public/world-tools.js'), 'utf8'))(module); return module.exports; })();
function world(file) {
  const hubPath = path.join(tempDir('gear-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const PLATFORM_HEADINGS = ['Family', 'Friends and siblings', 'School', 'About a person'];
const headings = (view) => WorldTools.picks(view).groups.map((g) => g.label ?? g.id);

test('The Platform\'s gear: its own groups, the rules where they work, no family or school heading; the file says them again', { timeout: 300000 }, async () => {
  const hubPath = world('administration.world.json');
  const file = worldFile(new Workspace(hubPath));
  assert.deepEqual(file.groups.map((g) => g.label), ['Pictures', 'Stories', 'Engines', 'Parts of a picture', 'Kinds of world'], 'the world file says its groups again');
  const port = 43454, app = await startApp({ port, env: { RULEBOOK_PATH: hubPath } });
  try {
    const view = await app.api('GET', '/api/world');
    const P = WorldTools.picks(view), byLabel = (l) => P.groups.find((g) => g.label === l);
    const labels = P.groups.filter((g) => g.label).map((g) => g.label);
    assert.deepEqual(labels, ['Pictures', 'Stories', 'Engines', 'Parts of a picture', 'Kinds of world'], 'the world\'s own groups, in its order');
    for (const h of PLATFORM_HEADINGS) assert.ok(!labels.includes(h), `no "${h}" heading`);
    assert.deepEqual(byLabel('Stories').rules.map((r) => r.id), ['rule:chain'], 'the property chain with the stories');
    assert.deepEqual(byLabel('Pictures').rules.map((r) => r.id), ['rule:inverse', 'rule:domain']);
    assert.ok(byLabel('Stories').facts.some((p) => p.id === 'canPartlyShow'));
    // In the page: the gear of the world's bar on the Board, Advanced
    const page = await openPage(`http://127.0.0.1:${port}/board/`, { timeoutMs: 60000 });
    try {
      await page.size(1500, 900);
      await page.until(`document.querySelector('#world-bar iframe')?.contentDocument?.getElementById('props-open')`, 'the bar\'s gear');
      await page.run(`(() => { const d = document.querySelector('#world-bar iframe').contentDocument; d.getElementById('props-open').click(); return 1; })()`);
      await page.until(`(() => { const d = document.querySelector('#world-bar iframe').contentDocument; return d.querySelectorAll('.pk-name').length > 2; })()`, 'the gear\'s box');
      const shown = await page.run(`[...document.querySelector('#world-bar iframe').contentDocument.querySelectorAll('.pk-group .pk-name')].map((b) => b.textContent)`);
      assert.ok(shown.includes('Pictures') && shown.includes('Stories'), `the box's headings: ${shown.join(', ')}`);
      for (const h of PLATFORM_HEADINGS) assert.ok(!shown.includes(h), `no "${h}" in the box`);
    } finally { await page.close(); }
  } finally { app.stop(); }
});

test('a world with no family names no Family heading (Rosa\'s Garage has Friends, the heading of its own type: Ann is a friend of Ben); a world with one keeps it', { timeout: 300000 }, async () => {
  for (const [file, has, hasNot] of [['rosas-garage.world.json', ['Friends'], ['Family', 'Friends and siblings', 'School', 'About a person']], ['linden-family.world.json', ['Family'], ['School']]]) {
    const port = 43455, app = await startApp({ port, env: { RULEBOOK_PATH: world(file) } });
    try {
      const shown = headings(await app.api('GET', '/api/world'));
      for (const h of has) assert.ok(shown.includes(h), `${file}: "${h}" (${shown.join(', ')})`);
      for (const h of hasNot) assert.ok(!shown.includes(h), `${file}: no "${h}" (${shown.join(', ')})`);
    } finally { app.stop(); }
  }
});
