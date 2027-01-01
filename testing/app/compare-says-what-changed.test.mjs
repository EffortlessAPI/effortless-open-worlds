// What a morning's work changed, on the comparison's page (compare.html) at the width of a laptop: an axiom is said as what it says ("is pushed by" counts as "is moved by"), a rest of
// a few lines is shown and not put away behind "3 more", and the two versions' names lie over nothing. The world is the railroad's, with the changes its people make in one morning.
// Run: node --test testing/app/compare-says-what-changed.test.mjs        (port 44770)
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { change } from './world.mjs';
import { openPage } from './browser.mjs';

const PORT = 44770;
let app, page;
const link = (op, subject, property, object) => ({ op, subject, property, object });
before(async () => {
  const hubPath = path.join(tempDir('compare-says-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/railroad-open-world.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  app = await startApp({ port: PORT, env: { RULEBOOK_PATH: hubPath } });
  await change(app, { op: 'add', table: 'PropertyAxioms', values: { PropertyAxiomId: 'subproperty:isPushedBy~isMovedBy', Kind: 'subproperty', Property: 'isPushedBy', First: 'isMovedBy' } });
  await change(app, { op: 'class', label: 'Moved by a heavy engine', subClassOf: 'Train' });
  await change(app, { op: 'class', label: 'Barred from the river bridge', subClassOf: 'Barred' });
  await change(app, link('unstate', 'BeachTrain', 'isPushedBy', 'Samson'), link('state', 'BeachTrain', 'isPushedBy', 'Tansy'), link('unstate', 'OldBess', 'isPulledBy', 'Tansy'), link('state', 'OldBess', 'isPulledBy', 'Samson'),
    link('unstate', 'OldBess', 'goesOver', 'RiverBridge'), link('state', 'OldBess', 'goesOver', 'OldViaduct'), link('state', 'OldViaduct', 'isBuiltSameAs', 'RiverBridge'),
    { op: 'state', subject: 'MilkTrain', property: 'isOnHold', value: 'true' }, { op: 'state', subject: 'RiverBridge', property: 'takesEnginesUpTo', value: '55' });
  await change(app, { op: 'clock', at: '2026-12-21T09:00:00Z' });
  page = await openPage(`http://127.0.0.1:${PORT}/compare.html?a=v1&b=now`, { timeoutMs: 60000 });
  await page.size(1280, 1000);
  await page.until(`document.querySelector('#worlds .cmp-world-cell') && !document.body.classList.contains('computing')`, 'the comparison');
});
after(async () => { await page?.close(); await app?.stop(); });
const what = (section) => page.run(`[...document.querySelectorAll('#${section} .cmp-what')].filter((e) => e.checkVisibility()).map((e) => e.textContent)`);

test('an axiom is said as what it says', async () => {
  assert.ok((await what('rules')).includes('“is pushed by” counts as “is moved by”'), (await what('rules')).join(' | '));
});
test('eleven differences are eleven lines, none of them behind "3 more"', async () => {
  const said = await what('on-record');
  assert.equal(said.length, 11, said.join(' | '));
  for (const line of ['Old viaduct is built the same as River bridge', 'River bridge takes engines up to (tons) 55']) assert.ok(said.includes(line), `${line}: ${said.join(' | ')}`);
});
test('the two versions, the engines and the title lie over nothing, at each width', async () => {
  for (const width of [1100, 1280, 1440, 1680, 1920]) {
    await page.size(width, 1000);
    const over = await page.run(`(() => { const b = ['.cmp-titles', '#version-a', '#swap', '#version-b', '#engine'].map((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [s, r.left, r.right, r.top, r.bottom]; });
      return b.flatMap((p, i) => b.slice(i + 1).filter((q) => p[1] < q[2] - 1 && q[1] < p[2] - 1 && p[3] < q[4] - 1 && q[3] < p[4] - 1).map((q) => p[0] + ' over ' + q[0])); })()`);
    assert.deepEqual(over, [], `${width} wide`);
    assert.equal(await page.run(`(() => { const e = document.querySelector('#version-b .cmp-tag'); return Math.round(e.clientHeight / parseFloat(getComputedStyle(e).lineHeight)); })()`) <= 1, true, `${width} wide: "the unsaved changes" on one line`);
    assert.deepEqual(await page.run(`[...document.querySelectorAll('.cmp-axis')].filter((e) => e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent)`), [], `${width} wide: each heading of the four worlds keeps inside its box`);
    assert.deepEqual(await page.run(`[...document.querySelectorAll('.cmp-line .cmp-chip')].filter((e) => e.checkVisibility() && e.getBoundingClientRect().right > e.closest('.cmp-line').getBoundingClientRect().right + 1).map((e) => e.textContent)`), [], `${width} wide: each "in this version only" keeps inside its line`);
  }
});
