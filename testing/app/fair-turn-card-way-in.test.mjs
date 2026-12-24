// A turn's card has a way in that a person can use (Max film, phase A, 2026-12-22): the pencil on a rider's countdown ring opens the card of their current turn, and a
// turn named on a person's card ("has the turn") is a link to its card, as every individual named on a card is. The film never calls window.card.show(turnId).
// Run: node --test testing/app/fair-turn-card-way-in.test.mjs        (port 44214)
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
  const hubPath = path.join(tempDir('fair-turn-card-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'family-fair.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([n, data]) => [n, { data }])) });
  return hubPath;
}
const FRAME = 'document.querySelector("#card-pop iframe").contentDocument';
const OPEN = (id) => `(() => { const d = ${FRAME}; return !!d?.querySelector('#person-pop[open] .person[data-id=${JSON.stringify(id)}]'); })()`;

test('the pencil on a rider\'s ring opens their turn\'s card, and "has the turn" on their card links to it', { timeout: 300000 }, async () => {
  const port = 44214, app = await startApp({ port, engine: 'typescript', env: { RULEBOOK_PATH: familyFair() } });
  const page = await openPage(`http://127.0.0.1:${port}/fair/`);
  try {
    await page.size(1500, 820);
    await page.until('window.fair?.plan() && document.querySelectorAll(".ride").length === 3', 'the fair');
    const now = '2026-12-20T15:00:00Z';
    await app.api('POST', '/api/world/edit', { ops: [{ op: 'clock', at: now, running: false }, ...ridingAt('Nora', 'BigWheel', now)] });
    await page.run('window.postMessage({ type: "erb-look" }, location.origin)');
    await page.until('window.fair.plan().people.find((p) => p.id === "Nora").where === "riding" && document.querySelector(\'.countdown[data-countdown="Nora"] .pencil\')', 'Nora riding, her ring with its pencil');
    const turn = await page.run('window.fair.plan().people.find((p) => p.id === "Nora").turn.id');
    // The pencil on the ring: pressed, it opens the card of that turn.
    await page.run('document.querySelector(\'.countdown[data-countdown="Nora"] .pencil\').dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true }))');
    await page.until(OPEN(turn), 'the turn\'s card, from the ring\'s pencil');
    // A turn named on a person's card is a link to its card.
    await page.run('window.card.show("Nora", document.body)');
    await page.until(OPEN('Nora'), 'Nora\'s card');
    await page.until(`!!${FRAME}.querySelector('#person-pop a.to-card[data-to-card=${JSON.stringify(turn)}]')`, 'the turn named on Nora\'s card as a link');
    await page.run(`${FRAME}.querySelector('#person-pop a.to-card[data-to-card=${JSON.stringify(turn)}]').click()`);
    await page.until(OPEN(turn), 'the turn\'s card, from the link');
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
