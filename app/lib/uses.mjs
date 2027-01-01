// What has been used across the whole app, and when last: the pictures that were picked (owner, 2027-01-01: "a recently used list as well (globally for the app
// itself) so that if there are popular ones, they get moved to the top of the list in the platform") and the views that were opened from the view picker (the
// same day: "a recently used section sorted by most recent use"). Each is a table of the app's own database (the rulebook's PictureUses and ViewUses, hub.mjs
// DATABASE_TABLES), which a build's reset keeps (effortless.json keepAcrossDatabaseReset): how many times each was used, and when last. It is the app's own
// state and says nothing of any world. A picture is said by the id GET /api/pictures gives it (one of the library's, or '<world>/<portrait>' for another
// world's), a view by its visualizer's id in the catalog. They are two tables because one id can be both (Garage is a picture and a view), and the key of a
// table that a database already holds rows of stays what it was.
//
// The site and the tests' one world write their own database. A copy of the site (a person's engine: lib/copies.mjs) has a database of its own that goes
// with it, so what is used there is handed on, as its saved versions are: the front hands a copy what the app used last with each world it lays in it
// (handed), and takes what was used there when it takes what was saved (routes/front.mjs keepSaved).
import { openTable } from './dbtable.mjs';

// table: PictureUses or ViewUses; key: the field that says what was used (PictureUseId, ViewUseId).
export function createUses({ databaseUrl, table, key }) {
  const FIELDS = [key, 'Uses', 'LastUsedAt'];
  const { pool, mapping } = openTable({ databaseUrl, table, fields: FIELDS });
  let fromTheFront = [];            // (a copy: what the app had used when this world was handed over)
  const own = async () => {
    const { view, col } = await mapping();
    return (await pool.query(`SELECT ${col[key]} AS id, ${col.Uses} AS uses, ${col.LastUsedAt} AS last FROM ${view} ORDER BY ${col.LastUsedAt} DESC, ${col[key]}`)).rows
      .map((r) => ({ id: r.id, uses: Number(r.uses), last: new Date(r.last).toISOString() }));
  };
  return {
    // What was used in THIS database, newest first: [{ id, uses, last }].
    own,
    // The ids used in the whole app, as far as this process knows, newest first.
    async recent() {
      const last = new Map();
      for (const u of [...fromTheFront, ...(await own())]) if (!last.has(u.id) || last.get(u.id) < u.last) last.set(u.id, u.last);
      return [...last].sort(([a, x], [b, y]) => (x < y ? 1 : x > y ? -1 : a < b ? -1 : 1)).map(([id]) => id);
    },
    handed(uses) { fromTheFront = (uses ?? []).map(({ id, last }) => ({ id: String(id), last: new Date(last).toISOString() })); },
    // What was just used, in order; or uses made elsewhere, with how many and when ({ id, uses, last }).
    async add(uses) {
      if (!uses.length) return;
      const { base, col } = await mapping();
      for (const u of uses) {
        await pool.query(`INSERT INTO ${base} (${FIELDS.map((f) => col[f]).join(', ')}) VALUES ($1, $2, coalesce($3::timestamptz, clock_timestamp()))
          ON CONFLICT (${col[key]}) DO UPDATE SET ${col.Uses} = ${base}.${col.Uses} + EXCLUDED.${col.Uses}, ${col.LastUsedAt} = greatest(${base}.${col.LastUsedAt}, EXCLUDED.${col.LastUsedAt})`, [u.id, u.uses ?? 1, u.last ?? null]);
      }
    },
  };
}
