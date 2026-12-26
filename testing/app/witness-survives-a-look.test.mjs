// A line of the explainer's card opened a few seconds after the card was asked for shows what it came from (2026-12-24).
//
// Found filming the Town Hall short "Odile Won by One Vote": the i beside June's "votes counted 1" opens the explainer's card, whose witness
// reads "vote count = 1" and under it "is voted for by as subject count = 1"; opening that line showed nothing, where it lists the rows it
// counted (the ballot, "Pia votes for June"). The page that is a card (graph.html?frame=card) looks at the world every few seconds, as the
// Town Hall does, and handed the explainer the tables' rows at every look, the same rows again: setRows throws away what the witness
// had worked out (its state goes back to idle) and draws the open card again with its opened lines shut. A line opened after that found no
// witness, and its body stayed empty for good. The page now hands the rows only when they are not the ones it handed last.
//
//   node --test testing/app/witness-survives-a-look.test.mjs        (port 44641)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';
import { CARD, showCard } from './world.mjs';

function townHall() {
  const hubPath = path.join(tempDir('witness-look-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds', 'town-hall.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  return hubPath;
}

test('a line of the explainer\'s card opened after the card has looked at the world again lists the rows it counted', { timeout: 300000 }, async () => {
  const port = 44641, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: townHall() } });
  const page = await openPage(`http://127.0.0.1:${port}${CARD}`, { timeoutMs: 60000 });
  try {
    await showCard(page, 'June');
    const icon = '.person[data-id="June"] .chip[data-derived="voteCount"] .why-icon';
    await page.until(`document.querySelector(${JSON.stringify(icon)}) && window.EffortlessExplainer && document.querySelector('[data-er-enhanced]')`, 'the i beside votes counted');
    const at = await page.run(`(() => { const r = document.querySelector(${JSON.stringify(icon)}).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
    await page.hover(2, 2);
    await page.hover(at[0] - 10, at[1]);
    await page.hover(at[0], at[1]);
    const line = `[...document.querySelectorAll('.dag-hovercard details.dag-w')].find((d) => d.dataset.wField === 'IsVotedForByAsSubjectCount')`;
    await page.until(line, 'the count\'s line in the witness, "is voted for by as subject count"');
    // The page looks at the world again, as it does every few seconds (the Town Hall asks it to): nothing in the world has changed.
    for (let k = 0; k < 2; k++) { await page.run(`window.postMessage({ type: 'erb-look', force: true }, location.origin)`); await new Promise((r) => setTimeout(r, 1500)); }
    await page.until(line, 'the count\'s line, still in the card after the looks');
    // The line opened: under it, the rows it counted (the ballot, Pia's vote for June).
    await page.run(`(() => { const d = ${line}; d.open = true; return 1; })()`);
    const said = await page.until(`(() => { const d = ${line}; const t = d && d.querySelector('.dag-w-body')?.textContent.replace(/\\s+/g, ' ').trim(); return t || null; })()`,
      'the rows the opened line counted (the line "is voted for by as subject count", opened after the card looked at the world again, shows nothing under it)');
    assert.match(said, /Pia/, `under the count is the row it counted: ${said}`);
    console.log(`# under "is voted for by as subject count": ${said.slice(0, 200)}`);
    assert.deepEqual(await page.errors(), []);
  } finally { await page.close(); app.stop(); }
});
