// Two faults of layout in the Garage (app/public/garage/), met while filming (2027-01-01):
//  - in a world with no garage the counts (stated, concluded, defined), fixed at the page's top right, lay over the yellow note that says so;
//  - in a garage with no bay the shop's wall clock covered the start of the name on the roof sign.
// Run: node --test testing/app/garage-layout.test.mjs        (ports 45101-45103, 45105; SHOTS_DIR=<folder> keeps a picture of each)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, hubOf } from './world.mjs';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const shoot = (page, name, width) => (process.env.SHOTS_DIR ? page.shot(path.join(process.env.SHOTS_DIR, `${name}.png`), { width, height: 900 }) : null);

// What of the counts and the world's bar lies over the note, in a document (`doc`: an expression for it).
const over = (doc) => `(() => { const d = ${doc}, n = d.getElementById('note').getBoundingClientRect();
  return ['world-facts', 'world-bar'].filter((id) => { const r = d.getElementById(id).getBoundingClientRect(); return r.left < n.right && r.right > n.left && r.top < n.bottom && r.bottom > n.top; }); })()`;
const ready = (doc) => `${doc}?.querySelector('#note:not([hidden])') && ${doc}.getElementById('world-facts')?.querySelector('.fact-count') && ${doc}.getElementById('world-bar')?.getBoundingClientRect().width > 0`;

test('a world with no garage: nothing lies over the note that says so, on the page and in its stop, at 700, 940 and 1400 px', { timeout: 400000 }, async () => {
  const app = await startApp({ port: 45101, engine: 'typescript', env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  const page = await openPage('http://127.0.0.1:45101/project.json', { timeoutMs: 60000 });
  try {
    await change(app, { op: 'view', id: 'Garage', on: true });
    for (const [address, doc, name] of [['/garage/', 'document', 'page'], ['/?stop=Garage&', `document.getElementById('stop-editor')?.contentDocument`, 'stop']]) {
      for (const width of [700, 940, 1400]) {
        await page.size(width, 900);
        await page.goto(`http://127.0.0.1:45101${address}${address.endsWith('&') ? '' : '?'}backend=typescript`);
        await page.until(ready(doc), `${name} at ${width}: the note, the counts and the world's bar`);
        await wait(1500);
        await shoot(page, `garage-none-${name}-${width}`, width);
        assert.deepEqual(await page.run(over(doc)), [], `${name} at ${width}: nothing lies over the note`);
        // (nor does the board in the picture, which says the same, lie over the parking sign)
        assert.equal(await page.run(`(() => { const d = ${doc}, a = d.querySelector('.no-garage rect:nth-of-type(2)').getBoundingClientRect(), b = d.querySelector('.lot-p').parentNode.getBoundingClientRect();
          return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top; })()`), false, `${name} at ${width}: the parking sign is clear of the board`);
      }
    }
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});

[['a short name', 'Al\'s', 45102], ['a long name', 'Bartholomew and Daughters Motor Works', 45103], ['a name of ordinary length', 'Rosa\'s Garage', 45105]].forEach(([what, label, port]) => {
  test(`a garage with no bay and ${what}: the wall clock and the name on the roof never overlap`, { timeout: 300000 }, async () => {
    const app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hubOf('from-scratch') } });
    const page = await openPage(`http://127.0.0.1:${port}/project.json`, { timeoutMs: 60000 });
    try {
      await change(app, { op: 'view', id: 'Garage', on: true });
      await change(app, { op: 'bring', terms: ['Garage'] });
      await change(app, { op: 'join', label }, { op: 'state', subjectNamed: label, property: 'isA', object: 'Garage' });
      for (const width of [700, 940, 1400]) {
        await page.size(width, 900);
        await page.goto(`http://127.0.0.1:${port}/garage/?backend=typescript`);
        await page.until(`window.garage?.plan() && document.querySelector('#wall-clock .wall-clock-digits')?.textContent && document.querySelector('.roof-sign')`, `the garage at ${width}`);
        await wait(800);
        await shoot(page, `garage-name-${port}-${width}`, width);
        const at = await page.run(`(() => { const box = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return { left: r.left, top: r.top, right: r.right, bottom: r.bottom }; };
          return { clock: box('#wall-clock'), sign: box('.roof-sign'), words: box('.roof-words'), picture: box('#garage'), bays: window.garage.plan().bays.length }; })()`);
        assert.equal(at.bays, 0, 'the garage has no bay');
        const apart = (a, b) => a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;
        assert.ok(apart(at.clock, at.words), `the clock is clear of the name at ${width}: ${JSON.stringify(at)}`);
        assert.ok(apart(at.clock, at.sign), `and of its sign at ${width}: ${JSON.stringify(at)}`);
        assert.ok(at.words.left >= at.sign.left - 1 && at.words.right <= at.sign.right + 1, `the name is inside its sign at ${width}: ${JSON.stringify(at)}`);
        assert.ok(at.clock.top >= at.picture.top - 1, `the clock is whole in the picture at ${width}: ${JSON.stringify(at)}`);
      }
      assert.deepEqual(await page.errors(), []);
    } finally { await page.close(); app.stop(); }
  });
});
