// World Street: a click on somebody picks them, and the street itself draws every link they have (owner, 2026-12-19: "click them individually so that their
// friend group is shown"), as it does for a line of the lists that is clicked, whether or not the world's graph is beside it. A click again lets them go.
//
// Run: node --test testing/app/street-pick-shows-links.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { worldOf } from './world.mjs';

test('a click on somebody draws their links on the street, and a click again takes them away', async () => {
  const app = await startApp({ engine: 'typescript', port: 43291 });
  const page = await openPage('http://127.0.0.1:43291/street/');
  try {
    await page.until(`window.street && street.plan() && document.querySelector('[data-person="Donny"]')`, 'the street');
    await page.run(`street.setTime(0.05)`);
    await new Promise((r) => setTimeout(r, 2000));          // (the street is at the world's clock's hour until the day is set by hand: let everybody settle before a click)
    const t = await worldOf(app);
    const his = new Set(t.links.filter((l) => l.subject === 'Donny' || l.object === 'Donny').map((l) => `${l.subject}|${l.object}`));
    assert.ok(his.size > 1, 'Donny has links in the tests\' world');
    const at = () => page.run(`(() => { const r = document.querySelector('[data-person="Donny"] .ring').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    const [x, y] = await at();
    await page.click(x, y);
    await page.until(`street.related().length > 0`, 'his links drawn');
    const drawn = await page.run(`street.related()`);
    assert.ok(drawn.every((l) => l.s === 'Donny' || l.o === 'Donny'), 'only his');
    assert.deepEqual(new Set(drawn.map((l) => `${l.s}|${l.o}`).filter((k) => his.has(k))).size, his.size, 'every one of them');
    const [x2, y2] = await at();
    await page.click(x2, y2);
    await page.until(`street.related().length === 0`, 'let go: no links');
    // a school picked: the lines of everybody who attends it
    const sc = t.links.filter((l) => l.object === 'BremenElementary' && l.property === 'attends').map((l) => l.subject);
    await page.run(`document.querySelector('[data-school="BremenElementary"] .school-name, [data-school="BremenElementary"] rect').dispatchEvent(new MouseEvent('click', { bubbles: true }))`);
    await page.until(`street.related().length > 0`, 'the school\'s links drawn');
    const st = await page.run(`street.related()`);
    for (const who of sc) assert.ok(st.some((l) => l.s === who && l.o === 'BremenElementary'), `${who} attends it: drawn`);
  } finally { await page.close(); app.stop(); }
});
