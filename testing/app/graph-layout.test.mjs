// The world's graph beside a stop stands its people by generation (owner, 2026-12-19: "we seem to have lost all of the fantastic layout that we had
// before on the world graph. Now it's just a grid with every arrow going every which way"). The graph (layout in v2/graph.js) places a parent a row
// above their child by the property's Lineage (Properties.Lineage: is parent of 'above', is child of 'below'). A house saved with that column blank
// (his "My first world": v1 of 2026-12-17 had no Lineage at all, v2 saved that night said null) was laid with the blank, so nobody had a generation and
// everybody stood in a plain grid. A kind of fact of the platform's own is laid with this build's Lineage and InverseWording wherever the world's row
// says nothing (layWorldInto in app/lib/layworld.mjs), as its DomainClass and RangeClass are.
//
// Run: node --test testing/app/graph-layout.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committedWorld, PROJECT } from '../her-app/lib.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const PORT = 43882;

// The tests' world as a house saved with Lineage and InverseWording blank on every kind of fact.
function savedWithoutLineage() {
  const world = JSON.parse(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'full-world.json'), 'utf8'));
  world.Properties.data = world.Properties.data.map((p) => ({ ...p, Lineage: null, InverseWording: null }));
  const hub = committedWorld();
  layWorld({ hubPath: hub, world });
  return hub;
}

test('a house saved with no Lineage is laid with the build\'s, so the graph stands a parent above their child and spouses side by side', async () => {
  const hub = savedWithoutLineage();

  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hub } });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(1000, 800);
    await page.until(`document.querySelector('#graph [data-node="Donny"]') && document.querySelector('#graph [data-node="Otto"]')`, 'the graph');
    await new Promise((r) => setTimeout(r, 600));
    const at = Object.fromEntries(await page.run(`[...document.querySelectorAll('#graph [data-node]')].map((g) => { const c = g.querySelector('circle.shape'); return [g.dataset.node, [+c.getAttribute('cx'), +c.getAttribute('cy')]]; })`));
    const y = (id) => at[id][1];
    const where = JSON.stringify(at);
    assert.ok(y('Otto') < y('Martin'), `Otto (the grandparent) stands above Martin: ${where}`);
    assert.ok(y('Martin') < y('Donny') && y('Martin') < y('Tessa'), `Martin stands above his children: ${where}`);
    assert.equal(y('Clara'), y('Martin'), `Clara stands beside her spouse Martin: ${where}`);
    assert.equal(y('Donny'), y('Tessa'), `the two siblings stand on one row: ${where}`);
  } finally { await page.close(); app.stop(); }
  // and the laid rows say it
  const props = Object.fromEntries(JSON.parse(fs.readFileSync(hub, 'utf8')).Properties.data.map((p) => [p.PropertyId, p]));
  assert.equal(props.isParentOf.Lineage, 'above', 'is parent of runs down the generations');
  assert.equal(props.isChildOf.Lineage, 'below', 'is child of runs up them');
  assert.equal(props.attends.InverseWording, 'is attended by', 'and the inverse wording is the build\'s too');
});
