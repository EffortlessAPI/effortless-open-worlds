// A message about the app's database names the database, never its address: the address carries the password. On 2026-12-27 the published site's
// public /api/health said "the database at postgresql://<user>:<password>@bases.effortlessapi.com:5432/<name> has no vw_* views", so anybody who
// asked the site's health read the password of its database.
// Holds: the Postgres engine's status (which /api/health and the engines' comparison show) and the table the app keeps in its database (versions,
// edits) say the database's name, and not the password, when the database has no views and when it cannot be reached.
// Run: node --test testing/app/no-password-in-messages.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { mirrorOf } from '../../app/lib/engines.mjs';
import { openTable } from '../../app/lib/dbtable.mjs';

const SECRET = 'n0t-a-real-password-7d1e';
// Postgres here takes anybody named postgres, so a password in the address is not checked: the `postgres` database is reached and has no vw_* views.
const NO_VIEWS = `postgresql://postgres:${SECRET}@localhost:5432/postgres`;
// Nothing listens on port 1.
const UNREACHABLE = `postgresql://someone:${SECRET}@127.0.0.1:1/erb_somewhere`;

async function statusOf(databaseUrl) {
  const engine = mirrorOf({ ws: {}, databaseUrl, slug: 'project' });
  try { return await engine.status(); } finally { await engine.pool.end(); }
}

test('the Postgres engine says which database has no views, without its password', async () => {
  const status = await statusOf(NO_VIEWS);
  assert.equal(status.ok, false);
  assert.match(status.reason, /no vw_\* views/);
  assert.match(status.reason, /\bpostgres\b/);
  assert.ok(!status.reason.includes(SECRET), `the reason carries the password: ${status.reason}`);
});

test('the Postgres engine says which database it cannot reach, without its password', async () => {
  const status = await statusOf(UNREACHABLE);
  assert.equal(status.ok, false);
  assert.match(status.reason, /erb_somewhere/);
  assert.ok(!status.reason.includes(SECRET), `the reason carries the password: ${status.reason}`);
});

test('a table the app keeps in its database is refused without the password', async () => {
  for (const databaseUrl of [NO_VIEWS, UNREACHABLE]) {
    const table = openTable({ databaseUrl, table: 'Versions', fields: ['VersionId'] });
    try {
      const e = await table.mapping().then(() => null, (err) => err);
      assert.ok(e, `the mapping of ${databaseUrl.replace(SECRET, '***')} did not fail`);
      assert.ok(!e.message.includes(SECRET), `the error carries the password: ${e.message}`);
    } finally { await table.pool.end(); }
  }
});
