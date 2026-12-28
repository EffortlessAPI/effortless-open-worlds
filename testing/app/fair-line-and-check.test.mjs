// The Fair draws a turn where the world says it is (slice 3 of notes/the-fair-turns-and-its-board.md): in the ride's line in order, at the height board
// being measured (the lamp amber, then green or red with the world's answer), in a seat, on the exit path, or beside the ride under the sign of why it
// was turned away; each rider's ring shows their turn's stage and the seconds left in it. A drag onto a ride states the turn (whose, which ride, when they
// joined, whose turn they stood behind when there is a line), and is the ONLY thing the page writes: as the clock moves the stages are the world's.
// Run: node --test testing/app/fair-line-and-check.test.mjs        (port 44191)
//      TEST_SHOTS=<folder> keeps the stills (line, check, ride, exit).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir, shotsDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const SHOTS = shotsDir('fair-line-and-check');
const AT = (hms) => `2026-12-20T${hms}Z`;
function familyFair() {
  const hubPath = path.join(tempDir('fair-line-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
// Where a person's ring is, once it is where it will be: the page puts the others on the green again a frame after the world answers a drop (somebody
// who left the green is gone from it, and the rest stand where they now stand), so a ring measured before that frame is at a place it is about to leave
// and a press there lands on nothing (the third drag of this test missed Max about 4 runs in 10). A ring is taken when it has not moved for three frames
// drawn after the world answered; the callers wait for the answer first (the turn the drop stated is in the plan).
const head = (page, id) => page.run(`new Promise((resolve) => {
  const at = () => { const r = document.querySelector('.person[data-person="${id}"] .ring').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; };
  let last = null, still = 0;
  const frame = () => { const now = at(); still = last && now[0] === last[0] && now[1] === last[1] ? still + 1 : 0; last = now; still >= 3 ? resolve(now) : requestAnimationFrame(frame); };
  requestAnimationFrame(frame);
})`);
const zone = (page, ride) => page.run(`(() => { const r = document.querySelector('.ride[data-ride="${ride}"] .drop-zone').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height * 0.5]; })()`);
const person = (page, id) => page.run(`(() => { const p = window.fair.plan().people.find((q) => q.id === '${id}'); return { where: p.where, at: p.at, seat: p.seat, stage: p.turn?.stage ?? null }; })()`);

test('a turn is drawn where the world says it is, the line, the height check, the ride, the way out; a drop is the only write', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 44191, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  await edit({ op: 'clock', at: AT('15:00:00'), running: false });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  const at = async (hms, what) => { await edit({ op: 'clock', at: AT(hms), running: false }); await page.run('window.postMessage({ type: "erb-look" }, location.origin)'); await page.until(what, `${hms}: ${what}`); };
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    // the page's own writes are counted from here on
    await page.run(`(() => { window.__writes = []; const f = window.fetch; window.fetch = (u, o) => { if (String(u).includes('/api/world/edit')) window.__writes.push(JSON.parse(o.body).ops); return f(u, o); }; })()`);
    for (const id of ['Leo', 'Ivy', 'Max']) {
      const [x1, y1] = await head(page, id), [x2, y2] = await zone(page, 'Comet');
      await page.drag(x1, y1, x2, y2, { steps: 12 });
      await page.until(`window.fair.plan().people.find((q) => q.id === '${id}').turn?.on === 'Comet'`, `${id} has a turn on the Comet`);
    }
    const writes = await page.run('window.__writes');
    assert.equal(writes.length, 3, 'one change for each drop');
    const max = writes[2];
    assert.ok(max.some((o) => o.op === 'join') && max.some((o) => o.property === 'isTurnOf' && o.object === 'Max') && max.some((o) => o.property === 'isTurnOn' && o.object === 'Comet')
      && max.some((o) => o.property === 'joinedLineAt' && o.value === AT('15:00:00')), "Max's drop states his turn: whose, which ride, joined at the world's now");
    const world = await app.api('GET', '/api/world');
    const turnOf = (who) => world.links.find((l) => l.property === 'isTurnOf' && l.object === who).subject;
    assert.ok(world.links.some((l) => l.property === 'isBehind' && l.subject === turnOf('Max') && l.object === turnOf('Ivy') && l.stated), 'and that he stood behind Ivy, the last in the line');
    assert.deepEqual([await person(page, 'Leo'), await person(page, 'Ivy'), await person(page, 'Max')].map((p) => p.where), ['check', 'queue', 'queue'], 'Leo at the board, Ivy and Max in line');
    assert.deepEqual(await page.run('window.fair.plan().rides.find((r) => r.id === "Comet").queue'), ['Ivy', 'Max'], 'in the order of the turns ahead');
    await page.until('document.querySelector(".check-lamp[data-check=Comet]").dataset.state === "measuring"', 'the lamp is lit while Leo is measured');
    await page.until('document.querySelector(".countdown[data-countdown=Leo]")?.dataset.stage === "qualifying"', "Leo's ring says he is at the check");
    await page.shot(path.join(SHOTS, '1-the-line.png'), { width: 1500, height: 820 });

    await at('15:00:05', 'document.querySelector(".check-lamp[data-check=Comet]").dataset.state === "pass"');
    await page.shot(path.join(SHOTS, '2-the-check.png'), { width: 1500, height: 820 });
    await at('15:00:08', 'window.fair.plan().people.find((q) => q.id === "Max").where === "check"');
    assert.equal(await page.run('document.querySelector(".check-lamp[data-check=Comet]").dataset.state'), 'fail', "Max, measured: the world's answer is too short, and the lamp is red");
    assert.deepEqual((await person(page, 'Leo')).where, 'riding');
    await page.shot(path.join(SHOTS, '3-max-measured.png'), { width: 1500, height: 820 });
    await at('15:00:10', 'window.fair.plan().people.find((q) => q.id === "Max").where === "too-short"');
    assert.deepEqual([(await person(page, 'Leo')).seat, (await person(page, 'Ivy')).seat], [0, 1], 'Leo and Ivy in their seats, in the order they boarded');
    assert.ok(await page.run('!!document.querySelector(".turned-sign.short[data-ride=Comet]")'), 'Max beside the ride under the red sign');
    await page.shot(path.join(SHOTS, '4-a-ride.png'), { width: 1500, height: 820 });
    await at('15:00:35', 'window.fair.plan().people.find((q) => q.id === "Leo").where === "exiting"');
    await page.until('document.querySelector(".countdown[data-countdown=Leo]")?.dataset.stage === "exiting"', "Leo's ring: on the way out");
    await page.shot(path.join(SHOTS, '5-the-exit.png'), { width: 1500, height: 820 });
    await at('15:00:45', 'window.fair.plan().people.find((q) => q.id === "Leo").where !== "exiting"');
    assert.ok((await page.run('window.fair.plan().people.find((q) => q.id === "Leo").ridden')).includes('Comet'), 'Leo has ridden the Comet: the world concludes it');
    assert.equal((await page.run('window.__writes')).length, 3, 'as the clock moved the page wrote nothing');
    assert.deepEqual(await page.errors(), [], 'the page threw nothing');
  } finally { await page.close(); app.stop(); }
});

test('dragged out of the line a turn is given up and the one behind closes the gap; a rider on the ride stays on', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 44192, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  await edit({ op: 'clock', at: AT('15:00:00'), running: false });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    for (const id of ['Leo', 'Ivy', 'Max']) await page.run(`window.fair.moveTo('${id}', { ride: 'Comet' })`);
    await page.until('window.fair.plan().rides.find((r) => r.id === "Comet").queue.length === 2', 'two in line');
    await page.run(`window.fair.moveTo('Ivy', { green: true })`);
    await page.until('window.fair.plan().rides.find((r) => r.id === "Comet").queue.join() === "Max"', 'Ivy left the line');
    const world = await app.api('GET', '/api/world');
    const turnOf = (who) => world.links.find((l) => l.property === 'isTurnOf' && l.object === who)?.subject;
    assert.equal(turnOf('Ivy'), undefined, "Ivy's turn is gone");
    assert.ok(world.links.some((l) => l.property === 'isBehind' && l.subject === turnOf('Max') && l.object === turnOf('Leo') && l.stated), 'Max now stands behind Leo');
    await edit({ op: 'clock', at: AT('15:00:12'), running: false });
    await page.run('window.postMessage({ type: "erb-look" }, location.origin)');
    await page.until('window.fair.plan().people.find((q) => q.id === "Leo").where === "riding"', 'Leo riding');
    await page.run(`window.fair.moveTo('Leo', { green: true })`);
    assert.match(await page.run('document.getElementById("message").textContent'), /Leo stays on The Comet/);
    assert.equal(await page.run('window.fair.plan().people.find((q) => q.id === "Leo").where'), 'riding');
  } finally { await page.close(); app.stop(); }
});
