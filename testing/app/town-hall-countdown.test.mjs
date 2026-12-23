// The Town Hall counts down to the close of the polls, on the board's footer (the street sign by the ballot box says the time they close, 3:00 PM), from the world's own value (seconds until the polls close)
// and at the world clock's own speed, continuously between looks (owner, 2026-12-22: "the polls close in: 21 minutes ... counting down continuously throughout the video").
// It also shows the state machine of a rule: while the race is open a rule is a draft; once the polls close with its champion behind, it has FAILED (a class the world concludes),
// its notice is struck through and stamped, and it is never posted in the café's window. Whoever is elected is celebrated (fireworks and stars); whoever lost says LOST.
// Run: node --test testing/app/town-hall-countdown.test.mjs        (port 44120)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function townHall() {
  const hubPath = path.join(tempDir('town-hall-count-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'town-hall.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const edit = (app, ops) => app.api('POST', '/api/world/edit', { ops });
const seconds = (text) => text.trim().split(':').map(Number).reduce((a, n) => a * 60 + n, 0);

test('the countdown to the close runs down by itself, and a rule whose champion loses has failed', { timeout: 240000 }, async () => {
  const app = await startApp({ port: 44120, env: { RULEBOOK_PATH: townHall() } });
  const page = await openPage('http://127.0.0.1:44120/town-hall/');
  try {
    await page.until('window.townHall?.plan() && document.querySelectorAll(".board-row").length === 2', 'the board');
    const digits = () => page.run('[...document.querySelectorAll("[data-countdown]")].map((e) => e.textContent)');
    // stopped at two: an hour to go, on the board (the street sign has no digits that move)
    assert.deepEqual(await digits(), ['1:00:00']);
    // running at 60 times: the digits fall by themselves, between looks, and both agree
    await edit(app, [{ op: 'clock', at: '2026-12-20T14:00:00Z', speed: 60, running: true }]);
    await page.until('document.querySelector("[data-countdown]")?.textContent !== "1:00:00"', 'the countdown moving');
    const first = await digits();
    await new Promise((r) => setTimeout(r, 1500));
    const second = await digits();
    assert.match(await page.run('document.querySelector(".polls").textContent'), /3:00 PM/, 'the street sign keeps saying when they close');
    assert.ok(seconds(second[0]) < seconds(first[0]), `counting down: ${first[0]} then ${second[0]}`);
    assert.match(await page.run('document.querySelector(".board-polls").textContent'), /^POLLS CLOSE IN /);
    // a race with a leader who champions nothing: Odile champions the rule; June gets the vote, and the polls close
    await edit(app, [{ op: 'clock', at: '2026-12-20T14:10:00Z', running: false }, { op: 'state', subject: 'Tomas', property: 'votesFor', object: 'June' }]);
    await page.until('window.townHall.plan().candidates.find((c) => c.id === "June").leading', 'June leading');
    assert.equal(await page.run('document.querySelectorAll(".firework").length'), 0, 'nobody is elected: nothing to celebrate');
    assert.equal(await page.run('document.querySelectorAll(".notice.failed").length'), 0, 'and the rule has not failed while the race is open');
    await edit(app, [{ op: 'clock', at: '2026-12-20T15:00:10Z', running: false }]);
    await page.until('window.townHall.plan().regulations[0].failed === true', 'the rule failed');
    assert.deepEqual(await page.run('window.townHall.plan().candidates.map((c) => [c.id, c.elected, c.lost])'), [['Odile', false, true], ['June', true, false]]);
    assert.equal(await page.run('document.querySelector(".board-polls").textContent'), 'POLLS CLOSED');
    assert.equal(await page.run('document.querySelectorAll("[data-countdown]").length'), 0, 'nothing counts down once the polls are closed');
    assert.match(await page.run('document.querySelector(".notice[data-regulation=SidewalkRule] .stamp").textContent'), /FAILED/);
    assert.equal(await page.run('document.querySelectorAll("[data-posted]").length'), 0, 'a failed rule is not posted in the window');
    assert.ok(await page.run('document.querySelectorAll("#layer-party .firework").length') > 0, 'fireworks for the elected');
    assert.equal(await page.run('document.querySelector(".board-tag.lost[data-tag=Odile]").textContent'), 'LOST');
    // the celebration is round the winner, not over the town: every burst within 110 of June's head
    const near = await page.run('(() => { const j = window.townHall.at("June"); return [...document.querySelectorAll("#layer-party .firework")].every((f) => { const m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(f.getAttribute("transform")); return Math.hypot(+m[1] - j.tx, +m[2] - (j.ty - 70)) < 140; }); })()');
    assert.ok(near, 'the fireworks are round the one who won');
    // the one who lost gets up and walks away, out of the picture
    await page.until('(() => { const o = window.townHall.at("Odile"); return o.x < -40 || o.x > 1540; })()', 'the loser walking out of the picture');
    // wind the clock back: the rule is a draft again, the party is over
    await edit(app, [{ op: 'clock', at: '2026-12-20T14:10:00Z', running: false }]);
    await page.until('window.townHall.plan().regulations[0].failed === false && !window.townHall.plan().candidates.some((c) => c.elected)', 'the polls open again');
    assert.equal(await page.run('document.querySelectorAll("#layer-party .firework").length'), 0, 'the party is over');
    await page.until('(() => { const o = window.townHall.at("Odile"); return Math.abs(o.x - o.tx) < 1 && o.tx > 0 && o.tx < 1500; })()', 'back in her seat once the clock is back');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
