// The lists follow what is picked (owner, 2026-12-19: "The conclusions and stated facts are not following the currently selected thing."). On the Street
// stop, with Bremen Elementary picked (on the street, or on the graph beside it), What is stated, What follows and What is defined beside the graph listed
// every fact of the world and only boxed the school's lines, somewhere in a long list; the street's own What follows list did the same. While an individual
// is picked, each list is that individual's facts; let go, it is the whole world again.
//
// Run: node --test testing/app/lists-follow-the-pick.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43863;
const SCHOOL = 'BremenElementary';

test('on the Street stop the lists beside the graph and the street\'s own lists follow what is picked, and let go they are the whole world again', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  await app.api('POST', '/api/rules/domain/switch', { on: true });
  await app.api('POST', '/api/world/edit', { ops: [{ op: 'set', values: { BigSchoolMinSize: 1 } }] });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/?stop=street`, { timeoutMs: 40000 });
  const world = `document.getElementById('stop-world').contentDocument`, street = `document.getElementById('stop-editor').contentWindow`;
  // Every line the graph's lists SHOW (a line that is hidden or not laid out is not shown), by list, with what it names.
  const shown = () => page.run(`[...${world}.querySelectorAll('.follows ul.inferred > li[data-light]')].filter((li) => li.getClientRects().length > 0)
    .map((li) => { const k = li.dataset.light, [s, , ...o] = k.replace(/^(fact|who):/, '').split('|'); return { list: li.parentElement.id, k, names: k.startsWith('who:') ? [k.slice(4)] : [s, o.join('|')] }; })`);
  // The street's own list of what follows, as it is drawn.
  const streetList = () => page.run(`[...${street}.document.querySelectorAll('#facts-pop li.fact')].map((li) => li.dataset.fact)`);
  try {
    await page.size(1600, 900);
    await page.until(`${world}?.querySelector('#stated [data-who="${SCHOOL}"]') && ${world}.querySelectorAll('#inferences li[data-light]').length && ${world}.querySelectorAll('#defined li').length && ${street}.worldStreet && ${street}.street?.plan()?.people.length`, 'the street and the graph\'s three lists');
    const everything = await shown();
    const mine = everything.filter((l) => l.names.includes(SCHOOL));
    assert.ok(everything.length > mine.length, 'the world says more than what names the school');
    for (const list of ['stated', 'inferences', 'defined']) assert.ok(mine.some((l) => l.list === list), `the school is in ${list}`);
    const allFollows = (await page.run(`${street}.worldStreet.facts().follows`)).map((f) => f.key);

    // Picked on the street: the graph picks it too, and its lists are the school's facts alone, every one of them.
    await page.run(`${street}.worldStreet.pick('${SCHOOL}'); true`);
    await page.until(`${world}.querySelector('#graph [data-node="${SCHOOL}"].sel')`, 'the graph picks the school');
    await page.until(`(${world}.querySelectorAll('.follows ul.inferred > li[data-light]').length > 0)`, 'the lists');
    let now = await shown();
    assert.deepEqual(now.filter((l) => !l.names.includes(SCHOOL)).map((l) => l.k), [], 'the lists beside the graph show nothing that does not name the school');
    assert.deepEqual(now.map((l) => l.k).sort(), mine.map((l) => l.k).sort(), 'and every line that does');

    // The street's What follows: the school's conclusions alone.
    await page.run(`${street}.worldStreet.openFacts('follows'); true`);
    const schoolFollows = (await page.run(`${street}.worldStreet.facts().follows`)).filter((f) => f.subject === SCHOOL || f.object === SCHOOL).map((f) => f.key);
    assert.ok(schoolFollows.length && schoolFollows.length < allFollows.length, 'something follows about the school, and more about the world');
    assert.deepEqual((await streetList()).sort(), schoolFollows.sort(), 'the street\'s What follows is the school\'s conclusions');

    // Let go (picked again on the street): the whole world again, in both.
    await page.run(`${street}.worldStreet.pick('${SCHOOL}'); true`);
    await page.until(`!${world}.querySelector('#graph [data-node].sel')`, 'the graph lets go');
    now = await shown();
    assert.deepEqual(now.map((l) => l.k).sort(), everything.map((l) => l.k).sort(), 'the lists beside the graph are the whole world again');
    assert.deepEqual((await streetList()).sort(), [...allFollows].sort(), 'and so is the street\'s What follows');

    // Picked on the graph (Enter on its node, as a click there does): the same.
    await page.run(`(() => { const g = ${world}.querySelector('#graph [data-node="${SCHOOL}"]'); g.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return true; })()`);
    await page.until(`${world}.querySelector('#graph [data-node="${SCHOOL}"].sel')`, 'the school picked on the graph');
    await page.until(`${street}.worldStreet.picked() === '${SCHOOL}'`, 'and on the street');
    now = await shown();
    assert.deepEqual(now.map((l) => l.k).sort(), mine.map((l) => l.k).sort(), 'picked on the graph, the lists are the school\'s');
    assert.deepEqual((await streetList()).sort(), schoolFollows.sort(), 'and the street\'s What follows too');
  } finally { await page.close(); app.stop(); }
});
