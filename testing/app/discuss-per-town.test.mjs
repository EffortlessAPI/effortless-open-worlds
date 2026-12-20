// Each town has a conversation of its own (owner, 2026-12-19: "The discussions are per town - not global"). The Discuss panel (v2/stop-discuss.js)
// keeps its words in this browser by the town's name, asked of the page the town is shown in (v2/town.js, town-which); until this date one
// conversation was kept for every town of the browser tab.
//
// Run: node --test testing/app/discuss-per-town.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43866;

test('the conversation beside a town is that town\'s', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RUN_AS: '' } });
  const page = await openPage(`http://localhost:${PORT}/`);
  const gate = (js) => `(() => { const r = document.getElementById('gate')?.shadowRoot; if (!r) return null; ${js} })()`;
  const inside = (js) => `(() => { const w = document.getElementById('town')?.contentWindow; if (!w || !w.document) return null; ${js} })()`;
  const said = inside(`const f = w.document.querySelector('.chat-body iframe'); const d = f && f.contentDocument; const log = d && d.getElementById('log'); return log && log.children.length ? log.textContent : null`);
  const openChat = async () => {
    await page.until(inside(`return w.document.querySelector('.chat-open')`), 'the chat button');
    await page.run(inside(`w.document.querySelector('.chat-open').click(); return true`));
    await page.until(said, 'the conversation');
  };
  try {
    await page.size(1400, 900);
    await page.until(gate(`return [...r.querySelectorAll('button')].some((b) => /Donny/.test(b.textContent))`), 'the door');
    await page.run(gate(`[...r.querySelectorAll('button')].find((b) => /Donny/.test(b.textContent)).click()`));
    await page.until(`document.querySelector('.town .house-card [data-open]')`, 'Donny\'s town');
    await page.run(`fetch('/api/towns', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ from: 'file', label: 'Second town' }) }).then((r) => r.json())`);
    const home = await page.run(`fetch('/api/home').then((r) => r.json())`);
    const [one, two] = home.towns.map((t) => t.slug);
    // What was said beside each town, as this browser keeps it.
    await page.run(`localStorage.setItem(${JSON.stringify(`towns.discuss.${one}`)}, JSON.stringify([{ role: 'user', content: 'words said in the first town' }])); localStorage.setItem(${JSON.stringify(`towns.discuss.${two}`)}, JSON.stringify([{ role: 'user', content: 'words said in the second town' }])); true`);

    await page.run(`location.href = ${JSON.stringify(`/towns/${one}/v1/street`)}`);
    await openChat();
    let text = await page.run(said);
    assert.match(text, /words said in the first town/, 'the first town\'s conversation');
    assert.doesNotMatch(text, /second town/, 'and not the other\'s');

    await page.run(`location.href = ${JSON.stringify(`/towns/${two}/v1/street`)}`);
    await page.until(`location.pathname.startsWith(${JSON.stringify(`/towns/${two}`)})`, 'the second town');
    await openChat();
    text = await page.run(said);
    assert.match(text, /words said in the second town/, 'the second town\'s conversation');
    assert.doesNotMatch(text, /first town/, 'and not the first\'s');
  } finally { await page.close(); app.stop(); }
});
