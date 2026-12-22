// The pet on the Family Tree (video 08): once the catalog says the tree implements Pets, Pip stands at Hugo's feet, and nothing is drawn over him: not Hugo's
// own ring, not a spouse's, not the next person's. The catalog is stood in for by a proxy that adds the widget to what GET /api/visualizers/FamilyTree says
// (the same words an admin's Save in The Platform gives every tree; family-tree-pets.test.mjs holds that through the real front).
// Run: node --test testing/app/family-tree-pet-drawing.test.mjs        (ports 43457-43458)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const SHOTS = tempDir('tree-pet-shots-');
test('Pip at Hugo\'s feet overlaps nobody', { timeout: 300000 }, async () => {
  const hubPath = path.join(tempDir('tree-pet-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/linden-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: 43457, env: { RULEBOOK_PATH: hubPath } });
  const proxy = http.createServer((req, res) => {
    const up = http.request({ host: '127.0.0.1', port: 43457, path: req.url, method: req.method, headers: req.headers }, (r) => {
      if (req.url.startsWith('/api/visualizers/FamilyTree')) {
        const chunks = []; r.on('data', (c) => chunks.push(c)); r.on('end', () => {
          const body = JSON.parse(Buffer.concat(chunks).toString());
          body.widgets.Pets = { requires: ['Pet', 'isPetOf'], roles: { pet: 'Pet', petOf: 'isPetOf' } };
          const out = JSON.stringify(body);
          res.writeHead(200, { 'content-type': 'application/json', 'content-length': Buffer.byteLength(out) }); res.end(out);
        });
      } else { res.writeHead(r.statusCode, r.headers); r.pipe(res); }
    });
    req.pipe(up);
  }).listen(43458, '127.0.0.1');
  const page = await openPage('http://127.0.0.1:43458/v2/family-tree/');
  try {
    await page.size(1500, 1160);
    await page.until('window.familyTree?.plan()?.pets?.length === 1 && document.querySelector(".pet")', 'Pip drawn');
    await page.until('window.familyTree.plan().people.every((p) => { const a = window.familyTree.at(p.id); return a && Math.abs(a.x - a.tx) < 1 && Math.abs(a.y - a.ty) < 1; })', 'everyone settled');
    await page.shot(path.join(SHOTS, 'pet-on-tree.png'), { width: 1500, height: 1160 });
    // Every person's head circle (centre, radius) and the pet's, as the picture's own anchors say; the pet clears every one.
    const boxes = await page.run(`(() => { const out = {}; for (const el of document.querySelectorAll('.thing')) { const r = el.querySelector('.halo').getBoundingClientRect(); out[el.dataset.thing] = { x: r.x + r.width / 2, y: r.y + r.height / 2, r: r.width / 2, pet: el.classList.contains('pet') }; } return out; })()`);
    const pip = boxes.Pip;
    assert.ok(pip, 'Pip is drawn');
    for (const [id, b] of Object.entries(boxes)) if (id !== 'Pip') assert.ok(Math.hypot(b.x - pip.x, b.y - pip.y) >= b.r + pip.r - 1, `Pip's ring clears ${id}'s (${Math.round(Math.hypot(b.x - pip.x, b.y - pip.y))} apart, radii ${Math.round(b.r)} + ${Math.round(pip.r)})`);
    // ... and clears the words under every person too (the name and the year born): Pip stood over Hugo's name in the first look at the film
    const hit = await page.run(`(() => { const pip = document.querySelector('.pet .halo').getBoundingClientRect(), out = []; for (const el of document.querySelectorAll('.thing:not(.pet)')) for (const w of el.querySelectorAll('text.name, text.born')) { const r = w.getBoundingClientRect(); if (r.width && r.left < pip.right && r.right > pip.left && r.top < pip.bottom && r.bottom > pip.top) out.push(el.dataset.thing + ' ' + w.getAttribute('class')); } return out; })()`);
    assert.deepEqual(hit, [], 'Pip stands over no name or year');
  } finally { await page.close(); proxy.close(); app.stop(); }
});
