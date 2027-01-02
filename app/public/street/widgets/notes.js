// The notes under a visualizer: what the world holds, in words (owner, 2026-12-20: "There should be a default 'extra info' underneath the visualizer - or at
// the bottom of each visualizer - like the street view already does"). The Street writes its own (who lives where, the schools); every other visualizer
// gets these by default: a section for each class, whoever and whatever is most specifically of it (a class no other class of theirs is a kind of), each
// with what the world says of them: its links and its values, a conclusion in italics with the rules that drew it on hover (a working and a worked-out "no"
// are left out, as a card folds them away). Nothing is worked out here:
// the classes, links and values are the world's answer (GET /api/world) as it is. A visualizer may hand its own sections instead.
//   notesInto(main, view, { words, onPick, sections })     sections: [{ title, id?, empty?, lines: [{ id?, label, said?, tag?, tagClass?, lights? }] }]
//   (said: HTML; tag: a word in a pill after the name; lights: the ids a line is about, which the page lights with it: data-lives), or the default
import { esc } from '../scene/svg.js';
import { countsDown, clockText } from '../scene/countdown.js';
import { valueWords } from '../../time-words.js';

const STYLE = 'world-notes-style';

// The default sections: by narrowest class, in the world's own order of classes, and those of no class last.
export function defaultSections(view, words) {
  const classes = view.classes || [], order = new Map(classes.map((c, i) => [c.id, i]));
  const broader = (id) => { const out = new Set(); let c = classes.find((x) => x.id === id); while (c?.subClassOf && !out.has(c.subClassOf)) { out.add(c.subClassOf); c = classes.find((x) => x.id === c.subClassOf); } return out; };
  const label = (id) => view.individuals.find((i) => i.id === id)?.label ?? id;
  const classLabel = (id) => classes.find((c) => c.id === id)?.label ?? view.isA.find((m) => m.class === id)?.words ?? id;
  const groups = new Map();
  const formulaOf = (property) => (view.properties || []).find((p) => p.PropertyId === property)?.ValueFormula ?? '';
  const isWorking = (property) => (view.properties || []).find((p) => p.PropertyId === property)?.IsAWorking === true;
  const datatypeOf = (property) => (view.properties || []).find((p) => p.PropertyId === property)?.Datatype ?? null;      // (a moment is said as a time of day: time-words.js)
  for (const i of view.individuals) {
    const mine = [...new Set(view.isA.filter((m) => m.individual === i.id).map((m) => m.class))];
    const narrow = mine.filter((c) => !mine.some((o) => o !== c && broader(o).has(c))).sort((a, b) => (order.get(a) ?? 1e9) - (order.get(b) ?? 1e9));
    const key = narrow[0] ?? '';
    if (!groups.has(key)) groups.set(key, []);
    const facts = [
      ...view.links.filter((l) => l.subject === i.id).map((l) => ({ text: `${l.words || l.property} ${label(l.object)}`, stated: l.stated, rules: l.rules })),
      // (a count of seconds the world works out from NOW() is said as a clock reads it, as the train's tag and the lists say it: countdown.js)
      // (not listed, as on a card: a kind of fact the world marks as a working, its helper arithmetic; and a yes/no the world works out as no, since in an
      // open world a fact is true or not known. What somebody stated is theirs to say, whatever it says.)
      ...view.values.filter((v) => v.individual === i.id && !isWorking(v.property) && !(v.derived && datatypeOf(v.property) === 'xsd:boolean' && String(v.value) === 'false')).map((v) => ({ text: `${v.words || v.property} ${v.derived && /^\d+$/.test(String(v.value)) && countsDown(formulaOf(v.property)) ? clockText(Number(v.value)) : valueWords(v.value, datatypeOf(v.property), view.clock?.now ?? null)}`, stated: !v.derived, rules: [] })),
    ];
    const said = facts.map((f) => (f.stated ? esc(f.text) : `<i title="${esc((f.rules || []).map((r) => r.label ?? r).join(', '))}">${esc(f.text)}</i>`)).join(' · ');
    groups.get(key).push({ id: i.id, label: i.label ?? i.id, said });
  }
  return [...groups].sort(([a], [b]) => (a === '' ? 1 : b === '' ? -1 : (order.get(a) ?? 1e9) - (order.get(b) ?? 1e9)))
    .map(([c, lines]) => ({ title: c ? classLabel(c) : words('notes-unknown'), lines }));
}

export function notesInto(main, view, { words, onPick = null, sections = null } = {}) {
  if (!document.getElementById(STYLE)) {
    const s = document.createElement('style');
    s.id = STYLE;
    s.textContent = `.world-notes { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; margin: 12px; }
.world-notes section { background: #fff; border: 1px solid #d6dde4; border-radius: 12px; padding: 10px 14px; }
.world-notes h2 { margin: 0 0 6px; font: 700 13px/1.2 Figtree, system-ui, sans-serif; text-transform: uppercase; letter-spacing: .05em; color: #4b5866; }
.world-notes ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 6px; }
.world-notes li { padding: 4px 6px; border-radius: 8px; cursor: pointer; }
.world-notes li:hover, .world-notes li.picked { background: #ece8ff; }
.world-notes li b { font-weight: 600; }
.world-notes li small { display: block; color: #6b7682; }
.world-notes li.lit { background: #ece8ff; }
.world-notes .tag { display: inline-block; padding: 0 7px; border-radius: 999px; font-size: 0.75rem; font-weight: 600; background: #fff3c4; color: #6b4e00; margin-left: 6px; }
.world-notes .tag.empty { background: #e6e9ef; color: #4a5562; }
.world-notes .tag.walk { background: #dff3e6; color: #17603a; }
@media (prefers-color-scheme: dark) {
  .world-notes section { background: #162231; border-color: #33465a; } .world-notes h2, .world-notes li small { color: #9fb0c3; }
  .world-notes li:hover, .world-notes li.picked, .world-notes li.lit { background: #2a2a55; }
  .world-notes .tag { background: #4d3d00; color: #ffe08a; } .world-notes .tag.walk { background: #17402a; color: #9be3b4; }
}`;
    document.head.append(s);
  }
  let box = document.querySelector('.world-notes');
  if (!box) {
    box = document.createElement('div');
    box.className = 'world-notes';
    box.addEventListener('click', (e) => { const li = e.target.closest('[data-thing]'); if (li && onPick) onPick(li.dataset.thing); });
    (document.getElementById('under-list') ?? main).insertBefore(box, document.getElementById('view-terms'));      // (in the list docked under the picture, where the page has one: scene/room.js)
  }
  const all = sections ?? defaultSections(view, words);
  const html = all.filter((s) => s.lines.length || s.empty).map((s) => `<section><h2>${esc(s.title)}</h2><ul${s.id ? ` id="${esc(s.id)}"` : ''}>${s.lines.map((l) =>
    `<li${l.id ? ` data-thing="${esc(l.id)}"` : ''}${l.lights ? ` data-lives="${esc(l.lights.join(' '))}"` : ''}><b>${esc(l.label)}</b>${l.tag ? `<span class="tag${l.tagClass ? ` ${esc(l.tagClass)}` : ''}">${esc(l.tag)}</span>` : ''}${l.said ? `<small>${l.said}</small>` : ''}</li>`).join('')
    || `<li>${esc(s.empty)}</li>`}</ul></section>`).join('');
  if (box.__html !== html) { box.__html = html; box.innerHTML = html; }
  return box;
}
