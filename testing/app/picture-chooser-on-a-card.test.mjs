// Owner, 2027-01-01: "We should be able to see and search the list of pictures - but it should be more like the 'change profile picture' button on the popup
// cards. And that popup card should work the same way", and "it needs to be searchable, filterable". Until this date a card's picture fold offered the
// world's own portraits and a box for an address. It is the picture chooser now (picture-pick.js, the one the Add a thing dialog will use): a search box over
// each picture's name and its other words, the groups as filters, every picture with its name under it, and under them the world's own portraits.
// A picture pressed is worn at once ({ op: 'portrait', id, picture }).
// Run: node --test testing/app/picture-chooser-on-a-card.test.mjs        (port 44931)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { worldOf, CARD, showCard } from './world.mjs';

const PORT = 44931;
const FOLD = `.person[data-id="Dax"] details[data-chip="Dax|portrait"]`;
const SHOWN = `[...document.querySelectorAll('${FOLD} .pp-grid [data-picture-pick]')].filter((b) => !b.hidden)`;

test('a card\'s picture fold is the chooser: search, groups, names, and a press wears the picture', { timeout: 300000 }, async () => {
  const app = await startApp({ port: PORT, engine: 'typescript' });
  const page = await openPage(`http://127.0.0.1:${PORT}${CARD}`);
  try {
    const { pictures } = await app.api('GET', '/api/pictures');
    await showCard(page, 'Dax');
    // (closed, the fold holds no library: a card is not made heavier by pictures nobody asked to see)
    assert.equal(await page.run(`document.querySelectorAll('${FOLD} [data-picture-pick]').length`), 0);
    await page.run(`document.querySelector('${FOLD} > summary').click()`);
    await page.until(`document.querySelectorAll('${FOLD} .pp-grid [data-picture-pick]').length === ${pictures.length}`, 'the fold lists every picture of the library');
    assert.equal(await page.run(`${SHOWN}.every((b) => b.querySelector('img') && b.querySelector('span').textContent.trim().length > 0)`), true, 'each with its name under it');
    // the world's own portraits and the box for an address are still there
    assert.ok(await page.run(`!!document.querySelector('${FOLD} button[data-portrait-pick="Otto"]') && !!document.querySelector('${FOLD} form[data-portrait]')`));

    // A search, by a name or by another word for it.
    const type = (q) => page.run(`(() => { const i = document.querySelector('${FOLD} input[data-pp-search]'); i.focus(); i.value = ${JSON.stringify(q)}; i.dispatchEvent(new Event('input', { bubbles: true })); })()`);
    const shown = () => page.run(`${SHOWN}.map((b) => b.dataset.picturePick)`);
    await type('bank');
    assert.deepEqual(await shown(), ['Banker', 'Bank', 'Banknotes']);
    await type('tax');
    assert.deepEqual(await shown(), ['Taxi', 'TaxReturn']);
    await type('zzzz');
    assert.deepEqual([await shown(), await page.run(`document.querySelector('${FOLD} .pp-none').hidden`)], [[], false], 'a word nothing is found by says so');
    // A group, as a filter; with a search it is both.
    await type('');
    await page.run(`document.querySelector('${FOLD} [data-pp-kind="Buildings"]').click()`);
    assert.equal((await shown()).length, pictures.filter((p) => p.kind === 'Buildings').length);
    assert.equal(await page.run(`document.querySelector('${FOLD} [data-pp-kind="Buildings"]').getAttribute('aria-pressed')`), 'true');
    await type('bank');
    assert.deepEqual(await shown(), ['Bank']);

    // A press wears it: the world says so, the card shows it, and the chooser is as it was left (the card was drawn again).
    const bank = pictures.find((p) => p.id === 'Bank').image;
    await page.run(`document.querySelector('${FOLD} [data-picture-pick="Bank"]').click()`);
    await page.until(`document.querySelector('.person[data-id="Dax"] .avatar img')?.getAttribute('src') === ${JSON.stringify(bank)}`, 'Dax wears the bank');
    assert.equal((await worldOf(app)).individuals.find((i) => i.id === 'Dax').image, bank);
    await page.until(`document.querySelector('${FOLD} [data-picture-pick="Bank"]')?.getAttribute('aria-pressed') === 'true'`, 'the picture worn is marked');
    assert.deepEqual([await page.run(`document.querySelector('${FOLD} input[data-pp-search]').value`), await shown()], ['bank', ['Bank']]);
    assert.equal(await page.run(`document.activeElement === document.querySelector('${FOLD} input[data-pp-search]')`), true, 'and the search box is still where the reader is');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});
