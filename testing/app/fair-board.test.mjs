// The Fair's Dashboard, its second face (slice 4 of notes/the-fair-turns-and-its-board.md; owner, 2026-12-22: "a dashboard that gives an overview of the whole
// park, not visualized visually, but rather with all of the statistics ... what we know about that customer, the rides, all of the metrics ... The whole
// ontology really"; and 2026-12-23: "we don't have to show raw values ... something where the client has paid $5k just for that one dashboard. Most of the
// times can be represented as 'time ago' and or other friendly methods ... ALL of the clocks should be 12hr"): reached from the Fair by its switch and kept
// in the address (?face=board); every value on it is the world's value it is marked with, written for a person (a 12-hour time, "15 s", a dash for none, never
// an instant or a 24-hour time); the park, the rides and the one picked with their turns read in the film's frame without scrolling; a pick on it is the
// picture's and the graph's; a rule switched on it is the world's.
// Run: node --test testing/app/fair-board.test.mjs        (port 44201)
//      TEST_SHOTS=<folder> keeps the Dashboard's stills.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir, shotsDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { valueText } from '../../app/public/fair/board.js';
import { openPage } from './browser.mjs';
import { turnOps, turnLabel } from './fair-turn.mjs';

const SHOTS = shotsDir('fair-board');
const AT = (hms) => `2026-12-20T${hms}Z`;
// The film's frame for a stop: 1920 x 1080 less the app's header over the stop (the Fair's frame is about 1920 x 848 in the Max film).
const FRAME_W = 1920, FRAME_H = 848;
function familyFair() {
  const hubPath = path.join(tempDir('fair-board-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('the Dashboard: the park, the rides, a person\'s afternoon and the machinery, every value the world\'s written for a person, a pick shared with the picture', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 44201, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  await edit({ op: 'clock', at: AT('15:00:00'), running: false }, ...turnOps('Leo', 'Comet', AT('15:00:00')),
    ...turnOps('Ivy', 'Comet', AT('15:00:00'), turnLabel('Leo', 'Comet', AT('15:00:00'))), ...turnOps('Max', 'Comet', AT('15:00:05'), turnLabel('Ivy', 'Comet', AT('15:00:00'))));
  await edit({ op: 'clock', at: AT('15:00:35'), running: false });
  const world = await app.api('GET', '/api/world');
  const words = (key, values) => { const t = world.texts[key]; if (t == null) throw new Error(`no text ${key}`); return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t; };
  const prop = (id) => world.properties.find((p) => p.PropertyId === id);
  const page = await openPage(`http://127.0.0.1:${port}/fair/?face=board`);
  try {
    await page.size(FRAME_W, FRAME_H);
    await page.until('window.fair?.plan() && !document.getElementById("board").hidden && document.querySelector(".board .park")', 'the Dashboard, from the address');
    assert.equal(await page.run('document.querySelector("main .scene").hidden'), true, 'the picture is the other face');
    // A pick on the Dashboard is the picture's: Max picked, what the world knows about him, with his turn turned away.
    await page.run('document.querySelector(\'.board .dossier [data-pick="Max"]\').click()');
    await page.until('window.fair.picked() === "Max" && document.querySelector(".board .dossier[data-person=Max] .turns")', "Max's afternoon");
    // Every value on the Dashboard is the world's, written for a person, and a worked-out one has the explainer's i after it, marked with where it is held
    // (fair-board-explainer.test.mjs presses one).
    const cells = await page.run('[...document.querySelectorAll(".board [data-value]")].map((e) => [e.dataset.value, e.textContent, (e.nextElementSibling?.classList.contains("why-icon") && e.nextElementSibling.dataset.erDag) || null])');
    assert.ok(cells.length > 60, `the Dashboard shows the world's values (${cells.length})`);
    for (const [key, text, mark] of cells) {
      const [id, property] = key.split('|'), v = world.values.filter((x) => x.individual === id && x.property === property).pop();
      const expected = valueText({ property, datatype: prop(property)?.Datatype, label: prop(property)?.Label, value: v?.value, now: world.clock.now, words });
      assert.equal(text, expected, `${key}: the world says ${JSON.stringify(v?.value ?? null)}`);
      if (v?.derived) assert.ok(mark, `${key} is marked for the explainer`);
    }
    // ... and what a person reads is friendly: no instant, no 24-hour clock, no 0 for a height nobody stated.
    const read = await page.run('document.querySelector(".board").innerText');
    assert.doesNotMatch(read, /\d{4}-\d\d-\d\d/, 'no instant is shown as the world spells it');
    const clocks = [...read.matchAll(/\b\d{1,2}:\d\d(?::\d\d)?(?![:\d])(?! ?[AP]M)/g)].map((m) => m[0]);
    assert.deepEqual(clocks, [], 'every clock time reads on a 12-hour clock');
    const value = (key) => page.run(`document.querySelector('.board [data-value="${key}"]').textContent`);
    // (the Comet's check is 3 s: Leo boarded at 3:00:03 PM and is on the way out at 3:00:35, Ivy is on it, Max was turned away at 3:00:09)
    assert.deepEqual([await value('TheFairground|turnsToday'), await value('Comet|onItNow'), await value('Comet|turnedAwayCount'), await value('Comet|turnsGiven')], ['3', '1', '1', '3']);
    assert.equal(await page.run('document.querySelector(\'.board .park [data-members="Person"]\').textContent'), String(world.totals.members.Person), 'people here: the world\'s count of its class');
    assert.equal(await page.run('document.querySelector(".board .park .clock").textContent'), '3:00:35 PM', "the world's clock, on a 12-hour clock");
    const max = world.individuals.find((i) => i.label === turnLabel('Max', 'Comet', AT('15:00:05'))).id;
    assert.deepEqual([await value(`${max}|joinedLineAt`), await value(`${max}|queueSeconds`), await value(`${max}|checkSeconds`), await value(`${max}|rideMinCm`), await value(`${max}|wholeTurnSeconds`)],
      ['3:00:05 PM', '1 s', '3 s', '120 cm', '4 s'], "Max's turn: joined at a time of day, each stage a length, a height in cm");
    assert.doesNotMatch(read, /\b0 cm\b/, 'a height nobody stated is never 0 cm');
    assert.equal(await page.run(`document.querySelector('.board .turn[data-turn="${max}"] .ago').textContent`), '30 s ago', 'joined 30 s ago: the world\'s seconds since he joined');
    assert.match(await page.run(`document.querySelector('.board .turn[data-turn="${max}"] .story').textContent`), /too short/, 'his turn told as what happened');
    assert.match(await page.run('document.querySelector(".board .dossier h2").textContent'), /Max/);
    assert.equal(await page.run('document.querySelectorAll(".board .dossier .turn[data-turn]").length'), 1, 'one turn');
    assert.equal(await page.run('document.querySelector(".board .dossier .turn[data-turn]").dataset.stage'), 'turnedAway');
    assert.ok(await page.run('document.querySelectorAll(".board .dossier .facts li").length') >= 5, 'the facts about him, stated and concluded');
    // Readable in a film: every value at least 16 px; the park, every ride and Max's turns inside the film's frame without scrolling.
    assert.ok(await page.run('[...document.querySelectorAll(".board .v")].every((e) => parseFloat(getComputedStyle(e).fontSize) >= 16)'), 'every value at least 16 px');
    await page.run('window.scrollTo(0, 0)');
    const outside = await page.run(`[".board .park", ...[...document.querySelectorAll(".board .ride-card")].map((e) => '.board .ride-card[data-ride="' + e.dataset.ride + '"]'), ".board .dossier .who", ".board .dossier .turns"]
      .map((s) => [s, document.querySelector(s).getBoundingClientRect()]).filter(([, r]) => r.bottom > innerHeight || r.right > innerWidth).map(([s, r]) => s + ' ends at ' + Math.round(r.bottom))`);
    assert.deepEqual(outside, [], `the parts a film points at are in its first screen (${FRAME_W} x ${FRAME_H})`);
    assert.equal(await page.run('document.querySelector(\'.board .machine .state[data-stage="turnedAway"] .n\').textContent'), '1');
    await page.shot(path.join(SHOTS, 'board.png'), { width: FRAME_W, height: FRAME_H });
    await page.run('window.scrollTo(0, document.querySelector(".board .machinery").offsetTop - 20)');
    await page.shot(path.join(SHOTS, 'board-machinery.png'), { width: FRAME_W, height: FRAME_H });
    // A rule switched on the Dashboard is the world's rule.
    assert.equal(await page.run('document.querySelector(\'.board input[data-rule="chain"]\').checked'), true, 'the Property chain is on');
    await page.run('document.querySelector(\'.board input[data-rule="chain"]\').click()');
    await page.until('window.fair.plan() && !window.fair.plan().rides.find((r) => r.id === "Comet").busy', 'the Property chain off: nobody is riding by the facts');
    assert.equal((await app.api('GET', '/api/world')).rules.find((r) => r.RuleId === 'chain').IsEnabled, false);
    // The switch, and the address it keeps.
    await page.run('document.querySelector(\'#faces [data-face="picture"]\').click()');
    assert.equal(await page.run('new URL(location.href).searchParams.get("face")'), null);
    assert.equal(await page.run('document.getElementById("board").hidden'), true);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
