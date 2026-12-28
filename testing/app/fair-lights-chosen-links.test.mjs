// A visualizer can light a CHOSEN set of links and nothing else (owner, 2026-12-21, of the Family Fair film at 8:15: Nora's hover "draws like 30 arrows"
// and explaining why she stands at the fence by it did not explain anything; the film must light exactly the facts the conclusion rests on, one after the
// other). window.fair.lightLinks([[subject, property, object], ...]) is the shared links widget's light (street/widgets/links.js): only those links are
// drawn, each as stated (solid) or concluded (dashed) as the world holds it, a person pointed at does not draw theirs over it, and lightLinks([]) lets go.
// Run: node --test testing/app/fair-lights-chosen-links.test.mjs        (port 44036)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { ridingAt } from './fair-turn.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-light-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const centre = (sel) => `(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`;
const drawn = (page) => page.run(`[...document.querySelectorAll('#layer-links .relation')].map((g) => [g.dataset.s, g.dataset.o, g.classList.contains('stated') ? 'stated' : 'concluded'].join('|')).sort()`);

test('a film lights exactly the facts a conclusion rests on, and a hover does not draw the rest over them', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44036, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44036/fair/');
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3 && document.querySelectorAll(".person").length === 5', 'the fair');
    // (Leo on the Comet: a turn whose check is over, the clock stopped so he stays on; Nora is with him, so she watches)
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-20T15:00:00Z', running: false }, ...ridingAt('Leo', 'Comet', '2026-12-20T15:00:00Z')] });
    await page.run('window.postMessage({ type: "erb-look" }, location.origin)');
    await page.until('window.fair.plan().people.find((q) => q.id === "Nora").where === "watching"', 'Nora at the Comet\'s fence');

    // The first premise alone: Leo is with Nora, stated from Leo's end. One line is drawn, and nothing else.
    const one = await page.run(`window.fair.lightLinks([['Leo', 'isWith', 'Nora']])`);
    assert.deepEqual(one, [{ s: 'Leo', o: 'Nora', words: 'is with', state: 'stated' }]);
    assert.deepEqual(await drawn(page), ['Leo|Nora|stated']);
    // The conclusion of the Symmetric rule joins it, drawn as concluded; then the ride and what the chain concludes.
    await page.run(`window.fair.lightLinks([['Leo', 'isWith', 'Nora'], ['Nora', 'isWith', 'Leo']])`);
    assert.deepEqual(await drawn(page), ['Leo|Nora|stated', 'Nora|Leo|concluded']);
    await page.run(`window.fair.lightLinks([['Leo', 'isWith', 'Nora'], ['Nora', 'isWith', 'Leo'], ['Leo', 'isRiding', 'Comet'], ['Nora', 'isWatching', 'Comet']])`);
    assert.deepEqual(await drawn(page), ['Leo|Comet|concluded', 'Leo|Nora|stated', 'Nora|Comet|concluded', 'Nora|Leo|concluded'], 'is riding is concluded too, from his turn on the ride');
    // Everybody the chosen links do not touch steps back; those they touch do not.
    assert.deepEqual(await page.run(`[...document.querySelectorAll('.person.stepback')].map((g) => g.dataset.person).sort()`), ['Ivy', 'Max', 'Theo']);

    // A person pointed at draws every link they have: held off while the chosen ones are lit.
    const nora = await page.run(centre('.person[data-person="Nora"] .ring'));
    await page.hover(nora[0], nora[1]);
    await new Promise((r) => setTimeout(r, 700));
    assert.equal((await drawn(page)).length, 4, `Nora's hover adds nothing: ${await drawn(page)}`);

    // A fact the world does not hold is refused by name, and the lit set stays as it was.
    const refused = await page.run(`(() => { try { window.fair.lightLinks([['Max', 'isWatching', 'Comet']]); return 'lit'; } catch (e) { return e.message; } })()`);
    assert.match(refused, /Max isWatching Comet/);
    assert.equal((await drawn(page)).length, 4);

    // Let go: nothing is drawn, and the hover draws a person's links again.
    await page.run(`window.fair.lightLinks([])`);
    await page.hover(2, 2);
    await page.until('window.fair.related().length === 0', 'nothing lit');
    await page.hover(nora[0], nora[1]);
    await page.until('window.fair.related().length > 4', 'Nora\'s own hover again');
    // Quiet: nothing lit and a hover draws nothing either, until lightLinks([]) lets go.
    await page.run(`window.fair.lightLinks([], true)`);
    await page.hover(2, 2); await page.hover(nora[0], nora[1]);
    await new Promise((r) => setTimeout(r, 700));
    assert.equal((await drawn(page)).length, 0, 'a quiet fair draws no hover links');
    await page.run(`window.fair.lightLinks([])`);
    await page.hover(2, 2); await page.hover(nora[0], nora[1]);
    await page.until('window.fair.related().length > 4', 'Nora\'s own hover again, after the quiet');
  } finally { await page.close(); app.stop(); }
});
