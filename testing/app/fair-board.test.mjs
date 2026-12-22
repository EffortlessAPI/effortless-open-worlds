// The Fair's board, its second face (slice 4 of notes/the-fair-turns-and-its-board.md; owner, 2026-12-22: "a dashboard that gives an overview of the whole
// park, not visualized visually, but rather with all of the statistics ... what we know about that customer, the rides, all of the metrics ... The whole
// ontology really"): reached from the Fair by its switch and kept in the address (?face=board); every number on it is the world's value it is marked with;
// a pick on the board is the picture's and the graph's; a rule switched on it is the world's; readable at 1920 x 1080.
// Run: node --test testing/app/fair-board.test.mjs        (port 44201)
//      TEST_SHOTS=<folder> keeps the board's still.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir, shotsDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { turnOps, turnLabel } from './fair-turn.mjs';

const SHOTS = shotsDir('fair-board');
const AT = (hms) => `2026-12-20T${hms}Z`;
function familyFair() {
  const hubPath = path.join(tempDir('fair-board-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('the board shows the park, the rides, a person and the machinery, every number the world\'s, a pick shared with the picture', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 44201, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  await edit({ op: 'clock', at: AT('15:00:00'), running: false }, ...turnOps('Leo', 'Comet', AT('15:00:00')),
    ...turnOps('Ivy', 'Comet', AT('15:00:00'), turnLabel('Leo', 'Comet', AT('15:00:00'))), ...turnOps('Max', 'Comet', AT('15:00:05'), turnLabel('Ivy', 'Comet', AT('15:00:00'))));
  await edit({ op: 'clock', at: AT('15:00:35'), running: false });
  const world = await app.api('GET', '/api/world');
  const page = await openPage(`http://127.0.0.1:${port}/fair/?face=board`);
  try {
    await page.size(1920, 1080);
    await page.until('window.fair?.plan() && !document.getElementById("board").hidden && document.querySelector(".board .park")', 'the board, from the address');
    assert.equal(await page.run('document.querySelector("main .scene").hidden'), true, 'the picture is the other face');
    // Every value on the board is the world's, as it says it (numbers by value), and is marked with where it is held.
    const cells = await page.run('[...document.querySelectorAll(".board [data-value]")].map((e) => [e.dataset.value, e.textContent, e.dataset.erDag || null])');
    assert.ok(cells.length > 40, `the board shows the world's values (${cells.length})`);
    let compared = 0;
    for (const [key, text, mark] of cells) {
      const [id, property] = key.split('|'), v = world.values.filter((x) => x.individual === id && x.property === property).pop();
      if (!v) { assert.equal(text, '–', `${key}: the world says none, and so does the board`); continue; }
      if (typeof v.value === 'number' && !/Seconds/.test(property)) { assert.equal(Number(text), v.value, `${key}`); compared++; }
      if (v.derived) assert.ok(mark, `${key} is marked for the explainer`);
    }
    assert.ok(compared > 10, `numbers compared one by one (${compared})`);
    const value = (key) => page.run(`document.querySelector('.board [data-value="${key}"]').textContent`);
    assert.deepEqual([await value('TheFairground|turnsToday'), await value('Comet|onItNow'), await value('Comet|turnedAwayCount'), await value('Comet|turnsGiven')], ['3', '2', '1', '3']);
    assert.equal(await page.run('document.querySelector(\'.board .park [data-members="Person"]\').textContent'), String(world.totals.members.Person), 'people here: the world\'s count of its class');
    // A pick on the board is the picture's: Max picked, what the world knows about him, with his turn turned away.
    await page.run('document.querySelector(\'.board [data-pick="Max"]\').click()');
    await page.until('window.fair.picked() === "Max" && document.querySelector(".board .dossier[data-person=Max]")', "Max's dossier");
    assert.match(await page.run('document.querySelector(".board .dossier h2").textContent'), /Max/);
    assert.equal(await page.run('document.querySelectorAll(".board .dossier tr[data-turn]").length'), 1, 'one turn');
    assert.equal(await page.run('document.querySelector(".board .dossier tr[data-turn] .stage").dataset.stage'), 'turnedAway');
    assert.ok(await page.run('document.querySelectorAll(".board .dossier .facts li").length') >= 5, 'the facts about him, stated and concluded');
    // Readable in a film: every value at least 16 px, the machinery's state machine counting each stage.
    assert.ok(await page.run('[...document.querySelectorAll(".board .v")].every((e) => parseFloat(getComputedStyle(e).fontSize) >= 16)'), 'every value at least 16 px');
    assert.equal(await page.run('document.querySelector(\'.board .machine .state[data-stage="turnedAway"] .n\').textContent'), '1');
    await page.run('window.scrollTo(0, 0)');
    await page.shot(path.join(SHOTS, 'board.png'), { width: 1920, height: 1080 });
    await page.run('window.scrollTo(0, document.querySelector(".board .machinery").offsetTop - 20)');
    await page.shot(path.join(SHOTS, 'board-machinery.png'), { width: 1920, height: 1080 });
    // A rule switched on the board is the world's rule.
    assert.equal(await page.run('document.querySelector(\'.board input[data-rule="chain"]\').checked'), true, 'the Property chain is on');
    await page.run('document.querySelector(\'.board input[data-rule="chain"]\').click()');
    await page.until('window.fair.plan() && !window.fair.plan().rides.find((r) => r.id === "Comet").busy', 'the Property chain off: nobody is riding by the facts');
    assert.equal((await app.api('GET', '/api/world')).rules.find((r) => r.RuleId === 'chain').IsEnabled, false);
    // The switch, and the address it keeps.
    await page.run('document.querySelector(\'#faces [data-face="picture"]\').click()');
    assert.equal(await page.run('new URL(location.href).searchParams.get("face")'), null);
    assert.equal(await page.run('document.getElementById("board").hidden'), true);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
