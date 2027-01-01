// Owner, 2026-12-31, on a profile card: "any time I try to set a date, it fills in that date to a bunch of other fields in the card, and/or will fill in
// those other fields with random subjects or predicates like isFriendOf in some table number field". The card is drawn again when the world changes, and
// what the reader had in it was put back by each control's place in the card: a change that added or removed a box above them moved every value one along,
// into other fields, where leaving one stated it as a fact. What is put back goes to the same field, however many come and go around it.
// Run: node --test testing/app/card-redraw-keeps-fields.test.mjs        (port 44397)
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
  const hubPath = path.join(tempDir('card-redraw-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'corner-kitchen.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const CARD_OF = `document.querySelector('#person-pop .person[data-id="GreenAcre"]')`;
// what every field of the card holds, by what it is
const HELD = `(() => [...${CARD_OF}.querySelectorAll('select, input:not([type=checkbox]):not([type=radio]):not([type=hidden]):not([type="datetime-local"])')]
  .map((el) => [el.dataset.value ?? (el.dataset.name !== undefined ? 'name' : el.getAttribute('aria-label')), el.value]))()`;

test('a card drawn again puts what was in a field back in that field, when boxes above it come and go', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44397, engine: 'typescript', env: { RULEBOOK_PATH: cornerKitchen() } });
  const page = await openPage(`http://127.0.0.1:44397${CARD}`);
  try {
    await page.size(420, 900);
    await showCard(page, 'GreenAcre');
    await page.until(`!!${CARD_OF}.querySelector('input[data-value="dueAt"]')`, 'the due time on Green Acre\'s card');
    // the reader picks a kind of fact (not the first) in State a fact
    const picked = await page.run(`(() => { const c = ${CARD_OF}; c.querySelector('details.person-more').open = true; const s = c.querySelector('form[data-add] select'); s.selectedIndex = 1; return s.value; })()`);
    await page.run(`(() => { ${CARD_OF}.querySelectorAll('details').forEach((d) => { d.open = true; }); return true; })()`);
    // (the picture fold, open now, asks for the library of pictures: its search box is a field of the card once that is here)
    await page.until(`!!${CARD_OF}.querySelector('input[data-pp-search]')`, 'the picture chooser with its library');
    const before = await page.run(HELD);
    // a date is set on a kind of fact nobody had stated of them: its line moves up the card, past others, and the card is drawn again around it
    await page.run(`(() => { window.__sent = []; const f = window.fetch; window.fetch = (url, o) => { if (String(url).includes('/api/world/edit')) window.__sent.push(JSON.parse(o.body).ops); return f(url, o); }; const i = ${CARD_OF}.querySelector('input[data-value="seatedAt"]'); i.focus(); i.value = '2026-12-21T17:00:00Z'; i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); return true; })()`);
    await page.until(`/^5:00 PM/.test(${CARD_OF}?.querySelector('[data-as-time="seatedAt"]')?.textContent ?? '')`, 'the card drawn again with the date set');
    await new Promise((r) => setTimeout(r, 2000));
    const after = await page.run(HELD);
    assert.notDeepEqual(after.map(([k]) => k), before.map(([k]) => k), 'the card\'s fields changed places (or this shows nothing)');
    const was = Object.fromEntries(before);
    for (const [field, value] of after) if (field !== 'seatedAt') assert.equal(value, was[field], `${field} holds what it held (${JSON.stringify(after)})`);
    assert.equal(await page.run(`${CARD_OF}.querySelector('form[data-add] select').value`), picked, 'the kind of fact picked is still picked');
    // leaving whatever has the caret states nothing more
    await page.run(`(() => { document.activeElement?.blur(); return true; })()`);
    await new Promise((r) => setTimeout(r, 2000));
    assert.equal((await page.run(`window.__sent`)).length, 1, `one change of the world (${await page.run(`JSON.stringify(window.__sent)`)})`);
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); await app.stop(); }
});
