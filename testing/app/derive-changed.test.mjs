// A value the world works out, changed: { op: 'derive', property, formula?, label? } (notes/the-graph-as-a-world-builder.md, 2027-01-01: "derive refuses an id the world has;
// changing a formula is a rails write of Properties.ValueFormula"). A formula the platform cannot compute is refused in words and the one there was stays.
// Run: node --test testing/app/derive-changed.test.mjs        (port 44945)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { worldOf, change, valueOf, hubOf, onEveryEngine } from './world.mjs';

test('the formula and the name of a worked-out value are changed, on every engine', { timeout: 600000 }, async () => {
  const port = 44945, app = await startApp({ port, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  try {
    await change(app, { op: 'join', label: 'Acme' }, { op: 'join', label: 'Inv 1' }, { op: 'join', label: 'Inv 2' }, { op: 'join', label: 'Pay 1' },
      { op: 'kind', label: 'has invoice', from: 'Customer', to: 'Invoice' }, { op: 'kind', label: 'has payment', from: 'Customer', to: 'Payment' },
      { op: 'kind', label: 'total', datatype: 'integer' }, { op: 'kind', label: 'amount', datatype: 'integer' });
    await change(app, { op: 'state', subject: 'Acme', property: 'hasInvoice', object: 'Inv1' }, { op: 'state', subject: 'Acme', property: 'hasInvoice', object: 'Inv2' }, { op: 'state', subject: 'Acme', property: 'hasPayment', object: 'Pay1' },
      { op: 'state', subject: 'Inv1', property: 'total', value: 100 }, { op: 'state', subject: 'Inv2', property: 'total', value: 50 }, { op: 'state', subject: 'Pay1', property: 'amount', value: 30 });
    const made = await change(app, { op: 'derive', label: 'amount owed', formula: 'SUM({{hasInvoice.total}})', datatype: 'number', of: 'Customer' });
    assert.deepEqual(made.kinds, ['amountOwed']);
    await onEveryEngine(port, (w, engine) => assert.equal(Number(valueOf(w, 'Acme', 'amountOwed')), 150, engine));
    await change(app, { op: 'derive', property: 'amountOwed', formula: '=SUM({{hasInvoice.total}}) - SUM({{hasPayment.amount}})' });
    await onEveryEngine(port, (w, engine) => assert.equal(Number(valueOf(w, 'Acme', 'amountOwed')), 120, engine));
    await change(app, { op: 'derive', property: 'amountOwed', label: 'still owes' });
    const row = async () => { const p = (await worldOf(app)).properties.find((x) => x.PropertyId === 'amountOwed'); return [p.Label, p.ValueFormula, p.Datatype, p.DomainClass]; };
    const was = ['still owes', '=SUM({{hasInvoice.total}}) - SUM({{hasPayment.amount}})', 'xsd:decimal', 'Customer'];
    assert.deepEqual(await row(), was);
    // the other things of it are said with op kind, which leaves the formula alone and refuses to make it a stated value
    await assert.rejects(change(app, { op: 'kind', property: 'amountOwed', single: false }), /worked out/);
    for (const [op, why] of [
      [{ op: 'derive', property: 'amountOwed', formula: 'SUM({{hasInvoce.total}})' }, /hasInvoce/],
      [{ op: 'derive', property: 'amountOwed', formula: ' ' }, /formula/],
      [{ op: 'derive', property: 'amountOwed' }, /Say what to change/],
      [{ op: 'derive', property: 'amountOwed', label: 'total' }, /kind of fact "total" already/],
      [{ op: 'derive', property: 'total', formula: '1 + 1' }, /total is stated, not worked out/],
      [{ op: 'derive', property: 'nobody', formula: '1 + 1' }, /nobody/],
      [{ op: 'derive', label: 'still owes', formula: '1 + 1' }, /kind of fact/],
    ]) await assert.rejects(change(app, op), why, JSON.stringify(op));
    assert.deepEqual(await row(), was, 'nothing refused changed anything');
    assert.equal(Number(valueOf(await worldOf(app), 'Acme', 'amountOwed')), 120);
  } finally { app.stop(); }
});
