// The handbook (see index.html): what the world's rules say, in sentences, as they stand. A chapter is a class and the classes under it that the world works out; an entry is one of those: the
// meaning its definition states, then each of the words that meaning turns on, read from the rows that say what the word is (an axiom, a value's formula, a class), then whom it holds of now.
// The page concludes nothing. What it cannot put in words (a formula of another shape) it leaves to the rows, and says nothing about.
import { desk } from '../kitchen/desk.js';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), blank = (v) => v == null || v === '', list = (v) => (blank(v) ? [] : String(v).split(/,\s*/));
const AGGREGATE = /^=(MAX|MIN|SUM)\(\{\{(\w+)\.(\w+)\}\}\)$/, COMPARE = /^=\{\{(\w+)\}\}\s*(>=|<=|>|<)\s*\{\{(\w+)\}\}$/;

// The book as rows: [{ id, label, entries: [{ id, label, meaning, notes: [{ id, word, says: [part...] }], now: [individual...] }] }]. Each part has a key, so the page knows which one is new.
export function handbookOf(view) {
  const props = new Map(view.properties.map((p) => [p.PropertyId, p])), classes = new Map(view.classes.map((c) => [c.id, c])), defs = new Map(view.definitions.map((d) => [d.ClassDefinitionId, d]));
  const name = (p) => props.get(p)?.Label ?? p, kind = (c) => classes.get(c)?.label ?? defs.get(c)?.Label ?? c, thing = (i) => view.individuals.find((x) => x.id === i)?.label ?? i;
  const members = (c) => view.isA.filter((m) => m.class === c).map((m) => String(m.individual));
  // the words a definition turns on, each once, in the order it is met
  const notesOf = (d) => {
    const notes = new Map();
    const note = (id, word, says) => { if (!notes.has(id) && says.length) notes.set(id, { id, word, says }); };
    const facts = (p, from) => { const said = view.values.filter((v) => v.property === p && v.derived !== true && !blank(v.value)); if (from && said.length) note(`facts:${p}`, name(p), said.map((v) => ({ key: `${v.individual}:${v.value}`, fact: [thing(v.individual), String(v.value)] }))); };
    const property = (p, n = 0) => {
      const row = props.get(p); if (!row || n > 6 || notes.has(p)) return;
      const agg = AGGREGATE.exec(row.ValueFormula ?? ''), cmp = COMPARE.exec(row.ValueFormula ?? '');
      if (agg) { note(p, row.Label, [{ key: 'agg', words: `handbook-${agg[1].toLowerCase()}`, values: { link: name(agg[2]), value: name(agg[3]) } }]); property(agg[2], n + 1); facts(agg[3], agg[1] === 'MIN'); return; }
      if (cmp) { note(p, row.Label, [{ key: 'cmp', words: cmp[2].startsWith('>') ? 'handbook-more' : 'handbook-less', values: { a: name(cmp[1]), b: name(cmp[3]) } }]); property(cmp[1], n + 1); property(cmp[3], n + 1); return; }
      // a kind of link that others are kinds of, or that two links in a row come to
      const ways = view.axioms.filter((a) => (a.kind === 'subproperty' && a.first === p) || (a.kind === 'chain' && a.property === p));
      if (ways.length) note(p, row.Label, ways.map((a) => ({ key: a.id, way: true, ...(a.kind === 'chain' ? { words: 'handbook-chain', values: { first: name(a.first), second: name(a.second) } } : { text: name(a.property) }) })));
      for (const a of ways) for (const q of a.kind === 'chain' ? [a.first, a.second] : [a.property]) { const said = view.links.filter((l) => l.property === q && l.stated === true); if (a.kind === 'chain' && q === a.second && q !== p && said.length) note(`links:${q}`, name(q), said.map((l) => ({ key: `${l.subject}~${l.object}`, pair: [thing(l.subject), thing(l.object)] }))); }
    };
    const aClass = (c) => { if (defs.has(c)) return; const who = members(c); note(`class:${c}`, kind(c), who.map((i) => ({ key: i, text: thing(i) }))); };
    if (d.OnProperty) property(d.OnProperty);
    for (const c of [d.SomeValuesFrom, d.AllValuesFrom, d.OnClass].filter((x) => !blank(x))) aClass(c);
    return [...notes.values()];
  };
  const chapters = new Map();
  for (const d of view.definitions.slice().sort((a, b) => Number(b.SortOrder ?? 0) - Number(a.SortOrder ?? 0))) {
    const c = classes.get(d.ClassDefinitionId); if (c && c.in === false) continue;
    const top = c?.subClassOf ?? list(d.IntersectionOf)[0] ?? d.ClassDefinitionId; if (!chapters.has(top)) chapters.set(top, { id: top, label: kind(top), entries: [] });
    chapters.get(top).entries.push({ id: d.ClassDefinitionId, label: d.Label ?? c?.label ?? d.ClassDefinitionId, meaning: blank(d.Meaning) ? null : d.Meaning, notes: notesOf(d), now: members(d.ClassDefinitionId).map((i) => ({ id: i, label: thing(i), image: view.individuals.find((x) => x.id === i)?.image ?? null })) });
  }
  return [...chapters.values()];
}

const seen = new Map();     // what each place on the page said at the last look: key -> text, so that only what is new is marked
let first = true;
desk('Handbook', ({ view, plan, words, $ }) => {
  $('of').textContent = view.world.Label; $('title').textContent = document.title = words('handbook-title'); $('lede').textContent = words('handbook-lede');
  const now = new Map(), fresh = (key, text) => { now.set(key, text); return !first && seen.get(key) !== text ? ' class="new"' : ''; };
  const say = (p) => (p.fact ? words('handbook-fact', { who: p.fact[0], what: p.fact[1] }) : p.pair ? words('handbook-pair', { who: p.pair[0], what: p.pair[1] }) : p.words ? words(p.words, p.values) : p.text);
  const note = (e, n) => { const or = `, ${words('handbook-or')} `, sep = n.says[0].way ? or : n.says[0].fact || n.says[0].pair ? '; ' : ', ';
    return `<li data-note="${esc(n.id)}"${fresh(`${e.id}/${n.id}`, n.word)}><b>${esc(n.word)}</b> <span class="says">${n.says.map((p, i) => { const t = say(p); return `<span data-part="${esc(p.key)}"${fresh(`${e.id}/${n.id}/${p.key}`, t)}>${i ? esc(sep) : ''}${esc(t)}</span>`; }).join('')}</span></li>`; };
  $('book').innerHTML = plan.length ? plan.map((c) => `<section data-chapter="${esc(c.id)}"><h2>${esc(c.label)}</h2>${c.entries.map((e) => `<article data-entry="${esc(e.id)}"${fresh(e.id, e.label)}><h3>${esc(e.label)}</h3>${e.meaning ? `<p class="meaning"><span${fresh(`${e.id}/meaning`, e.meaning)}>${esc(e.meaning)}</span></p>` : ''}${e.notes.length ? `<ul class="notes">${e.notes.map((n) => note(e, n)).join('')}</ul>` : ''}
    <p class="now"><span class="label">${esc(words(e.now.length ? 'handbook-now' : 'handbook-now-none'))}</span>${e.now.map((i) => `<span data-who="${esc(i.id)}"${fresh(`${e.id}/now/${i.id}`, i.label)}>${i.image ? `<img src="${esc(i.image)}" alt="">` : ''}${esc(i.label)}</span>`).join('')}</p></article>`).join('')}</section>`).join('') : `<p class="none">${esc(words('handbook-none'))}</p>`;
  seen.clear(); for (const [k, v] of now) seen.set(k, v); first = false;
}, { plan: handbookOf, drawn: (p) => [p] });
window.handbook = { of: handbookOf };
