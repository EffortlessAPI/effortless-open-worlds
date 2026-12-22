// A note about the rulebook's files is said once on a stop (owner, 2026-12-19, on the LinkML stop: "Why do there need to be 2?"). A page
// inside a stop draws its header's tray (`?frame=editor`), and both it and the stop's own header said "The concept rulebook file ... changed
// on disk" with its button, one under the other. The stop's page says it; the page inside it leaves it to the stop, as it already did its news.
//
// Run: node --test testing/app/file-note-said-once.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, worldHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43878;

test('the concept file changed on disk is said once on the LinkML stop, by the stop', { timeout: 5 * 60 * 1000 }, async () => {
  const dir = tempDir('worlds-file-note-');
  const hub = path.join(dir, 'effortless-rulebook.json');
  fs.copyFileSync(worldHub(), hub);
  fs.writeFileSync(path.join(dir, 'effortless-open-worlds-concepts.json'), '{"not": "this"}');
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hub } });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/?stop=linkml`);
  try {
    await page.size(1400, 900);
    assert.equal((await app.api('GET', '/api/world-admin/changes?form=concept')).file.changedOnDisk, true, 'the file is changed on disk');
    const shown = `(() => { const on = (d) => { const n = d && d.getElementById('file-note'); return !!n && !n.hidden && n.getClientRects().length > 0; };
      const inner = document.querySelector('iframe[src*="stop-linkml"]');
      const d = inner && inner.contentDocument;
      return { stop: on(document), inside: on(d), insideReady: !!(d && d.getElementById('file-note') && d.getElementById('file-note-text')?.textContent !== undefined && d.getElementById('version')?.textContent) }; })()`;
    await page.until(`(${shown}).stop && (${shown}).insideReady`, 'the stop and the page inside it, each with its header at work');
    await new Promise((r) => setTimeout(r, 3000));   // a look of the page inside the stop has come and gone
    const seen = await page.run(shown);
    assert.equal(seen.stop, true, 'the stop says it');
    assert.equal(seen.inside, false, 'the page inside the stop does not say it again');
    // And it offers both of its choices (owner: "there's 2, and no way to chose the alternative"): load the file, or overwrite it.
    const choices = await page.run(`[...document.querySelectorAll('#file-note button')].filter((b) => b.getClientRects().length).map((b) => b.id)`);
    assert.deepEqual(choices, ['note-load-file', 'write-file']);
  } finally { await page.close(); app.stop(); }
});

// The note came after a build: the build wrote the rulebook file and the concept file, the app took the rulebook file in, and the concept
// file, written from it, was held as "saved from the rulebook file as it was before". A concept file that says what the rows say waits for nobody.
test('a concept file that says what the rows say, written after the rulebook file was taken in, waits for nobody', { timeout: 5 * 60 * 1000 }, async () => {
  const dir = tempDir('worlds-file-level-');
  const hub = path.join(dir, 'effortless-rulebook.json'), conceptFile = path.join(dir, 'effortless-open-worlds-concepts.json');
  fs.copyFileSync(worldHub(), hub);
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hub } });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  try {
    await app.api('GET', '/api/world-admin/changes');
    // The rulebook file saved from outside (a build): one word changed. Taken in as version 1.
    const document = JSON.parse(fs.readFileSync(hub, 'utf8'));
    const row = document.PageTexts.data.find((r) => r.PageTextId === 'concepts-write-file');
    row.Text = 'Overwrite the file from these rows.';
    fs.writeFileSync(hub, JSON.stringify(document, null, 2));
    await sleep(1500);
    let state = await app.api('GET', '/api/world-admin/changes');
    for (let i = 0; i < 20 && (state.conflict || state.changes.total); i++) { await sleep(500); state = await app.api('GET', '/api/world-admin/changes'); }
    assert.equal(state.changes.total, 0, 'the rulebook file was taken in');
    // Then the build writes the concept file from it: the concept form of these very rows.
    const { concepts } = await app.api('GET', '/api/concepts');
    fs.writeFileSync(conceptFile, JSON.stringify(concepts, null, 2));
    await sleep(1500);
    for (let i = 0; i < 6; i++) { state = await app.api('GET', '/api/world-admin/changes?form=concept'); await sleep(500); }
    assert.equal(state.file.changedOnDisk, false, `nothing waits: ${state.file.why}`);
    assert.equal(state.changes.total, 0);
  } finally { app.stop(); }
});
