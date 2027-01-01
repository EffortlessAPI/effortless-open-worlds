// Owner, 2027-01-01, in Hello World: "its saying that is a is aleady a thing. imtrying to make jo an accountant." He had added Jo and accountant, drawn the ring
// from one to the other (an empty menu), found nothing to pick under State a fact (an empty list), and typed "is a" under Add a property ("There already is a
// property isA"). What somebody is can now be said in each of those places: "is a" is a kind of fact a card states, in words, and the class it names is made
// when the world has none by that name ({ op: 'state', property: isA, objectNamed, newClass: true }). Something added to the world by that name, with nothing
// said of it, is what was meant: it becomes the class.
// Run: node --test testing/app/say-what-somebody-is.test.mjs        (ports 44920-44922)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, PROJECT, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { worldOf, change, are, everybody, CARD, showCard, worldSays } from './world.mjs';

const scratchHub = () => {
  const hubPath = path.join(tempDir('what-is-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'from-scratch.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
};
const classesOf = (t) => t.classes.map((c) => c.label).sort();
const isA = (who, what, extra = {}) => ({ op: 'state', subject: who, property: 'isA', objectNamed: what, newClass: true, ...extra });
const centre = (sel) => `(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`;
const FORM = (id) => `#person-pop .person[data-id="${id}"] form[data-add]`;
const ENTER = (sel) => `(() => { document.querySelector(${JSON.stringify(sel)}).requestSubmit(); return 1; })()`;

test('the world takes in what somebody is said to be: a class it has, a new one, or a bare name that was added as a thing', { timeout: 600000 }, async () => {
  const app = await startApp({ port: 44920, env: { RULEBOOK_PATH: scratchHub() } });
  try {
    await change(app, { op: 'join', label: 'Jo' }, { op: 'join', label: 'accountant' }, { op: 'join', label: 'Sam' });
    // (a page that does not ask for a new class is refused as before)
    await assert.rejects(change(app, { op: 'state', subject: 'Jo', property: 'isA', objectNamed: 'plumber' }), /not a class/);
    await change(app, isA('Jo', 'Accountant'));
    let t = await worldOf(app);
    assert.deepEqual([everybody(t), classesOf(t), are(t, 'accountant')], [['Jo', 'Sam'], ['accountant'], ['Jo']], 'the thing named accountant is the class now, spelled as it was added');
    await change(app, isA('Sam', 'ACCOUNTANT'));
    t = await worldOf(app);
    assert.deepEqual([classesOf(t), are(t, 'accountant')], [['accountant'], ['Jo', 'Sam']], 'a class there is, whatever the case: no second one');
    await change(app, isA('Sam', 'bass player'));
    t = await worldOf(app);
    assert.deepEqual(classesOf(t), ['accountant', 'bass player']);
    // Somebody of whom something is said is not turned into a kind of thing, and nothing is changed.
    await assert.rejects(change(app, isA('Jo', 'Sam')), /Sam is somebody or something in this world/);
    await assert.rejects(change(app, isA('Jo', 'Jo')), /Jo/);
    assert.deepEqual(everybody(await worldOf(app)), ['Jo', 'Sam']);
    for (const engine of ['postgres', 'owl']) {
      const on = await fetch('http://127.0.0.1:44920/api/world', { headers: { 'X-ERB-Backend': engine } }).then((r) => r.json());
      assert.deepEqual([are(on, 'accountant'), on.error ?? null], [['Jo', 'Sam'], null], engine);
    }
    // and the ontology's own file says it: a class, and Jo is one ("is a" is OWL's own word for it, never a property of the world)
    await change(app, { op: 'portrait', id: 'Jo', portrait: 'Ada' });
    const owl = await fetch('http://127.0.0.1:44920/api/owl/ontology.ttl').then((r) => r.text());
    assert.match(owl, /world:accountant a owl:Class/);
    assert.match(owl, /world:Jo a owl:NamedIndividual ?, ?world:accountant/);
    // (the file he pasted was headed with the platform's title and a source that is a town's, and said of Jo, by the picture Jo wore, seeAlso <world:hack-q>)
    assert.match(owl, /rdfs:label "Hello World"/);
    assert.doesNotMatch(owl, /seeAlso <world:|dcterms:source <|rulebook underneath/);
  } finally { app.stop(); }
});

test('on a card in an empty world: "is a" is there to state, and "is a" typed as a new property leads to it', { timeout: 300000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44921, env: { RULEBOOK_PATH: scratchHub() } });
  const page = await openPage(`http://127.0.0.1:44921${CARD}`);
  try {
    await page.size(900, 900);
    await change(app, { op: 'join', label: 'Jo' });
    await page.reload();
    await showCard(page, 'Jo');
    const choice = `(() => { const s = document.querySelector(${JSON.stringify(`${FORM('Jo')} select`)}); return [s.selectedOptions[0]?.textContent ?? null, document.querySelector(${JSON.stringify(`${FORM('Jo')} input[type=text]`)}).placeholder]; })()`;
    const [picked, placeholder] = await page.run(choice);
    assert.equal(picked, 'is a', 'the one kind of fact the world has is the one picked');
    assert.match(placeholder, /accountant/, 'and its box asks for what somebody is');
    // what he did: "is a" under Add a property
    const PROP = '#person-pop form[data-add-property]';
    await page.run(`(() => { const f = document.querySelector('${PROP}'); f.closest('details').open = true; f.querySelector('input[type=text]').value = 'Is a'; f.querySelector('input[value=link]').checked = true; f.requestSubmit(); return 1; })()`);
    await page.until(`document.activeElement === document.querySelector(${JSON.stringify(`${FORM('Jo')} input[type=text]`)})`, 'the box under State a fact has the caret');
    const said = await page.run(`document.querySelector('#person-pop .card-said').textContent`);
    assert.doesNotMatch(said, /There already is a property/);
    assert.match(said, /is a/);
    await page.type('accountant');
    await page.run(ENTER(FORM('Jo')));
    await worldSays(app, (t) => are(t, 'accountant').includes('Jo'), 'Jo is an accountant');
    // the next card offers the classes there are
    await change(app, { op: 'join', label: 'Sam' });
    await page.reload();
    await showCard(page, 'Sam');
    const offered = await page.run(`(() => { const i = document.querySelector(${JSON.stringify(`${FORM('Sam')} input[type=text]`)}); return [...i.list.options].map((o) => o.value); })()`);
    assert.deepEqual(offered, ['accountant'], 'the classes, for "is a"');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the ring drawn to something nothing is said of offers "Jo is an accountant", and a link in the reader\'s own words', { timeout: 300000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: 44922, env: { RULEBOOK_PATH: scratchHub() } });
  await change(app, { op: 'join', label: 'Jo' }, { op: 'join', label: 'accountant' }, { op: 'join', label: 'Sam' });
  const page = await openPage('http://127.0.0.1:44922/graph.html?frame=graph&backend=typescript');
  const ring = async (from, to) => {
    await page.until(`document.querySelector('[data-link-from="${from}"]') && document.querySelector('[data-node="${to}"]')`, `${from} and ${to}`);
    const [x, y, r] = await page.run(`(() => { const b = document.querySelector('[data-link-from="${from}"]').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2, b.width / 2]; })()`);
    const to2 = await page.run(centre(`[data-link-from="${to}"]`));
    await page.drag(x - r * 0.7, y - r * 0.7, to2[0], to2[1], { steps: 12 });
    await page.until('document.getElementById("link-menu") && !document.getElementById("link-menu").hidden', 'the menu');
  };
  try {
    await page.size(1200, 800);
    await ring('Jo', 'Sam');
    await page.run(`(() => { const i = document.querySelector('#link-menu [data-link-words]'); i.value = 'works with'; i.dispatchEvent(new Event('change', { bubbles: true })); return 1; })()`);
    await worldSays(app, (t) => t.links.some((l) => l.subject === 'Jo' && l.property === 'worksWith' && l.object === 'Sam' && l.stated), 'Jo works with Sam');
    await ring('Jo', 'accountant');
    assert.match(await page.run('document.getElementById("link-menu").textContent'), /Jo is an accountant/);
    await page.run('(() => { document.querySelector("#link-menu [data-link-is]").click(); return 1; })()');
    const t = await worldSays(app, (w) => are(w, 'accountant').includes('Jo'), 'Jo is an accountant');
    assert.deepEqual(everybody(t), ['Jo', 'Sam'], 'the thing is the class now');
    // The next one: the ring drawn onto the class's own circle says it, with no menu.
    await page.until(`document.querySelector('[data-node="class:accountant"]')`, 'the class in the graph');
    await new Promise((r) => setTimeout(r, 400));
    const [x, y, r] = await page.run(`(() => { const b = document.querySelector('[data-link-from="Sam"]').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2, b.width / 2]; })()`);
    const to = await page.run(centre('[data-node="class:accountant"] circle'));
    await page.drag(x - r * 0.7, y - r * 0.7, to[0], to[1], { steps: 12 });
    await worldSays(app, (w) => are(w, 'accountant').includes('Sam'), 'Sam is an accountant too');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
