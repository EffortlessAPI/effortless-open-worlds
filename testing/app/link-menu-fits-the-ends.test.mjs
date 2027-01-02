// From filming the graph in a world built by hand (2027-01-01): a line dragged from Linda to Nina offered "Linda has home Nina" and "Linda lives at Nina", kinds of fact whose
// range is House. The graph's menu listed every kind of link the world has. It asks what the Board's asks now (WorldTools.statable, with WorldTools.fitting): the kinds a
// reader may state whose domain and range fit the classes the two are stated or concluded to be. Somebody of no class fits anything; a kind with no domain or range is said of anything.
// The Street asks the same of two people, one dropped on the other.
// Run: node --test testing/app/link-menu-fits-the-ends.test.mjs        (port 45083)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, hubOf, worldOf } from './world.mjs';

const PORT = 45083, pause = (ms) => new Promise((r) => setTimeout(r, ms));
const Tools = (() => { const module = { exports: {} }; new Function('module', fs.readFileSync(path.join(PROJECT, 'app/public/world-tools.js'), 'utf8'))(module); return module.exports; })();

test('which kinds fit two ends is read from their domain and range and the classes of the two', () => {
  const classes = [{ id: 'Person' }, { id: 'Student', subClassOf: 'Person' }, { id: 'Teacher', subClassOf: 'Person' }, { id: 'Building' }, { id: 'School', subClassOf: 'Building' }, { id: 'House', subClassOf: 'Building' }, { id: 'AtHome', subClassOf: 'Person' }];
  const isA = Object.entries({ Linda: ['Person', 'AtHome'], Milo: ['Student'], High: ['School'], Cottage: ['House'], Hall: ['Building'], Zed: [] }).flatMap(([individual, cs]) => cs.map((c) => ({ individual, class: c })));
  const view = { classes, isA, definitions: [{ ClassDefinitionId: 'AtHome' }] };
  const fits = (s, o, domain, range) => Tools.fitting(view, s, o)({ domain, range });
  for (const [s, o, domain, range, want, why] of [
    ['Linda', 'Milo', 'Person', 'House', false, 'nobody is a house'],
    ['Linda', 'Cottage', 'Person', 'House', true, 'a person, a house'],
    ['Milo', 'Linda', 'Person', 'Person', true, 'a student is a person'],
    ['Linda', 'High', 'Student', 'School', true, 'a person may attend a school (a class the world works out of her takes nothing from that)'],
    ['High', 'Linda', 'Student', 'School', false, 'the other way round it is not said'],
    ['Cottage', 'High', null, 'School', true, 'a kind with no domain is said of anything'],
    ['Zed', 'Cottage', 'Student', 'House', true, 'somebody of no class fits anything'],
    ['Zed', 'Linda', 'Student', 'House', false, 'and the other end is asked all the same'],
    ['Linda', 'Hall', 'Person', 'House', true, 'a building may be a house'],
    ['Linda', 'High', 'Person', 'House', false, 'a school is a building of another kind'],
  ]) assert.equal(fits(s, o, domain, range), want, `${s} to ${o}, ${domain} to ${range}: ${why}`);
});

test('a line from Linda to Nina offers what is said of two people; from Linda to a house, what is said of a person and a house; something of no class, both', { timeout: 300000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  await change(app, { op: 'view', id: 'Street', on: true }, ...['Linda', 'Nina', 'Rose Cottage', 'Zed', 'Hill School'].map((label) => ({ op: 'join', label })));
  await change(app, { op: 'bring', terms: ['hasHome', 'livesAt', 'spouseHome', 'isSpouseOf', 'isParentOf', 'attends'] });
  await change(app, { op: 'kind', label: 'waves at' }, { op: 'kind', label: 'is part of', transitive: true });
  const t = await worldOf(app), id = (label) => t.individuals.find((i) => i.label === label).id, cottage = id('Rose Cottage'), school = id('Hill School');
  await change(app, ...[['Linda', 'Person'], ['Nina', 'Person'], [cottage, 'House'], [school, 'School']].map(([subject, objectNamed]) => ({ op: 'state', subject, property: 'isA', objectNamed })));
  const label = new Map((await worldOf(app)).individuals.map((i) => [i.id, i.label]));
  const page = await openPage(`http://127.0.0.1:${PORT}/graph.html?frame=graph&backend=typescript`, { timeoutMs: 60000 });
  const at = (who, sel, edge) => page.run(`(() => { const r = document.querySelector('#graph [data-node="${who}"] ${sel}').getBoundingClientRect(); return [${edge ? 'r.right - 2' : 'r.x + r.width / 2'}, r.y + r.height / 2]; })()`);
  // What the menu offers when a line is drawn from one to the other, each as the kind of fact alone.
  const offered = async (s, o) => {
    await page.drag(...await at(s, '.ring', true), ...await at(o, '.shape'));
    await page.until(`document.querySelector('#link-menu:not([hidden])')`, `the menu from ${s} to ${o}`);
    const said = await page.run(`[...document.querySelectorAll('#link-menu [data-link-as]:not([data-link-instead])')].map((b) => b.textContent)`);
    await page.run(`(() => { document.querySelector('#link-menu [data-link-cancel]').click(); return 1; })()`);
    return said.map((x) => x.slice(label.get(s).length + 1, -label.get(o).length - 1));
  };
  try {
    await page.size(1300, 1000);
    await page.until(`['Linda', 'Nina', 'Zed', '${cottage}', '${school}'].every((n) => document.querySelector('#graph [data-node="' + n + '"]'))`, 'the graph');
    await pause(700);
    const ANY = ['is part of', 'waves at'], two = [...ANY, 'is child of', 'is parent of', 'is spouse of'].sort();          // (is child of names no class of its own)
    const got = { people: await offered('Linda', 'Nina'), home: await offered('Linda', cottage), school: await offered('Linda', school), anything: await offered('Linda', 'Zed') };
    const sorted = (x) => [...x].sort();
    assert.deepEqual(got.people, two, 'two people: no home, no house to live at, no school');
    assert.deepEqual(got.home.filter((x) => /home|lives|keeps/.test(x)), ['has home'], 'a house: her home is said; where she lives is worked out');
    assert.ok(!got.home.includes('is parent of') && !got.home.includes('attends'), `and no child of hers: ${got.home}`);
    assert.ok(got.school.includes('attends') && !got.school.includes('has home'), `a school: ${got.school}`);
    assert.deepEqual(sorted(got.anything), sorted([...two, 'attends', 'has home']), 'something nothing is known of may be any of them');

    // The Street, one person dropped on the other: the same kinds.
    const street = await openPage(`http://127.0.0.1:${PORT}/street/?backend=typescript`, { timeoutMs: 60000 });
    try {
      await street.size(1400, 900);
      await street.until(`document.querySelector('.person[data-person="Linda"]') && document.querySelector('.person[data-person="Nina"]')`, 'the two on the street');
      await street.run('window.street.setTime(0.02)');
      await pause(700);
      const c = (who) => street.run(`(() => { const r = document.querySelector('.person[data-person="${who}"] .ring').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
      await street.drag(...await c('Linda'), ...await c('Nina'));
      await street.until(`document.querySelector('#link-menu:not([hidden])')`, 'the menu on the street');
      assert.deepEqual(sorted(await street.run(`[...document.querySelectorAll('#link-menu [data-link] i')].map((i) => i.textContent)`)), two);
    } finally { await street.close(); }
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});
