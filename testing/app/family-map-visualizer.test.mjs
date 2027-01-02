// The Family Map (app/public/family-map/), a visualizer of a world of type Town: where a family lives, drawn as a map from GET /api/world, with the terms
// it draws bound by the platform's catalog (worlds/administration.world.json: the map's widgets). The Linden Family (worlds/linden-family.world.json) is the
// built-in world that shows it: four places (two flats in the city, a farm in the country, Maple Court by the lake), whether Maple Court is open for visits
// worked out from the world's own clock, the year somebody's oldest ancestor was born worked out over all their ancestors (a formula over "is a descendant of",
// the inverse of "is ancestor of"), a visit drawn as a car that drives from the visitor's home, and two who could join (Lena and Greta) and live nowhere
// the map can draw.
// The world is past the step-by-step size (12): 14 individuals and 16 with both who could join, reasoned by its tables (worlds/README.md, "Small";
// world-files.test.mjs holds the one exception to the cap of 10). The last test holds the three engines to it at 16, within the scale test's ten seconds.
// Run: node --test testing/app/family-map-visualizer.test.mjs        (ports 43465-43467)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage, openListFor } from './browser.mjs';

// A built-in world, laid over a copy of the build's rulebook file: the rows a copy of the site is handed its world by.
function world(file) {
  const hubPath = path.join(tempDir('family-map-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const plan = (page) => page.run('window.familyMap.plan()');
// A thing's place is read once the page has drawn it: the world's model puts a new person at their place the moment they exist, and the picture follows on the next frame
// (measured before that, a new person's name is still at the picture's corner: the year box never opened under it, 1 run in 8).
const centre0 = (page, selector) => page.run(`new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))`).then(() => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`));
const centre = async (page, selector) => { await openListFor(page, selector); return centre0(page, selector); };
const edit = (app, ...ops) => app.api('POST', '/api/world/edit', { ops });
const valueOf = (world, individual, property) => world.values.find((v) => v.individual === individual && v.property === property)?.value ?? null;

test('The Linden Family on the map: who lives where, Maple Court open by the world\'s clock, a visit by car, ancestors lit across it, the oldest one\'s year', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 43465, env: { RULEBOOK_PATH: world('linden-family.world.json') } });
  const page = await openPage('http://127.0.0.1:43465/family-map/');
  try {
    await page.until('window.familyMap?.plan() && document.querySelectorAll(".person").length === 10', 'the ten who live somewhere');
    const p = await plan(page);
    // Every place is the world's: a building of a kind each part of the map holds, and whoever the world says lives there stands in front of it.
    assert.deepEqual(p.places.map((x) => [x.id, x.region, x.residents]), [
      ['Flat4B', 'city', ['Ella', 'Iris', 'Hugo', 'Pip']], ['Flat7A', 'city', ['Finn', 'Gus']], ['HollyFarm', 'country', ['Carla', 'Desmond']], ['MapleCourt', 'lake', ['Ada', 'Bruno']]]);
    assert.deepEqual(p.regions, ['city', 'country', 'lake']);
    assert.equal(p.people.find((x) => x.id === 'Pip').isPerson, false, 'the dog lives in the flat and is no person');
    assert.deepEqual([p.cloud, p.carried, p.trips], [[], [], []], 'nobody unplaced, nothing left over, nobody visiting yet');
    // The world's clock stands at eight in the morning, and Maple Court's visiting hours are ten to six: closed, as the world works it out.
    const hours = p.places.find((x) => x.id === 'MapleCourt').hours;
    assert.deepEqual([Date.parse(hours.from), Date.parse(hours.until)], [Date.parse('2026-12-21T10:00:00Z'), Date.parse('2026-12-21T18:00:00Z')], 'by the instant: each engine spells a time its own way');
    assert.equal((await page.run('window.familyMap.signs()')).MapleCourt.open, 'false');
    assert.match((await page.run('window.familyMap.signs()')).MapleCourt.text, /Visiting 10:00 AM to 6:00 PM\s*CLOSED/);

    // Picked, Hugo has no ancestor while the kind is out of this world (its `uses` says false): the strip offers no pill for it (the gear brings a kind in).
    await page.run('window.familyMap.pick("Hugo")');
    await page.until('document.querySelector("#lineage .chip, #lineage .none")', 'the strip is drawn');
    assert.equal(await page.run('document.querySelectorAll("#lineage [data-bring-in]").length'), 0, 'no pill for a kind the world does not use');
    assert.equal((await page.run('window.familyMap.lit()')).oldest, 'not known');
    await edit(app, { op: 'property', property: 'isAncestorOf', on: true });
    await page.until('window.familyMap.lit().ancestors.length === 5', 'five ancestors lit');
    assert.deepEqual(await page.run('window.familyMap.lit()'), { lines: ['Ada', 'Bruno', 'Carla', 'Desmond', 'Ella'], ancestors: ['Ada', 'Bruno', 'Carla', 'Desmond', 'Ella'], oldest: '1939' },
      'his ancestors in the city, on the farm and at Maple Court, a line from each, and the year the oldest was born: Bruno, 1939');

    // Inverse off: Bruno is no parent of Carla (stated from her end), so no ancestor of Hugo; and "is a descendant of" is "is ancestor of" turned round,
    // the Inverse rule's too, so the year the world works out over it is not known. The map does not guess.
    await edit(app, { op: 'rule', rule: 'inverse', on: false });
    await page.until('!window.familyMap.lit().ancestors.includes("Bruno")', 'Bruno goes dark');
    assert.deepEqual(await page.run('window.familyMap.lit()'), { lines: ['Ada', 'Carla', 'Desmond', 'Ella'], ancestors: ['Ada', 'Carla', 'Desmond', 'Ella'], oldest: 'not known' });
    await edit(app, { op: 'rule', rule: 'inverse', on: true });
    await page.until('window.familyMap.lit().oldest === "1939"', 'back');

    // The clock wound to four in the afternoon: open; to six: closed again. The sign follows the world, never the page's own time.
    await edit(app, { op: 'clock', at: '2026-12-21T16:00:00Z' });
    await page.until('window.familyMap.signs().MapleCourt.open === "true"', 'open at four');
    assert.match((await page.run('window.familyMap.signs()')).MapleCourt.text, /OPEN/);

    // Hugo dragged onto Maple Court: "Hugo is visiting Maple Court" is stated, and the car of his home drives him there along the road.
    await page.run('window.familyMap.unpick()');
    await page.until('(() => { const a = window.familyMap.at("Hugo"); return a && Math.abs(a.x - a.tx) < 1; })()', 'Hugo at home');
    const hugo = await centre(page, '.person[data-person=Hugo] .ring');
    const maple = await centre(page, '.place[data-place=MapleCourt] .plaque');
    await page.drag(hugo[0], hugo[1], maple[0], maple[1] + 60, { steps: 16 });
    await page.until('!document.getElementById("link-menu").hidden', 'the menu');
    assert.match(await page.run('document.getElementById("link-menu").textContent'), /Hugo is visiting Maple Court/);
    await page.run('document.querySelector("#link-menu [data-choice=visits]").click()');
    await page.until('window.familyMap.cars().some((c) => c.moving && c.aboard.includes("Hugo"))', 'the car on its way, Hugo in it');
    await page.until('window.familyMap.cars()[0].at === "MapleCourt" && !window.familyMap.at("Hugo").hidden', 'there, and Hugo out', 20000);
    const world = await app.api('GET', '/api/world');
    assert.ok(world.links.some((l) => l.subject === 'Hugo' && l.property === 'isVisiting' && l.object === 'MapleCourt' && l.stated), 'stated in the world');
    await page.until(`Math.abs(window.familyMap.at("Hugo").x - window.familyMap.at("Hugo").tx) < 1`, 'Hugo beside Maple Court');
    assert.ok((await page.run('window.familyMap.at("Hugo").x')) > (await page.run('window.familyMap.placeX("MapleCourt")')), 'beside Maple Court, right of the ones who live there');

    // Lena and Greta join and live nowhere the map draws: they wait in the list of what is not drawn until the world says they are people (a parent's
    // range is Person), and then on the cloud of those not on the map. Hugo's oldest ancestor is now Greta, 1882, two generations the family never wrote down.
    await edit(app, { op: 'join', label: 'Lena', portrait: 'Lena' }, { op: 'join', label: 'Greta', portrait: 'Greta' });
    await page.until('window.familyMap.plan().carried.map((c) => c.id).join() === "Lena,Greta"', 'not drawn until something is known');
    await edit(app, { op: 'state', subject: 'Ada', property: 'isChildOf', objectNamed: 'Lena' }, { op: 'state', subject: 'Lena', property: 'isChildOf', objectNamed: 'Greta' },
      { op: 'state', subject: 'Lena', property: 'bornIn', value: 1913 }, { op: 'state', subject: 'Greta', property: 'bornIn', value: 1882 });
    await page.until('window.familyMap.plan().cloud.join() === "Lena,Greta"', 'on the cloud');
    await page.run('window.familyMap.pick("Hugo")');
    await page.until('window.familyMap.lit().oldest === "1882"', 'Greta\'s year');
    assert.deepEqual((await page.run('window.familyMap.lit()')).ancestors, ['Ada', 'Bruno', 'Carla', 'Desmond', 'Ella', 'Greta', 'Lena']);

    // A slip: Ada stated married to her mother. The Disjoint rule's check fails, and the map draws it between them until it is taken back.
    await edit(app, { op: 'state', subject: 'Ada', property: 'isSpouseOf', objectNamed: 'Lena' });
    await page.until('window.familyMap.clashes().length === 1', 'the clash drawn');
    assert.match(await page.run('document.querySelector(".clash-line text").textContent'), /Lena is parent of Aida and is spouse of Aida/);
    await edit(app, { op: 'unstate', subject: 'Ada', property: 'isSpouseOf', object: (await app.api('GET', '/api/world')).individuals.find((i) => i.label === 'Lena').id });
    await page.until('window.familyMap.clashes().length === 0', 'gone');

    // Six o'clock: closed, and Hugo dropped on his own home goes home (his visit taken back): the car drives him back.
    await edit(app, { op: 'clock', at: '2026-12-21T18:00:00Z' });
    await page.until('window.familyMap.signs().MapleCourt.open === "false"', 'closed at six');
    await edit(app, { op: 'unstate', subject: 'Hugo', property: 'isVisiting', object: 'MapleCourt' });
    await page.until('window.familyMap.cars()[0].at === "Flat4B" && !window.familyMap.at("Hugo").hidden', 'home again', 20000);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a world with nobody living anywhere (the tests\' world) opens on the map, says so, and lists what it holds', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 43466 });
  const page = await openPage('http://127.0.0.1:43466/family-map/');
  try {
    await page.until('window.familyMap?.plan() && !document.getElementById("note").hidden', 'the note');
    assert.equal((await plan(page)).places.length, 0);
    assert.ok((await plan(page)).carried.length > 0, 'everything it holds is listed');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

// The one exception to the cap of ten individuals of a built-in world (world-files.test.mjs). Measured on 2026-12-21: laid, the stored rulebook of the
// Linden Family at 10 individuals held 780 candidate statements and 2,542 rule applications (1.24 MB); at 14 it holds its 39 stated facts and none
// (0.48 MB), because past 12 a world is reasoned by its tables. Through the app, each engine's first answer (its tables made for this world's fields)
// took TypeScript 3.1 s, Postgres 10.4 s and the OWL rules 6.8 s (at 10: 0.6, 8.5 and 7.7 s); after a change, with both who could join in (16), each
// answered in under a second (TypeScript 5 ms, Postgres 0.7 s, the OWL rules 0.7 s), and the three engines agreed on every one of 2,401 cells.
test('at sixteen individuals the three engines answer within ten seconds of a change and agree cell for cell', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 43467, env: { RULEBOOK_PATH: world('linden-family.world.json') } });
  const get = async (engine) => { const r = await fetch('http://127.0.0.1:43467/api/world', { headers: { 'X-ERB-Backend': engine } }); const j = await r.json(); assert.ok(r.ok, j.error); return j; };
  try {
    for (const e of ['typescript', 'postgres', 'owl']) await get(e);
    await edit(app, { op: 'property', property: 'isAncestorOf', on: true }, { op: 'join', label: 'Lena', portrait: 'Lena' }, { op: 'join', label: 'Greta', portrait: 'Greta' });
    await edit(app, { op: 'state', subject: 'Ada', property: 'isChildOf', objectNamed: 'Lena' }, { op: 'state', subject: 'Lena', property: 'isChildOf', objectNamed: 'Greta' },
      { op: 'state', subject: 'Greta', property: 'bornIn', value: 1882 }, { op: 'clock', at: '2026-12-21T16:00:00Z' });
    for (const e of ['typescript', 'postgres', 'owl']) {
      const t = Date.now(), world = await get(e), ms = Date.now() - t;
      assert.equal(world.individuals.length, 16);
      assert.ok(ms < 10000, `${e} answered in ${ms} ms`);
      assert.equal(valueOf(world, 'Hugo', 'oldestAncestorBornIn'), 1882, `${e}: Hugo's oldest ancestor was born in 1882`);
      assert.equal(valueOf(world, 'MapleCourt', 'isOpenNow'), true, `${e}: open at four`);
    }
    const c = await app.api('POST', '/api/tables/conformance', {});
    assert.equal(c.differingCount, 0, JSON.stringify(c.differing?.slice(0, 5)));
    assert.equal(c.missingRowCount, 0);
  } finally { app.stop(); }
});

// The picture is the editor (owner, 2026-12-21: "The bespoke editor is the conceptual front end for the entire ontology, tip-to-tail"): every fact the
// story needs is one gesture on the map. Somebody who could join is dragged out of the list of what is not drawn onto somebody on the map and said to be
// their parent; the year somebody was born is typed where it is shown, under their name; one person dropped on another is said to be their spouse (the
// slip the Disjoint rule catches); and the dog waits at his own front door.
test('the map is the editor: dragged from the list, a parent; a year typed under a name; a spouse by a drop, taken back from the red line; the dog at his door', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 43469, env: { RULEBOOK_PATH: world('linden-family.world.json') } });
  const page = await openPage('http://127.0.0.1:43469/family-map/');
  const settled = (id) => page.until(`(() => { const a = window.familyMap.at(${JSON.stringify(id)}); return a && !a.hidden && Math.abs(a.x - a.tx) < 1 && Math.abs(a.y - a.ty) < 1; })()`, `${id} in place`);
  try {
    await page.size(1500, 1000);                         // (the whole map in the window: a drag is made on what can be seen)
    await page.until('window.familyMap?.plan() && document.querySelectorAll(".person").length === 10', 'the map');
    // Pip, who is no person, waits at the front door of Flat 4B: in front of the building, above the row of the people who live there.
    await settled('Pip');
    const pip = await page.run('window.familyMap.at("Pip")'), ella = await page.run('window.familyMap.at("Ella")');
    assert.ok(Math.abs(pip.x - (await page.run('window.familyMap.placeX("Flat4B")'))) < 4 && pip.y < ella.y, 'at his own front door');
    // Lena joins (the world bar's plus does it in the film); nothing is known of her, so she is listed as not drawn. Dragged from the list onto Ada,
    // the menu says Lena is a parent of Ada, and once it is stated she is a person (a parent is one): on the cloud of those not on the map.
    await edit(app, { op: 'join', label: 'Lena', portrait: 'Lena' });
    await page.until('document.querySelector("#carried-things [data-unknown=Lena]")', 'Lena in the list');
    await settled('Ada');
    const lena = await centre(page, '#carried-things [data-unknown=Lena]'), ada = await centre(page, '.person[data-person=Ada] .ring');
    await page.drag(lena[0], lena[1], ada[0], ada[1], { steps: 16 });
    await page.until('!document.getElementById("link-menu").hidden', 'the menu');
    assert.match(await page.run('document.getElementById("link-menu").textContent'), /Lena is a parent of Aida/);
    await page.run('document.querySelector("#link-menu [data-choice=parent]").click()');
    await page.until('window.familyMap.plan().cloud.join() === "Lena"', 'Lena on the cloud');
    assert.ok((await app.api('GET', '/api/world')).links.some((l) => l.subject === 'Lena' && l.property === 'isParentOf' && l.object === 'Ada' && l.stated));
    // Her year, typed under her name: "born ?" until it is said.
    await settled('Lena');
    assert.equal(await page.run('window.familyMap.born("Lena")'), 'born ?');
    const year = await centre(page, '[data-born=Lena]');
    await page.click(year[0], year[1]);
    await page.until('!document.getElementById("year-box").hidden', 'the year box');
    await page.type('1913');
    await page.run('document.getElementById("year-box").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }))');
    await page.until('window.familyMap.born("Lena") === "born 1913"', 'her year');
    assert.equal(valueOf(await app.api('GET', '/api/world'), 'Lena', 'bornIn'), 1913);
    // Ada dropped on Lena, and the wrong line picked: married. The Disjoint rule's check fails, drawn red between them.
    await settled('Ada');
    const a2 = await centre(page, '.person[data-person=Ada] .ring'), l2 = await centre(page, '.person[data-person=Lena] .ring');
    await page.drag(a2[0], a2[1], l2[0], l2[1], { steps: 16 });
    await page.until('!document.getElementById("link-menu").hidden', 'the menu');
    assert.match(await page.run('document.getElementById("link-menu").textContent'), /Aida is married to Lena/);
    await page.run('document.querySelector("#link-menu [data-choice=spouse]").click()');
    await page.until('window.familyMap.clashes().length === 1', 'the clash');
    // The red line pressed: the facts stated between them that clash, each one press from being taken back. The marriage goes, and the red with it.
    await new Promise((r) => setTimeout(r, 400));
    const pill = await centre(page, '.clash-line rect');
    await page.click(pill[0], pill[1]);
    await page.until('!document.getElementById("link-menu").hidden', 'the clash menu');
    assert.match(await page.run('document.getElementById("link-menu").textContent'), /Take back: Aida is spouse of Lena/);
    await page.run('[...document.querySelectorAll("#link-menu [data-choice]")].find((b) => /spouse/.test(b.textContent)).click()');
    await page.until('window.familyMap.clashes().length === 0', 'taken back');
    assert.ok(!(await app.api('GET', '/api/world')).links.some((l) => l.property === 'isSpouseOf' && l.subject === 'Ada' && l.object === 'Lena' && l.stated));
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
