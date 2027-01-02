// Owner, 2027-01-01, of the Fair drawn 565 px wide in the middle of a pane of 1,190: "the bar at the bottom of that visualizer (and all of them that have the docs like
// that underneath) need to be able to resize (and remember that size) so that it can fill the whole screen - and not be wasting 2" of border on either side to make it work."
//
// What stands under a view's picture is a list docked at the foot of the page with a bar on it (street/scene/room.js): the bar is dragged, a press folds the list away
// and brings it back, and its height is kept in this browser. The picture has the rest of the page, as large as its shape allows, and is never cut off.
// Run: node --test testing/app/picture-fills-its-pane.test.mjs        (ports 45020-45029; SHOTS_DIR=<folder> keeps a picture of each)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, hubOf } from './world.mjs';

const VIEWS = [['Fair', 'fair', 'family-fair'], ['Railway', 'railway', 'valley-line'], ['Garage', 'garage', 'rosas-garage'], ['Kitchen', 'kitchen', 'corner-kitchen'], ['Street', 'street', 'bremen-musician-town'],
  ['FamilyTree', 'family-tree', 'linden-family'], ['FamilyMap', 'family-map', 'linden-family'], ['TownHall', 'town-hall', 'town-hall']];
const PANES = [[1200, 1300], [1800, 980]];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const shoot = (page, name, width, height) => (process.env.SHOTS_DIR ? page.shot(path.join(process.env.SHOTS_DIR, `${name}.png`), { width, height }) : null);

// What is where in the page (`doc`: an expression for its document): the picture's box, the shape it is drawn to, the list with its bar, and where the picture's place begins and ends
// (`foot`: the bar, or the line of words the family views keep between the picture and it).
const where = (doc) => `(() => { const d = ${doc}, s = d.querySelector('main .scene > svg'), m = s?.getScreenCTM(), vb = s?.getAttribute('viewBox')?.split(' ').map(Number), u = d.getElementById('under'), l = d.getElementById('under-list');
  if (!m || !vb || !u) return null;
  const r = (e) => { const b = e.getBoundingClientRect(); return { left: b.left, top: b.top, right: b.right, bottom: b.bottom, width: b.width, height: b.height }; };
  const e = r(s), w = m.a * vb[2], h = m.d * vb[3];
  return { box: { left: (e.left + e.right - w) / 2, right: (e.left + e.right + w) / 2, top: (e.top + e.bottom - h) / 2, bottom: (e.top + e.bottom + h) / 2, width: w, height: h }, shape: h / w, top: r(s.parentElement).top, foot: r(u).top - Math.max(0, r(d.querySelector('main')).bottom - r(s.parentElement).bottom), list: r(u), inner: l.clientHeight, whole: l.scrollHeight,
    bar: r(d.getElementById('under-bar')), kept: d.defaultView.localStorage.getItem('worlds.under'), pane: [d.documentElement.clientWidth, d.defaultView.innerHeight] }; })()`;
const FRAMED = `document.getElementById('pane').contentDocument`;
const settled = async (page, doc = FRAMED) => {
  let last = '';
  for (let i = 0; i < 60; i++) { await wait(250); const now = JSON.stringify(await page.run(where(doc)).catch(() => null)); if (now === last && now !== 'null') return JSON.parse(now); last = now; }
  throw new Error(`The picture never came to rest: ${last}`);
};
function fills(at, what, foot = at.pane[1]) {
  const { box, list } = at, say = `${what}: ${JSON.stringify(at)}`, near = (a, b) => Math.abs(a - b) <= 4, wide = at.pane[0], tall = at.foot - at.top;
  assert.ok((near(box.left, 0) && near(box.right, wide)) || (near(box.top, at.top) && near(box.bottom, at.foot)), `the picture touches both sides, or its top and the bar; ${say}`);
  const w = Math.min(wide, tall / at.shape);
  assert.ok(box.width * box.height >= 0.85 * w * w * at.shape, `and is as large as its shape allows; ${say}`);
  assert.ok(box.left >= -1 && box.right <= wide + 1 && box.top >= -1 && box.bottom <= at.foot + 1, `nothing of it is cut off or under the list; ${say}`);
  assert.ok(near(list.bottom, foot) && list.height <= foot - 100 && list.height >= 20, `the list ends at the foot of what can be seen, and is no taller than the page; ${say}`);
}
// A page of the app holding one frame of a given size: a stop's pane, to the pixel.
async function paneOf(page, port, dir, [width, height]) {
  await page.until(`location.href.startsWith('http') && document.readyState === 'complete'`, 'a page to hold the pane');
  await page.size(width, height);
  await page.run(`(() => { document.documentElement.innerHTML = '<body style="margin:0;overflow:hidden"><iframe id="pane" style="border:0;display:block;width:${width}px;height:${height}px"></iframe></body>'; document.getElementById('pane').src = '/${dir}/?backend=typescript'; return true; })()`);
  await page.until(`${FRAMED}?.querySelector('main .scene > svg')?.getAttribute('viewBox') && ${FRAMED}.getElementById('under-title')?.textContent && ${FRAMED}.querySelector('.world-notes')`, `${dir}, drawn, with its list`);
  return settled(page);
}

VIEWS.forEach(([id, dir, world], i) => test(`${id}: the picture fills its pane, the list under it is sized by its bar and keeps its size`, { timeout: 400000 }, async () => {
  const port = 45020 + i, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hubOf(world) } });
  const page = await openPage(`http://127.0.0.1:${port}/project.json`, { timeoutMs: 60000 });
  try {
    await change(app, { op: 'view', id, on: true, at: 1 });
    for (const pane of PANES) {
      const [width, height] = pane, name = `${id} at ${width} x ${height}`;
      const first = await paneOf(page, port, dir, pane);
      await shoot(page, `${dir}-${width}x${height}`, width, height);
      fills(first, name);
      // dragged up: the list is taller and the picture smaller
      await page.drag(200, first.bar.top + 10, 200, height * 0.25);
      const up = await settled(page);
      assert.ok(Math.abs(up.bar.top + 10 - height * 0.25) < 6, `${name}: the bar is where it was let go (${up.bar.top})`);
      assert.ok(up.list.height > first.list.height && up.box.height < first.box.height - 20, `${name}: a taller list, a smaller picture (${first.box.height} to ${up.box.height})`);
      fills(up, `${name}, the bar dragged up`);
      await shoot(page, `${dir}-${width}x${height}-dragged`, width, height);
      assert.ok(up.inner < up.list.height && (up.whole <= up.inner + 1 || await page.run(`getComputedStyle(${FRAMED}.getElementById('under-list')).overflowY`) === 'auto'), `${name}: the list scrolls inside its own height`);
      // the page loaded again: the height is the one it was given
      const again = await paneOf(page, port, dir, pane);
      assert.ok(Math.abs(again.list.height - up.list.height) <= 1, `${name}: the list keeps its height (${again.list.height} of ${up.list.height})`);
      // a press on the bar folds the list away, and the picture has its room
      await page.click(200, again.bar.top + 10);
      const shut = await settled(page);
      assert.ok(shut.list.height <= 26 && shut.box.height > again.box.height + 20, `${name}: folded away, the picture is larger (${again.box.height} to ${shut.box.height})`);
      fills(shut, `${name}, the list folded away`);
      assert.ok(await page.run(`${FRAMED}.getElementById('under-title').textContent.length > 5`), 'the strip has its title');
      await shoot(page, `${dir}-${width}x${height}-folded`, width, height);
      await page.click(200, shut.bar.top + 10);
      assert.ok(Math.abs((await settled(page)).list.height - up.list.height) <= 1, `${name}: pressed again, it is back at its height`);
      // dragged past the top, the page keeps room for the picture
      await page.drag(200, up.bar.top + 10, 200, 2);
      fills(await settled(page), `${name}, the bar dragged to the top`);
      await page.run(`localStorage.removeItem('worlds.under')`);
    }
    // a pane that changes its size
    await page.run(`document.getElementById('pane').style.width = '900px'`);
    fills(await settled(page), `${id}, its pane made narrower`);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
}));

test('in a stop the bar is in sight before the page is scrolled, and the picture of a fair of one ride fills the pane', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 45028, engine: 'typescript', env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  const page = await openPage('http://127.0.0.1:45028/project.json', { timeoutMs: 60000 });
  try {
    await change(app, { op: 'view', id: 'Fair', on: true, at: 1 });
    await change(app, { op: 'bring', terms: ['FerrisWheel'] });
    await change(app, { op: 'join', label: 'The wheel' }, { op: 'state', subjectNamed: 'The wheel', property: 'isA', object: 'FerrisWheel' });
    await page.size(1900, 1400);
    await page.goto('http://127.0.0.1:45028/?stop=Fair&backend=typescript');
    const doc = `document.getElementById('stop-editor').contentDocument`;
    await page.until(`${doc}?.querySelector('.ride') && ${doc}.getElementById('under-title')?.textContent`, 'the Fair in its stop, with its wheel');
    const at = await settled(page, doc), frame = await page.run(`document.getElementById('stop-editor').getBoundingClientRect().top`);
    await shoot(page, 'stop-fair-one-ride', 1900, 1400);
    fills(at, 'the Fair in a stop', 1400 - frame);
    assert.ok(at.box.width > at.pane[0] * 0.9, `a fair of one ride is as wide as its pane (${at.box.width} of ${at.pane[0]})`);
    // the stop scrolled until its header is gone: the bar goes with the foot of what can be seen
    await page.run(`window.scrollTo(0, 400)`);
    const down = await settled(page, doc), top = await page.run(`document.getElementById('stop-editor').getBoundingClientRect().top`);
    fills(down, 'the stop scrolled', Math.min(down.pane[1], 1400 - top));
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

test('a page with no picture scrolls behind the same list, its end never under it; a view with nothing to list has no bar', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 45029, engine: 'typescript', env: { RULEBOOK_PATH: hubOf('corner-kitchen') } });
  const page = await openPage('http://127.0.0.1:45029/project.json', { timeoutMs: 60000 });
  try {
    await change(app, { op: 'view', id: 'Manager', on: true, at: 1 });
    await page.size(1200, 900);
    await page.goto('http://127.0.0.1:45029/manager/?backend=typescript');
    await page.until(`document.querySelector('#tickets tr') && document.getElementById('under-title')?.textContent`, 'the manager\'s desk, with its list');
    await page.run(`(() => { const b = document.getElementById('under-bar'); b.focus(); for (let i = 0; i < 6; i++) b.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true })); return true; })()`);
    const tall = await page.run(`document.getElementById('under').getBoundingClientRect().height`);
    assert.ok(tall > 120, `the arrow keys make the list taller too (${tall})`);
    const end = await page.run(`(() => { window.scrollTo(0, document.documentElement.scrollHeight); return [document.querySelector('main').getBoundingClientRect().bottom, document.getElementById('under').getBoundingClientRect().top]; })()`);
    assert.ok(end[0] <= end[1] + 1, `scrolled to its end, the page stands over the bar (${end})`);
    await page.goto('http://127.0.0.1:45029/handbook/?backend=typescript');
    await page.until(`document.getElementById('book').children.length`, 'the handbook');
    await wait(1000);
    assert.equal(await page.run(`document.getElementById('under').getBoundingClientRect().height`), 0, 'nothing to list, no bar');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
