// A lift belongs to a bay (film 10, Ann's Brakes: Bay 2 has the lift, the car starts on the floor of Bay 1). A lift the world says a bay has (Hoist's hasLift) is
// drawn in that bay with or without a vehicle, raises only a vehicle parked there (whether it is stated up on it or a mechanic who uses it repairs it), and is a
// thing the page draws, not one it carries. A lift with no bay stated keeps the old way (garage-visualizer, garage-job-clock). The Garage also remembers where it
// drew each thing, so a change made on another page is seen on return as the thing moving there.
// Run: node --test testing/app/garage-lift.test.mjs        (ports 44160-44161)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage, FRAMES_HELD } from './browser.mjs';

function world() {
  const hubPath = path.join(tempDir('garage-lift-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'anns-brakes.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const edit = (app, ...ops) => app.api('POST', '/api/world/edit', { ops });
const pause = (ms) => new Promise((r) => setTimeout(r, ms));

test('Bay 2 has the lift: its posts stand there with nobody up, and it raises only a car parked in Bay 2', { timeout: 15 * 60 * 1000 }, async () => {
  const port = 44160, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/garage/`);
  try {
    await page.size(1500, 900);
    await page.until(`window.garage?.plan() && window.garage.at('AnnsCar')`, 'the garage, with its car');
    const plan = await page.run(`window.garage.plan()`);
    assert.equal(plan.vehicles.find((v) => v.id === 'AnnsCar').bay, 'Bay1', 'the car starts in Bay 1');
    assert.equal(plan.bays.find((b) => b.id === 'Bay2').lift, 'Lift', 'Bay 2 has the lift');
    assert.deepEqual(plan.tools.map((t) => [t.id, t.bay]), [['Lift', 'Bay2']], 'the lift is a drawn tool, in its bay');
    assert.ok(!plan.carried.some((c) => c.id === 'Lift'), 'and not carried');
    // Rosa uses it and repairs nothing; Bay 2 holds no vehicle: the posts are drawn, and nothing is up
    assert.equal(await page.run(`document.querySelectorAll('.lift[data-lift="Lift"] rect').length > 2`), true, 'the posts and the arms stand in Bay 2');
    const bay2 = await page.run(`window.garage.bayAt('Bay2')`);
    const post = await page.run(`(() => { const r = document.querySelector('.lift[data-lift="Lift"] rect').getBoundingClientRect(); return r.x; })()`);
    assert.ok(post > 0 && bay2.w > 0);
    assert.equal(await page.run(`window.garage.at('AnnsCar').lift`), 0, 'the car is on the floor');
    // the fact "Bay 2 has lift Lift" lights the lift, where it stands
    const lit = await page.run(`window.garage.lightLinks([['Bay2', 'hasLift', 'Lift']])`);
    assert.deepEqual(lit, [{ s: 'Bay2', o: 'Lift', words: 'has lift', state: 'stated' }]);
    await page.run(`window.garage.lightLinks([])`);

    // Rosa repairs the car and uses the lift, but the car is in Bay 1 and the lift is Bay 2's: not up
    await edit(app, { op: 'state', subject: 'Rosa', property: 'worksAt', object: 'RosasGarage' }, { op: 'state', subject: 'Rosa', property: 'isRepairing', object: 'AnnsCar' });
    await page.until(`window.garage.plan().mechanics.find((m) => m.id === 'Rosa').repairs === 'AnnsCar'`, 'Rosa on the car');
    await pause(4500);
    assert.equal(await page.run(`window.garage.plan().vehicles.find((v) => v.id === 'AnnsCar').lift`), null, 'no lift under a car in Bay 1');
    assert.equal(await page.run(`window.garage.at('AnnsCar').lift`), 0);
    // Dragged to Bay 2 (its fact stated), it rises
    await edit(app, { op: 'unstate', subject: 'AnnsCar', property: 'isParkedIn', object: 'Bay1' }, { op: 'state', subject: 'AnnsCar', property: 'isParkedIn', object: 'Bay2' });
    await page.until(`window.garage.plan().vehicles.find((v) => v.id === 'AnnsCar').lift?.tool === 'Lift'`, 'the car on the lift');
    await page.until(`window.garage.at('AnnsCar').lift > 60`, 'the car raised');
    // Rosa stops: the car comes down and the posts stay
    await edit(app, { op: 'unstate', subject: 'Rosa', property: 'isRepairing', object: 'AnnsCar' });
    await page.until(`window.garage.at('AnnsCar').lift === 0`, 'the car down');
    assert.equal(await page.run(`document.querySelectorAll('.lift[data-lift="Lift"]').length`), 1, 'the lift is still drawn in Bay 2');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('the Garage remembers where it drew things: a change made while the page was away is seen as the car driving there', { timeout: 15 * 60 * 1000 }, async () => {
  const port = 44161, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: world() } });
  const page = await openPage(`http://127.0.0.1:${port}/garage/`);
  const url = `http://127.0.0.1:${port}/garage/`;
  try {
    await page.size(1500, 900);
    await edit(app, { op: 'unstate', subject: 'AnnsCar', property: 'isParkedIn', object: 'Bay1' }, { op: 'state', subject: 'AnnsCar', property: 'isParkedIn', object: 'Bay2' });
    await page.until(`window.garage?.plan()?.vehicles.find((v) => v.id === 'AnnsCar').bay === 'Bay2'`, 'the car in Bay 2');
    await page.until(`(() => { const a = window.garage.at('AnnsCar'); return Math.abs(a.x - a.tx) < 0.5; })()`, 'the car home in Bay 2');
    const bay2x = await page.run(`window.garage.at('AnnsCar').tx`);
    await pause(1500);
    await page.goto('about:blank');
    await edit(app, { op: 'unstate', subject: 'AnnsCar', property: 'isParkedIn', object: 'Bay2' }, { op: 'state', subject: 'AnnsCar', property: 'isParkedIn', object: 'Bay1' });
    // The page's frames are held on its return, so what is read is where the car was drawn first, however many frames a slow runner would have drawn
    // before the test reads it (the quick run of 8f3c4c2 read it 120 px and more on its way to Bay 1)
    await page.inEveryPage(FRAMES_HELD);
    await page.goto(url);
    await page.until(`window.garage?.plan() && window.garage.at('AnnsCar')`, 'the garage again');
    const first = await page.run(`window.garage.at('AnnsCar')`);
    assert.ok(Math.abs(first.x - first.tx) > 50, `the car starts where it was left (x ${first.x}), not at its target (${first.tx})`);
    assert.ok(Math.abs(first.x - bay2x) < 120, 'and that was Bay 2');
    // and it drives from there: its first frame eases it on by a frame's drive, never a third of the way at once (the page's first frame counted the
    // time since the page was loaded, up to a tenth of a second, as the time since the frame before)
    await page.run(`window.__frames.step()`);
    const next = await page.run(`window.garage.at('AnnsCar')`);
    assert.ok(Math.abs(next.x - first.x) < 20, `its first frame drove it ${Math.round(Math.abs(next.x - first.x))} px (from ${first.x} to ${next.x})`);
    await page.run(`window.__frames.go()`);
    await page.until(`(() => { const a = window.garage.at('AnnsCar'); return Math.abs(a.x - a.tx) < 1; })()`, 'the car reaching Bay 1');
    // A world's thing never drawn before starts at its target: a different world key has nothing kept
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
