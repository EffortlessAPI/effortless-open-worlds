// A finished export is saved through a link with a name, never by sending the page to the file's address.
//
// Owner, 2026-12-17: the Excel stop said it was downloading, and then Chrome never asked where to save and showed no download. The page was sent to the
// file's address after a wait with no click behind it (location.href), and Chrome cancelled that navigation. The OWL download already fetched the file
// and saved it through an <a download>; Excel and LinkML do the same now (saveDownload in admin-shared.js).
//
// Run: node --test testing/app/export-is-saved-by-link.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43695;
test('pressing Export to Excel saves the workbook through a link that has the file\'s name, and does not leave the page', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?backend=typescript`);
  try {
    await page.size(1300, 900);
    await page.until(`document.getElementById('export')`, 'the header\'s Export');
    await page.run(`(() => { window.__saved = []; window.__path = location.pathname; const click = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { window.__saved.push([this.download, this.href.slice(0, 5)]); }; })()`);
    await page.run(`document.getElementById('export').click()`);
    await page.until(`window.__saved.length === 1`, 'the workbook saved through a link');
    const [[name, scheme]] = await page.run(`window.__saved`);
    assert.match(name, /\.xlsx$/, 'with the workbook\'s name');
    assert.equal(scheme, 'blob:', 'made from the bytes the page fetched');
    assert.equal(await page.run(`location.pathname === window.__path`), true, 'and the page did not go to the file\'s address');
  } finally { await page.close(); app.stop(); }
});
