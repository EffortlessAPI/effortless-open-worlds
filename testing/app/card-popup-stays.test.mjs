// Owner, 2026-12-28: "there seems to be a refresh problem in the cards where if I try to add a new value, it pops up my options, and then that
// window dissapears about 5s later." A card is drawn again when what it says changes (in a world whose clock runs, every few seconds), and the
// "State a fact" popup its + opens lived inside what was drawn again. The card waits for the popup to be shut.
// Run: node --test testing/app/card-popup-stays.test.mjs        (ports 44863, 44865)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { CARD, showCard } from './world.mjs';
import { openPage } from './browser.mjs';

function cornerKitchen() {
  const hubPath = path.join(tempDir('card-popup-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const POP = `document.querySelector('.fact-pop')`;

test('the popup a card\'s + opens stays while the card\'s values move on, and the card draws them once it is shut', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44863, engine: 'typescript', env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage(`http://127.0.0.1:44863${CARD}`);
  try {
    await page.size(420, 900);
    // the world's clock runs, so an open card looks at the world every couple of seconds and is drawn again
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T17:00:00Z', running: true, speed: 1 }] });
    await page.reload();
    await sleep(1000);
    await showCard(page, 'GreenAcre');
    const plus = `document.querySelector('#person-pop [data-link-plus]')`;
    await page.until(`!!${plus}`, 'a + on the card');
    await page.run(`(() => { ${plus}.click(); return true; })()`);
    await page.until(`!!${POP}`, 'the popup');
    // what the card says changes under it (another page states a value), and the page looks
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'GreenAcre', property: 'dueAt', value: '2026-12-21T17:45:00Z' }] });
    await sleep(5000);
    assert.equal(await page.run(`!!${POP}`), true, 'the popup is still there');
    await page.run(`(() => { ${POP}.querySelector('input').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); return true; })()`);
    await page.until(`!${POP}`, 'the popup shut');
    await page.until(`/17:45/.test(document.querySelector('#person-pop input[data-value="dueAt"]')?.value ?? '')`, 'the card drawn with the new value');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the names a card offers for a new fact stay offered while the card\'s values move on', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44865, engine: 'typescript', env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage(`http://127.0.0.1:44865${CARD}`);
  const BOX = `document.querySelector('#person-pop form[data-add] input[type=text]')`;
  try {
    await page.size(420, 900);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: '2026-12-21T17:00:00Z', running: true, speed: 1 }] });
    await page.reload();
    await sleep(1000);
    await showCard(page, 'GreenAcre');
    await page.until(`!!${BOX}`, 'the box for a new fact');
    await page.run(`(() => { document.querySelector('#person-pop details.person-more').open = true; ${BOX}.scrollIntoView(); return true; })()`);
    const at = await page.run(`(() => { const r = ${BOX}.getBoundingClientRect(); return [r.x + 10, r.y + r.height / 2]; })()`);
    await page.click(at[0], at[1]);
    await page.run(`(() => { ${BOX}.__mine = true; return true; })()`);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'GreenAcre', property: 'dueAt', value: '2026-12-21T17:45:00Z' }] });
    await sleep(5000);
    assert.equal(await page.run(`${BOX}.__mine === true`), true, 'the same box, its list still open');
    await page.run(`(() => { ${BOX}.blur(); return true; })()`);
    await page.until(`/17:45/.test(document.querySelector('#person-pop input[data-value="dueAt"]')?.value ?? '')`, 'the card drawn with the new value once the box is left');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
