// A concluded fact names the rules that concluded it among those switched ON (2026-12-24). Each kind of fact says which kinds of rule a fact of it can
// come from (the tables' ERBFactSources.Rules: comes before from Subproperty and Transitive), and /api/world handed that list on as the fact's own, whatever
// the world's switches said. On A Brake Job with Transitive switched off, the Workflow's card of the Invoice said "Test drive ... concluded by Subproperty,
// Transitive" in a world whose rules have Transitive off (found filming the short of a version read under June's rules and then today's). A rule that is
// switched off is not named; a source that is no switch (a definition) still is.
// Run: node --test testing/app/concluded-by-rules-on.test.mjs   (port 44031)
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const PORT = 44031;
let app;
before(async () => {
  const hubPath = path.join(tempDir('concluded-by-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/brake-job.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  app = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: hubPath } });
});
after(() => app?.stop());

const ask = async (method, url, body) => {
  const r = await fetch(`http://127.0.0.1:${PORT}${url}`, { method, headers: { 'content-type': 'application/json', 'X-ERB-Backend': 'typescript' }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json();
  if (!r.ok) throw new Error(`${method} ${url}: ${j.error}`);
  return j;
};
const edit = (...ops) => ask('POST', '/api/world/edit', { ops });
const link = (t, s, p, o) => t.links.find((l) => l.subject === s && l.property === p && l.object === o);

test('with Transitive off, a concluded "comes before" names Subproperty alone, in /api/world and on the Workflow\'s card of the Invoice', { timeout: 5 * 60 * 1000 }, async () => {
  await edit({ op: 'state', subject: 'OrderPads', property: 'isDone', value: true }, { op: 'state', subject: 'TestDrive', property: 'isDone', value: true });
  const on = await ask('GET', '/api/world');
  assert.deepEqual(link(on, 'TestDrive', 'comesBefore', 'Invoice')?.rules, ['subproperty', 'transitive'], 'both rules on: both are named');
  await edit({ op: 'rule', rule: 'transitive', on: false });
  const off = await ask('GET', '/api/world');
  const l = link(off, 'TestDrive', 'comesBefore', 'Invoice');
  assert.ok(l?.concluded, 'the test drive still comes before the invoice (Subproperty, from leads to)');
  assert.deepEqual(l.rules, ['subproperty'], 'Transitive is switched off, so it is not named');
  assert.deepEqual(off.isA.find((m) => m.class === 'ReadyStep' && m.individual === 'Invoice')?.rules, ['definition'], 'a defined class still says it is a definition (no switch)');

  const page = await openPage(`http://127.0.0.1:${PORT}/workflow/?backend=typescript`, { timeoutMs: 60000 });
  try {
    await page.size(1500, 900);
    await page.until('document.querySelector(\'.step[data-step="Invoice"]\')?.dataset.state === "ready"', 'the invoice ready under these rules');
    await page.run('document.querySelector(\'.step[data-step="Invoice"] h3\').click()');
    await page.until('/Test drive/.test(document.getElementById("focus")?.textContent ?? "")', 'the Invoice\'s card');
    const card = await page.run('document.getElementById("focus").textContent');
    assert.match(card, /concluded by Subproperty(?!, Transitive)/, `the card names the rule that is on: ${card}`);
    assert.doesNotMatch(card, /Transitive/, 'and not the one switched off');
  } finally { await page.close(); }
});
