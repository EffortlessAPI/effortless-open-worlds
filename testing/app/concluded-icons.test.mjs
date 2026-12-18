// Every concluded fact has the explainer's icon (owner, 2026-12-18: "All of the concluded facts need an explainer icon"): in What follows beside a stop, each line
// the rules concluded (and each contradiction, and each class the town defines) ends in a small i that carries the fact's own explainer marker, so pointing at it
// opens the rule and the facts behind it.
//
//   node --test testing/app/concluded-icons.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43896;

test('every line of What follows has the explainer icon, and the icon names the same row as its fact', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/sdlaf.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 900);
    await page.until(`document.querySelectorAll('#inferences li:not(.none)').length > 3`, 'what follows from the facts');
    const lines = await page.run(`[...document.querySelectorAll('#inferences li:not(.none)')].map((li) => ({ text: li.textContent.trim().slice(0, 60), icons: li.querySelectorAll('.why-icon').length,
      same: [...li.querySelectorAll('.why-icon')].every((i) => { const mark = i.closest('[data-er-dag]'); const fact = li.querySelector('[data-er-dag]'); return !!mark && !!fact && mark.dataset.erRow === fact.dataset.erRow && mark.dataset.erDag === fact.dataset.erDag; }) }))`);
    assert.ok(lines.length > 3);
    assert.deepEqual(lines.filter((l) => l.icons !== 1), [], 'each line has one icon');
    assert.deepEqual(lines.filter((l) => !l.same), [], 'and it says why the same fact holds');
  } finally { await page.close(); app.stop(); }
});
