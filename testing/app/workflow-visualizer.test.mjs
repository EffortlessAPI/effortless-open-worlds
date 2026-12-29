// The Workflow (app/public/workflow/), a visualizer of any world that has steps, and A Brake Job (worlds/brake-job.world.json), the built-in world that
// shows it off (2026-12-19). Held here: the steps stand left to right in the order "leads to" gives, each with the skills it needs; a tick states the step
// done through the pages' own edit and the steps after it redraw; a skill picked lights the steps that need it; a step pointed at shows what comes before
// it, the transitive part concluded by the world's own rules; a click opens the card the Street opens; the page names no term of any world (the catalog
// binds them); the default world opens and says it has no workflow; and the Workflow is the first tab of stop 1 for a world of type Process (A Brake Job's
// type since 2026-12-20), and still a tab for a world.
// Run: node --test testing/app/workflow-visualizer.test.mjs   (ports 44021-44023)
import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { widgetBindings } from '../../app/lib/catalog.mjs';
import { openPage } from './browser.mjs';
import { shotsDir } from '../her-app/lib.mjs';

const SHOTS = shotsDir('workflow');
const WORKFLOW = path.join(PROJECT, 'app/public/workflow');
const brakeJob = () => JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/brake-job.world.json'), 'utf8'));
const box = (sel) => `(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`;

let app;
before(async () => {
  const hubPath = path.join(tempDir('workflow-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/brake-job.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  app = await startApp({ port: 44021, env: { RULEBOOK_PATH: hubPath } });
});
after(() => app?.stop());

test('the page names no term of any world: the catalog binds every one it draws', () => {
  const bindings = widgetBindings(JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds/administration.world.json'), 'utf8')));
  const terms = new Set(['StepCard', 'FlowArrows', 'SkillChips'].flatMap((w) => Object.values(bindings[w].roles)));
  const schedule = Object.values(bindings.StepSchedule.roles);   // (the step schedule's own terms, the world's: what the steps' times are concluded from)
  assert.deepEqual([...schedule].sort(), ['actualMinutes', 'delayMinutes', 'expectedReadyAt', 'expectedStartAt', 'finishedAt', 'minutesBehindQuote', 'overMinutes', 'runningOverMinutes', 'runningSince', 'startedAt']);
  assert.deepEqual([...terms].sort(), ['OpenStep', 'ReadyStep', 'Skill', 'Step', 'WaitingStep', 'comesBefore', 'isDone', 'leadsTo', 'needsSkill', 'takesMinutes']);
  const found = [];
  for (const file of fs.readdirSync(WORKFLOW).filter((f) => f.endsWith('.js'))) fs.readFileSync(path.join(WORKFLOW, file), 'utf8').split('\n').forEach((line, i) => {
    const code = line.replace(/^\s*\/\/.*$/, '').replace(/\s\/\/\s.*$/, '');
    for (const term of [...terms, ...schedule]) if (new RegExp(`(['"\`])${term}\\1`).test(code)) found.push(`${file}:${i + 1} ${term}`);
  });
  assert.deepEqual(found, []);
});

test('A Brake Job: every step in "leads to" order with its skills; a tick states it done and the next step is ready; a skill lights its steps; a click opens the card', { timeout: 300000 }, async () => {
  const world = await app.api('GET', '/api/world');
  const file = brakeJob(), steps = file.individuals.filter((i) => file.facts.some(([s, p]) => s === i.id && p === 'leadsTo') || file.facts.some(([, p, o]) => p === 'leadsTo' && o === i.id)).map((i) => i.id);
  assert.equal(steps.length, 6);
  const leads = world.links.filter((l) => l.property === 'leadsTo');
  assert.equal(leads.length, 6);
  // the world's own rules conclude what comes before what: leads to is a subproperty of it, and it is transitive
  const before = world.links.filter((l) => l.property === 'comesBefore');
  assert.ok(before.some((l) => l.subject === 'CarComesIn' && l.object === 'Invoice' && !l.stated && l.rules.includes('transitive')), 'the car coming in comes before the invoice, concluded');

  const page = await openPage('http://127.0.0.1:44021/workflow/', { timeoutMs: 30000 });
  try {
    await page.size(1500, 900);
    await page.until('document.querySelectorAll(".step").length === 6', 'six steps');
    assert.deepEqual(await page.run('window.workflow.columns()'), [['CarComesIn'], ['Inspect', 'OrderPads'], ['ReplacePads'], ['TestDrive'], ['Invoice']]);
    const lefts = await page.run('Object.fromEntries([...document.querySelectorAll(".step")].map((el) => [el.dataset.step, el.getBoundingClientRect().left]))');
    for (const l of leads) assert.ok(lefts[l.subject] < lefts[l.object], `${l.subject} stands left of ${l.object}, which it leads to`);
    assert.equal(await page.run('document.querySelectorAll("#arrow-paths .arrow").length'), leads.length, 'an arrow for each "leads to"');
    const chips = await page.run('Object.fromEntries([...document.querySelectorAll(".step")].map((el) => [el.dataset.step, [...el.querySelectorAll(".chip")].map((c) => c.dataset.skill).sort()]))');
    for (const id of steps) assert.deepEqual(chips[id], world.links.filter((l) => l.property === 'needsSkill' && l.subject === id).map((l) => l.object).sort(), `${id}'s skills`);
    const states = () => page.run('Object.fromEntries([...document.querySelectorAll(".step")].map((el) => [el.dataset.step, el.dataset.state]))');
    assert.deepEqual(await states(), { CarComesIn: 'done', Inspect: 'done', OrderPads: 'ready', ReplacePads: 'waiting', TestDrive: 'waiting', Invoice: 'waiting' });
    assert.match(await page.run('document.getElementById("progress-steps").textContent'), /^2 of 6/);
    assert.equal(await page.run('document.getElementById("none").hidden'), true);
    assert.equal(await page.run('document.getElementById("carried").hidden'), true, 'A Brake Job says nothing the Workflow cannot draw');

    // Pointing at a step: what comes before it (the car coming in only by the world's conclusion) and after it.
    const replace = await page.run(box('.step[data-step="ReplacePads"] h3'));
    await page.hover(replace.x, replace.y);
    await page.until('document.querySelector(".step[data-step=ReplacePads]").classList.contains("focus")', 'Replace pads pointed at');
    assert.deepEqual(await page.run('[...document.querySelectorAll(".step.upstream")].map((el) => el.dataset.step).sort()'), ['CarComesIn', 'Inspect', 'OrderPads']);
    assert.deepEqual(await page.run('[...document.querySelectorAll(".step.downstream")].map((el) => el.dataset.step).sort()'), ['Invoice', 'TestDrive']);
    assert.match(await page.run('document.querySelector("#focus-detail li[data-step=CarComesIn]").textContent'), /concluded by .*Transitive/);
    await page.shot(path.join(SHOTS, 'workflow-hover.png'));
    await page.hover(5, 890);
    await page.until('!document.querySelector(".step.focus")', 'nothing pointed at');

    // A tick on the next step: the fact is stated, and the step and the steps after it are drawn again within seconds.
    const tick = await page.run(box('.step[data-step="OrderPads"] .tick'));
    await page.click(tick.x, tick.y);
    await page.until('document.querySelector(".step[data-step=OrderPads]")?.dataset.state === "done" && document.querySelector(".step[data-step=ReplacePads]")?.dataset.state === "ready"', 'Order pads done, Replace pads ready');
    const now = await app.api('GET', '/api/world');
    assert.ok(now.values.some((v) => v.property === 'isDone' && v.individual === 'OrderPads' && v.value === true), 'the fact is stated');
    assert.match(await page.run('document.getElementById("progress-steps").textContent'), /^3 of 6/);
    // and back: the fact taken back, the step ready again
    const again = await page.run(box('.step[data-step="OrderPads"] .tick'));
    await page.click(again.x, again.y);
    await page.until('document.querySelector(".step[data-step=OrderPads]")?.dataset.state === "ready" && document.querySelector(".step[data-step=ReplacePads]")?.dataset.state === "waiting"', 'Order pads not done again');
    assert.ok(!(await app.api('GET', '/api/world')).values.some((v) => v.property === 'isDone' && v.individual === 'OrderPads'), 'the fact is taken back');
    await page.click(again.x, again.y);
    await page.until('document.querySelector(".step[data-step=OrderPads]")?.dataset.state === "done"', 'Order pads done for the picture');
    // The tick drew the steps again under the pointer: once the pointer leaves, nothing is pointed at (until 2026-12-20 the step stayed in focus, since
    // a card drawn again under a still pointer never hears that the pointer left it, and every other step stayed dimmed, a skill picked too).
    await page.hover(5, 890);
    await page.until('!document.querySelector(".step.focus")', 'nothing pointed at once the pointer has left the step drawn again under it');

    // A skill picked lights the steps that need it.
    const paperwork = await page.run(box('#skill-list .skill[data-skill="Paperwork"]'));
    await page.click(paperwork.x, paperwork.y);
    await page.until('document.querySelectorAll(".step.skill-lit").length > 0', 'the steps that need paperwork');
    const needing = world.links.filter((l) => l.property === 'needsSkill' && l.object === 'Paperwork').map((l) => l.subject).sort();
    assert.deepEqual(await page.run('[...document.querySelectorAll(".step.skill-lit")].map((el) => el.dataset.step).sort()'), needing);
    // (the board is drawn again whenever the world is looked at, so wait for the lighting to settle rather than read it once)
    const dimmed = JSON.stringify(steps.filter((s) => !needing.includes(s)).sort());
    await page.until(`JSON.stringify([...document.querySelectorAll(".step.dim")].map((el) => el.dataset.step).sort()) === ${JSON.stringify(dimmed)}`, `the other steps dimmed: ${dimmed}`);
    await page.shot(path.join(SHOTS, 'workflow-skill.png'));
    await page.click(paperwork.x, paperwork.y);
    await page.until('!document.querySelector(".step.skill-lit")', 'the skill let go');
    await page.hover(5, 890);
    await new Promise((r) => setTimeout(r, 400));          // (the cards ease back)
    await page.shot(path.join(SHOTS, 'workflow.png'));

    // A click on a step picks it (pick.js, as in every visualizer); its pencil opens the card the Street opens, for that step.
    const test = await page.run(box('.step[data-step="TestDrive"] h3'));
    await page.click(test.x, test.y);
    await page.until('window.workflow.picked() === "TestDrive" && document.querySelector(\'.step[data-step="TestDrive"]\').classList.contains("picked")', 'Test drive picked');
    const pen = await page.run(box('.step[data-step="TestDrive"] .pencil-host'));
    await page.click(pen.x, pen.y);
    await page.until(`(() => { const pop = document.getElementById('card-pop'); const c = pop && !pop.hidden && pop.querySelector('iframe').contentDocument; return c && c.querySelector('#person-pop input.name')?.value === 'Test drive'; })()`, 'the card of Test drive');
    await page.shot(path.join(SHOTS, 'workflow-card.png'));
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); }
});

test('the Workflow is the first view of a world of type Process, and the Street, once installed, carries what it cannot draw of A Brake Job', { timeout: 180000 }, async () => {
  const { type, visualizers } = await app.api('GET', '/api/visualizers');
  assert.equal(type, 'Process');
  assert.equal(visualizers[0].id, 'Workflow', 'a Process opens in the Workflow');
  const wf = visualizers.find((v) => v.id === 'Workflow');
  assert.deepEqual([wf?.page, wf?.hosting, wf?.canShow], ['/workflow/', 'in-page', true]);
  assert.deepEqual(Object.keys(wf.widgets).sort(), ['FlowArrows', 'LinksOnHover', 'SkillChips', 'StepCard', 'StepSchedule', 'Unknowns']);
  // A Brake Job's file names its views (the Workflow, the Graph and the forms); the Street is one + away, and installed here.
  const { views, available } = await app.api('GET', '/api/views');
  assert.equal(views[0].id, 'Workflow', 'A Brake Job opens in the Workflow');
  assert.ok(available.some((v) => v.id === 'Street'), 'the + offers the Street');
  await app.api('POST', '/api/world/edit', { ops: [{ op: 'view', id: 'Street', on: true }] });
  const page = await openPage('http://127.0.0.1:44021/?stop=street&visualizer=Street', { timeoutMs: 30000 });
  const left = (expr) => `(() => { const d = document.getElementById('stop-editor').contentDocument; return ${expr}; })()`;
  try {
    // The Street, asked for by the address: a world with no person, school or building has everybody in its list of unknowns.
    await page.until(left('d.querySelectorAll("#unknowns [data-unknown]").length === 10'), 'the ten of A Brake Job as unknowns on the Street');
    await page.until('document.querySelector("#steps .step[data-view=Workflow]")', 'the Workflow tab');
    await page.run('document.querySelector("#steps .step[data-view=Workflow]").click()');
    await page.until(left('d && d.querySelectorAll(".step").length === 6'), 'the steps in the left frame');
    assert.match(await page.run('document.getElementById("stop-editor").src'), /\/workflow\//);
    assert.match(await page.run('location.search'), /stop=Workflow/);
    assert.equal(await page.run(left('getComputedStyle(d.querySelector("header h1")).display')), 'none', 'no second heading inside the frame');
    await page.size(1500, 900);
    await new Promise((r) => setTimeout(r, 600));
    await page.shot(path.join(SHOTS, 'workflow-in-stop.png'));
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); }
});

test('the default world opens on the Workflow and says it has no workflow, listing what it carries', { timeout: 180000 }, async () => {
  const bremen = await startApp({ port: 44022 });
  const page = await openPage('http://127.0.0.1:44022/workflow/', { timeoutMs: 30000 });
  try {
    const world = await bremen.api('GET', '/api/world');
    assert.ok((await bremen.api('GET', '/api/visualizers')).visualizers.some((v) => v.id === 'Workflow' && v.canShow), 'a tab of the default world too');
    await page.until('!document.getElementById("none").hidden', 'the words that say there is no workflow');
    assert.equal(await page.run('document.getElementById("none").textContent'), world.texts['workflow-none'].replace('{class}', 'Step'));
    assert.equal(await page.run('document.querySelectorAll(".step").length'), 0);
    assert.deepEqual(await page.run('window.workflow.carried()'), world.individuals.map((i) => i.id), 'everybody, carried');
    assert.equal(await page.run('document.querySelectorAll("#carried-things [data-unknown]").length'), world.individuals.length);
    assert.ok(await page.run('document.querySelectorAll("#carried-kinds .kind").length') > 3, 'and every kind of fact it says');
    await page.shot(path.join(SHOTS, 'workflow-default-world.png'));
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); bremen.stop(); }
});
