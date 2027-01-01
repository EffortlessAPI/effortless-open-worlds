// The Ledger, a built-in world of customers, invoices, payments and tax returns (owner, 2027-01-01: "we should be able to design a new accounting world, with customers, and
// payments, and invoices, and tax returns, and more - all through th graph interface"). What is owed, what is overdue, who owes it and which firm serves whom are worked out
// by the world's own formulas, chain and definitions: TypeScript, Postgres and the OWL rules give the same answers, as it opens and after a change said as a page says it.
// Run: node --test testing/app/the-ledger.test.mjs        (ports 44990-44991; SHOTS_DIR=<folder> keeps a picture of the graph)
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { startApp, SPEED_FACTOR } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, are, linksOf, valueOf, hubOf, onEveryEngine } from './world.mjs';

const INVOICES = ['Invoice101', 'Invoice102', 'Invoice103', 'Invoice104', 'Invoice105', 'Invoice106', 'Invoice107'], CUSTOMERS = ['Nadia', 'Owen', 'Ruth', 'Felix'];
const number = (w, who, kind) => { const v = valueOf(w, who, kind); return v === null ? null : Number(v); };
const yes = (w, who, kind) => { const v = valueOf(w, who, kind); return v === null ? null : String(v) === 'true'; };
const the = (w, ids, kind) => Object.fromEntries(ids.map((id) => [id, number(w, id, kind)]));
const overdueOf = (w) => INVOICES.filter((id) => yes(w, id, 'isOverdue'));

test('what is owed, what is overdue, who is in arrears and whom the firm serves: the three engines say the same, as it opens and after a change', { timeout: 600000 * SPEED_FACTOR }, async () => {
  const port = 44990, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hubOf('the-ledger') } });
  try {
    await onEveryEngine(port, (w, engine) => {
      assert.deepEqual(the(w, INVOICES, 'amountPaidSoFar'), { Invoice101: 900, Invoice102: 250, Invoice103: 450.5, Invoice104: 300, Invoice105: 0, Invoice106: 180, Invoice107: 0 }, `${engine}: paid so far`);
      assert.deepEqual(the(w, INVOICES, 'amountOwed'), { Invoice101: 0, Invoice102: 0, Invoice103: 749.5, Invoice104: 0, Invoice105: 640, Invoice106: 200, Invoice107: 560 }, `${engine}: owed`);
      assert.deepEqual(INVOICES.filter((id) => yes(w, id, 'isPaidInFull')), ['Invoice101', 'Invoice102', 'Invoice104'], `${engine}: paid in full`);
      assert.deepEqual(overdueOf(w), ['Invoice105'], `${engine}: overdue`);
      assert.deepEqual(the(w, CUSTOMERS, 'totalOwed'), { Nadia: 0, Owen: 749.5, Ruth: 840, Felix: 560 }, `${engine}: each customer's total`);
      assert.deepEqual(the(w, CUSTOMERS, 'openInvoices'), { Nadia: 0, Owen: 1, Ruth: 2, Felix: 1 }, `${engine}: open invoices`);
      assert.deepEqual(linksOf(w, 'isServedBy'), ['Nadia>FernlowAccounts', 'Owen>FernlowAccounts', 'Ruth>FernlowAccounts'], `${engine}: nobody looks after Felix, so no firm serves Felix`);
      assert.deepEqual(linksOf(w, 'employs'), ['FernlowAccounts>Iris'], engine);
      assert.deepEqual([are(w, 'OverdueInvoice'), are(w, 'CustomerInArrears')], [['Invoice105'], ['Ruth']], `${engine}: the classes it works out`);
      assert.deepEqual(w.contradictions ?? [], [], engine);
    });
    // The overdue invoice is paid, a month goes by, and an invoice comes in that says no amount yet.
    await change(app, { op: 'join', label: 'Payment 9' }, { op: 'state', subject: 'Payment9', property: 'pays', object: 'Invoice105' }, { op: 'state', subject: 'Payment9', property: 'amountPaid', value: 640 },
      { op: 'join', label: 'Invoice 108' }, { op: 'state', subject: 'Invoice108', property: 'isBilledTo', object: 'Nadia' }, { op: 'state', subject: 'Invoice108', property: 'dueOn', value: '2027-01-20T00:00:00Z' });
    await change(app, { op: 'clock', at: '2027-02-01T09:00:00Z', running: false });
    await onEveryEngine(port, (w, engine) => {
      assert.deepEqual([number(w, 'Invoice105', 'amountOwed'), yes(w, 'Invoice105', 'isPaidInFull')], [0, true], engine);
      assert.deepEqual([...INVOICES, 'Invoice108'].filter((id) => yes(w, id, 'isOverdue')), ['Invoice103', 'Invoice106'], `${engine}: overdue by the first of February`);
      assert.deepEqual([are(w, 'OverdueInvoice'), are(w, 'CustomerInArrears')], [['Invoice103', 'Invoice106'], ['Owen', 'Ruth']], engine);
      assert.deepEqual([number(w, 'Invoice108', 'amountOwed'), yes(w, 'Invoice108', 'isPaidInFull') === true], [null, false], `${engine}: with no amount said, nothing is said to be owed or paid`);
      assert.deepEqual(the(w, CUSTOMERS, 'totalOwed'), { Nadia: 0, Owen: 749.5, Ruth: 200, Felix: 560 }, engine);
    });
  } finally { app.stop(); }
});

test('it opens in the Graph, with its invoices, payments and people drawn and no error on the page', { timeout: 600000 * SPEED_FACTOR }, async () => {
  const port = 44991, app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hubOf('the-ledger') } });
  const page = await openPage(`http://127.0.0.1:${port}/`, { timeoutMs: 60000 });
  try {
    await page.size(1500, 950);
    await page.until(`document.querySelector('#steps .step.here')?.dataset.view === 'Graph'`, 'the world opens on its Graph');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#steps .line-stops .step')].map((s) => s.dataset.view)`), ['Graph', 'Board', 'OntologyEditor', 'Validator', 'Docs']);
    await page.goto(`http://127.0.0.1:${port}/graph.html?frame=graph&backend=typescript`);
    await page.until(`document.querySelector('#graph .edge[data-edge="Payment1|pays|Invoice101"], #graph .edge[data-edge="Invoice101|isPaidBy|Payment1"]')`, 'a payment and the invoice it pays, joined');
    if (process.env.SHOTS_DIR) { await new Promise((r) => setTimeout(r, 1500)); await page.shot(path.join(process.env.SHOTS_DIR, 'the-ledger-graph.png'), { width: 1500, height: 950 }); }
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), [], 'the pages threw nothing');
  } finally { await page.close(); app.stop(); }
});
