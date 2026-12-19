// The town's tables on Postgres need a database of the app's own beside its database (<the app's database>_tables: lib/tables-engine.mjs).
// A published stage's database server does not let the app make one: its role may read and write its own database and nothing else. There the
// tables are still computed by TypeScript and by the rules, the stored rulebook is still computed by Postgres, and asking Postgres for the
// tables says why it cannot, in words a person can act on, never a bare "permission denied".
//
// The stage's role is stood in for as held-to-rls.test.mjs does: a role of this machine's Postgres that owns nothing, is no superuser and may
// not create a database, which the app's connection takes.
//
// Run: node --test testing/tables/tables-need-a-database.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { startApp, freshDatabase } from '../her-app/lib.mjs';

const PORT = 43887, DB = `erb_talismans_towns_test_${PORT}`, ROLE = 'towns_test_no_createdb';
const psql = (db, q) => execFileSync('psql', ['-d', db, '-v', 'ON_ERROR_STOP=1', '-qAt', '-c', q], { encoding: 'utf8' }).trim();

test('where the app may not make a database, the tables are computed by TypeScript and the rules, and Postgres says why it cannot', async () => {
  freshDatabase(DB);
  if (psql('postgres', `SELECT 1 FROM pg_roles WHERE rolname = '${ROLE}'`) !== '1') psql('postgres', `CREATE ROLE ${ROLE} NOLOGIN NOCREATEDB`);
  psql(DB, `GRANT USAGE ON SCHEMA public, auth, app TO ${ROLE}; GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO ${ROLE};
    GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO ${ROLE}; GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public, auth, app TO ${ROLE};`);
  let app = null;
  try {
    app = await startApp({ engine: 'typescript', port: PORT, env: { DATABASE_URL: `postgresql://postgres@localhost:5432/${DB}?options=-c%20role%3D${ROLE}` } });
    const ask = async (url, engine) => { const r = await fetch(`http://127.0.0.1:${PORT}${url}`, { headers: { 'X-ERB-Backend': engine } }); return { status: r.status, body: await r.json() }; };
    const typescript = await ask('/api/town', 'typescript');
    assert.equal(typescript.status, 200, typescript.body.error);
    assert.ok(typescript.body.links.length > 5, 'TypeScript computes the town\'s tables');
    const hers = await ask('/api/page', 'postgres');
    assert.equal(hers.status, 200, hers.body.error);
    assert.ok(hers.body.facts.length > 0, 'and Postgres computes the stored rulebook, in the app\'s own database');
    const postgres = await ask('/api/town', 'postgres');
    assert.notEqual(postgres.status, 200, 'the tables cannot be on Postgres here');
    assert.match(postgres.body.error, /does not let this app make the database/, 'and the answer says why, in words');
    assert.match(postgres.body.error, new RegExp(`${DB}_tables`), 'naming the database it needed');
    assert.match(postgres.body.error, /TypeScript|rules/, 'and what computes the tables here');
    // asked again, it says the same (nothing half-made is kept and taken for the database)
    assert.match((await ask('/api/town', 'postgres')).body.error, /does not let this app make the database/);
    assert.equal((await ask('/api/town', 'typescript')).status, 200, 'and the other engines go on answering');
  } finally {
    if (app) app.stop();
    await new Promise((r) => setTimeout(r, 300));
    psql('postgres', `DROP DATABASE IF EXISTS ${DB} WITH (FORCE)`);
    psql('postgres', `DROP DATABASE IF EXISTS ${DB}_tables WITH (FORCE)`);
    psql('postgres', `DROP ROLE IF EXISTS ${ROLE}`);
  }
});
