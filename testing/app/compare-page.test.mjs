// The page of a comparison of two versions (compare.html, notes/comparing-versions.md), in a real browser, reached from the versions page of an open
// world: the headline with what decides it, what is on record in one version only, the rule that differs, the conclusions that differ under their
// causes and the four worlds; wide (1920 by 1080, as it is filmed) and at a phone's width nothing runs off the side; another engine works the same
// answer out; one of the four opens as a world, unsaved; and the unsaved changes are compared with the version they would be saved over.
//
// Run: node --test testing/app/compare-page.test.mjs        (port 43915)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { change, worldOf, holds } from './world.mjs';
import { openPage } from './browser.mjs';

const PORT = 43915;
const lines = (selector) => `[...document.querySelectorAll(${JSON.stringify(selector)})].map((el) => el.innerText.replace(/\\s+/g, ' ').trim())`;
const shownAnswer = `document.querySelector('#worlds .cmp-world-cell') && !document.body.classList.contains('computing')`;

test('the versions page compares a version with the one the rows are at; the page says what decides it, on a wide screen and on a phone; a mix opens from it', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/versions.html`, { timeoutMs: 60000 });
  try {
    // v2: Tessa attends Bremen Elementary too (so it is a Big school: the tests' world says from two), and the Property chain rule is off
    await change(app, { op: 'state', subject: 'Tessa', property: 'attends', object: 'BremenElementary' }, { op: 'rule', rule: 'chain', on: false });
    await app.api('POST', '/api/world-admin/save', { name: 'A fact more and a rule off' });
    await page.size(1920, 1080);
    await page.reload();
    await page.until(`document.querySelector('#list [data-compare="1"]')`, 'Compare on version 1\'s row');
    assert.equal(await page.run(`document.querySelector('#list tr.here [data-compare]') === null`), true, 'the version the rows are at has nothing to be compared with');
    await page.run(`document.querySelector('#list [data-compare="1"]').click()`);
    await page.until(`location.pathname === '/compare.html' && ${shownAnswer}`, 'the comparison of v1 and v2');
    assert.equal(await page.run('location.search'), '?a=v1&b=v2', 'the earlier version first');

    assert.deepEqual(await page.run(lines('.cmp-version')), ['v1 new default Bremen', 'v2 A fact more and a rule off Bremen'].map((x) => x), 'the two versions, each with its name');
    // the headline: what the world works out that differs, with its cause and the one difference that decides it
    const heads = await page.run(lines('#headline .cmp-line.head'));
    assert.ok(heads.includes('Bremen Elementary: Big school in v2 only'), `the headline: ${heads}`);
    assert.deepEqual(await page.run(lines('#headline .cmp-why')), ['because of the facts Decided by Tessa attends Bremen Elementary']);
    // what is on record in one only, and the rule that differs
    assert.deepEqual(await page.run(lines('#on-record .cmp-line')), ['Tessa attends Bremen Elementary in v2 only']);
    // (the tests' world states 30 facts since its addresses became three homes, each a House with its number and street: 2026-12-25)
    assert.match((await page.run(lines('#on-record .cmp-quiet')))[0], /^30 facts are on record in both\.$/);
    assert.deepEqual(await page.run(lines('#rules .cmp-line')), ['Property chain on in v1 off in v2']);
    // the conclusions, each under its cause
    const under = async (cause) => page.run(lines(`#conclusions [data-group="${cause}"] .cmp-line`));
    assert.deepEqual((await under('rules')).sort(), ['Otto is grandparent of Donny in v1 only', 'Otto is grandparent of Tessa in v1 only']);
    assert.ok((await under('facts')).includes('Tessa is a Student in v2 only'), `under the facts: ${await under('facts')}`);
    assert.deepEqual(await under('both'), []);
    // the four worlds
    assert.deepEqual(await page.run(lines('#worlds .cmp-world-cell h3')), ['v1 itself', 'v1’s facts under v2’s rules', 'v2’s facts under v1’s rules', 'v2 itself']);
    assert.match((await page.run(lines('#worlds [data-world="ba"]')))[0], /Bremen Elementary: Big school/, 'v2\'s facts under v1\'s rules still make the school big');
    // (the comparison's own part of the page: the header of an open world, above it, is every page's)
    const fits = async (what) => assert.deepEqual(await page.run(`[...document.querySelectorAll('.compare-page, .compare-page *')].filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1).map((el) => el.tagName + '.' + el.className)`), [], `${what}: nothing of the comparison runs off the side`);
    await fits('1920 wide');
    await page.size(390, 844);
    await fits('a phone');
    assert.equal(await page.run(`getComputedStyle(document.querySelector('.cmp-columns')).gridTemplateColumns.split(' ').length`), 1, 'on a phone the parts stack');
    await page.size(1920, 1080);

    // another engine works out the same answer
    const before = await page.run(lines('#answer .cmp-line'));
    await page.run(`document.querySelector('[data-engine="owl"]').click()`);
    await page.until(`document.querySelector('[data-engine="owl"]').getAttribute('aria-pressed') === 'true' && ${shownAnswer}`, 'the answer of the OWL rules');
    assert.match(await page.run(`document.getElementById('said').textContent`), /OWL/);
    assert.deepEqual(await page.run(lines('#answer .cmp-line')), before, 'the same lines');

    // one of the four, opened: v1's facts under v2's rules, unsaved
    await page.run(`document.querySelector('#worlds [data-world="ab"] [data-open]').click()`);
    await page.until(`location.pathname === '/' || location.pathname === '/index.html'`, 'the world that was opened');
    const w = await worldOf(app), v = await app.api('GET', '/api/versions');
    assert.deepEqual([v.current, v.unsaved > 0, holds(w, 'Tessa', 'attends', 'BremenElementary'), w.rules.find((r) => r.RuleId === 'chain').IsEnabled], [2, true, false, false], 'version 2\'s rules holding version 1\'s facts, unsaved');

    // the unsaved changes against the version they would be saved over
    await page.goto(`http://127.0.0.1:${PORT}/versions.html`);
    await page.until(`document.querySelector('#list [data-compare="now"]')`, 'the unsaved row\'s way to the comparison');
    await page.run(`document.querySelector('#list [data-compare="now"]').click()`);
    await page.until(`location.pathname === '/compare.html' && ${shownAnswer}`, 'the comparison with the unsaved changes');
    assert.equal(await page.run('location.search'), '?a=v2&b=now');
    assert.deepEqual(await page.run(lines('#on-record .cmp-line')), ['Tessa attends Bremen Elementary in v2 only'], 'what a Save would take off the record');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#worlds [data-open]')].map((b) => b.dataset.open)`), ['aa'], 'only a saved version opens from here: the unsaved rows are the world as it is');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
