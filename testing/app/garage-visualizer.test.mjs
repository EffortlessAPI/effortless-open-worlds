// The Garage (app/public/garage/), a visualizer of a world of type Town: a repair shop drawn from GET /api/world, with the terms it draws bound by the
// platform's catalog (worlds/administration.world.json: the Garage's widgets). Rosa's Garage (worlds/rosas-garage.world.json) is the built-in world that shows it.
// Run: node --test testing/app/garage-visualizer.test.mjs        (ports 44011-44019)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { garagePlan } from '../../app/public/garage/plan.js';
import { openPage } from './browser.mjs';
import { shotsDir } from '../her-app/lib.mjs';

const SHOT = path.join(shotsDir('garage'), 'garage.png');

// Rosa's Garage, laid over a copy of the build's rulebook file: the rows a copy of the site is handed its world by.
function rosasGarage() {
  const hubPath = path.join(tempDir('garage-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'rosas-garage.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
// Where a thing stands now, and the bay a point is in (by the drawing's own measures).
const at = (page, id) => page.run(`window.garage.at(${JSON.stringify(id)})`);
const inBay = async (page, id, bay) => { const [p, b] = [await at(page, id), await page.run(`window.garage.bayAt(${JSON.stringify(bay)})`)]; return p && b && p.tx >= b.x && p.tx <= b.x + b.w; };

test('Rosa\'s Garage: two bays, the car in Bay 1 and the truck up on the lift in Bay 2, each mechanic at what they repair, each customer by their bay', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44011, env: { RULEBOOK_PATH: rosasGarage() } });
  const page = await openPage('http://127.0.0.1:44011/garage/');
  try {
    await page.until('window.garage?.plan() && document.querySelectorAll(".vehicle").length === 2', 'the two vehicles');
    assert.equal(await page.run('document.querySelectorAll(".bay").length'), 2);
    assert.deepEqual(await page.run('[...document.querySelectorAll(".vehicle")].map((v) => [v.dataset.vehicle, v.dataset.kind]).sort()'), [['AnnsCar', 'car'], ['BensTruck', 'truck']],
      'each vehicle drawn as what it most specifically is (the world states Car and Truck; Vehicle is the Subclass rule\'s)');
    assert.ok(await inBay(page, 'AnnsCar', 'Bay1'), 'the car is in Bay 1');
    assert.ok(await inBay(page, 'BensTruck', 'Bay2'), 'the truck is in Bay 2');
    // Each mechanic stands at the vehicle they are repairing; each customer waits by the bay the world concludes they wait by (owns, then is parked in: the chain).
    for (const [who, what] of [['Rosa', 'AnnsCar'], ['Sam', 'BensTruck']]) assert.ok(Math.abs((await at(page, who)).tx - (await at(page, what)).tx) < 100, `${who} is at ${what}`);
    assert.ok(await inBay(page, 'Ann', 'Bay1') && await inBay(page, 'Ben', 'Bay2'), 'each customer waits by their vehicle\'s bay');
    const plan = await page.run('window.garage.plan()');
    assert.deepEqual(plan.customers.map((c) => [c.id, c.bay]), [['Ann', 'Bay1'], ['Ben', 'Bay2']]);
    // Sam uses the lift: the truck goes up.
    await page.until('window.garage.at("BensTruck").lift > 60', 'the truck up on the lift');
    assert.equal((await at(page, 'AnnsCar')).lift, 0, 'the car is not on a lift');
    // The plate and the problem are on each vehicle.
    const tags = await page.run('[...document.querySelectorAll(".vehicle")].map((v) => v.dataset.vehicle + ": " + [...v.querySelectorAll(".plate text, .problem-tag text")].map((t) => t.textContent).join(" ")).sort()');
    assert.deepEqual(tags, ['AnnsCar: 7KQ 214 Squealing brakes', 'BensTruck: TRK 889 Won\'t start in the cold']);
    // Everything in this world is drawn; the kinds of fact the Garage does not read are listed as carried (who serves whom, a chain's conclusion, among them).
    assert.deepEqual(plan.carried, []);
    assert.ok(plan.carriedKinds.some((k) => k.property === 'isServedBy'), 'is served by is carried');
    assert.ok(await page.run('[...document.querySelectorAll("#carried-kinds .carried-kind")].some((d) => d.dataset.kind === "isFriendOf")'));
    // Pointing at the car draws its links between the things drawn (the Street's LinksOnHover widget).
    await page.run('window.garage.point("AnnsCar")');
    const related = await page.run('window.garage.related()');
    assert.ok(related.some((l) => l.s === 'AnnsCar' && l.o === 'Bay1' && l.state === 'stated'), 'is parked in Bay 1, stated');
    assert.ok(related.some((l) => l.s === 'AnnsCar' && l.o === 'Rosa' && l.state === 'concluded'), 'is repaired by Rosa, concluded');
    await page.run('window.garage.point(null)');
    await new Promise((r) => setTimeout(r, 1500));
    fs.mkdirSync(path.dirname(SHOT), { recursive: true });
    await page.shot(SHOT, { width: 1500, height: 820 });

    // A fact changed elsewhere is drawn again within seconds: the car goes out to the lot, the truck down into Bay 1, and Ann waits in the lot.
    await app.api('POST', '/api/world/edit', { ops: [
      { op: 'unstate', subject: 'AnnsCar', property: 'isParkedIn', object: 'Bay1' },
      { op: 'unstate', subject: 'BensTruck', property: 'isParkedIn', object: 'Bay2' },
      { op: 'state', subject: 'BensTruck', property: 'isParkedIn', object: 'Bay1' },
    ] });
    await page.until('window.garage.plan().vehicles.find((v) => v.id === "BensTruck").bay === "Bay1"', 'the truck in Bay 1');
    assert.ok(await inBay(page, 'BensTruck', 'Bay1'));
    assert.deepEqual(await page.run('window.garage.plan().lot'), ['AnnsCar'], 'the car is in the lot');
    assert.deepEqual(await page.run('window.garage.plan().customers.map((c) => [c.id, c.bay])'), [['Ann', null], ['Ben', 'Bay1']]);
    await page.until('Math.abs(window.garage.at("BensTruck").x - window.garage.at("BensTruck").tx) < 1', 'the truck driven over');

    // Dragged with the mouse from the lot into Bay 2, the car is parked there: the world's own fact, stated.
    const from = await page.run(`(() => { const r = document.querySelector('.vehicle[data-vehicle="AnnsCar"] .vehicle-body').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    const to = await page.run(`(() => { const r = document.querySelector('.bay[data-bay="Bay2"] .drop-zone').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.drag(from[0], from[1], to[0], to[1], { steps: 12 });
    await page.until('window.garage.plan().vehicles.find((v) => v.id === "AnnsCar").bay === "Bay2"', 'the car in Bay 2');
    const world = await app.api('GET', '/api/world');
    assert.ok(world.links.some((l) => l.subject === 'AnnsCar' && l.property === 'isParkedIn' && l.object === 'Bay2' && l.stated), 'stated in the world');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a world with no garage opens, says so in words, and lists everything it carries', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44012 });
  const page = await openPage('http://127.0.0.1:44012/garage/');
  try {
    const world = await app.api('GET', '/api/world');
    await page.until('window.garage?.plan() && !document.getElementById("note").hidden', 'the note');
    assert.match(await page.run('document.getElementById("note").textContent'), new RegExp(`^${world.world.Label} has no garage`));
    assert.equal(await page.run('document.querySelectorAll(".vehicle, .person, .bay").length'), 0, 'nothing drawn as what it is not');
    assert.equal(await page.run('document.querySelectorAll("#carried-things [data-unknown]").length'), world.individuals.length, 'every individual is listed as carried');
    assert.ok(await page.run('document.querySelectorAll("#carried-kinds .carried-kind").length') > 0, 'and its kinds of fact');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the Garage is one + away on a world of type Town, and a tab once installed', { timeout: 120000 }, async () => {
  const app = await startApp({ port: 44013 });
  // (the tests' world names no views, and its type suggests the Street and the forms: the Garage is one + away, and installed here; owner, 2026-12-20)
  assert.ok((await app.api('GET', '/api/views')).available.some((v) => v.id === 'Garage'), 'the + offers the Garage');
  await app.api('POST', '/api/world/edit', { ops: [{ op: 'view', id: 'Garage', on: true, at: 1 }] });
  const page = await openPage('http://127.0.0.1:44013/?stop=street&visualizer=Garage');
  try {
    const { type, visualizers } = await app.api('GET', '/api/visualizers');
    assert.equal(type, 'Town');
    const garage = visualizers.find((v) => v.id === 'Garage');
    assert.deepEqual([garage?.page, garage?.hosting, garage?.canShow], ['/garage/', 'in-page', true]);
    assert.ok(['Workshop', 'ParkedVehicle', 'Repair', 'Hoist', 'WaitingRoom', 'Unknowns', 'LinksOnHover'].every((w) => garage.implements.includes(w)));
    assert.equal(garage.widgets.ParkedVehicle.roles.truck, 'Truck', 'the terms are the catalog\'s');
    await page.until(`document.querySelector('#steps .step[data-view=Garage]')`, 'the Garage tab');
    assert.equal(await page.run(`document.querySelector('#steps .step.here').dataset.view`), 'Garage');
    assert.match(await page.run(`document.getElementById('stop-editor').src`), /\/garage\//);
    await page.until(`(() => { const d = document.getElementById('stop-editor').contentDocument; return d && d.defaultView.garage?.plan(); })()`, 'the garage in the left frame');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the plan reads only the terms the catalog binds: other terms, other drawing', () => {
  const view = {
    individuals: [{ id: 'Shed', label: 'Shed' }, { id: 'Slot', label: 'Slot' }, { id: 'Van', label: 'Van' }, { id: 'Cat', label: 'Cat' }],
    isA: [{ individual: 'Shed', class: 'Workshop' }, { individual: 'Slot', class: 'Stall' }, { individual: 'Van', class: 'Auto' }],
    links: [{ subject: 'Shed', property: 'contains', object: 'Slot' }, { subject: 'Van', property: 'standsIn', object: 'Slot' }, { subject: 'Cat', property: 'likes', object: 'Van', words: 'likes' }],
    values: [],
  };
  const roles = (r) => ({ roles: r });
  const bindings = { Workshop: roles({ garage: 'Workshop', bay: 'Stall', hasBay: 'contains', worksAt: 'worksIn', closed: 'Shut' }),
    ParkedVehicle: roles({ vehicle: 'Auto', car: 'Saloon', truck: 'Lorry', parkedIn: 'standsIn', plate: 'plate', problem: 'fault', brandNew: 'shiny' }),
    Repair: roles({ mechanic: 'Fixer', repairs: 'fixes', uses: 'wields', tool: 'Spanner' }), Hoist: roles({ lift: 'Jack', uses: 'wields', repairs: 'fixes', raisedOn: 'restsOn', hasLift: 'houses' }),
    WaitingRoom: roles({ customer: 'Client', waitsBy: 'sitsBy', stressed: 'Cross', fuming: 'Livid' }),
    JobClock: roles({ quoted: 'estimate', droppedOff: 'leftAt', promisedBy: 'dueAt', pastPromise: 'overBy', late: 'behind', work: 'labour', notSafe: 'Unsafe', readyToGo: 'Done', plateHold: 'Stuck', expectedReady: 'dueBy' }) };
  const plan = garagePlan(view, bindings);
  assert.deepEqual(plan.garages.map((g) => [g.id, g.bays]), [['Shed', ['Slot']]]);
  assert.deepEqual(plan.vehicles.map((v) => [v.id, v.kind, v.bay]), [['Van', 'vehicle', 'Slot']]);
  assert.deepEqual(plan.carried.map((c) => c.id), ['Cat']);
  assert.deepEqual(plan.carriedKinds, [{ property: 'likes', words: 'likes', count: 1 }]);
  assert.throws(() => garagePlan(view, { ...bindings, Hoist: roles({}) }), /role lift of the widget Hoist/);
});
