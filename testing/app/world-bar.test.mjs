// Every visualizer has the world's bar, + ⚙ ?, in its top right corner (owner, 2026-12-20: "This construct needs to also appear on the visualizers page.
// It is a little disorienting not having these controls on the bespoke editor"). It is the graph's own bar (/graph.html?frame=bar, framed by
// street/scene/worldbar.js): the plus's people and somebody new, the gear's kinds of fact and rules, and a ? that shows the visualizer's own words. The
// frame grows to the box it opens, a press anywhere else closes it, and a change made in it is the visualizer's to draw at once.
// Run: node --test testing/app/world-bar.test.mjs        (port 44123)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

function world(file) {
  const hubPath = path.join(tempDir('bar-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', file), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const inBar = (js) => `(() => { const d = document.querySelector('#world-bar iframe').contentDocument; return (${js})(d); })()`;
const at = (sel) => `(() => { const f = document.querySelector('#world-bar iframe'), el = f.contentDocument.querySelector(${JSON.stringify(sel)}); if (!el) return null; const a = f.getBoundingClientRect(), r = el.getBoundingClientRect(); return [a.x + r.x + r.width / 2, a.y + r.y + r.height / 2]; })()`;
const hostWidth = `document.getElementById('world-bar').getBoundingClientRect().width`;

test('the Garage has the world\'s bar: the plus adds somebody, the gear shows what the world includes, the ? its own words; a press elsewhere closes them', { timeout: 180000 }, async () => {
  const port = 44123, app = await startApp({ port, env: { RULEBOOK_PATH: world('rosas-garage.world.json') } });
  const page = await openPage(`http://127.0.0.1:${port}/garage/`);
  try {
    await page.size(1500, 900);
    await page.until('window.garage?.plan() && document.querySelector("#world-bar iframe")', 'the garage and its bar');
    await page.until(inBar((d) => d && d.querySelectorAll('#graph-bar > button, #graph-bar > .join-wrap > button').length === 3 && d.getElementById('join-open')), 'the bar: + ⚙ ?');
    assert.ok(await page.run(`${hostWidth} < 200`), 'closed, the frame is the bar alone');
    // The plus: the box opens, the frame is as wide as the box, and somebody new joins by name. (Since 2027-01-01 the box is Add a thing, its name box there at
    // once; until then it was the grid of spare portraits, with a + for a name.)
    const plus = await page.run(at('#join-open'));
    await page.click(plus[0], plus[1]);
    await page.until(inBar((d) => !!d.getElementById('add-thing')?.open), 'the plus\'s box');
    await page.until(`${hostWidth} > 400`, 'the frame grows to the box');
    const before = (await app.api('GET', '/api/world')).individuals.length;
    await page.until(inBar((d) => !!d.querySelector('#add-thing [data-picture-pick]')), 'the library in it');
    await page.until(`(() => { const r = document.getElementById('world-bar').getBoundingClientRect(), d = document.querySelector('#world-bar iframe').contentDocument, s = d.querySelector('#add-thing [data-at-save]').getBoundingClientRect(); return r.bottom <= innerHeight && s.bottom <= d.documentElement.clientHeight && s.bottom > 300; })()`, 'the frame is tall enough for it, inside the window, with Add in sight');
    assert.equal(await page.run(inBar((d) => { const a = d.getElementById('add-thing'), b = getComputedStyle(d.getElementById('join-open')); return [a.scrollTop, a.scrollHeight - a.clientHeight, b.color !== b.backgroundColor].join(' '); })), '0 0 true', 'nothing of it is scrolled away, and the + that is open can be read');
    if (process.env.SHOTS_DIR) await page.shot(path.join(process.env.SHOTS_DIR, 'add-thing-in-the-bar.png'), { width: 1500, height: 900 });
    await page.run(inBar((d) => { const i = d.querySelector('#add-thing [data-at="name"]'); i.value = 'Gus'; i.form.requestSubmit(); return 1; }));
    for (let i = 0; i < 40 && (await app.api('GET', '/api/world')).individuals.length === before; i++) await new Promise((r) => setTimeout(r, 250));
    assert.ok((await app.api('GET', '/api/world')).individuals.some((x) => x.label === 'Gus'), 'Gus joined the world');
    await page.until(`window.garage.plan().carried.some((c) => c.label === 'Gus') || !!document.querySelector('[data-thing="Gus"]') || [...document.querySelectorAll('.unknown')].some((u) => u.textContent.includes('Gus'))`, 'and the garage has him at once');
    // The gear: what the world includes.
    const gear = await page.run(at('#props-open'));
    await page.click(gear[0], gear[1]);
    await page.until(inBar((d) => !d.getElementById('props-pop').hidden && d.querySelectorAll('#props-pop input[type=checkbox]').length > 0), 'the gear\'s box');
    await page.until(`${hostWidth} > 400`, 'the frame grows to the gear\'s box');
    // A press anywhere else on the garage closes it.
    await page.click(40, 880);
    await page.until(inBar((d) => d.getElementById('props-pop').hidden), 'closed by a press elsewhere');
    await page.until(`${hostWidth} < 200`, 'and the frame is the bar again');
    // The ?: the garage's own words.
    const q = await page.run(at('[data-pop="help"]'));
    await page.click(q[0], q[1]);
    await page.until(`!document.getElementById('world-bar-help').hidden`, 'the ? shows the page\'s words');
    assert.match(await page.run(`document.getElementById('world-bar-help').textContent`), /repair shop/i);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

// The world bar's gear holds the rules too (owner, 2026-12-21: "the advanced version of the settings page has both the settings AND the rules ... just one
// nice blue button"): it is the street's own picks box (picks-box.js), Simple and Advanced, so a rule is switched from a visualizer's gear on camera and
// never from the versions panel. Until this date the world bar's gear listed kinds of thing and kinds of fact and no rule.
test('the world bar\'s gear on the Garage switches a rule: Advanced lists the rules, unticking Property chain takes the chain\'s conclusions away', { timeout: 180000 }, async () => {
  const port = 43471, app = await startApp({ port, env: { RULEBOOK_PATH: world('rosas-garage.world.json') } });
  const page = await openPage(`http://127.0.0.1:${port}/garage/`);
  const chainOn = async () => (await app.api('GET', '/api/world')).rules.find((r) => r.RuleId === 'chain').IsEnabled === true;
  try {
    await page.size(1500, 900);
    await page.until('window.garage?.plan() && document.querySelector("#world-bar iframe")', 'the garage and its bar');
    await page.until(inBar((d) => d && d.getElementById('props-open')), 'the gear');
    const gear = await page.run(at('#props-open'));
    await page.click(gear[0], gear[1]);
    await page.until(inBar((d) => !d.getElementById('props-pop').hidden && d.querySelector('#props-pop .ss-picks [data-picks-mode]')), 'the gear\'s box: the picks and their Simple / Advanced switch');
    assert.equal(await page.run(inBar((d) => d.querySelectorAll('#props-pop input[data-pick^="rule:"]').length)), 0, 'Simple: the links alone, no rule listed');
    assert.ok(await page.run(inBar((d) => d.querySelectorAll('#props-pop input[data-pick="isServedBy"]').length === 1)), 'the kinds of fact are listed');
    await page.until(`${hostWidth} > 300`, 'the frame grows to the gear\'s box');
    const adv = await page.run(at('#props-pop [data-picks-mode="advanced"]'));
    await page.click(adv[0], adv[1]);
    await page.until(inBar((d) => d.querySelector('#props-pop input[data-pick="rule:chain"]')), 'Advanced: the rules are listed');
    assert.ok(await page.run(`document.getElementById('world-bar').getBoundingClientRect().bottom <= innerHeight`), 'the long box is never taller than the window: it scrolls inside its frame');
    await page.run(inBar((d) => { d.querySelector('#props-pop input[data-pick="rule:chain"]').scrollIntoView({ block: 'center' }); return 1; }));
    assert.equal(await chainOn(), true);
    const before = (await app.api('GET', '/api/world')).links.filter((l) => l.property === 'isServedBy').length;
    assert.ok(before > 0, 'the chain concludes who serves whom');
    const chain = await page.run(at('#props-pop input[data-pick="rule:chain"]'));
    await page.click(chain[0], chain[1]);
    for (let i = 0; i < 60 && (await chainOn()); i++) await new Promise((r) => setTimeout(r, 250));
    assert.equal(await chainOn(), false, 'Property chain is off');
    assert.equal((await app.api('GET', '/api/world')).links.filter((l) => l.property === 'isServedBy').length, 0, 'and nobody is served by anybody');
    await page.until(inBar((d) => !d.querySelector('#props-pop input[data-pick="rule:chain"]').checked), 'the gear says so');
    await page.until(`window.garage.plan().customers.every((c) => !c.bay)`, 'the garage draws it: nobody waits by a bay');
    // Advanced is the person's own way of looking: it stays, here and on the street.
    assert.equal(await page.run(`localStorage.getItem('worlds.street.picks')`), 'advanced');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
