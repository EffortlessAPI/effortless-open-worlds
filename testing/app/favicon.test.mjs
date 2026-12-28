// The app has an icon (owner, 2026-12-28: "we need a favicon"). A browser asks /favicon.ico of every page on its own, so one file
// there serves all of them; /favicon.svg is the same mark, scalable. The mark is the header's own (the three bars of the brand
// mark, in the band's indigo on the spark yellow), so a tab and the header say the same thing. Before this date the app answered
// 404 and a tab showed the browser's blank page.
//
// Run: node --test testing/app/favicon.test.mjs        (port 43698)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

const PORT = 43698;

test('every page has an icon: /favicon.ico is a real icon file and /favicon.svg is the same mark', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const ico = await fetch(`http://127.0.0.1:${PORT}/favicon.ico`);
    assert.equal(ico.status, 200, '/favicon.ico answers');
    const bytes = Buffer.from(await ico.arrayBuffer());
    assert.deepEqual([...bytes.subarray(0, 4)], [0, 0, 1, 0], 'and it is an ICO file (not the app\'s own 404 page or a redirect to one)');
    assert.ok(bytes.readUInt16LE(4) >= 2, 'with more than one size, so a tab and a bookmark bar each get a sharp one');
    const svg = await fetch(`http://127.0.0.1:${PORT}/favicon.svg`);
    assert.equal(svg.status, 200, '/favicon.svg answers');
    assert.match(svg.headers.get('content-type') || '', /image\/svg\+xml/);
    const text = await svg.text();
    assert.ok(text.includes('#1d1670') && text.includes('#ffc857'), 'in the header\'s own colours: the band\'s indigo and the spark yellow');
  } finally { await app.stop?.(); }
});
