// The pencil beside a rider's ring shows only while that rider is pointed at, is picked, or has their turn's card open (owner, 2026-12-23, of the Max film's
// cut 9: "the pencils are just always visible in the current cut - the pencils should only show up on hover. Right now they are super distracting and
// confusing"). Until this date the Fair drew every ring's pencil at full strength all the time. The way in for a film stays: point at the rider, then at
// the pencil, and it opens the card of their current turn.
// Run: node --test testing/app/fair-ring-pencil-on-hover.test.mjs        (port 44231)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { ridingAt } from './fair-turn.mjs';

function familyFair() {
  const hubPath = path.join(tempDir('fair-ring-pencil-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
const PENCIL = '.countdown[data-countdown="Nora"] .pencil';
const shows = `getComputedStyle(document.querySelector('${PENCIL}')).opacity`;
const centre = (sel) => `(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`;
const FRAME = 'document.querySelector("#card-pop iframe").contentDocument';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

test("a rider's ring pencil shows only on hover of the rider, while they are picked, or while their turn's card is open", { timeout: 300000 }, async () => {
  const port = 44231, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    const now = '2026-12-20T15:00:00Z';
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: now, running: false }, ...ridingAt('Nora', 'BigWheel', now)] });
    await page.run('window.postMessage({ type: "erb-look" }, location.origin)');
    await page.until(`window.fair.plan().people.find((p) => p.id === "Nora").where === "riding" && !!document.querySelector('${PENCIL}')`, 'Nora riding, her ring with its pencil');
    const turn = await page.run('window.fair.plan().people.find((p) => p.id === "Nora").turn.id');
    // Nobody pointed at, nobody picked: the pencil is not shown.
    await page.hover(5, 5);
    await sleep(400);
    assert.equal(await page.run(shows), '0', 'with nothing pointed at, the ring\'s pencil is hidden');
    // Pointed at, Nora's pencil shows; pointed away, it goes.
    const nora = await page.run(centre('.person[data-person="Nora"] .ring'));
    await page.hover(nora[0], nora[1]);
    await page.until(`${shows} === '1'`, 'the pencil, while Nora is pointed at');
    await page.hover(5, 5);
    await page.until(`${shows} === '0'`, 'the pencil gone, once the pointer is away');
    // Picked, it shows; let go, it goes.
    await page.run('window.fair.pick("Nora")');
    await page.until(`${shows} === '1'`, 'the pencil, while Nora is picked');
    await page.run('window.fair.pick(null)');
    await page.until(`${shows} === '0'`, 'the pencil gone once she is let go');
    // The way in: point at the rider, then at the pencil, and it opens the card of her turn; while the card is open, the pencil stays.
    await page.hover(nora[0], nora[1]);
    await page.until(`${shows} === '1'`, 'the pencil, pointed at again');
    const pen = await page.run(centre(PENCIL));
    await page.click(pen[0], pen[1]);
    await page.until(`!!${FRAME}?.querySelector('#person-pop[open] .person[data-id=${JSON.stringify(turn)}]')`, "her turn's card, from the pencil");
    await page.hover(5, 400);
    await sleep(400);
    assert.equal(await page.run(shows), '1', 'the pencil stays while her turn\'s card is open');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
