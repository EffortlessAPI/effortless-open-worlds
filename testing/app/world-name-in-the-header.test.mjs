// The header says which world is open (owner, 2027-01-01, of a picture of the header: "You can't tell me which world we are editing here, can you? The editable
// name of the world needs to be visible from that header - prominantly - with the logo of the world in fact. The administration button can go under the more
// list."): the world's own picture and its name stand beside the product's name on every page that shows a world, and the name is changed in place. A rename
// is an edit of the world like any other (unsaved until Save, taken back by Undo), and the front's list of worlds says the same name as the world.
//
// Run: node --test testing/app/world-name-in-the-header.test.mjs          TEST_SHOTS=<folder> keeps the pictures
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, shotsDir, PROJECT } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { portraitSpec } from '../../app/lib/portraits.mjs';

const PORT = 45000;
const SHOTS = shotsDir('world-name-in-the-header');
const LABEL = `document.getElementById('world-label')`;
// What a person does: press the name, clear the box, type, and a key.
const press = (doc, key) => `${doc}.getElementById('world-label-edit').dispatchEvent(new (${doc}.defaultView.KeyboardEvent)('keydown', { key: '${key}', bubbles: true, cancelable: true }))`;
async function typeName(page, text, { doc = 'document' } = {}) {
  const at = await page.run(`(() => { const r = ${doc}.getElementById('world-label').getBoundingClientRect(), f = ${doc}.defaultView.frameElement?.getBoundingClientRect() ?? { x: 0, y: 0 }; return [f.x + r.x + r.width / 2, f.y + r.y + r.height / 2]; })()`);
  await page.click(at[0], at[1]);
  await page.until(`!${doc}.getElementById('world-label-edit').hidden && ${doc}.activeElement === ${doc}.getElementById('world-label-edit')`, 'the name, in a box to type in');
  await page.run(`${doc}.getElementById('world-label-edit').select()`);
  if (text) await page.type(text); else await page.run(`${doc}.getElementById('world-label-edit').value = ''`);
}
// Where the parts of the header's top row are, and which of them run into each other or off the page.
const topRow = `(() => {
  const box = (id) => { const el = document.getElementById(id); if (!el) return null; const r = el.getBoundingClientRect(); return r.width && r.height ? { id, l: r.left, r: r.right, t: r.top, b: r.bottom } : null; };
  const parts = ['brand', 'world-here', 'ask-hermit', 'undoredo', 'unsaved', 'more-menu'].map(box).filter(Boolean), over = [];
  for (const a of parts) { if (a.l < 0 || a.r > innerWidth) over.push(a.id + ' off the page'); for (const b of parts) if (a.id < b.id && a.l < b.r - 1 && b.l < a.r - 1 && a.t < b.b - 1 && b.t < a.b - 1) over.push(a.id + ' over ' + b.id); }
  const label = document.getElementById('world-label'), px = (el) => parseFloat(getComputedStyle(el).fontSize);
  return { ids: parts.map((p) => p.id), over, rows: parts.map((p) => (p.t + p.b) / 2).sort((a, b) => a - b).filter((y, i, ys) => i === 0 || y - ys[i - 1] > 8).length, tabs: document.getElementById('steps').getBoundingClientRect().height,
    wide: document.documentElement.scrollWidth - innerWidth, whole: label.scrollWidth <= label.clientWidth + 1, name: px(label), product: px(document.querySelector('.brand-name')) };
})()`;

test('the header shows the world\'s picture and its name, which is changed in place: an edit of the world, refused when blank, taken back by Undo', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/?stop=Street`, { timeoutMs: 60000 });
  const named = async () => (await app.api('GET', '/api/world')).world.Label;
  try {
    await page.size(1200, 900);
    const was = await named();
    await page.until(`${LABEL}?.textContent === ${JSON.stringify(was)}`, 'the name of the world');
    const image = await page.run(`(() => { const i = document.getElementById('world-picture'); return { src: i.src, drawn: i.complete && i.naturalWidth > 0 && i.getBoundingClientRect().width >= 24 }; })()`);
    assert.deepEqual([portraitSpec(image.src), image.drawn], [{ emoji: '🏘️' }, true], 'a world that states no picture wears its type\'s, as on Home');
    for (const [width, name] of [[1700, 'wide'], [1200, 'laptop'], [390, 'phone']]) {
      await page.size(width, 900); await new Promise((r) => setTimeout(r, 400));
      await page.shot(path.join(SHOTS, `${name}-${width}.png`), { width, height: 900 });
      const row = await page.run(topRow);
      assert.deepEqual(row.over, [], `${width} px: nothing in the top row is over anything else`);
      assert.ok(row.ids.includes('world-here') && row.whole, `${width} px: the world's name is there, whole (${JSON.stringify(row)})`);
      assert.ok(row.name >= row.product, `${width} px: at least as large as the product's name (${row.name} and ${row.product})`);
      assert.ok(row.wide <= 0, `${width} px: the page is no wider than the window`);
      assert.ok(row.tabs <= 52, `${width} px: the tabs are one row (${row.tabs} px high)`);
      if (width >= 1200) assert.equal(row.rows, 1, `${width} px: one row`);
    }
    await page.size(1200, 900);
    await page.until(`document.title.startsWith(${JSON.stringify(was)})`, 'the tab\'s title says the world\'s name');

    // Escape puts it back, and nothing is changed
    await typeName(page, 'Nothing of the kind');
    await page.shot(path.join(SHOTS, 'typing-1200.png'), { width: 1200, height: 900 });
    await page.run(press('document', 'Escape'));
    await page.until(`document.getElementById('world-label-edit').hidden && ${LABEL}.textContent === ${JSON.stringify(was)}`, 'the name as it was');
    assert.equal((await app.api('GET', '/api/world-admin/changes')).unsavedTotal, 0, 'nothing is unsaved');
    // a blank name is refused in words
    await typeName(page, '');
    await page.run(press('document', 'Enter'));
    await page.until(`document.getElementById('message').classList.contains('bad') && /A world needs a name/.test(document.getElementById('message').textContent)`, 'the refusal, in words');
    await page.run(press('document', 'Escape'));
    assert.deepEqual([await named(), await page.run(`${LABEL}.textContent`)], [was, was], 'the name is as it was');
    await assert.rejects(app.api('POST', '/api/world/edit', { ops: [{ op: 'rename', world: true, label: '  ' }] }), /A world needs a name/, 'the server refuses it, whoever asks');

    // Enter renames the world: its answer, the header, the title, and one unsaved change
    await typeName(page, 'Harbour Town');
    await page.run(press('document', 'Enter'));
    await page.until(`${LABEL}.textContent === 'Harbour Town' && document.title.startsWith('Harbour Town') && !document.getElementById('undo').disabled`, 'the new name');
    assert.equal(await named(), 'Harbour Town');
    assert.equal((await app.api('GET', '/api/world-admin/changes')).unsavedTotal, 1, 'one change, to save with the version');
    await page.size(390, 900); await new Promise((r) => setTimeout(r, 400));
    await page.shot(path.join(SHOTS, 'renamed-390.png'), { width: 390, height: 900 });
    const phone = await page.run(topRow);
    assert.deepEqual([phone.over, phone.rows, phone.whole], [[], 2, true], 'on a phone with something to save: the world, and under it the buttons in one row');
    await page.size(1200, 900);
    await page.reload();
    await page.until(`${LABEL}?.textContent === 'Harbour Town'`, 'after a reload');
    // leaving the box renames it too
    await typeName(page, 'Harbour Village');
    await page.run(`document.getElementById('world-label-edit').blur()`);
    await page.until(`${LABEL}.textContent === 'Harbour Village' && !document.getElementById('undo').disabled`, 'renamed by leaving the box');
    await new Promise((r) => setTimeout(r, 300));
    assert.equal(await named(), 'Harbour Village');
    // Undo takes a rename back, and the header follows; so it does a rename made elsewhere
    await page.run(`document.getElementById('undo').click()`);
    await page.until(`${LABEL}.textContent === 'Harbour Town'`, 'the name before, by Undo');
    assert.equal(await named(), 'Harbour Town');
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'rename', world: true, label: 'Named Elsewhere' }] });
    await page.until(`${LABEL}.textContent === 'Named Elsewhere' && document.title.startsWith('Named Elsewhere')`, 'a rename made elsewhere');
    // and a switch of version: version 1 has the name it was saved with
    await app.api('POST', '/api/world-admin/save', { name: 'Renamed' });
    await app.api('POST', '/api/versions/1/switch');
    await page.until(`${LABEL}.textContent === ${JSON.stringify(was)}`, 'version 1, by its name');
    // the other pages that show the world say it too
    for (const url of ['/versions.html', '/file.html?form=ontology']) {
      await page.goto(`http://127.0.0.1:${PORT}${url}`);
      await page.until(`${LABEL}?.textContent === ${JSON.stringify(was)} && document.title.startsWith(${JSON.stringify(was)})`, `${url}: the world's name, in the header and the title`);
    }
    assert.deepEqual(page.errors().filter((e) => !/A world needs a name/.test(e)), []);
  } finally { await page.close(); app.stop(); }
});

test('at the front a rename in the header is the world\'s name on Home and in its address; Administration is in More, for an admin', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1, env: { RUN_AS: '' } });
  const page = await openPage(`http://localhost:${PORT + 1}/worlds`, { timeoutMs: 60000 });
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  const inside = (js) => `(() => { const w = document.getElementById('world')?.contentWindow; if (!w || !w.document || !w.document.body) return null; const d = w.document; ${js} })()`;
  const DOC = `document.getElementById('world').contentWindow.document`;
  const home = () => page.run(`fetch('/api/home').then((r) => r.json())`);
  const says = (name) => page.until(inside(`return d.getElementById('world-label')?.textContent === ${JSON.stringify(name)}`), `the header: ${name}`);
  try {
    await page.size(1200, 900);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => b.textContent.includes('Town Admin'))`), 'the door');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => b.textContent.includes('Town Admin')).click(); return true`));
    await page.until(`document.querySelector('.world .house-card [data-open]')`, 'the worlds');
    assert.equal(await page.run(`document.getElementById('world-label')`), null, 'Home shows no world, and names none');
    const [world] = (await home()).worlds;
    await page.run(`location.href = ${JSON.stringify(`/worlds/${world.slug}/v1/Street`)}`);
    await says(world.label);          // (the name on Home, whatever the world it was started from is called)
    await page.until(`document.title.startsWith(${JSON.stringify(world.label)})`, 'the tab\'s title, on the page around the world');

    // Administration: no button in the top row, an entry of More
    assert.equal(await page.run(inside(`return !!d.querySelector('#more-menu #administration') && d.querySelectorAll('#administration').length === 1`)), true, 'it is in More');
    await page.run(inside(`d.querySelector('#more-menu > summary').click(); return true`));
    await page.until(inside(`const a = d.getElementById('administration'); return !a.hidden && a.textContent === 'Administration' && a.getBoundingClientRect().height > 0`), 'the entry, in the open menu');
    await new Promise((r) => setTimeout(r, 1500));
    await page.shot(path.join(SHOTS, 'more-1200.png'), { width: 1200, height: 900 });
    await page.run(inside(`d.querySelector('#more-menu > summary').click(); return true`));

    // Renamed in the header: on Home, in the address, after a reload
    await page.run(`localStorage.setItem('worlds.discuss.${world.slug}', '[]')`);          // (a conversation about it, kept in this browser by its name)
    await typeName(page, 'The Old Mill', { doc: DOC });
    await page.run(press(DOC, 'Enter'));
    await page.until(`location.pathname === '/worlds/the-old-mill/v1/Street' && document.title.startsWith('The Old Mill')`, 'the address and the title say the new name');
    assert.deepEqual((await home()).worlds.find((t) => t.id === world.id).label, 'The Old Mill', 'Home says it');
    await page.until(`localStorage.getItem('worlds.discuss.the-old-mill') === '[]' && localStorage.getItem('worlds.discuss.${world.slug}') === null`, 'the conversation goes with it');
    await page.reload();
    await says('The Old Mill');
    // Undo brings both level again
    await page.until(inside(`return !d.getElementById('undo').disabled`), 'something to take back');
    await page.run(inside(`d.getElementById('undo').click(); return true`));
    await page.until(`location.pathname === ${JSON.stringify(`/worlds/${world.slug}/v1/Street`)}`, 'the address of before');
    assert.equal((await home()).worlds.find((t) => t.id === world.id).label, world.label);
    // and a rename of the world in the front's own list is the open world's name too
    await page.run(`fetch('/api/worlds/${world.id}/rename', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ label: 'Renamed At Home' }) }).then((r) => r.json())`);
    await says('Renamed At Home');
    assert.equal((await home()).worlds.find((t) => t.id === world.id).label, 'Renamed At Home', 'and stays so');
    // a world that is opened later has the name it was given meanwhile, with nothing unsaved for it
    const made = await page.run(`fetch('/api/worlds', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ from: 'world:rosas-garage', label: 'Corner Garage' }) }).then((r) => r.json())`);
    assert.ok(made.world);
    await page.run(`location.href = '/worlds/corner-garage/v1'`);
    await says('Corner Garage');
    assert.equal(await page.run(`fetch('/api/world-admin/changes').then((r) => r.json()).then((c) => c.unsavedTotal)`), 0, 'opened by its name, not changed');
    assert.deepEqual(portraitSpec(await page.run(inside(`return d.getElementById('world-picture').src`))), { emoji: '🔧' }, 'its own picture');
    // a long name is whole on a laptop
    await typeName(page, 'The Open Crust, the whole menu', { doc: DOC });
    await page.run(press(DOC, 'Enter'));
    await says('The Open Crust, the whole menu');
    await page.shot(path.join(SHOTS, 'long-1200.png'), { width: 1200, height: 900 });
    assert.equal(await page.run(inside(`const l = d.getElementById('world-label'); return l.scrollWidth <= l.clientWidth + 1`)), true, 'a long name is not cut off at 1200 px');

    // somebody who is no admin has no such entry
    await page.run(`fetch('/api/auth/logout', { method: 'POST' })`);
    await page.goto(`http://localhost:${PORT + 1}/worlds`);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => b.textContent.includes('Donny'))`), 'the door again');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => b.textContent.includes('Donny')).click(); return true`));
    await page.until(`document.querySelector('.world .house-card [data-open]')`, 'his worlds');
    await page.run(`location.href = ${JSON.stringify('/worlds/')} + 'my-first-world/v1/Street'`);
    await page.until(inside(`return d.getElementById('world-label')?.textContent`), 'his world');
    assert.equal(await page.run(inside(`return d.getElementById('administration').getClientRects().length === 0 && d.getElementById('administration').hidden`)), true, 'no entry for a member');
  } finally { await page.close(); app.stop(); }
});

// A person's world in a copy of the site (testing/app/front.test.mjs says what a copy is here): the front learns the name when it asks the copy what was saved.
test('a world in a copy of its own is one name too: renamed in the copy, on Home; renamed on Home, in the copy', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2, env: { WORLD_COPY_START: path.join(PROJECT, 'testing/app/copy-as-process/start-copy.mjs'), WORLD_COPY_STOP: path.join(PROJECT, 'testing/app/copy-as-process/stop-copy.mjs') } });
  const visitor = (origin) => {
    let cookie = null;
    return async (method, url, body) => {
      const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
      if (r.headers.get('set-cookie')) cookie = r.headers.get('set-cookie').split(';')[0];
      const json = await r.json().catch(() => null);
      if (!r.ok) throw new Error(`${method} ${url}: ${r.status} ${json?.error ?? ''}`);
      return json;
    };
  };
  const wendy = visitor(`http://localhost:${PORT + 2}`);
  let id = null;
  try {
    await wendy('POST', '/api/join', { email: 'wendy@example.org' });
    await wendy('POST', '/api/auth/simulated/sign-in', { email: 'wendy@example.org' });
    const [world] = (await wendy('GET', '/api/home')).worlds;
    const opened = await wendy('POST', '/api/houses/open', { facts: world.houses[0].key });
    id = opened.copy;
    const copy = visitor(new URL(opened.url).origin), named = async () => (await copy('GET', '/api/frame?form=ontology')).world.label;
    const at = new URL(opened.url);
    await copy('GET', at.pathname + at.search);
    assert.equal(await named(), world.label, 'opened by the name it has at home');
    await copy('POST', '/api/world/edit', { ops: [{ op: 'rename', world: true, label: 'The Old Mill' }] });
    assert.deepEqual((await wendy('POST', `/api/copies/${id}/pull`)).at, { world: 'the-old-mill', number: 1 }, 'the front says its new address');
    assert.equal((await wendy('GET', '/api/home')).worlds[0].label, 'The Old Mill');
    await wendy('POST', `/api/worlds/${world.id}/rename`, { label: 'Renamed At Home' });
    assert.equal(await named(), 'Renamed At Home');
    await wendy('POST', `/api/copies/${id}/pull`);
    assert.equal((await wendy('GET', '/api/home')).worlds[0].label, 'Renamed At Home', 'and stays so');
  } finally { if (id) await wendy('POST', `/api/copies/${id}/close`).catch(() => {}); app.stop(); }
});
