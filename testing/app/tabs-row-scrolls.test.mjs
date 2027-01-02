// The header's row of tabs (`line` in app/public/admin-shared.js) when a world has more views than fit (met while filming, 2027-01-01: opening the Garage,
// the seventh, took the Graph off the left of the header with no way seen to get it back). The tab shown is in sight; a row that fits is not scrolled; a
// row that does not is scrolled no further than the tab shown needs; and a reader goes back with the wheel or by dragging the row, whose left edge fades
// while there is more to that side.
// Run: node --test testing/app/tabs-row-scrolls.test.mjs        (port 45104; SHOTS_DIR=<folder> keeps a picture of each)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, hubOf } from './world.mjs';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const ROW = `document.querySelector('#steps .line-stops')`;
const AT = `(() => { const row = ${ROW}, r = row.getBoundingClientRect(), here = row.querySelector('.step.here').getBoundingClientRect(), add = row.querySelector('.line-add'), room = add.offsetWidth + 16;
  const inSight = (s) => { const t = row.querySelector(s).getBoundingClientRect(); return t.left >= r.left - 1 && t.right <= r.right + 1; };
  // (the least the row must be scrolled for the tab shown to be clear of the + at the row's end)
  const need = Math.max(0, Math.min(here.left - r.left + row.scrollLeft, here.right - r.left + row.scrollLeft + room - row.clientWidth));
  return { scrolled: row.scrollLeft, need: Math.min(need, row.scrollWidth - row.clientWidth), over: row.scrollWidth - row.clientWidth, graph: inSight('.step[data-view="Graph"]'), here: inSight('.step.here'),
    faded: getComputedStyle(row).maskImage !== 'none', x: r.left + r.width / 2, y: r.top + r.height / 2, address: location.search }; })()`;

test('the row of tabs: nothing scrolled when it fits, no further than the tab shown needs when it does not, and a reader gets back to the first', { timeout: 400000 }, async () => {
  const app = await startApp({ port: 45104, engine: 'typescript', env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  const page = await openPage('http://127.0.0.1:45104/project.json', { timeoutMs: 60000 });
  const shoot = (name, width) => (process.env.SHOTS_DIR ? page.shot(path.join(process.env.SHOTS_DIR, `${name}.png`), { width, height: 900 }) : null);
  const open = async (view, width) => {
    await page.size(width, 900);
    await page.goto(`http://127.0.0.1:45104/?stop=${view}&backend=typescript`);
    await page.until(`document.querySelectorAll('#steps.line .step').length === 7 && document.querySelector('#steps .step.here[data-view="${view}"]')`, `${view}, with its line`);
    await wait(1200);
    return page.run(AT);
  };
  const resized = async (width) => { await page.size(width, 900); await wait(900); return page.run(AT); };
  try {
    for (const id of ['Fair', 'Railway', 'Kitchen', 'Street', 'FamilyTree', 'Garage']) await change(app, { op: 'view', id, on: true });

    const wide = await open('Garage', 1900);
    await shoot('tabs-garage-1900', 1900);
    assert.equal(wide.over, 0, 'at 1900 the whole row fits');
    assert.equal(wide.scrolled, 0, 'and nothing is scrolled');
    assert.equal(wide.faded, false, 'nor faded');

    const narrow = await open('Garage', 940);
    await shoot('tabs-garage-940', 940);
    assert.ok(narrow.over > 20, `at 940 the row does not fit (${narrow.over} px over)`);
    assert.ok(narrow.here, 'the Garage, shown, is in sight');
    assert.ok(Math.abs(narrow.scrolled - narrow.need) <= 1, `scrolled no further than it needs (${narrow.scrolled} of ${narrow.need})`);
    assert.equal(narrow.faded, true, 'the left edge says there is more');

    // the wheel (a mouse's, up and down) goes back to the first tab, and stays there
    await page.wheel(narrow.x, narrow.y, 0, -2000);
    await wait(900);
    const wheeled = await page.run(AT);
    await shoot('tabs-garage-940-wheeled-back', 940);
    assert.equal(wheeled.scrolled, 0, 'the wheel took the row to its start');
    assert.ok(wheeled.graph, 'the Graph tab is in sight');
    assert.equal(wheeled.faded, false, 'with nothing more to the left');

    // and so does dragging the row, which goes nowhere for it
    const again = await open('Garage', 940);
    await page.drag(again.x - 150, again.y, again.x + 250, again.y, { steps: 10 });
    await wait(900);
    const dragged = await page.run(AT);
    assert.ok(dragged.graph, 'dragged, the Graph tab is in sight');
    assert.equal(dragged.address, again.address, 'and the page is the one it was');
    // a press still opens a tab
    const graph = await page.run(`(() => { const r = ${ROW}.querySelector('.step[data-view="Graph"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.click(graph[0], graph[1]);
    await page.until(`document.querySelector('#steps .step.here[data-view="Graph"]')`, 'the Graph, opened by a press');

    // a row that gets wider is scrolled less: a tab in the middle, opened narrow
    const tight = await open('Kitchen', 700);
    assert.ok(tight.here && Math.abs(tight.scrolled - tight.need) <= 1, `at 700 the Kitchen is in sight, scrolled ${tight.scrolled} of ${tight.need}`);
    for (const width of [940, 1900]) {
      const now = await resized(width);
      assert.ok(now.here && Math.abs(now.scrolled - now.need) <= 1, `widened to ${width} it is scrolled no further than it needs (${now.scrolled} of ${now.need})`);
    }
    const back = await resized(700);
    await shoot('tabs-kitchen-700', 700);
    assert.ok(back.here, 'and narrowed again the tab shown is in sight');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
