// A datetime that names the same instant IS the same stated fact (2026-12-23). A world states `2026-12-21T17:10:00Z`; a file that goes out and comes back
// (the workbook through the hosted tools, OWL, LinkML) may spell the same instant `2026-12-21T17:10:00+00:00`, and a fact is keyed by its text, so the
// import un-stated the one and stated the other. A value that comes back is compared by its instant against what the world already states for that
// thing and property, and keeps the spelling the world has. Both ends must name a zone; a reading with none is only ever the same text.
const ZONED = /^(-?\d{4,}-\d{2}-\d{2})[T ](\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)(Z|[+-]\d{2}(?::?\d{2})?)$/;

export function instantOf(text) {
  if (typeof text !== 'string') return null;
  const found = ZONED.exec(text);
  if (!found) return null;
  let [, day, clock, zone] = found;
  if (clock.length === 5) clock += ':00';
  if (zone !== 'Z') zone = `${zone.slice(0, 3)}:${zone.slice(3).replace(':', '') || '00'}`;
  const at = Date.parse(`${day}T${clock}${zone}`);
  return Number.isNaN(at) ? null : at;
}

// back: the ontology that came back (tables by name, each with `data`); liveStatements: the rows the world states now.
// Each value fact of `back` that is a stated spelling's own instant under another spelling becomes that fact: it is renamed to the stored spelling, or,
// when the stored spelling's row came back as well (the base's row, un-stated because the file did not say it), it takes the file's word on that row.
export function keepStatedSpellings(back, liveStatements) {
  const dateTimes = new Set((back.Properties?.data ?? []).filter((p) => p.Datatype === 'xsd:dateTime').map((p) => p.PropertyId));
  if (!dateTimes.size || !Array.isArray(back.Statements?.data)) return;
  const stated = new Map();   // `${subject}|${property}` -> [{ text, at }]
  for (const row of liveStatements) {
    if (!dateTimes.has(row.Property) || row.ObjectValue == null) continue;
    const at = instantOf(row.ObjectValue);
    if (at === null) continue;
    const key = `${row.Subject}|${row.Property}`;
    stated.set(key, [...(stated.get(key) ?? []), { text: row.ObjectValue, at }]);
  }
  const byId = new Map(back.Statements.data.map((r) => [r.StatementId, r]));
  const absorbed = new Set();
  for (const row of back.Statements.data) {
    if (!dateTimes.has(row.Property) || row.ObjectValue == null) continue;
    const mine = stated.get(`${row.Subject}|${row.Property}`);
    if (!mine || mine.some((m) => m.text === row.ObjectValue)) continue;
    const at = instantOf(row.ObjectValue);
    const same = at === null ? null : mine.find((m) => m.at === at);
    if (!same) continue;
    const id = `${row.Subject}|${row.Property}|${same.text}`;
    const old = byId.get(id);
    if (old) { old.IsStated = old.IsStated === true || row.IsStated === true; absorbed.add(row); continue; }
    byId.delete(row.StatementId); byId.set(id, row);
    Object.assign(row, { StatementId: id, ObjectValue: same.text });
  }
  if (absorbed.size) back.Statements.data = back.Statements.data.filter((r) => !absorbed.has(r));
}
