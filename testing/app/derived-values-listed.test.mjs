// A value the world works out by a formula is a conclusion like any other (owner, 2026-12-20, of the Fair: "I expected all of the fair properties for
// riding the rides, timeouts, and all of that to be in the facts, conclusions or definitions. Why is all of that calculation math not in the lists").
// Ivy's card said when her ride ends, the seconds left, whether she is still on and whether her ride has a length; no list said any of it: What is
// stated leaves out what nobody states, and What follows took only links and "is a". Now:
//   - the world's tables count each derived value an individual has among the conclusions (rulebook-to-ontology reasoning.py totals: CountOfConclusions),
//   - What follows lists it, beside the links and classes the rules conclude: on the graph (graph.js) and in every page's lists (WorldTools.facts),
//     with its formula on hover and the explainer's mark,
//   - and the lists still add up to the world's own count.
//
// Run: node --test testing/app/derived-values-listed.test.mjs        (ports 44163-44164)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { asOnceStated } from './fair-as-once-stated.mjs';

// world-tools.js is a page's script that also answers Node (module.exports): read as the page reads it, since the app's folder is a package of ES modules.
const Tools = (() => { const module = { exports: {} }; new Function('module', fs.readFileSync(path.join(PROJECT, 'app/public/world-tools.js'), 'utf8'))(module); return module.exports; })();
function familyFair() {
  const hubPath = path.join(tempDir('derived-listed-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(asOnceStated(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'timed-rides.world.json'), 'utf8')), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const DERIVED = ['rideEndsAt', 'secondsLeft', 'rideIsOn', 'onATimedRide'];
const setUp = (app) => app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', running: false, at: '2026-12-20T15:00:00Z' },
  { op: 'state', subject: 'Ivy', property: 'startedRidingAt', value: '2026-12-20T14:59:50Z' }] });

test('every engine counts a derived value among the conclusions, and What follows lists it: the lists add up to the world\'s count', { timeout: 600000 }, async () => {
  const port = 44163, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  try {
    await setUp(app);
    for (const engine of ['typescript', 'postgres', 'owl']) {
      const world = await app.api('GET', `/api/world?backend=${engine}`);
      const derived = world.values.filter((v) => v.derived);
      assert.ok(DERIVED.every((p) => derived.some((v) => v.individual === 'Ivy' && v.property === p)), `${engine}: Ivy has her derived values (${derived.filter((v) => v.individual === 'Ivy').map((v) => v.property)})`);
      const f = Tools.facts(world);
      const ivy = f.follows.filter((x) => x.subject === 'Ivy' && x.kind === 'value').map((x) => x.property).sort();
      assert.deepEqual(ivy.filter((p) => DERIVED.includes(p)), [...DERIVED].sort(), `${engine}: What follows lists Ivy's derived values`);
      assert.ok(!f.stated.some((x) => DERIVED.includes(x.property)), `${engine}: and What is stated does not`);
      // (a class the world works out is counted by the world whatever its switch, and listed by no page while it is off, or while it is a class of a kind
      // of fact the world does not hold: the Fair keeps no homes, so Has no home stated and Child at home, which everybody is there, are no class of it. 2026-12-25)
      const things = new Set(world.classes.map((c) => c.id)), shown = new Map(world.definitions.map((d) => [d.ClassDefinitionId, d]));
      const unlisted = Object.entries(world.totals.members).filter(([c]) => !things.has(c) && (!shown.has(c) || (shown.get(c).SwitchField && world.world[shown.get(c).SwitchField] === false)))
        .reduce((n, [, count]) => n + count, 0);
      assert.equal(f.follows.length + f.defined.length + unlisted, world.totals.CountOfConclusions, `${engine}: what follows and what is defined are what the world counts as concluded`);
    }
  } finally { app.stop(); }
});

test('the graph\'s What follows lists Ivy\'s ride end, the seconds left and whether she is still on, each with its formula and the explainer\'s mark', { timeout: 300000 }, async () => {
  const port = 44164, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/graph.html?frame=graph&backend=typescript`);
  try {
    await setUp(app);
    await page.size(1300, 1000);
    await page.until(`[...document.querySelectorAll('#inferences li')].some((li) => /seconds left on the ride/.test(li.textContent))`, 'the seconds left, in What follows');
    const lines = await page.run(`[...document.querySelectorAll('#inferences li[data-derived]')].map((li) => ({ text: li.textContent, title: li.title, mark: !!li.querySelector('[data-er-dag]') }))`);
    for (const words of ['ride ends at', 'seconds left on the ride', 'is still on the ride']) {
      const line = lines.find((l) => l.text.includes('Ivy') && l.text.includes(words));
      assert.ok(line, `Ivy ${words}: listed (${lines.map((l) => l.text).join(' | ')})`);
      assert.match(line.title, /formula/, `${words}: its formula on hover`);
      assert.ok(line.mark, `${words}: the explainer's mark`);
    }
    assert.deepEqual(await page.errors(), [], 'the page threw nothing');
  } finally { await page.close(); app.stop(); }
});
