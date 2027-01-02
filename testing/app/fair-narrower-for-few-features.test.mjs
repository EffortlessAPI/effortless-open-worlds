// Owner, 2026-12-29: "let's make the visualizer get narrower if there are only 1 or 2 features. Right now it is always the same length." A fair of one or two rides and stands
// is drawn as wide as they need, and no wider; one of three or more keeps the whole width.
// Run: node --test testing/app/fair-narrower-for-few-features.test.mjs        (port 44884)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

// the Starter Fair with only the attractions named kept
function fairWith(keep) {
  const hubPath = path.join(tempDir('fair-narrow-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const w = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', 'starter-fair.world.json'), 'utf8'));
  const gone = ['BigWheel', 'Comet', 'DotsDogs'].filter((id) => !keep.includes(id)).flatMap((id) => [id, `${id}Board`]);
  w.individuals = w.individuals.filter((i) => !gone.includes(i.id));
  w.facts = w.facts.filter((f) => !f.some((x) => gone.includes(x)));
  const rows = worldRows(JSON.stringify(w), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}
const widthOf = async (keep, port) => {
  const app = await startApp({ port, env: { RULEBOOK_PATH: fairWith(keep) } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`, { timeoutMs: 60000 });
  try {
    await page.size(1500, 820);
    await page.until(`window.fair?.plan() && document.querySelectorAll(".ride, .vendor").length === ${keep.length}`, `${keep.length} features drawn`);
    await new Promise((r) => setTimeout(r, 500));
    return await page.run(`(() => { const s = document.getElementById('fair').getBoundingClientRect(), p = document.getElementById('fair').parentElement.getBoundingClientRect(); return { svg: s.width, parent: p.width, box: document.getElementById('fair').getAttribute('viewBox').split(' ').map(Number)[2] }; })()`);
  } finally { await page.close(); app.stop(); }
};
test('one or two features make a narrower picture, three keep the whole width', { timeout: 600000 }, async () => {
  const one = await widthOf(['Comet'], 44884), two = await widthOf(['BigWheel', 'DotsDogs'], 44885), three = await widthOf(['BigWheel', 'Comet', 'DotsDogs'], 44886);
  assert.ok(Math.abs(three.svg - three.parent) < 2, `three features fill the width (${three.svg} of ${three.parent})`);
  assert.ok(two.svg < three.svg * 0.9, `two are narrower (${two.svg} against ${three.svg})`);
  assert.ok(one.svg < two.svg, `and one is narrower than two (${one.svg} against ${two.svg})`);
  assert.ok(one.box < two.box && two.box < 1500, `the drawing itself is as wide as what it holds (${one.box}, ${two.box})`);
});
