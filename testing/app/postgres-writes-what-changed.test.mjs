// The Postgres engine writes only the rows that changed.
// Found 2026-12-20 (agent I, the scale test at 1,025 individuals): every change emptied every base table the engine mirrors and filled it
// again. The world's tables are laid whole after every change (every table's version moves), so each change was a whole load of the
// database: every cache the generated SQL keeps was emptied and refilled, and Postgres answered a world of 1,025 in 51 s after one parent
// link was taken away. rulebook-to-postgres refills only what a written row reaches; that is worth something only when only the changed
// rows are written. Now the engine inserts the rows that are new, updates the ones that differ and deletes the ones that are gone, each by
// the base table's primary key against what the database holds.
//
// Run: node --test testing/app/postgres-writes-what-changed.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { mirrorOf } from '../../app/lib/engines.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { freshDatabase, worldHub } from '../her-app/lib.mjs';

// Every row of every base table the engine fills, with the transaction that last wrote it (asked through the engine's own connections).
async function written(engine, tables) {
  const out = [];
  for (const t of tables) for (const r of (await engine.pool.query(`SELECT xmin::text::bigint AS x FROM ${t}`)).rows) out.push({ t, x: Number(r.x) });
  return out;
}
const xact = async (engine) => Number((await engine.pool.query('SELECT txid_current() AS x')).rows[0].x);
// The answers, row order aside (Postgres keeps no order a view does not ask for).
const sorted = (answers) => Object.fromEntries(Object.entries(answers).map(([t, rows]) => [t, rows && rows.map((r) => JSON.stringify(r)).sort()]));

test('a change of one row, with every table laid again, writes that row and no other, and every view says what a fresh load says', async () => {
  const ws = new Workspace(worldHub());
  const url = freshDatabase('erb_effortless_open_worlds_writes_what_changed');
  const engine = mirrorOf({ ws, databaseUrl: url, slug: 'effortless-open-worlds' });
  const fresh = [];
  try {
    await engine.answers();                                        // the rows mirrored once
    const bases = Object.values(await engine.mapping()).filter(Boolean).map((n) => n.base);
    const total = (await written(engine, bases)).length;
    assert.ok(total > 100, `the world has rows to keep (${total})`);

    // One row changed, and every table's version moved, as the world's tables are laid after every change. (Rows added and taken away:
    // testing/tables/tables-engines.test.mjs holds Postgres to TypeScript after every kind of change, and the scale test after a parent
    // link is taken away from a world of 1,025.)
    const rule = ws.rows('Rules')[0];
    ws.patch('Rules', rule.RuleId, { IsEnabled: !rule.IsEnabled });
    const before = await xact(engine);
    for (const name of Object.keys(ws.tables)) ws.touch(name);
    const after = await engine.answers();
    const rewritten = (await written(engine, bases)).filter((r) => r.x > before);
    assert.deepEqual(rewritten.map((r) => r.t), ['rules'], `rows written by the change: ${rewritten.length} of ${total} (${[...new Set(rewritten.map((r) => r.t))].join(', ')})`);

    // What the views say is what they say over a database loaded with the same rows from nothing.
    const other = mirrorOf({ ws, databaseUrl: freshDatabase('erb_effortless_open_worlds_writes_what_changed_fresh'), slug: 'effortless-open-worlds' });
    fresh.push(other);
    assert.deepEqual(sorted(after), sorted(await other.answers()));
  } finally { await engine.pool.end(); for (const e of fresh) await e.pool.end(); }
});
