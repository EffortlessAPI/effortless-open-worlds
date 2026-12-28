// A world as an address asks for it: /new-world/<a built-in world>?<what is said differently> (app/lib/asked-world.mjs). A visitor of ontologies.effortlessapi.com
// changes a small world on its page and the button there hands over exactly what they made: they sign in, and the world that opens says what they had chosen.
// Holds: what an address can say; that what it cannot say is refused by name, and nothing is made; that a stranger who follows the address signs in and is
// in that world, with their values; that a reload makes no second one.
// Run: node --test testing/app/new-world-address.test.mjs        (port 44121)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp } from '../her-app/lib.mjs';
import { askedWorld } from '../../app/lib/asked-world.mjs';
import { openPage } from './browser.mjs';

const fair = () => JSON.parse(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json'), 'utf8'));
const said = (file, subject, of) => file.facts.filter((f) => f[0] === subject && f[1] === of).map((f) => f[2]);

test('an address says all of one individual\'s facts of a kind, somebody new, a setting and a name; the file it began from is not touched', () => {
  const file = fair(), before = JSON.stringify(file);
  const made = askedWorld(file, "?Max.heightCm=112&Nora.isParentOf=Leo&Nora.isParentOf=Ivy&Theo.heightCm=&new=MaxTurn:Max's turn&MaxTurn.isA=Turn&MaxTurn.isTurnOf=Max&world.ClockIsRunning=false&called=My fair".slice(1));
  assert.deepEqual(said(made, 'Max', 'heightCm'), [112], 'a number, not a text');
  assert.deepEqual(said(made, 'Nora', 'isParentOf'), ['Leo', 'Ivy'], 'Max is no longer among them');
  assert.deepEqual(said(made, 'Theo', 'heightCm'), [], 'nothing after the = states none');
  assert.equal(made.individuals.at(-1).label, "Max's turn");
  assert.deepEqual([said(made, 'MaxTurn', 'isA'), said(made, 'MaxTurn', 'isTurnOf')], [['Turn'], ['Max']]);
  assert.deepEqual([made.settings.ClockIsRunning, made.name], [false, 'My fair']);
  assert.equal(JSON.stringify(file), before);
  assert.deepEqual(askedWorld(file, ''), file, 'an address that says nothing is the world as it is');
});

test('what an address cannot say is refused by name', () => {
  for (const [asked, why] of [['Maxx.heightCm=1', /nobody and nothing called Maxx/], ['Max.hight=1', /no kind of fact hight/], ['Max.heightCm=tall', /heightCm is .*number/], ['MaxTurn.isTooShort=true', /called MaxTurn/],
    ['new=T:T&T.isTooShort=true', /worked out by the world/], ['heightCm=1', /nothing an address can say/], ['new=Max:Max', /already has Max/], ['new=a b', /not an id/], ['world.Weather=1', /no setting Weather/]]) assert.throws(() => askedWorld(fair(), asked), why, asked);
});

test('a stranger follows the address, signs in, and is in the world they had made; a reload makes no second one', { timeout: 3 * 60 * 1000 }, async () => {
  const port = 44121, app = await startApp({ port, env: { RUN_AS: '' } });
  let page;
  try {
    page = await openPage(`http://localhost:${port}/new-world/family-fair?Max.heightCm=112&CometBoard.minHeight=110&called=${encodeURIComponent('Can Max ride?')}`);
    await page.until(`!document.getElementById('join').hidden`, 'the sign-in');
    // What the pages ask the site for, in order, kept across the page the sign-in loads again.
    await page.inEveryPage(`(() => { const real = window.fetch; window.fetch = (what, ...rest) => { sessionStorage.setItem('asked-for', (sessionStorage.getItem('asked-for') ?? '') + new URL(what?.url ?? what, location.href).pathname + ' '); return real.call(window, what, ...rest); }; })()`);
    await page.run(`document.getElementById('join-email').value = 'visitor@example.org'; document.getElementById('join-go').click()`);
    await page.until(`document.querySelector('ml-gate').shadowRoot.textContent.includes('visitor@example.org')`, 'the visitor, to pick');
    await page.run(`[...document.querySelector('ml-gate').shadowRoot.querySelectorAll('button')].find((b) => b.textContent.includes('visitor@example.org')).click()`);
    await page.until(`/^\\/worlds\\/can-max-ride\\/v1/.test(location.pathname)`, 'the world\'s own address');
    // Home works out every world on offer, which took 67 seconds on the published site (2026-12-26): somebody who asked for one world does not wait for that.
    const askedFor = (await page.run(`sessionStorage.getItem('asked-for') ?? ''`)).split(' ');
    assert.ok(askedFor.includes('/api/worlds/asked') && askedFor.includes('/api/houses/open'), `the world was made and opened: ${askedFor.join(' ')}`);
    assert.ok(!askedFor.slice(0, askedFor.indexOf('/api/houses/open')).includes('/api/home'), `and home was not worked out first: ${askedFor.join(' ')}`);
    const values = await page.run(`fetch('/api/home').then((r) => r.json()).then((h) => JSON.stringify(h.worlds.map((w) => [w.label, w.houses.length])))`);
    assert.deepEqual(JSON.parse(values).filter(([l]) => l === 'Can Max ride?'), [['Can Max ride?', 1]]);
    const world = JSON.parse(await page.run(`fetch('/api/home').then((r) => r.json()).then((h) => fetch('/api/houses/' + encodeURIComponent(h.worlds.find((w) => w.label === 'Can Max ride?').houses[0].key) + '/world-file')).then((r) => r.text())`));
    assert.deepEqual([said(world, 'Max', 'heightCm'), said(world, 'CometBoard', 'minHeight')], [[112], [110]], 'exactly what the address said');
    await page.go?.(`http://localhost:${port}/worlds`);
    await page.run(`location.href = '/worlds'`);
    await page.until(`location.pathname === '/worlds' && document.querySelectorAll('[data-open]').length > 0`, 'home');
    assert.equal(await page.run(`fetch('/api/home').then((r) => r.json()).then((h) => h.worlds.filter((w) => w.label === 'Can Max ride?').length)`), 1, 'one world, not two');
  } finally { await page?.close(); app.stop(); }
});
