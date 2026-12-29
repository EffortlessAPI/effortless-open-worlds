// A card says a moment still to come beside its time, in minutes, ticking with the world's clock (owner, 2026-12-25, of the Valley Flyer film: "the departs at can be
// 9:00 (in 23m)", and "the time ticking down is not ticking"; "I don't think we probably need the seconds"). The Flyer's card, its departs at: "9:00 AM (in 18m)" with the
// clock at 8:42, a minute fewer as the clock passes a minute; and once it has passed, nothing is said.
// Run: node --test testing/app/card-departs-in-minutes.test.mjs        (port 44167)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp, committedHub, tempDir } from '../her-app/lib.mjs';
import { worldRows } from '../../app/lib/worldfile.mjs';
import { layWorld } from '../../app/lib/layworld.mjs';
import { openPage } from './browser.mjs';

test('the Flyer\'s departs at says its time and the minutes to it, and the minutes tick down', { timeout: 300000 }, async () => {
  const hubPath = path.join(tempDir('card-departs-'), 'effortless-rulebook.json');
  fs.copyFileSync(committedHub(), hubPath);
  const rows = worldRows(fs.readFileSync(path.join(PROJECT, 'worlds/valley-line-day-one.world.json'), 'utf8'), hubPath);
  layWorld({ hubPath, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
  const app = await startApp({ port: 44167, env: { RULEBOOK_PATH: hubPath } });
  const edit = (...ops) => app.api('POST', '/api/world/edit', { ops });
  const page = await openPage('http://127.0.0.1:44167/?stop=Railway', { timeoutMs: 30000 });
  const CARD = `document.getElementById('stop-editor')?.contentWindow?.document.querySelector('#card-pop iframe')?.contentDocument`;
  const AT = `${CARD}?.querySelector('.as-time[data-as-time="departsAt"]')?.textContent`;
  const said = () => page.run(`${AT} ?? null`);
  try {
    await page.size(900, 900);
    await edit(...['subclass', 'symmetric', 'domain', 'subproperty', 'transitive', 'chain', 'inverse'].map((rule) => ({ op: 'rule', rule, on: true })), { op: 'clock', at: '2026-12-21T08:42:00Z', running: false, speed: 60 });
    await page.until(`!!document.getElementById('stop-editor')?.contentWindow?.document.querySelector('.train[data-train="ValleyFlyer"] .pencil')`, 'the Flyer drawn', 30000);
    await page.run(`(() => { const p = document.getElementById('stop-editor').contentWindow.document.querySelector('.train[data-train="ValleyFlyer"] .pencil'); p.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); p.dispatchEvent(new MouseEvent('click', { bubbles: true })); return true; })()`);
    await page.until(`/9:00 AM \\(in 18m\\)/.test(${AT} ?? '')`, 'departs at: 9:00 AM (in 18m)', 30000);
    await edit({ op: 'clock', at: '2026-12-21T08:42:00Z', running: true, speed: 60 });
    await page.until(`/9:00 AM \\(in 1[0-7]m\\)/.test(${AT} ?? '')`, 'the minutes ticking down with the clock', 30000);
    await edit({ op: 'clock', at: '2026-12-21T09:05:00Z', running: false });
    await page.until(`${AT} === '9:00 AM'`, 'after the departure, only its time', 30000);
    assert.equal(await said(), '9:00 AM');
  } finally { await page.close(); await app.stop(); }
});
