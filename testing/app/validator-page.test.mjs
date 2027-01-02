// The HermiT validator as a view of a world, in a real browser (notes/the-validator.md): the world from one thing's point of view, walked from thing to thing.
//   - the + of the row of views offers it for any world; installed, it is a view like the others, with the whole width (no graph beside it: it walks that graph);
//   - the header counts ("13 of 13 from Ella's point of view", so many on record, so many HermiT agrees) and every line wears the mark of who vouches for it;
//   - a door is walked through: the thing behind it becomes the middle, the way back is the trail, and the door it came through says so;
//   - a line's "why" is the explainer's own mark, opened as a window over the stop's page;
//   - it is an editor: a value typed where it stands and a stated fact taken back are each one change of the world, followed by the same check;
//   - a contradiction stated elsewhere is seen at the next look, in red, with what HermiT says of it;
//   - the engine is a control at its top: the point of view is worked out again on the engine picked;
//   - on a phone's width it is one column, with nothing off the side.
// Run: node --test testing/app/validator-page.test.mjs        (ports 44306, 44307)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT, startApp, committedHub, tempDir, shotsDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { worldOf, holds, valueOf, worldSays } from './world.mjs';

function linden(prefix) {
  const hubPath = path.join(tempDir(prefix), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/linden-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const hermitMissing = (() => {
  try {
    const out = execFileSync('python3', ['-c', 'import sys, json; sys.path.insert(0, sys.argv[1]); import owl_reasoner; print(json.dumps(owl_reasoner.available()))', path.join(PROJECT, 'app/platform/orchestration')], { encoding: 'utf8' });
    const [ok, why] = JSON.parse(out);
    return ok ? false : why;
  } catch (e) { return e.message; }
})();
const skip = hermitMissing ? `HermiT is not here: ${hermitMissing}` : false;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SHOTS = shotsDir('validator-page');

test('the validator as a view: the count, the marks, the walk and its trail, the why, an edit followed by its check, a contradiction, the engine', { skip, timeout: 10 * 60 * 1000 }, async () => {
  const PORT = 44306;
  const app = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: linden('validator-page-') } });
  // the + of the row of views offers it, with what it is; a click there is this change
  // (it is the second tab of every built-in world, since 2026-12-28: taken away here, to see what the + says of it)
  assert.equal((await app.api('GET', '/api/views')).views[1].id, 'Validator', 'the validator is the second tab of the Linden Family');
  await app.api('POST', '/api/world/edit', { ops: [{ op: 'view', id: 'Validator', on: false }] });
  const offered = (await app.api('GET', '/api/views')).available.find((v) => v.id === 'Validator');
  assert.ok(offered, 'the + of the row of views offers the validator');
  assert.deepEqual([offered.label, offered.graphBeside, offered.reads, offered.writes], ['HermiT validator', false, ['facts'], ['facts']]);
  await app.api('POST', '/api/world/edit', { ops: [{ op: 'view', id: 'Validator', on: true }] });
  const page = await openPage('about:blank', { timeoutMs: 60000 });
  // The page wires its explainer's marks once the server has said which explainer is the world's (stamp.json), and a world whose explainer is not made yet has it
  // made then, in some seconds. This test read the mark at once: red wherever that explainer was not kept from an earlier run, and red again there each time, as the
  // app was stopped before the making was done (2026-12-28). The first answer comes 4 s late here, on any machine.
  await page.inEveryPage(`(() => { const real = window.fetch;
    window.fetch = async (what, ...rest) => { if (/stamp\\.json$/.test(new URL(what?.url ?? what, location.href).pathname) && !window.__stampLate) { window.__stampLate = true; await new Promise((ok) => setTimeout(ok, 4000)); } return real.call(window, what, ...rest); }; })()`);
  await page.goto(`http://127.0.0.1:${PORT}/?stop=Validator&thing=Ella`);
  const V = `document.getElementById('stop-editor')?.contentWindow`;
  const D = `${V}.document`;
  // a point of the validator's frame, in the stop page's coordinates
  const at = (selector, dx = 0.5, dy = 0.5) => page.run(`(() => { const f = document.getElementById('stop-editor').getBoundingClientRect(), el = ${D}.querySelector(${JSON.stringify(selector)}); if (!el) return null; const r = el.getBoundingClientRect(); return { x: f.left + r.left + r.width * ${dx}, y: f.top + r.top + r.height * ${dy} }; })()`);
  const checked = (thing, what) => page.until(`${V}?.validator?.thing() === ${JSON.stringify(thing)} && ${V}.validator.checked()`, what ?? `${thing}'s point of view, checked`);
  const headline = () => page.run(`${D}.getElementById('headline').textContent`);
  const tally = () => page.run(`Object.fromEntries([...${D}.querySelectorAll('#tally li')].map((li) => [li.dataset.by, Number(li.querySelector('b').textContent)]))`);
  const markOf = (lineId) => page.run(`${D}.querySelector('[data-line=${JSON.stringify(lineId)}] .mark')?.dataset.by ?? null`);
  try {
    await page.size(1920, 1080);
    await checked('Ella');
    assert.ok(await page.run(`document.body.hasAttribute('data-alone') && !document.getElementById('stop-world').src`), 'the validator has the whole width: no graph stands beside it');
    // the header counts, and names who vouches for how many
    assert.equal(await headline(), '13 of 13 lines about Ella are vouched for');
    assert.deepEqual(await tally(), { stated: 7, hermit: 6 }, 'a count of none is no chip');
    assert.equal(await page.run(`${D}.getElementById('verdict').dataset.state`), 'good');
    assert.match(await page.run(`${D}.getElementById('says').textContent`), /HermiT, a reasoner from outside this project.*reaches each of the 6 conclusions about Ella that OWL 2 DL can state/);
    // every line wears its mark: stated solid, concluded dashed, as everywhere
    assert.equal(await markOf('link:Ella|isParentOf|Hugo'), 'stated');
    assert.equal(await markOf('link:Ella|isChildOf|Carla'), 'hermit');
    assert.equal(await markOf('is:Ella|Person'), 'hermit');
    assert.equal(await markOf('value:Ella|bornIn'), 'stated');
    assert.ok(await page.run(`${D}.querySelector('[data-line="link:Ella|isChildOf|Carla"]').classList.contains('concluded') && ${D}.querySelector('[data-line="link:Ella|isParentOf|Hugo"]').classList.contains('stated')`));
    // each thing she is linked to is one door, with the lines between the two both ways round; the kinds of link are the group's words, said from her side
    assert.deepEqual(await page.run(`[...${D}.querySelectorAll('.door')].map((d) => d.dataset.door).sort()`), ['Carla', 'Desmond', 'Finn', 'Flat4B', 'Hugo', 'Iris']);
    assert.deepEqual(await page.run(`[...${D}.querySelectorAll('.door[data-door="Carla"] .door-line')].map((l) => l.dataset.line)`), ['link:Ella|isChildOf|Carla', 'link:Carla|isParentOf|Ella']);
    assert.equal(await page.run(`${D}.querySelector('.door[data-door="Carla"]').closest('.group').querySelector('h3').textContent`), 'Ella is child of·is parent of Ella');
    assert.equal(await page.run(`${D}.querySelectorAll('#threads .thread').length > 0`), true, 'the middle is joined to its doors');
    // a blank is a place to fill
    assert.ok(await page.run(`!!${D}.querySelector('button.blank[data-blank="isVisiting"]')`), 'what is not known of her is a place to fill');
    await page.shot(path.join(SHOTS, 'ella.png'), { width: 1920, height: 1080 });

    // the why of a concluded line: the explainer's own mark, opened as a window over the stop's page
    const mark = '.door[data-door="Carla"] [data-line="link:Ella|isChildOf|Carla"] .why-icon .dag-cell-fx-glyph';
    await page.until(`!!${D}.querySelector(${JSON.stringify(mark)})`, 'the concluded line\'s mark, wired once the world\'s explainer is known');
    const i = await at(mark);
    assert.ok(i, 'the concluded line has the explainer\'s mark');
    await page.hover(i.x, i.y);
    await page.until(`!!document.querySelector('.dag-hovercard-shell .dag-hovercard')`, 'the explainer\'s card, on the stop page');
    assert.match(await page.run(`document.querySelector('.dag-hovercard').textContent`), /IsChildOf/i);
    const x = await page.run(`(() => { const r = document.querySelector('.dag-hovercard-x')?.getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; })()`);
    if (x) await page.click(x.x, x.y); else await page.hover(10, 500);
    await page.until(`!document.querySelector('.dag-hovercard')`, 'the card, shut');

    // through a door: Hugo becomes the middle, the way back is the trail, and Ella's door says he came from there
    const door = await at('.door[data-door="Hugo"] .door-name');
    await page.click(door.x, door.y);
    await checked('Hugo');
    assert.equal(await headline(), '7 of 7 lines about Hugo are vouched for');
    assert.deepEqual(await page.run(`${V}.validator.trail()`), ['Ella', 'Hugo']);
    assert.equal(await page.run(`${D}.getElementById('me-name').textContent`), 'Hugo');
    assert.ok(await page.run(`${D}.querySelector('.door[data-door="Ella"]').classList.contains('came')`), 'the door he came through says so');
    assert.equal(new URLSearchParams(await page.run(`${V}.location.search`)).get('thing'), 'Hugo', 'the address names the thing in the middle');
    await page.shot(path.join(SHOTS, 'hugo.png'), { width: 1920, height: 1080 });
    // and back along the trail
    const crumb = await at('#trail .crumb[data-walk="Ella"]');
    await page.click(crumb.x, crumb.y);
    await checked('Ella');
    assert.deepEqual(await page.run(`${V}.validator.trail()`), ['Ella']);

    // a blank is filled through the State a fact popup every page shares, opened with her and the kind already said; the new door's cross takes it back
    const blank = await at('button.blank[data-blank="isVisiting"]');
    await page.click(blank.x, blank.y);
    await page.until(`!!${D}.querySelector('.fact-pop [data-fp="whom"]')`, 'the State a fact popup, beside the blank');
    assert.equal(await page.run(`${D}.querySelector('.fact-pop .fp-who').textContent + ' ' + ${D}.querySelector('.fact-pop .fp-what').textContent`), 'Ella is visiting');
    await page.run(`(() => { const i = ${D}.querySelector('.fact-pop [data-fp="whom"]'); i.value = 'Maple Court'; i.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
    await worldSays(app, (t) => holds(t, 'Ella', 'isVisiting', 'MapleCourt'), 'Ella is visiting Maple Court');
    await page.until(`${V}.validator.checked() && ${D}.getElementById('headline').textContent === '14 of 14 lines about Ella are vouched for'`, 'fourteen lines, checked');
    assert.equal(await markOf('link:Ella|isVisiting|MapleCourt'), 'stated');
    const undo = await at('.door[data-door="MapleCourt"] [data-line="link:Ella|isVisiting|MapleCourt"] .x');
    await page.click(undo.x, undo.y);
    await worldSays(app, (t) => !holds(t, 'Ella', 'isVisiting', 'MapleCourt'), 'the visit taken back');
    await page.until(`${V}.validator.checked() && ${D}.getElementById('headline').textContent === '13 of 13 lines about Ella are vouched for'`, 'thirteen again');
    // a concluded line is put on record from where it stands: the ring where a stated line has its cross; then its cross takes it back
    const ring = await at('[data-line="link:Ella|isChildOf|Carla"] .ring');
    assert.ok(ring, 'a concluded line a reader may state has the ring');
    assert.ok(await page.run(`!${D}.querySelector('[data-line="link:Ella|isParentOf|Hugo"] .ring')`), 'a line on record has none');
    await page.click(ring.x, ring.y);
    await worldSays(app, (t) => t.links.some((l) => l.subject === 'Ella' && l.property === 'isChildOf' && l.object === 'Carla' && l.stated), 'Ella is child of Carla, on record');
    await page.until(`${V}.validator.checked() && ${D}.querySelector('[data-line="link:Ella|isChildOf|Carla"] .mark')?.dataset.by === 'stated'`, 'the line wears the mark of a line on record');
    assert.equal(await page.run(`${V}.validator.thing()`), 'Ella', 'the press stated the line: it did not walk through the door');
    assert.deepEqual(await tally(), { stated: 8, hermit: 5 });
    const back = await at('[data-line="link:Ella|isChildOf|Carla"] .x');
    await page.click(back.x, back.y);
    await page.until(`${V}.validator.checked() && ${D}.querySelector('[data-line="link:Ella|isChildOf|Carla"] .mark')?.dataset.by === 'hermit'`, 'concluded again, and HermiT agrees');
    // her pencil opens the card every visualizer shares (the name, the picture, a new kind of fact)
    const pencil = await at('#pencil');
    await page.click(pencil.x, pencil.y);
    await page.until(`!!${D}.querySelector('#card-pop:not([hidden]) iframe')?.contentWindow?.document.querySelector('.person[data-id="Ella"] [data-add-property]')`, 'Ella\'s card, with its + property');
    await page.run(`${V}.card.hide()`);

    // an edit: a value typed where it stands is one change of the world, and the check follows it
    const before = (await worldOf(app)).rowsAt;
    const box = await at('#me input[data-value="bornIn"]');
    await page.click(box.x, box.y);
    await page.run(`(() => { const b = ${D}.querySelector('#me input[data-value="bornIn"]'); b.value = '1991'; b.dispatchEvent(new Event('change', { bubbles: true })); return true; })()`);
    await worldSays(app, (t) => valueOf(t, 'Ella', 'bornIn') === 1991, 'Ella born in 1991');
    await page.until(`${V}.validator.checked() && ${V}.validator.answer().rowsAt > ${before}`, 'the same check, made again for the rows after the change');
    assert.equal(await headline(), '13 of 13 lines about Ella are vouched for');
    // a stated line's cross takes the fact back: one line fewer on record, and what followed from it is gone with it
    const cross = await at('[data-line="link:Ella|isSiblingOf|Finn"] .x');
    await page.click(cross.x, cross.y);
    await worldSays(app, (t) => !holds(t, 'Ella', 'isSiblingOf', 'Finn'), 'the sibling link taken back');
    await page.until(`${V}.validator.checked() && ${D}.getElementById('headline').textContent === '11 of 11 lines about Ella are vouched for'`, 'eleven lines, checked');
    assert.deepEqual(await tally(), { stated: 6, hermit: 5 });
    assert.ok(await page.run(`!${D}.querySelector('.door[data-door="Finn"]')`), 'nothing links her to Finn any more: his door is gone');

    // a contradiction stated somewhere else (another page, another person) is seen at the next look: red, with what HermiT says of it
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Desmond', property: 'isSpouseOf', object: 'Ella' }] });
    await page.until(`${V}.validator.checked() && !!${D}.querySelector('#me .part.clash')`, 'the contradiction, in the middle');
    assert.equal(await page.run(`${D}.querySelector('#me .part.clash .sentence').textContent`), 'Desmond is parent of and is spouse of Ella');
    assert.equal(await page.run(`${D}.querySelector('#me .part.clash .who').textContent`), 'HermiT finds it too: it reads this world as inconsistent.');
    assert.equal(await page.run(`${D}.getElementById('verdict').dataset.state`), 'clash');
    assert.ok(await page.run(`${D}.querySelector('.door[data-door="Desmond"]').classList.contains('clash')`), 'the door of the other one in it is red');
    assert.match(await page.run(`${D}.getElementById('says').textContent`), /Asked again without the axioms that only forbid \(Disjoint\), HermiT reaches each of the/);
    assert.equal((await tally()).contradiction, 1);
    assert.equal(await headline(), 'Ella is part of a contradiction', 'the headline is the contradiction, with no count beside the red seal');
    assert.equal(await page.run(`${D}.querySelector('#me .part.clash .axiom').textContent`), 'Disjoint: “is parent of” and “is spouse of” cannot both hold between the same two things.');
    assert.deepEqual(await tally(), { contradiction: 1, stated: 7, hermit: 6 }, 'the counts are the chips\'');
    await page.shot(path.join(SHOTS, 'contradiction.png'), { width: 1920, height: 1080 });

    // the engine is a control at the top: the point of view worked out again on Postgres, with its milliseconds
    const pg = await at('#engines [data-engine="postgres"]');
    await page.click(pg.x, pg.y);
    await page.until(`${V}.validator.checked() && ${V}.validator.answer().engine === 'postgres'`, 'the point of view, on Postgres');
    assert.equal(await page.run(`${D}.querySelector('#engines [aria-pressed="true"]').dataset.engine`), 'postgres');
    assert.match(await page.run(`${D}.querySelector('#engines [data-engine="postgres"]').textContent`), /Postgres \d+ ms/);
    assert.equal(await headline(), 'Ella is part of a contradiction');
    assert.match(await page.run(`${D}.querySelector('#says [data-about="timing"]').textContent`), /^Checked on Postgres\. HermiT answered in \d+ ms/, 'the page says which engine the check ran on');
    // the world's clock is at the validator's top (as a window, the header's clock is covered)
    assert.match(await page.run(`${D}.getElementById('clock').textContent`), /^\d+:\d\d:\d\d [AP]M, (stopped|running)$/);
    assert.deepEqual(page.errors(), [], 'the page threw nothing');
  } finally { await page.close(); await app.stop(); }
});

test('on a phone\'s width the validator is one column, and nothing is off the side', { skip, timeout: 5 * 60 * 1000 }, async () => {
  const PORT = 44307;
  const app = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: linden('validator-phone-') } });
  const page = await openPage(`http://127.0.0.1:${PORT}/validator/?thing=Ella`, { timeoutMs: 60000 });
  try {
    await page.size(390, 844);
    await page.until(`window.validator?.thing() === 'Ella' && window.validator.checked()`, 'Ella, checked');
    await sleep(400);
    const seen = await page.run(`(() => { const me = document.getElementById('me').getBoundingClientRect(), door = document.querySelector('.door').getBoundingClientRect();
      return { wide: document.documentElement.scrollWidth, window: innerWidth, meLeft: me.left, meRight: me.right, doorTop: door.top, meBottom: me.bottom, doorRight: door.right, threads: getComputedStyle(document.getElementById('threads')).display }; })()`);
    assert.ok(seen.wide <= seen.window + 1, `nothing is off the side: the page is ${seen.wide} wide in a window of ${seen.window}`);
    assert.ok(seen.meLeft >= 0 && seen.meRight <= seen.window && seen.doorRight <= seen.window, JSON.stringify(seen));
    assert.ok(seen.doorTop >= seen.meBottom - 1, 'the doors stand under the middle');
    assert.equal(seen.threads, 'none');
    assert.equal(await page.run(`document.getElementById('headline').textContent`), '13 of 13 lines about Ella are vouched for');
    await page.shot(path.join(SHOTS, 'phone.png'), { width: 390, height: 844 });
  } finally { await page.close(); await app.stop(); }
});

// (2027-01-01: at 1280 wide what was said stood in a column of a word or two beside the count, 626 pixels tall, and the thing itself was under the fold.)
test('on a laptop\'s width the count and what was said leave the thing itself on the first screen', { skip, timeout: 5 * 60 * 1000 }, async () => {
  const PORT = 44308;
  const app = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: linden('validator-laptop-') } });
  const page = await openPage(`http://127.0.0.1:${PORT}/validator/?thing=Ella`, { timeoutMs: 60000 });
  try {
    for (const width of [1200, 1280, 1440, 1680]) {
      await page.size(width, 800);
      await page.until(`window.validator?.thing() === 'Ella' && window.validator.checked()`, 'Ella, checked');
      await sleep(300);
      const seen = await page.run(`(() => { const v = document.getElementById('verdict').getBoundingClientRect(), me = document.getElementById('me').getBoundingClientRect(); return { verdict: v.height, me: me.top, wide: document.documentElement.scrollWidth }; })()`);
      assert.ok(seen.verdict < 320 && seen.me < 420 && seen.wide <= width + 1, `${width} wide: ${JSON.stringify(seen)}`);
    }
  } finally { await page.close(); await app.stop(); }
});

// What a person meets on the way: found by using it (2026-12-24), each a fault before.
test('going to somebody by a part of the name, a name nobody has, a class picked on the page around, and what is worked out as no', { skip, timeout: 5 * 60 * 1000 }, async () => {
  const PORT = 44306;
  const app = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: linden('validator-gestures-') } });
  // (a class picked on the page around: the header's Ask HermiT hands the validator whatever is picked there)
  const page = await openPage(`http://127.0.0.1:${PORT}/validator/?thing=Person`, { timeoutMs: 60000 });
  const go = async (text) => { await page.run(`(() => { const b = document.getElementById('go'); b.value = ${JSON.stringify(text)}; b.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return true; })()`); };
  try {
    await page.size(1920, 1080);
    // it opens on the thing the server opens on, and says why (it was an almost empty page with one line of error)
    await page.until(`window.validator?.thing() === 'Ada' && window.validator.checked()`, 'the walk begins at Ada');
    assert.equal(await page.run(`document.getElementById('message').textContent`), 'Person is a class of this world, and the validator shows the world from one of its things. Here is Aida; anybody else is along the foot.');
    assert.ok(!(await page.run(`document.getElementById('message').classList.contains('bad')`)), 'said as a note, not as a failure');
    assert.equal(new URLSearchParams(await page.run(`location.search`)).get('thing'), 'Ada', 'the address names the thing shown');
    // a name nobody has is said (nothing happened, and nothing was said)
    await go('xyz');
    await page.until(`document.getElementById('message').textContent === 'Nobody in this world is called xyz'`, 'nobody is called xyz');
    assert.equal(await page.run(`window.validator.thing()`), 'Ada');
    // a part of a name that only one has goes there (only the whole name did)
    await go('mapl');
    await page.until(`window.validator.thing() === 'MapleCourt' && window.validator.checked()`, 'Maple Court, by a part of its name');
    assert.equal(await page.run(`document.getElementById('message').textContent`), '');
    // (7 lines, one of them the engines' alone, since 2026-12-25; they were 8 and 2. The eighth said Maple Court is an Empty building, a building nobody
    // attends as far as the facts say. The Linden Family keeps no "attends", and since 247d3e5 a class defined over a kind of fact the world does not hold
    // is no part of the world on any page (core/state.mjs worldNow), so the validator has no such line to show or to check.)
    assert.equal(await page.run(`document.getElementById('headline').textContent`), '7 of 7 lines about Maple Court are vouched for');
    assert.deepEqual(await page.run(`Object.fromEntries([...document.querySelectorAll('#tally li')].map((li) => [li.dataset.by, li.textContent.trim()]))`), { stated: '●5 on record', hermit: '✓1 HermiT agrees', engines: '≡1 by the engines alone' });
    assert.equal(await page.run(`document.querySelector('[data-line="is:MapleCourt|EmptyBuilding"]')`), null, 'no line calls Maple Court an Empty building');
    assert.match(await page.run(`document.getElementById('says').textContent`), /reaches the one conclusion about Maple Court that OWL 2 DL can state/);
    // a yes or no worked out as no is folded, as on a card, and is still a line that is checked and counted
    assert.equal(await page.run(`document.querySelector('#me [data-fold="noes"] summary').textContent`), '1 more, worked out as no');
    assert.equal(await page.run(`document.querySelector('#me [data-fold="noes"] [data-line="value:MapleCourt|isOpenNow"] .mark').dataset.by`), 'engines');
    assert.ok(!(await page.run(`document.querySelector('#me [data-fold="noes"]').open`)));
    // a part of a name that several have goes nowhere, and says so
    await go('fl');
    await page.until(`document.getElementById('message').textContent === 'Nobody in this world is called fl'`, 'Flat 4B and Flat 7A both begin so');
    assert.equal(await page.run(`window.validator.thing()`), 'MapleCourt');
    // while a check is out, what is on record already wears its mark: that it was stated is the world's own answer
    await page.run(`(() => { window.__during = null; const seen = () => { if (document.body.dataset.checked === '0' && !window.__during) window.__during = { stated: document.querySelector('[data-line="is:MapleCourt|RetirementHome"] .mark').dataset.by, concluded: document.querySelector('[data-line="is:MapleCourt|Building"] .mark').dataset.by, chips: [...document.querySelectorAll('#tally li')].map((li) => li.textContent.trim()), slow: [document.querySelector('#says .slow')?.hidden, document.querySelector('#says .slow')?.textContent] }; }; new MutationObserver(seen).observe(document.body, { attributes: true, subtree: true, childList: true }); return true; })()`);
    await page.run(`document.getElementById('again').click()`);
    await page.until(`window.validator.checked() && !!window.__during`, 'checked again');
    assert.deepEqual(await page.run(`window.__during`), { stated: 'stated', concluded: 'pending', chips: ['●5 on record', '2 being checked'],
      // (what a check that is still out after three seconds is doing waits there, hidden: the first check of a world makes each engine's part, up to a quarter of a minute)
      slow: [true, 'The first check of a world after the app starts makes each engine’s part for that world. It can take a quarter of a minute, once.'] });
    assert.deepEqual(page.errors().filter((e) => !/Person is a class/.test(e)), [], 'the page threw nothing else');
  } finally { await page.close(); await app.stop(); }
});

// The competency questions of a world, on the thing they are about (Bremen Musician Town; found in the way of a story written to be filmed, 2026-12-24).
test('the questions asked of the world: above the fold, four answers each, and plain words where a question waits or the world has moved on', { skip, timeout: 5 * 60 * 1000 }, async () => {
  const PORT = 44307;
  const hubPath = path.join(tempDir('validator-questions-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/bremen-musician-town.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: hubPath } });
  const page = await openPage(`http://127.0.0.1:${PORT}/validator/?thing=Donny`, { timeoutMs: 60000 });
  const asked = (question) => page.run(`(() => { const li = [...document.querySelectorAll('.questions li')].find((x) => x.querySelector('.q').textContent.startsWith(${JSON.stringify(question)})); if (!li) return null;
    return { small: li.querySelector('.q small').textContent, moved: li.querySelector('.q small').classList.contains('moved'), boxes: [...li.querySelectorAll('.answers div')].map((d) => d.querySelector('dt').textContent + ': ' + d.querySelector('dd').textContent), said: [...li.querySelectorAll('.q-said')].map((p) => p.textContent) }; })()`);
  try {
    await page.size(1920, 1080);
    await page.until(`window.validator?.thing() === 'Donny' && window.validator.checked() && document.querySelectorAll('.questions .answers').length >= 3`, 'Donny, checked, his questions answered');
    // the questions stand right under the thing itself, on the screen without a scroll (they were under everything else)
    const where = await page.run(`(() => { const q = document.querySelector('[data-part="questions"]').getBoundingClientRect(), r = document.querySelector('[data-part="record"]').getBoundingClientRect(); return { top: q.top, record: r.top, window: innerHeight }; })()`);
    assert.ok(where.top < where.record && where.top < where.window - 200, JSON.stringify(where));
    // four answers side by side: this world, HermiT, a closed world as stated and after the rules (the last was only a hover title)
    assert.deepEqual((await asked('Is Donny a child of Martin?')).boxes, ['This world: holds', 'HermiT: holds', 'A closed world, as stated: absent', 'A closed world, after the rules: present']);
    // "not known" beside "does not hold" is the expected pair, and the page says why it is no disagreement
    const spouse = await asked('Is Martin Donny\'s spouse?');
    assert.deepEqual(spouse.boxes.slice(0, 2), ['This world: not known', 'HermiT: does not hold']);
    assert.deepEqual(spouse.said, ['This world never says no: a fact holds or is not known. HermiT says “does not hold” when stating the fact would contradict what is on record.']);
    // a question that waits for a kind of fact kept out of the ontology says so plainly (it read "Not asked: needs is grandparent of in the ontology: it is switched out")
    assert.deepEqual((await asked('Is Otto Donny\'s grandparent?')).said, ['Not asked here: “is grandparent of” is switched out of this world’s ontology.']);
    // a question the world has moved past: Clara is stated to be his parent, and what was expected is said as of when it was written
    const before = await asked('Is Clara Donny\'s parent?');
    assert.deepEqual([before.small, before.moved], ['expected: not known', false]);
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'state', subject: 'Clara', property: 'isParentOf', object: 'Donny' }] });
    await page.until(`window.validator.checked() && [...document.querySelectorAll('.questions li')].some((x) => /Is Clara Donny/.test(x.textContent) && /This world: ?holds|This worldholds/.test(x.textContent.replace(/\\s+/g, ' ')))`, 'the question, asked again of the world as it is now');
    const after = await asked('Is Clara Donny\'s parent?');
    assert.deepEqual([after.small, after.moved, after.boxes.slice(0, 2)], ['expected not known when it was written: this world answers otherwise now', true, ['This world: holds', 'HermiT: holds']]);
    assert.deepEqual(page.errors(), [], 'the page threw nothing');
  } finally { await page.close(); await app.stop(); }
});

// Owner, 2026-12-28: "Everybody needs to be a button instead of the sliding wheel at the bottom, so that we can always click it and switch to any node in the tree."
test('"Everybody in the world" is a button: it opens everybody under their classes, and a click on anybody goes there', { skip, timeout: 5 * 60 * 1000 }, async () => {
  const PORT = 44306;
  const app = await startApp({ port: PORT, engine: 'typescript', env: { RULEBOOK_PATH: linden('validator-everybody-') } });
  const page = await openPage(`http://127.0.0.1:${PORT}/validator/`, { timeoutMs: 60000 });
  try {
    await page.size(1920, 1080);
    await page.until(`window.validator?.thing() && window.validator.checked()`, 'the validator');
    const world = await app.api('GET', '/api/world');
    assert.equal(await page.run(`document.getElementById('everybody')?.tagName`), 'BUTTON', 'the words at the foot are a button');
    assert.equal(await page.run(`!!document.getElementById('everybody-tree')`), false, 'shut until pressed');
    await page.run(`document.getElementById('everybody').click()`);
    await page.until(`!!document.getElementById('everybody-tree')`, 'the tree opens');
    const names = await page.run(`[...document.querySelectorAll('#everybody-tree .tree-one')].map((b) => b.dataset.walk)`);
    assert.deepEqual([...names].sort(), world.individuals.map((i) => i.id).sort(), 'everybody in the world is in it, once');
    assert.ok((await page.run(`document.querySelectorAll('#everybody-tree .tree-class').length`)) > 0, 'under their classes');
    const other = names.find((id) => id !== (world.individuals[0].id === 'MapleCourt' ? '' : '') && id !== 'Ada');
    await page.run(`document.querySelector('#everybody-tree .tree-one[data-walk=${JSON.stringify(other)}]').click()`);
    await page.until(`window.validator.thing() === ${JSON.stringify(other)}`, `the walk goes to ${other}`);
    assert.equal(await page.run(`!!document.getElementById('everybody-tree')`), false, 'and the tree shuts');
  } finally { await page.close(); app.stop(); }
});
