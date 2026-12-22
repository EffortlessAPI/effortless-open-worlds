// A + after the portraits adds somebody (or something) new by a name typed there (owner, 2026-12-20: "When adding a new 'thing' into an ontology - there
// should be a + after the list of pre-defined profile pictures"). Until then only a portrait nobody wore could join, and with every portrait worn nobody
// could. It is the same change as a portrait's ({ op: 'join', label }: WorldTools.newOp), on the graph beside a stop and on the street; with nothing said of
// it yet the newcomer waits among the unknowns.
// Run: node --test testing/app/join-new-by-name.test.mjs        (ports 44111, 44112, 44116)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { worldOf } from './world.mjs';

const named = async (app, label) => (await worldOf(app)).individuals.find((i) => i.label === label);

test('the graph\'s plus ends with a + that adds somebody new by the name typed', { timeout: 120000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44111 });
  const page = await openPage('http://127.0.0.1:44111/v2/graph.html?frame=graph&backend=typescript');
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Martin"]') && document.getElementById('join-open')`, 'the graph and its plus');
    await page.run(`document.getElementById('join-open').click()`);
    await page.until(`!document.getElementById('join-pop').hidden`, 'the list');
    assert.equal(await page.run(`(() => { const g = document.querySelector('#join-pop .join-grid'); return !!g.querySelector('[data-join-new]') && !g.querySelector('[data-join-new] ~ [data-plus-join]') && g.lastElementChild.matches('[data-join-elsewhere]'); })()`), true, 'the + is after the portraits (and the other worlds\' + last)');
    await page.run(`document.querySelector('#join-pop [data-join-new]:not([data-join-elsewhere])').click()`);
    await page.until(`document.activeElement?.id === 'join-new-name'`, 'its name box, ready to type in');
    await page.type('Zed Quill');
    await page.run(`document.querySelector('#join-pop [data-join-new-form] button[type=submit]').click()`);
    await page.until(`!!document.querySelector('#graph [data-node="ZedQuill"], #graph [data-node="Zed_Quill"]') || [...document.querySelectorAll('#graph [data-node]')].some((n) => n.textContent.includes('Zed Quill'))`, 'Zed Quill on the graph');
    const zed = await named(app, 'Zed Quill');
    assert.ok(zed, 'Zed Quill is in the world');
    assert.ok(!zed.portrait, 'wearing no portrait');
    assert.equal(await page.run(`document.getElementById('join-pop').hidden`), true, 'the list goes');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the street\'s plus ends with the same +', { timeout: 120000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44112 });
  const page = await openPage('http://127.0.0.1:44112/v2/street/?backend=typescript');
  try {
    await page.size(1400, 900);
    await page.until(`document.getElementById('street-join') && !document.getElementById('street-join').hidden`, 'the street and its plus');
    await page.run(`document.getElementById('street-join').click()`);
    await page.until(`!!document.querySelector('#street-join-pop [data-join-new]')`, 'the +');
    assert.equal(await page.run(`(() => { const g = document.querySelector('#street-join-pop .join-grid'); return !!g.querySelector('[data-join-new]') && !g.querySelector('[data-join-new] ~ [data-join]') && g.lastElementChild.matches('[data-join-elsewhere]'); })()`), true, 'the + is after the portraits (and the other worlds\' + last)');
    await page.run(`document.querySelector('#street-join-pop [data-join-new]:not([data-join-elsewhere])').click()`);
    await page.until(`document.activeElement?.id === 'street-join-new-name'`, 'its name box');
    await page.type('Ivo Brand');
    await page.run(`document.querySelector('#street-join-pop [data-join-new-form] button[type=submit]').click()`);
    let ivo = null;
    for (let i = 0; i < 40 && !ivo; i++) { ivo = await named(app, 'Ivo Brand'); if (!ivo) await new Promise((r) => setTimeout(r, 250)); }
    assert.ok(ivo, 'Ivo Brand is in the world');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

// And a + for the other worlds' portraits (owner, 2026-12-20: "an add profile plus (to the portraits list) that brings up all of the portraits from all of
// the other worlds. It would be great to be able to mix and match"): each built-in world's people and spare portraits, by world; one click brings that
// portrait into this world and somebody in wearing it.
test('the plus offers the portraits of the other worlds, and one click brings that one in', { timeout: 120000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44116 });
  const page = await openPage('http://127.0.0.1:44116/v2/graph.html?frame=graph&backend=typescript');
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Martin"]') && document.getElementById('join-open')`, 'the graph and its plus');
    const before = await worldOf(app);
    const { worlds } = await app.api('GET', '/api/portraits/other-worlds');
    assert.ok(worlds.length >= 3, `the other worlds offer their portraits (${worlds.map((w) => w.id)})`);
    assert.ok(!worlds.some((w) => w.portraits.some((p) => before.portraits.some((q) => q.Image === p.image))), 'none this world has already');
    await page.run(`document.getElementById('join-open').click()`);
    await page.until(`!!document.querySelector('#join-pop [data-join-elsewhere]')`, 'the other worlds\' +');
    await page.run(`document.querySelector('#join-pop [data-join-elsewhere]').click()`);
    await page.until(`document.querySelectorAll('#join-pop [data-join-from]').length > 0`, 'their portraits, by world');
    const key = await page.run(`document.querySelector('#join-pop [data-join-from]').dataset.joinFrom`);
    await page.run(`document.querySelector('#join-pop [data-join-from]').click()`);
    let after = null;
    for (let i = 0; i < 40; i++) { after = await worldOf(app); if (after.individuals.length > before.individuals.length) break; await new Promise((r) => setTimeout(r, 250)); }
    const added = after.individuals.find((x) => !before.individuals.some((y) => y.id === x.id));
    assert.ok(added, `somebody joined from ${key}`);
    const worn = after.portraits.find((p) => p.PortraitId === added.portrait);
    const offered = worlds.flatMap((w) => w.portraits).find((p) => p.key === key);
    assert.equal(worn?.Image, offered.image, 'wearing that world\'s portrait, now one of this world\'s');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
