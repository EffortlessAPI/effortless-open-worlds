// The LinkML page shows its schema and its data as two tabs, one at a time, each the full width of the board (owner, 2026-12-24, of the
// short "Table Four Has a Nut Allergy": "the LinkML visualizer hides the key data by being in the wrong part of the scroll ... make the schema
// and data different tabs, so that we get the full width of the board"). Until then the two texts sat side by side, each half the board wide,
// and a long line of the data ran off the right end of its half.
//
// What holds here: the Data tab (what a person edits) is shown first, the Schema tab (read only) after one press; each text is as wide as the
// page's board; and the Data tab's Apply still takes an edited value in, as it did when the texts were side by side.
//
// Run: node --test testing/app/linkml-tabs.test.mjs        (its own port; nothing is written to the project, the app runs on a copy of the hub)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, worldHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('the LinkML page: Data and Schema are tabs, each the full width of the board, and Apply on the Data tab still takes an edit in', async () => {
  const hub = path.join(tempDir('worlds-linkml-tabs-'), 'effortless-rulebook.json');
  fs.copyFileSync(worldHub(), hub);
  const port = 43533, base = `http://127.0.0.1:${port}`;
  const app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: hub } });
  const page = await openPage(`${base}/stop-linkml.html?stop=linkml`, { timeoutMs: 90000 });
  // an element's width as a share of the page's width, and whether it is shown at all
  const share = (id) => page.run(`(() => { const e = document.getElementById('${id}'); const r = e.getBoundingClientRect(); return e.offsetParent === null ? 0 : r.width / document.documentElement.clientWidth; })()`);
  try {
    await page.until(`document.getElementById('data-text').value.length > 100`, 'the LinkML data written');
    // the Data tab first, alone, and the full width
    assert.equal(await page.run(`document.querySelector('#tabs [data-tab="data"]').getAttribute('aria-pressed')`), 'true', 'the Data tab is the one shown at first');
    assert.ok(await share('data-text') > 0.9, `the data is the full width of the board (${await share('data-text')})`);
    assert.equal(await share('schema-text'), 0, 'and the schema is not shown at the same time');
    // the Schema tab, alone, and the full width
    await page.run(`document.querySelector('#tabs [data-tab="schema"]').click()`);
    await page.until(`document.getElementById('schema-text').textContent.length > 100`, 'the schema written');
    assert.ok(await share('schema-text') > 0.9, `the schema is the full width of the board (${await share('schema-text')})`);
    assert.equal(await share('data-text'), 0, 'and the data is not shown at the same time');
    assert.match(await page.run(`document.getElementById('schema-text').textContent`), /^classes:$/m, 'the schema is the LinkML schema');
    // back on the Data tab, one value changed and applied
    await page.run(`document.querySelector('#tabs [data-tab="data"]').click()`);
    await page.run(`(() => { const t = document.getElementById('data-text'); const d = JSON.parse(t.value); d.Things[0].Label = d.Things[0].Label + ' (tabs)'; t.value = JSON.stringify(d, null, 2); t.dispatchEvent(new Event('input', { bubbles: true })); })()`);
    await page.until(`!document.getElementById('apply').disabled`, 'Apply is free once the data is edited');
    await page.run(`document.getElementById('apply').click()`);
    await page.until(`/changed rows? from the LinkML data|changed row/.test(document.getElementById('message').textContent)`, 'the page says what the tool took in');
    assert.equal(await page.run(`document.getElementById('message').classList.contains('bad')`), false, 'no error is shown');
  } finally { await page.close(); app.stop(); }
});
