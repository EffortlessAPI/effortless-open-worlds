// Owner, 2026-12-28, of the published Fair: "the riders should all line up. Right now when Max gets off the ride it's kind of funky." In a ride's square, whoever steps
// off is seen walking out along its way out (the square holds it, to the sign and a little past), then joins the END of the row along the bottom, in the order they
// left, and nobody who stands there is moved to make room.
// Run: node --test testing/app/fair-zoom-riders-line-up.test.mjs        (port 44875)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { turnOps, turnLabel } from './fair-turn.mjs';

const AT = (hms) => `2026-12-20T${hms}Z`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function familyFair() {
  const hubPath = path.join(tempDir('fair-line-up-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
test('in a ride\'s square, riders step off inside the picture and join the row along the bottom one after another, never moving who stands there', { timeout: 300000 }, async () => {
  const app = await startApp({ port: 44875, env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage('http://127.0.0.1:44875/fair/', { timeoutMs: 60000 });
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    const nora = turnLabel('Nora', 'Comet', AT('15:00:00')), max = turnLabel('Max', 'Comet', AT('15:00:01'));
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: AT('15:00:00'), running: true, speed: 2 }, ...turnOps('Nora', 'Comet', AT('15:00:00')),
      ...turnOps('Max', 'Comet', AT('15:00:01'), nora), ...turnOps('Ivy', 'Comet', AT('15:00:02'), max)] });
    await page.run('window.postMessage({ type: "erb-look" }, location.origin)');
    await page.run(`window.fair.zoom('Comet')`);
    const frames = [];
    for (let k = 0; k < 170; k++) {
      frames.push(await page.run(`(() => { const v = document.getElementById('fair').getAttribute('viewBox').split(' ').map(Number);
        return { box: v, people: window.fair.plan().people.map((p) => ({ id: p.id, where: p.where, ...window.fair.at(p.id) })) }; })()`));
      if (frames.at(-1).people.filter((p) => ['Nora', 'Max', 'Ivy'].includes(p.id)).every((p) => p.where === 'green') && k > 20) { for (let j = 0; j < 8; j++) { await sleep(300); frames.push(await page.run(`(() => ({ box: document.getElementById('fair').getAttribute('viewBox').split(' ').map(Number), people: window.fair.plan().people.map((p) => ({ id: p.id, where: p.where, ...window.fair.at(p.id) })) }))()`)); } break; }
      await sleep(300);
    }
    // every person's head is inside the square in every frame: whoever steps off is seen walking, never off the edge
    for (const f of frames) for (const p of f.people) {
      assert.ok(p.x >= f.box[0] - 1 && p.x <= f.box[0] + f.box[2] + 1, `${p.id} is inside the picture (x ${Math.round(p.x)}, the square ${Math.round(f.box[0])}..${Math.round(f.box[0] + f.box[2])}, ${p.where})`);
    }
    // once somebody who rode has stepped off and stands in the row along the bottom (still for three frames, low in the picture) they never move again
    const left = new Map(), standing = new Map(), at = new Map();
    const of = (k, id) => frames[k]?.people.find((q) => q.id === id);
    frames.forEach((f, k) => f.people.forEach((p) => {
      if (p.where === 'exiting' && !left.has(p.id)) left.set(p.id, k);
      if (!left.has(p.id)) return;
      if (!standing.has(p.id)) {
        const a = of(k - 1, p.id), b = of(k - 2, p.id);
        if (p.where === 'green' && a && b && Math.hypot(p.x - a.x, p.y - a.y) < 0.5 && Math.hypot(a.x - b.x, a.y - b.y) < 0.5 && p.y > 500) { standing.set(p.id, k); at.set(p.id, [p.x, p.y]); }
      } else assert.ok(Math.hypot(p.x - at.get(p.id)[0], p.y - at.get(p.id)[1]) < 1.5, `${p.id} stands still once in the row (frame ${k}: ${Math.round(p.x)}, ${Math.round(p.y)}, was ${at.get(p.id).map(Math.round)})`);
    }));
    // the three riders stand one beside the next in the order they left (from whichever end the row starts at), none on top of another
    const order = ['Nora', 'Max', 'Ivy'].filter((id) => standing.has(id)).sort((a, b) => left.get(a) - left.get(b));
    assert.equal(order.length, 3, 'all three ended standing in the row');
    const xs = order.map((id) => at.get(id)[0]);
    assert.ok((xs[0] < xs[1] && xs[1] < xs[2]) || (xs[0] > xs[1] && xs[1] > xs[2]), `they stand in the order they left (${order.join(', ')} at ${xs.map(Math.round)})`);
    assert.ok(xs.every((x, k) => k === 0 || Math.abs(x - xs[k - 1]) >= 30), `none on top of another (${xs.map(Math.round)})`);
  } finally { await page.close(); app.stop(); }
});
