// Owner, 2027-01-01: "We should be able to see and search the list of pictures - but it should be more like the 'change profile picture' button on the popup
// cards. And that popup card should work the same way", and "it needs to be searchable, filterable". Until this date a card's picture fold offered the
// world's own portraits and a box for an address. It is the picture chooser now (picture-pick.js, the one the Add a thing dialog uses): a search box over
// each picture's name and its other words, the groups as filters, every picture with its name under it, and under them the world's own portraits.
// A picture pressed is worn at once ({ op: 'portrait', id, picture }).
// And, of a library of hundreds: "we need a good way to filter/sort - since it sounds like there might be 500-1000 of them". A search looks across every
// group; the other worlds stand behind one filter; the ones used last are first; and an image is drawn when it comes into view.
// Run: node --test testing/app/picture-chooser-on-a-card.test.mjs        (port 44951)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp, SPEED_FACTOR } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { worldOf, CARD, showCard } from './world.mjs';

const PORT = 44951;
const FOLD = `.person[data-id="Dax"] details[data-chip="Dax|portrait"]`;
const SHOWN = `[...document.querySelectorAll('${FOLD} .pp-grid [data-picture-pick]')].filter((b) => !b.hidden)`;
const chip = (kind) => `document.querySelector('${FOLD} [data-pp-kind=${JSON.stringify(kind)}]')`;

test('a card\'s picture fold is the chooser: search, groups, the other worlds, names, a press wears the picture, and the ones used last are first', { timeout: 300000 }, async () => {
  const app = await startApp({ port: PORT, engine: 'typescript' });
  const page = await openPage(`http://127.0.0.1:${PORT}${CARD}`);
  try {
    const { kinds, worlds, pictures } = await app.api('GET', '/api/pictures');
    await showCard(page, 'Dax');
    // (closed, the fold holds no library: a card is not made heavier by pictures nobody asked to see)
    assert.equal(await page.run(`document.querySelectorAll('${FOLD} [data-picture-pick]').length`), 0);
    await page.run(`document.querySelector('${FOLD} > summary').click()`);
    await page.until(`document.querySelectorAll('${FOLD} .pp-grid [data-picture-pick]').length === ${pictures.length}`, 'the fold lists every picture there is');
    assert.equal(await page.run(`${SHOWN}.every((b) => b.querySelector('img') && b.querySelector('span').textContent.trim().length > 0)`), true, 'each with its name under it');
    const once = new Set(pictures.map((p) => p.image)).size;
    assert.equal(await page.run(`${SHOWN}.length`), once, 'a picture two groups have is listed once among all of them');
    assert.equal(await page.run(`!!${chip('~recent')}`), false, 'nothing was used yet, so there is no such group');
    // the world's own portraits and the box for an address are still there
    assert.ok(await page.run(`!!document.querySelector('${FOLD} button[data-portrait-pick="Otto"]') && !!document.querySelector('${FOLD} form[data-portrait]')`));

    // Only what is in view is drawn, and what is scrolled to is drawn then.
    const drawn = () => page.run(`document.querySelectorAll('${FOLD} .pp-grid img[src]').length`);
    await page.until(`document.querySelectorAll('${FOLD} .pp-grid img[src]').length > 5`, 'the first pictures are drawn');
    assert.ok(await drawn() < 120, `${await drawn()} of ${pictures.length} drawn`);
    await page.run(`${chip('Food')}.click()`);
    await page.until(`document.querySelector('${FOLD} [data-picture-pick="Pizza"] img').naturalWidth > 0`, 'the first of a group that is picked is drawn');
    await page.run(`${chip('')}.click()`);
    // The filters take a few lines at most, and each group of the library is one; the other worlds are one until it is pressed.
    const lines = await page.run(`new Set([...document.querySelectorAll('${FOLD} .pp-kinds > *')].map((b) => Math.round(b.getBoundingClientRect().top))).size`);
    assert.ok(lines <= 4, `the filters take ${lines} lines`);
    assert.deepEqual(await page.run(`[...document.querySelectorAll('${FOLD} .pp-kinds > *')].map((b) => b.dataset.ppKind)`), ['', ...kinds.filter((k) => !worlds.includes(k)), '~worlds']);

    // A search, by a name or by another word for it: where a word begins, across every group.
    const type = (q) => page.run(`(() => { const i = document.querySelector('${FOLD} input[data-pp-search]'); i.focus(); i.value = ${JSON.stringify(q)}; i.dispatchEvent(new Event('input', { bubbles: true })); })()`);
    const shown = () => page.run(`${SHOWN}.map((b) => b.dataset.picturePick)`);
    const kindsShown = async () => [...new Set((await shown()).map((id) => pictures.find((p) => p.id === id).kind))];
    await type('bank');
    for (const id of ['Banker', 'Bank', 'BankStatement', 'Banknotes', 'EmojiBank']) assert.ok((await shown()).includes(id), `"bank" finds ${id}`);
    assert.equal(new Set(await shown()).size, (await shown()).length);
    await type('glasses');
    assert.ok((await shown()).length >= 15 && (await kindsShown()).includes('People'), '"glasses" finds the people who wear them');
    await type('man glasses');
    const men = (await shown()).map((id) => pictures.find((p) => p.id === id));
    assert.ok(men.length >= 5 && men.every((p) => p.keywords.includes('man') || /\bman\b/i.test(p.label)), `"man" is no woman: ${men.map((p) => p.label).join(' | ')}`);
    await type('zzzz');
    assert.deepEqual([await shown(), await page.run(`document.querySelector('${FOLD} .pp-none').hidden`)], [[], false], 'a word nothing is found by says so');
    // A group, as a filter; pressed during a search it narrows what was found, and a new search looks everywhere again.
    await type('');
    await page.run(`${chip('Buildings')}.click()`);
    assert.equal((await shown()).length, pictures.filter((p) => p.kind === 'Buildings').length);
    assert.equal(await page.run(`${chip('Buildings')}.getAttribute('aria-pressed')`), 'true');
    await type('bank');
    assert.ok((await kindsShown()).length > 2, 'a search looks across every group');
    await page.run(`${chip('Buildings')}.click()`);
    assert.deepEqual(await shown(), ['Bank']);
    // The other worlds, behind one filter: all of them, then one.
    await type('');
    await page.run(`${chip('~worlds')}.click()`);
    assert.deepEqual(await kindsShown(), worlds);
    await page.run(`${chip('The Linden Family')}.click()`);
    assert.deepEqual(await kindsShown(), ['The Linden Family']);
    assert.deepEqual(await page.run(`[${chip('~worlds')}.getAttribute('aria-pressed'), ${chip('The Linden Family')}.getAttribute('aria-pressed')]`), ['true', 'true']);

    // A press wears it: the world says so, the card shows it, and the chooser is as it was left (the card was drawn again).
    await page.run(`${chip('Buildings')}.click()`);
    await type('bank');
    await page.run(`${chip('Buildings')}.click()`);
    const bank = pictures.find((p) => p.id === 'Bank').image;
    await page.run(`document.querySelector('${FOLD} [data-picture-pick="Bank"]').click()`);
    await page.until(`document.querySelector('.person[data-id="Dax"] .avatar img')?.getAttribute('src') === ${JSON.stringify(bank)}`, 'Dax wears the bank');
    assert.equal((await worldOf(app)).individuals.find((i) => i.id === 'Dax').image, bank);
    await page.until(`document.querySelector('${FOLD} [data-picture-pick="Bank"]:not([hidden])')?.getAttribute('aria-pressed') === 'true'`, 'the picture worn is marked');
    assert.deepEqual([await page.run(`document.querySelector('${FOLD} input[data-pp-search]').value`), await shown()], ['bank', ['Bank']]);
    assert.equal(await page.run(`document.activeElement === document.querySelector('${FOLD} input[data-pp-search]')`), true, 'and the search box is still where the reader is');

    // The ones used last are the first group now, without the page being loaded again; one of another world is worn the same way and is first after it.
    await page.until(`!!${chip('~recent')}`, 'the group of the ones used last');
    await page.run(`${chip('~recent')}.click()`);
    await type('');
    assert.deepEqual(await shown(), ['Bank']);
    const linden = pictures.find((p) => p.kind === 'The Linden Family');
    await page.run(`document.querySelector('${FOLD} [data-picture-pick=${JSON.stringify(linden.id)}]').click()`);
    await page.until(`document.querySelector('.person[data-id="Dax"] .avatar img')?.getAttribute('src') === ${JSON.stringify(linden.image)}`, 'Dax wears somebody of the Linden family');
    await page.until(`${SHOWN}.map((b) => b.dataset.picturePick).join(' ') === ${JSON.stringify(`${linden.id} Bank`)}`, 'the one used last is first');
    await page.run(`${chip('')}.click()`);
    assert.deepEqual((await shown()).slice(0, 2), [linden.id, 'Bank'], 'and among all of them they are at the top');
    assert.equal((await shown()).length, once + 2);

    // Quick: a search over all of them, and the card drawn again with all of them in it.
    const ms = await page.run(`(() => { const i = document.querySelector('${FOLD} input[data-pp-search]'), t = performance.now(); for (const q of ['b', 'ba', 'ban', '']) { i.value = q; i.dispatchEvent(new Event('input', { bubbles: true })); void document.querySelector('${FOLD} .pp-grid').offsetHeight; } return performance.now() - t; })()`);
    assert.ok(ms < 800 * SPEED_FACTOR, `four searches took ${Math.round(ms)} ms`);
    console.log(`(${pictures.length} pictures; four searches, each laid out: ${Math.round(ms)} ms)`);
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});
