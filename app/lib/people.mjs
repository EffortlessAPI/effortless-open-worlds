// The people who sign in, their worlds, and each world's versions (notes/service-plan.md).
//
// Three tables of the rulebook, kept in the front's own database (hub.mjs DATABASE_TABLES): AppUsers (the sign-in seed's people
// table), Worlds (a person's worlds) and RulebookVersions (a world's versions: World says which world, Number counts within it). The
// build makes them like any table; here they are found by name (dbtable.mjs), read from their views and written to their base
// tables, with plain SQL.
//
// Every statement is run by `run`, which is the sign-in seed's asSystem: on a published stage the app's connection is held to
// row-level security, and only a statement run that way is let through. Who may see what is decided HERE, in the WHERE of each
// statement and by the callers in routes/front.mjs (a person's own worlds; a template, an admin's world at its newest, is everybody's to read), never by the page.
import crypto from 'node:crypto';
import { upgraded } from './upgrades.mjs';
import { openTable } from './dbtable.mjs';

const USERS = ['AppUserId', 'EmailAddress', 'DisplayName', 'AppRole', 'IsActive'];
const WORLDS = ['WorldId', 'Label', 'AppUser', 'CreatedAt', 'StartedFrom'];
const VERSIONS = ['RulebookVersionId', 'Number', 'VersionName', 'Hash', 'SavedAt', 'BaseNumber', 'Engine', 'World', 'IsTemplate', 'SetAsideAt', 'RowsJson'];
const iso = (v) => (v ? new Date(v).toISOString() : null);

export function createPeople({ databaseUrl, run, adminRole }) {
  if (!adminRole) throw new Error('createPeople needs adminRole: the role whose worlds are the templates');
  const tables = { u: openTable({ databaseUrl, table: 'AppUsers', fields: USERS }), t: openTable({ databaseUrl, table: 'Worlds', fields: WORLDS }), v: openTable({ databaseUrl, table: 'RulebookVersions', fields: VERSIONS }) };
  const names = async () => ({ u: await tables.u.mapping(), t: await tables.t.mapping(), v: await tables.v.mapping() });
  const rows = async (sql, params) => (await run(sql, params)).rows;
  // A version without its rows, as home shows it.
  const house = (r) => ({ key: r.id, world: r.world, number: Number(r.number), name: r.name || null, hash: r.hash, savedAt: iso(r.saved_at), baseNumber: r.base === null ? null : Number(r.base), engine: r.engine || null, isTemplate: r.is_template === true });
  const houseColumns = (v) => `${v.col.RulebookVersionId} AS id, ${v.col.World} AS world, ${v.col.Number} AS number, ${v.col.VersionName} AS name, ${v.col.Hash} AS hash, ${v.col.SavedAt} AS saved_at, ${v.col.BaseNumber} AS base, ${v.col.Engine} AS engine, ${v.col.IsTemplate} AS is_template`;

  return {
    // Anyone with an email may have a world (owner, 2026-12-14): an address not seen before becomes a person, a member. Returns the person's key.
    async join({ email, name, role }) {
      const address = String(email ?? '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) throw new Error('That is not an email address');
      const { u } = await names();
      const found = await rows(`SELECT ${u.col.AppUserId} AS id FROM ${u.view} WHERE lower(${u.col.EmailAddress}) = $1`, [address]);
      if (found.length) return { id: found[0].id, created: false };
      const shown = String(name ?? '').trim() || address.split('@')[0];
      await run(`INSERT INTO ${u.base} (${USERS.map((f) => u.col[f]).join(', ')}) VALUES ($1, $1, $2, $3, true)`, [address, shown, role]);
      return { id: address, created: true };
    },
    async worldsOf(person) {
      const { t } = await names();
      return (await rows(`SELECT ${t.col.WorldId} AS id, ${t.col.Label} AS label, ${t.col.CreatedAt} AS created_at, ${t.col.StartedFrom} AS started_from FROM ${t.view} WHERE ${t.col.AppUser} = $1 ORDER BY ${t.col.CreatedAt}, ${t.col.WorldId}`, [person]))
        .map((r) => ({ id: r.id, label: r.label, createdAt: iso(r.created_at), startedFrom: r.started_from || null }));
    },
    // How many worlds, anybody's, were started from each template, and when the last was (owner, 2026-12-29: "a view count ... based on how many worlds were
    // started from it"): by the template's name, which a world says it was started from. Home sorts its templates by it.
    async templateUse() {
      const { t } = await names();
      return new Map((await rows(`SELECT ${t.col.StartedFrom} AS started_from, count(*)::int AS n, max(${t.col.CreatedAt}) AS last FROM ${t.view} WHERE ${t.col.StartedFrom} IS NOT NULL AND ${t.col.StartedFrom} <> '' GROUP BY ${t.col.StartedFrom}`))
        .map((r) => [r.started_from, { count: r.n, lastUsed: iso(r.last) }]));
    },
    async createWorld({ person, label, startedFrom }) {
      const { t } = await names(), id = crypto.randomUUID();
      await run(`INSERT INTO ${t.base} (${WORLDS.map((f) => t.col[f]).join(', ')}) VALUES ($1, $2, $3, now(), $4)`, [id, label, person, startedFrom ?? null]);
      return id;
    },
    async renameWorld({ person, world, label }) {
      const { t } = await names();
      const r = await run(`UPDATE ${t.base} SET ${t.col.Label} = $3 WHERE ${t.col.WorldId} = $1 AND ${t.col.AppUser} = $2`, [world, person, label]);
      if (r.rowCount !== 1) throw new Error('That is not one of your worlds');
    },
    // A world of the person's own goes, with every version of it (owner, 2026-12-15: "It should be easy to delete worlds"; the page asks first).
    async deleteWorld({ person, world }) {
      const { t, v } = await names();
      const mine = await rows(`SELECT 1 FROM ${t.view} WHERE ${t.col.WorldId} = $1 AND ${t.col.AppUser} = $2`, [world, person]);
      if (!mine.length) throw new Error('That is not one of your worlds');
      await run(`DELETE FROM ${v.base} WHERE ${v.col.World} = $1`, [world]);
      await run(`DELETE FROM ${t.base} WHERE ${t.col.WorldId} = $1 AND ${t.col.AppUser} = $2`, [world, person]);
    },
    // One house of the person's own goes (owner, 2026-12-15: "The versions are the things that should also be deletable, and then when the last version is
    // deleted, then the world should be deleted too"). Returns the world and whether it went with it.
    async deleteHouse({ person, key }) {
      const { t, v } = await names();
      const found = await rows(`SELECT ${v.col.World} AS world, ${v.col.Number} AS number FROM ${v.view} WHERE ${v.col.RulebookVersionId} = $1 AND ${v.col.World} IN (SELECT ${t.col.WorldId} FROM ${t.view} WHERE ${t.col.AppUser} = $2)`, [key, person]);
      if (!found.length) throw new Error('That is not one of your houses');
      const { world, number } = found[0];
      await run(`DELETE FROM ${v.base} WHERE ${v.col.RulebookVersionId} = $1`, [key]);
      const left = await rows(`SELECT 1 FROM ${v.view} WHERE ${v.col.World} = $1 AND ${v.col.SetAsideAt} IS NULL LIMIT 1`, [world]);
      if (!left.length) await this.deleteWorld({ person, world });
      return { world, number: Number(number), worldDeleted: !left.length };
    },
    // The engine a house of the person's own is opened on (owner, 2026-12-15: "Switching the runtime environment for a version should be saved with that
    // version"): its Engine, the one a Save records.
    async setEngine({ person, key, engine }) {
      const { t, v } = await names();
      const r = await run(`UPDATE ${v.base} SET ${v.col.Engine} = $3 WHERE ${v.col.RulebookVersionId} = $1 AND ${v.col.World} IN (SELECT ${t.col.WorldId} FROM ${t.view} WHERE ${t.col.AppUser} = $2)`, [key, person, engine]);
      if (r.rowCount !== 1) throw new Error('That is not one of your houses');
    },
    // Every version of a person's worlds, oldest first within each world.
    async housesOf(person) {
      const { t, v } = await names();
      return (await rows(`SELECT ${houseColumns(v)} FROM ${v.view} WHERE ${v.col.SetAsideAt} IS NULL AND ${v.col.World} IN (SELECT ${t.col.WorldId} FROM ${t.view} WHERE ${t.col.AppUser} = $1) ORDER BY ${v.col.Number}`, [person])).map(house);
    },
    // The versions offered to everybody to start a world from: every world of an admin, at its newest version (owner, 2026-12-15: "that user's worlds could
    // potentially serve as the templates ... the most recent version of the dev admin users"), with the world's name and whose it is. Oldest world first.
    async templates() {
      const { u, t, v } = await names();
      return (await rows(`SELECT DISTINCT ON (${v.col.World}) ${houseColumns(v)}, tw.${t.col.Label} AS world_label, tw.${t.col.CreatedAt} AS world_made, us.${u.col.DisplayName} AS by
        FROM ${v.view} JOIN ${t.view} tw ON tw.${t.col.WorldId} = ${v.view}.${v.col.World} JOIN ${u.view} us ON us.${u.col.AppUserId} = tw.${t.col.AppUser}
        WHERE ${v.view}.${v.col.SetAsideAt} IS NULL AND us.${u.col.AppRole} = $1
        ORDER BY ${v.col.World}, ${v.view}.${v.col.Number} DESC`, [adminRole]))
        .sort((a, b) => new Date(a.world_made) - new Date(b.world_made) || String(a.world).localeCompare(String(b.world)))
        .map((r) => ({ ...house(r), worldLabel: r.world_label, by: r.by }));
    },
    // The current version of each world whose world is of one type (the one row of Graphs in its rows says WorldType: the one its saving made current last,
    // by SavedAt, which a Save that IS a kept version sets again), of one person's worlds, or of every
    // admin's when no person is named: most recently saved first. The platform's catalog is the newest an admin saved of a world of type Administration
    // (owner, 2026-12-20: who an administrator's change to the catalog reaches is everyone).
    async newestOfType(type, { person = null } = {}) {
      const { u, t, v } = await names();
      return (await rows(`SELECT * FROM (SELECT DISTINCT ON (${v.col.World}) ${houseColumns(v)}, ${v.col.RowsJson} AS rows_json, tw.${t.col.Label} AS world_label, tw.${t.col.StartedFrom} AS started_from, us.${u.col.DisplayName} AS by, us.${u.col.AppUserId} AS owner
          FROM ${v.view} JOIN ${t.view} tw ON tw.${t.col.WorldId} = ${v.view}.${v.col.World} JOIN ${u.view} us ON us.${u.col.AppUserId} = tw.${t.col.AppUser}
          WHERE ${v.view}.${v.col.SetAsideAt} IS NULL AND ${person === null ? `us.${u.col.AppRole}` : `tw.${t.col.AppUser}`} = $2
          ORDER BY ${v.col.World}, ${v.view}.${v.col.SavedAt} DESC, ${v.view}.${v.col.Number} DESC) newest
        WHERE (newest.rows_json::jsonb -> 'Graphs' -> 0 ->> 'WorldType') = $1 ORDER BY newest.saved_at DESC, newest.id`, [type, person ?? adminRole]))
        .map((r) => ({ ...house(r), worldLabel: r.world_label, startedFrom: r.started_from || null, by: r.by, owner: r.owner }));
    },
    // The rows a world was begun with: its first version, set aside or not (what the world has changed since is measured from it).
    async firstOf(world) {
      const { v } = await names();
      const found = await rows(`SELECT ${v.col.RowsJson} AS rows FROM ${v.view} WHERE ${v.col.World} = $1 ORDER BY ${v.col.Number} LIMIT 1`, [world]);
      if (found.length !== 1) throw new Error(`The world ${world} has no version`);
      return upgraded(JSON.parse(found[0].rows));
    },
    // One version and whose it is; null when there is none.
    async house(key) {
      const { t, v } = await names();
      const found = await rows(`SELECT ${houseColumns(v)}, (SELECT ${t.col.AppUser} FROM ${t.view} WHERE ${t.col.WorldId} = ${v.view}.${v.col.World}) AS owner FROM ${v.view} WHERE ${v.col.RulebookVersionId} = $1 AND ${v.col.SetAsideAt} IS NULL AND ${v.col.World} IS NOT NULL`, [key]);
      return found.length ? { ...house(found[0]), owner: found[0].owner } : null;
    },
    async rowsOf(key) {
      const { v } = await names();
      const found = await rows(`SELECT ${v.col.RowsJson} AS rows FROM ${v.view} WHERE ${v.col.RulebookVersionId} = $1`, [key]);
      if (found.length !== 1) throw new Error('There is no such version');
      return upgraded(JSON.parse(found[0].rows));       // (in today's words: upgrades.mjs)
    },
    // A version kept in a world: the next number there. Rows that say what a version of that world says already are that version.
    async record({ world, name, hash, baseNumber, engine, rows: kept }) {
      const { v } = await names();
      const same = await rows(`SELECT ${houseColumns(v)} FROM ${v.view} WHERE ${v.col.World} = $1 AND ${v.col.Hash} = $2 AND ${v.col.SetAsideAt} IS NULL`, [world, hash]);
      // A Save of rows a kept version says already IS that version, saved again: it is the one the world's saving made current last (the platform's catalog
      // is the version of The Platform an admin's Save made current last: newestOfType), so its SavedAt is now (owner, 2026-12-21, of video 08).
      if (same.length) {
        const again = await rows(`UPDATE ${v.base} SET ${v.col.SavedAt} = now() WHERE ${v.col.RulebookVersionId} = $1 RETURNING ${v.col.SavedAt} AS saved_at`, [same[0].id]);
        return { ...house({ ...same[0], saved_at: again[0].saved_at }), kept: false };
      }
      const id = crypto.randomUUID();
      const made = await rows(`INSERT INTO ${v.base} (${['RulebookVersionId', 'Number', 'VersionName', 'Hash', 'SavedAt', 'BaseNumber', 'Engine', 'World', 'IsTemplate', 'RowsJson'].map((f) => v.col[f]).join(', ')})
        VALUES ($1, (SELECT coalesce(max(${v.col.Number}), 0) + 1 FROM ${v.base} WHERE ${v.col.World} = $2), $3, $4, now(), $5, $6, $2, false, $7) RETURNING ${v.col.Number} AS number`,
      [id, world, name || null, hash, baseNumber ?? null, engine ?? null, JSON.stringify(kept)]);
      return { key: id, world, number: Number(made[0].number), name: name || null, hash, baseNumber: baseNumber ?? null, engine: engine ?? null, isTemplate: false, kept: true };
    },
    /** A version said over again under its own number: only a new world's version 1, whose clock starts when it is first opened (routes/front.mjs). */
    async restate({ key, hash, rows: kept }) {
      const { v } = await names();
      await rows(`UPDATE ${v.base} SET ${v.col.Hash} = $2, ${v.col.RowsJson} = $3 WHERE ${v.col.RulebookVersionId} = $1 RETURNING ${v.col.Number} AS number`, [key, hash, JSON.stringify(kept)]);
    },
  };
}
