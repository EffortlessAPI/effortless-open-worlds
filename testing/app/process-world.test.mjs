// A world of type Process (2026-12-20): no street, houses or people as such, but steps, the skills they need and what leads to what. A Brake Job
// (worlds/brake-job.world.json) is the built-in one. Held here: it opens in the Workflow, the visualizer made for it, and the Street and the Board still show
// it with what they cannot draw carried (owner: "any facts, from any world should go through the other non custom visualizers - with their facts just carried
// through"); every view of the world (its file names them: the Workflow, the Graph and the tour's forms; the Street and the Board installed by the test)
// opens on it with no error; and home's card of it does not speak of a world or a big school.
// Run: node --test testing/app/process-world.test.mjs   (ports 44126-44127)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { shotsDir } from '../her-app/lib.mjs';

const SHOTS = shotsDir('G');
const brakeJob = () => {
  const hubPath = path.join(tempDir('process-world-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/brake-job.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
};
const inFrame = (id, expression) => `(() => { const d = document.getElementById('${id}').contentDocument; return d && d.readyState === 'complete' ? (${expression}) : null; })()`;
const shoot = async (page, name) => { if (fs.existsSync(SHOTS)) await page.shot(path.join(SHOTS, name)); };

test('A Brake Job is a Process: it opens in the Workflow, the Street and the Board carry it, and every view opens on it', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ port: 44126, engine: 'typescript', env: { RULEBOOK_PATH: brakeJob() } });
  try {
    const world = await app.api('GET', '/api/world');
    assert.equal(world.world.WorldType, 'Process');
    const { type, visualizers } = await app.api('GET', '/api/visualizers');
    assert.equal(type, 'Process');
    const ids = visualizers.map((v) => v.id);
    assert.equal(ids[0], 'Workflow', `the Workflow is the first tab of a Process (${ids})`);
    assert.ok(ids.includes('Street') && ids.includes('Board'), `the Street and the Board show any world, carrying what they cannot draw (${ids})`);
    for (const made of ['Garage', 'Fair', 'Railway', 'Kitchen']) assert.ok(!ids.includes(made), `${made} is made for a world, and shows no Process`);

    // Its file names its views, the Workflow first; the Street and the Board are installed (they show any world, carrying what they cannot draw).
    assert.deepEqual((await app.api('GET', '/api/views')).views.map((v) => v.id)[0], 'Workflow', 'the Workflow is the first view of A Brake Job');
    // (its file names some of them already, the Board since the Workflow film: only what it does not show yet is installed)
    const shown = (await app.api('GET', '/api/views')).views.map((v) => v.id);
    const wanted = ['Street', 'Board'].filter((id) => !shown.includes(id));
    if (wanted.length) await app.api('POST', '/api/world/edit', { ops: wanted.map((id) => ({ op: 'view', id, on: true })) });
    const { views } = await app.api('GET', '/api/views');
    for (const [i, view] of views.entries()) {
      const page = await openPage(`http://127.0.0.1:44126/?stop=${view.id}`, { timeoutMs: 30000 });
      try {
        await page.size(1500, 900);
        await page.until(`document.getElementById('next').getAttribute('href')`, `${view.id}: the page is drawn`);
        assert.equal(await page.run(`document.getElementById('next').getAttribute('href')`), `/?stop=${views[(i + 1) % views.length].id}`);
        assert.equal(await page.run(`document.querySelector('#steps .step.here')?.dataset.view`), view.id, `${view.id}: its tab is the one shown`);
        // The world's graph is beside the view, or, for the Graph view (its visualizer says it stands alone: graphBeside false), the view itself.
        const graphIn = view.graphBeside === false ? 'stop-editor' : 'stop-world';
        // (the HermiT validator is the world from one thing's point of view, the second tab of every world: it draws the one thing and the cast, not the graph)
        if (view.id === 'Validator') await page.until(inFrame('stop-editor', `d.querySelectorAll('.cast-one').length === ${world.individuals.length}`), `${view.id}: everybody in the cast`);
        else await page.until(inFrame(graphIn, `d.querySelectorAll('#graph image').length === ${world.individuals.length}`), `${view.id}: the world's graph, with its ${world.individuals.length} individuals`);
        // The Workflow has the six steps; the Street has everybody in its list of unknowns; the Board says the world's type.
        if (view.id === 'Workflow') {
          await page.until(inFrame('stop-editor', `d.querySelectorAll('.step').length === 6`), 'the six steps');
          await shoot(page, 'process-workflow-first.png');
        }
        if (view.id === 'Street') await page.until(inFrame('stop-editor', `d.querySelectorAll('#unknowns [data-unknown]').length === ${world.individuals.length}`), 'the Street: every step and skill carried, as unknowns');
        if (view.id === 'Board') await page.until(inFrame('stop-editor', `/type Process/.test(d.getElementById('world-type')?.textContent ?? '')`), 'the Board: a world of type Process');
        await new Promise((r) => setTimeout(r, 1500));
        assert.equal(await page.run(`document.getElementById('message').classList.contains('bad') ? document.getElementById('message').textContent : ''`), '', `${view.id}: no error is shown`);
        await shoot(page, `process-view-${view.id}.png`);
        assert.deepEqual(page.errors(), [], `${view.id}: the page threw nothing`);
      } finally { await page.close(); }
    }
  } finally { app.stop(); }
});

test('home: the card of a Process says how many are in the process, and no big school; a world\'s card is as it was', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44127, env: { RUN_AS: '' } });
  const page = await openPage('http://localhost:44127/', { timeoutMs: 40000 });
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  try {
    await page.size(1400, 1100);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => /Donny/.test(b.textContent))`), 'the door');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => /Donny/.test(b.textContent)).click()`));
    await page.until(`document.querySelector('.world .house-card [data-open]')`, 'home');
    await page.run(`fetch('/api/worlds', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ from: 'world:brake-job', label: 'A Brake Job' }) }).then((r) => r.json())`);
    await page.reload();
    const says = (label) => `[...document.querySelectorAll('.world')].find((t) => t.textContent.includes(${JSON.stringify(label)}))?.querySelector('.house-card')?.innerText`;
    await page.until(says('A Brake Job'), 'the Process at home');
    const process = await page.run(says('A Brake Job')), starter = await page.run(says('My first world'));
    assert.match(process, /10 in the process/);
    assert.doesNotMatch(process, /in town|big school/i);
    assert.match(starter, /\d+ in town/);
    assert.match(starter, /Big school from \d+/);          // (the setting a class it works out reads, under that class's own name: version-says-its-own-words.test.mjs)
    await shoot(page, 'process-home.png');

    // Opened from home at its address, it opens in the Workflow too.
    const home = await page.run(`fetch('/api/home').then((r) => r.json())`);
    const t = home.worlds.find((x) => x.label === 'A Brake Job');
    await page.run(`location.href = ${JSON.stringify(`/worlds/${t.slug}/v${t.houses[0].number}`)}`);
    const inside = (js) => `(() => { const w = document.getElementById('world')?.contentWindow; if (!w || !w.document) return null; ${js} })()`;
    await page.until(inside(`return w.document.querySelector('#steps .step.here')?.dataset.view === 'Workflow'`), 'the house opened, in the Workflow');
    assert.deepEqual(page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
