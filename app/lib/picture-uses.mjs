// The pictures that have been picked, across the whole app (owner, 2027-01-01: "a recently used list as well (globally for the app itself) so that if there
// are popular ones, they get moved to the top of the list in the platform"): how many times each, and when last. It is the app's own state and says nothing of
// any world, so it is a table of the app's own database (the rulebook's PictureUses, hub.mjs DATABASE_TABLES), which a build's reset keeps (effortless.json
// keepAcrossDatabaseReset). A picture is said by the id GET /api/pictures gives it: one of the library's, or '<world>/<portrait>' for another world's.
//
// The site and the tests' one world write their own database. A copy of the site (a person's engine: lib/copies.mjs) has a database of its own that goes
// with it, so what is picked there is handed on, as its saved versions are: the front hands a copy what the app used last with each world it lays in it
// (handed), and takes what was picked there when it takes what was saved (routes/front.mjs keepSaved).
import { openTable } from './dbtable.mjs';

const FIELDS = ['PictureUseId', 'Uses', 'LastUsedAt'];

export function createPictureUses({ databaseUrl }) {
  const { pool, mapping } = openTable({ databaseUrl, table: 'PictureUses', fields: FIELDS });
  let fromTheFront = [];            // (a copy: what the app had used when this world was handed over)
  const own = async () => {
    const { view, col } = await mapping();
    return (await pool.query(`SELECT ${col.PictureUseId} AS id, ${col.Uses} AS uses, ${col.LastUsedAt} AS last FROM ${view} ORDER BY ${col.LastUsedAt} DESC, ${col.PictureUseId}`)).rows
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
    // Pictures that were just picked, in order; or uses made elsewhere, with how many and when ({ id, uses, last }).
    async add(uses) {
      if (!uses.length) return;
      const { base, col } = await mapping();
      for (const u of uses) {
        await pool.query(`INSERT INTO ${base} (${FIELDS.map((f) => col[f]).join(', ')}) VALUES ($1, $2, coalesce($3::timestamptz, clock_timestamp()))
          ON CONFLICT (${col.PictureUseId}) DO UPDATE SET ${col.Uses} = ${base}.${col.Uses} + EXCLUDED.${col.Uses}, ${col.LastUsedAt} = greatest(${base}.${col.LastUsedAt}, EXCLUDED.${col.LastUsedAt})`, [u.id, u.uses ?? 1, u.last ?? null]);
      }
    },
  };
}
