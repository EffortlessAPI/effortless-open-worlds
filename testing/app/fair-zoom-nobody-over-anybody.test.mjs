// Owner, 2026-12-28, of the zoomed Comet, with Max turned away under the red sign and another person standing over him: "The people should never
// stand over each other like this." In the zoomed ride, at every moment of a turn (the line, the check, the ride, the way out), nobody stands on somebody.
// Run: node --test testing/app/fair-zoom-nobody-over-anybody.test.mjs        (port 44891)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

const AT = (hms) => `2026-12-20T${hms}Z`;
function familyFair() {
  const hubPath = path.join(tempDir('fair-zoom-over-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'family-fair-whole-family.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
// Where a person's ring is, once it is where it will be: the page puts the others on the green again a frame after the world answers a drop (somebody
// who left the green is gone from it, and the rest stand where they now stand), so a ring measured before that frame is at a place it is about to leave
// and a press there lands on nothing (the third drag of this test missed Max about 4 runs in 10). A ring is taken when it has not moved for three frames
// drawn after the world answered; the callers wait for the answer first (the turn the drop stated is in the plan).
const head = (page, id) => page.run(`new Promise((resolve) => {
  const at = () => { const r = document.querySelector('.person[data-person="${id}"] .ring').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; };
  let last = null, still = 0;
  const frame = () => { const now = at(); still = last && now[0] === last[0] && now[1] === last[1] ? still + 1 : 0; last = now; still >= 3 ? resolve(now) : requestAnimationFrame(frame); };
  requestAnimationFrame(frame);
})`);
const zone = (page, ride) => page.run(`(() => { const r = document.querySelector('.ride[data-ride="${ride}"] .drop-zone').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height * 0.5]; })()`);
const person = (page, id) => page.run(`(() => { const p = window.fair.plan().people.find((q) => q.id === '${id}'); return { where: p.where, at: p.at, seat: p.seat, stage: p.turn?.stage ?? null }; })()`);


const APART = 34;
const apart = (page) => page.run(`(() => { const ps = window.fair.plan().people.map((p) => ({ id: p.id, ...window.fair.at(p.id) })), bad = [];
  for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) { const d = Math.hypot(ps[i].x - ps[j].x, ps[i].y - ps[j].y); if (d < ${APART}) bad.push(ps[i].id + ' and ' + ps[j].id + ' (' + Math.round(d) + ' apart)'); }
  return bad; })()`);

test('zoomed into the Comet, nobody stands over anybody: the line, the check, the ride, the way out', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 44891, app = await startApp({ port, env: { RULEBOOK_PATH: familyFair() } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  await edit({ op: 'clock', at: AT('15:00:00'), running: false });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  const at = async (hms, what) => { await edit({ op: 'clock', at: AT(hms), running: false }); await page.run('window.postMessage({ type: "erb-look" }, location.origin)'); await page.until(what, `${hms}: ${what}`); };
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    for (const id of ['Leo', 'Ivy', 'Max']) {
      const [x1, y1] = await head(page, id), [x2, y2] = await zone(page, 'Comet');
      await page.drag(x1, y1, x2, y2, { steps: 12 });
      await page.until(`window.fair.plan().people.find((q) => q.id === '${id}').turn?.on === 'Comet'`, `${id} has a turn on the Comet`);
    }
    await page.run(`window.fair.zoom('Comet')`);
    for (const [hms, what] of [['15:00:03', 'window.fair.plan().people.find((q) => q.id === "Leo").where === "check"'], ['15:00:10', 'window.fair.plan().people.find((q) => q.id === "Max").where === "too-short"'], ['15:00:35', 'window.fair.plan().people.find((q) => q.id === "Leo").where === "exiting"']]) {
      await at(hms, what);
      await new Promise((r) => setTimeout(r, 2500));
      assert.deepEqual(await apart(page), [], `${hms}: nobody over anybody`);
    }
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
