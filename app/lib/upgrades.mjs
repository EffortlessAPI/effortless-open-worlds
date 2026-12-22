// A saved world is brought to the platform as it is now, when it is read.
//
// A version's rows never change once saved (they are named by their hash), and the platform moves on: a page gets another address, a
// table another name. So what a version's rows say in the platform's OLD words is said in today's as the rows are read out of the
// database (people.rowsOf, versions.rowsOf), by the upgrades below, in the order they were made. Each is small, says the date and the
// reason, and is held by a test with rows saved before it. Nothing is written back: the saved rows stay what they were, and a Save of the
// upgraded rows is a new version like any other.
//
// This is about a SAVED world's rows only. A page, a route or a file of before gets no alias here or anywhere: it is gone.
//
// rows: { <Table>: [row, ...] }, as a version keeps them. An upgrade returns the rows (it may change them in place).
const statementId = (s) => [s.Subject, s.Property, s.ObjectThing ?? s.ObjectValue].join('|');

export const UPGRADES = [
  {
    since: '2026-12-22',
    what: 'the pages a view frames lost /v1/ (the previous app is gone): a catalog saved before states them as /v1/admin.html, /v1/concepts.html, /v1/editor.html',
    apply(rows) {
      for (const s of rows.Statements ?? []) {
        if (s.Property !== 'hasPage' || typeof s.ObjectValue !== 'string' || !s.ObjectValue.startsWith('/v1/')) continue;
        s.ObjectValue = s.ObjectValue.slice('/v1'.length);
        s.StatementId = statementId(s);
      }
      return rows;
    },
  },
  {
    since: '2026-12-22',
    what: 'the pages lost /v2/ (there is one app, at the site\'s own addresses): a catalog saved before states a visualizer\'s page as /v2/street/, /v2/graph.html?frame=graph ...',
    apply(rows) {
      for (const s of rows.Statements ?? []) {
        if (s.Property !== 'hasPage' || typeof s.ObjectValue !== 'string' || !s.ObjectValue.startsWith('/v2/')) continue;
        s.ObjectValue = s.ObjectValue.slice('/v2'.length);
        s.StatementId = statementId(s);
      }
      return rows;
    },
  },
  {
    since: '2026-12-22',
    what: 'a town became one type of world: the world row\'s TownId, TownDescription and TownSource are WorldId, WorldDescription and WorldSource, and a built-in world\'s portraits are keyed world:<id> (they were town:<id>)',
    apply(rows) {
      for (const g of rows.Graphs ?? []) {
        for (const [was, now] of [['TownId', 'WorldId'], ['TownDescription', 'WorldDescription'], ['TownSource', 'WorldSource']]) {
          if (was in g) { if (!(now in g)) g[now] = g[was]; delete g[was]; }
        }
      }
      const page = (v) => (typeof v === 'string' && v.startsWith('town:') ? `world:${v.slice('town:'.length)}` : v);
      for (const p of rows.Portraits ?? []) if ('Page' in p) p.Page = page(p.Page);
      for (const thing of rows.Things ?? []) if ('PortraitPage' in thing) thing.PortraitPage = page(thing.PortraitPage);
      return rows;
    },
  },
];

export function upgraded(rows) {
  return UPGRADES.reduce((r, u) => u.apply(r), rows);
}
