// The three counts of a world, each opening its list: what is STATED (the facts that are on record), what FOLLOWS (what the rules conclude from them, and the values a
// formula works out) and what is DEFINED (the classes the world works out). The one drawing of them, in the street (beside the world's name) and in every other
// visualizer (a bar of its own, top right, left of the world's bar; owner, 2026-12-22: "a Statements, Conclusions drop down like the town tab has, so that if something is
// 'active' on the screen (either from the graph or the visualizer itself) we can hover over those and see those facts highlighted ... tell us everything that was stated
// and then what follows from it. Those concrete values are helpful in the video narration").
//
// Nothing here works a fact out: the facts are WorldTools.facts(view), the world's own answer (GET /api/world). While somebody or something is picked (on the picture or
// on the graph beside it) each list is the facts that name it; let go, the whole world's. A line pointed at is lit on the picture (`draw`), a click keeps it lit until it
// is clicked again, and a line that follows says which rules conclude a fact of its kind.
//
//   const facts = factsBar({ tools, words, view: () => view, picked: () => Pick.picked(), draw: (chosen) => {...}, edit: { unstate, plus } });
//   facts.render()            (the world changed: the counts and the open list are drawn from it again; a visualizer calls it after every look)
//   facts.open('follows')     (for a film: the list that follows is open)      facts.pin(key, on)      facts.facts()      facts.chosen()      facts.place('left' | 'right')
//
//   tools     WorldTools (world-tools.js; `await loadTools()` brings it to a page that did not load it)
//   words     (key, values) => the page's own text (a WorldTexts row)
//   draw      (chosen) lights the chosen facts [{ key, kind, subject, property, object, words, list: 'stated' | 'follows' | 'defined' }] on the picture; [] lets them go
//   bar, box  the elements to draw into (the street has its own, in its header); none given, they are made, fixed to the window
//   edit      { unstate(fact), plus(anchor, subject) }: only the street changes the world from these lists (a trash can on a stated line, a + beside its name)
//   watch     true: look at what is picked every third of a second and draw the lists again when it changed (a visualizer's pick is its own; the street says so itself)
//   readAt    () => the instant (ms) the page's look at the world is read as of (the page's own, when it keeps its clock steady: clock.js steadyReadAt), so a count in
//             the lists moves on with the page's clock and its own counts; none given, the moment the lists were drawn from a new look
import { passed, countsDown, countAt, clockText } from './countdown.js';
import { valueWords } from '../../time-words.js';

const STYLE = 'world-facts-style';
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export const loadTools = () => new Promise((resolve, reject) => {
  if (window.WorldTools) return resolve(window.WorldTools);
  const s = document.createElement('script');
  s.src = '/world-tools.js'; s.onload = () => resolve(window.WorldTools); s.onerror = () => reject(new Error('/world-tools.js did not load'));
  document.head.append(s);
  return undefined;
});

const FACTS = [['stated', 'stated-title', 'stated-tag'], ['follows', 'inferences-title', 'concluded-tag'], ['defined', 'defined-title', 'defined-tag']];

export function factsBar({ tools, words, view, readAt = null, picked = () => null, draw = () => {}, bar = null, box = null, edit = null, watch = false }) {
  if (!document.getElementById(STYLE)) {
    const link = document.createElement('link');
    link.id = STYLE; link.rel = 'stylesheet'; link.href = new URL('./factsbar.css', import.meta.url).href;
    document.head.append(link);
  }
  if (!bar) { bar = document.createElement('div'); bar.id = 'world-facts'; bar.className = 'world-facts fixed'; bar.hidden = true; document.body.append(bar); }
  if (!box) { box = document.createElement('div'); box.id = 'facts-pop'; box.className = 'facts-pop fixed'; box.setAttribute('role', 'dialog'); box.hidden = true; document.body.append(box); }
  let open = null, now = null, hover = null, byHover = false, timer = null, drawn = null, lookedAt = 0, seenView = null;
  const shownLeft = new Map();         // 'key' -> the count as it stands (a value that counts down between looks: scene/countdown.js)
  const ruleFilter = new Set();         // rules whose conclusions the follows list is kept to (their icons in its header)
  const pinned = new Set();
  const put = (el, html) => { if (el.__html !== html) { el.__html = html; el.innerHTML = html; } };       // drawn again only when it says something else (a look every few seconds must not undo a hover)
  const factOf = (key) => { for (const [kind] of FACTS) { const f = now?.[kind].find((x) => x.key === key); if (f) return { ...f, list: kind }; } return null; };
  const chosen = () => [...new Set([...pinned, ...(hover ? [hover] : [])])].map(factOf).filter(Boolean);
  const lit = () => draw(chosen(), now);

  function render() {
    const v = view();
    if (!v?.texts || !Array.isArray(v.links)) { bar.hidden = true; box.hidden = true; return; }
    now = tools.facts(v);
    if (v !== seenView) { seenView = v; lookedAt = Date.now(); }
    const at0 = () => (readAt ? readAt() : lookedAt);
    const who = picked();
    drawn = who;
    for (const key of [...pinned]) if (!factOf(key)) pinned.delete(key);
    if (hover && !factOf(hover)) hover = null;
    bar.hidden = false;
    put(bar, FACTS.map(([kind, title, tag]) => `<button type="button" class="fact-count ${kind}${open === kind ? ' open' : ''}" data-facts="${kind}" aria-expanded="${open === kind}" title="${esc(words(title))}"><b>${now[kind].length}</b> ${esc(words(tag))}</button>`).join(''));
    box.hidden = !open;
    if (open) {
      const [kind, title] = FACTS.find((x) => x[0] === open), all = now[kind];
      const used = kind === 'follows' ? [...new Map(all.flatMap((f) => f.rules).map((r) => [r.id, r])).values()] : [];
      for (const id of [...ruleFilter]) if (!used.some((r) => r.id === id)) ruleFilter.delete(id);
      // The lists follow the one picked (on the picture or on the graph beside it; owner, 2026-12-19: "The conclusions and stated facts are not following the
      // currently selected thing"): while somebody or something is picked, each list is the facts that name it; let go, the whole world again.
      const rows = (kind === 'follows' && ruleFilter.size ? all.filter((f) => f.rules.some((r) => ruleFilter.has(r.id))) : all)
        .filter((f) => !who || f.subject === who || (f.kind !== 'value' && f.object === who));
      const chips = used.length > 1 ? `<span class="rule-chips">${used.map((r) => `<button type="button" class="rule-chip${ruleFilter.has(r.id) ? ' on' : ''}" data-rule-filter="${esc(r.id)}" aria-pressed="${ruleFilter.has(r.id)}" title="${esc(`${r.label}: ${r.explanation}`)}">${esc(r.glyph || r.label)}</button>`).join('')}</span>` : '';
      // (a value worked out by its formula says so, with the formula on hover: it is concluded by no rule)
      const formulaOf = (f) => (v.properties || []).find((p) => p.PropertyId === f.property)?.ValueFormula ?? '';
      const by = (f) => (kind === 'follows' && f.derived ? `<i class="by" title="${esc(words('derived-title', { formula: formulaOf(f) }))}">${esc(words('derived-tag'))}</i>` : kind === 'follows' ? f.rules.map((r) => `<i class="by" title="${esc(`${words('concluded-by', { rule: r.label })} ${r.explanation}`)}">${esc(r.glyph || r.label)}</i>`).join('')
        : kind === 'defined' && f.definition ? `<i class="by" title="${esc(f.definition.Meaning || '')}">≡</i>` : '');
      // (a value worked out as the seconds from NOW() to an instant counts down every second between two looks, as a card's does, read as a clock reads it)
      const counts = (f) => {
        if (!f.derived || !/^\d+$/.test(String(f.value)) || !countsDown(formulaOf(f))) return null;
        const at = `${f.subject}|${f.property}`, gone = passed(v.clock, at0()), from = countAt(shownLeft.get(at), Number(f.value), gone, v.clock?.running ? v.clock.speed : 1);
        const n = Math.max(0, Math.ceil(from - gone)); shownLeft.set(at, n);
        return `<span class="count-down" data-key="${esc(at)}" data-left="${from}" data-seconds="${n}">${clockText(n)}</span>`;
      };
      // (what a fact says of its subject: who, which class, or a value as a person reads it; a moment as a time of day, time-words.js)
      const said = (f) => (f.kind === 'value' ? valueWords(f.value, (v.properties || []).find((p) => p.PropertyId === f.property)?.Datatype ?? null, v.clock?.now ?? null) : f.objectLabel);
      const more = (f) => (kind === 'follows' ? f.rules.map((r) => `${r.label}: ${r.explanation}`).join(' ') : kind === 'defined' ? f.definition?.Meaning ?? '' : '');
      const plus = kind === 'stated' && edit?.plus ? `<button type="button" class="fact-plus" data-stated-plus title="${esc(words('fact-pop-title'))}" aria-label="${esc(words('fact-pop-title'))}">+</button>` : '';
      const trash = (f) => (kind === 'stated' && edit?.unstate ? `<button type="button" class="trash" data-unstate="${esc(f.key)}" title="${esc(words('fact-trash'))}" aria-label="${esc(words('fact-trash'))}">${tools.TRASH}</button>` : '');
      put(box, `<div class="facts-head"><b>${esc(words(title))}</b><span class="ss-count">${rows.length}</span>${plus}${chips}<button type="button" class="x" data-facts-close aria-label="${esc(words('close'))}">×</button></div>` +
        (rows.length ? `<ul>${rows.map((f) => `<li class="fact ${kind}${pinned.has(f.key) ? ' pinned' : ''}" data-fact="${esc(f.key)}" data-rules="${esc(f.rules.map((r) => r.id).join(' '))}"><span class="f-line"><span class="f-text"><b>${esc(f.subjectLabel)}</b> ${esc(f.words)} <b>${counts(f) ?? esc(said(f))}</b></span>${by(f)}` +
          `${trash(f)}</span>${more(f) ? `<small class="f-why">${esc(more(f))}</small>` : ''}</li>`).join('')}</ul>`
          : kind === 'follows' ? `<p class="none">${esc(words('none-concluded'))}</p>` : ''));
    }
    lit();
  }
  const close = () => { open = null; byHover = false; hover = null; render(); };

  // Pointed at, a count opens its list (owner, 2026-12-18: "a popup or hover where we can see the facts stated, and another one for the inferences"); it goes when the
  // pointer is more than half an inch (48 px) from the count and the list. A click keeps it open, and a click again closes it.
  bar.addEventListener('pointerover', (e) => {
    const b = e.target.closest?.('[data-facts]'); if (!b || open === b.dataset.facts) return;
    clearTimeout(timer); timer = setTimeout(() => { if (open && !byHover) return; open = b.dataset.facts; byHover = true; hover = null; render(); }, 120);
  });
  bar.addEventListener('pointerout', (e) => { if (e.target.closest?.('[data-facts]')) clearTimeout(timer); });
  document.addEventListener('pointermove', (e) => {
    if (!open || !byHover) return;
    const near = (el) => { const r = el.getBoundingClientRect(); return e.clientX > r.left - 48 && e.clientX < r.right + 48 && e.clientY > r.top - 48 && e.clientY < r.bottom + 48; };
    if (!near(box) && !near(bar)) close();
  });
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-facts]'); if (!b) return;
    clearTimeout(timer);
    if (open === b.dataset.facts && byHover) { byHover = false; return; }
    open = open === b.dataset.facts ? null : b.dataset.facts; byHover = false; hover = null; render();
  });
  box.addEventListener('click', (e) => {
    if (e.target.closest('[data-facts-close]')) return close();
    const plus = e.target.closest('[data-stated-plus]');
    if (plus) { byHover = false; edit.plus(plus, picked()); return undefined; }
    const rc = e.target.closest('[data-rule-filter]');
    if (rc) { const id = rc.dataset.ruleFilter; if (ruleFilter.has(id)) ruleFilter.delete(id); else ruleFilter.add(id); return render(); }
    const un = e.target.closest('[data-unstate]');
    if (un) { const f = factOf(un.dataset.unstate); return f ? edit.unstate(f) : undefined; }
    const li = e.target.closest('[data-fact]'); if (!li) return undefined;
    if (pinned.has(li.dataset.fact)) pinned.delete(li.dataset.fact); else pinned.add(li.dataset.fact);
    return render();
  });
  // A rule's icon pointed at lights the conclusions it drew (a class on the lines, so the list is not drawn again under the pointer).
  const lightRule = (id) => { box.classList.toggle('lighting', !!id); for (const li of box.querySelectorAll('.fact')) li.classList.toggle('lit', !!id && (li.dataset.rules || '').split(' ').includes(id)); };
  box.addEventListener('pointerover', (e) => lightRule(e.target.closest?.('[data-rule-filter]')?.dataset.ruleFilter ?? null));
  box.addEventListener('pointerleave', () => lightRule(null));
  box.addEventListener('pointerover', (e) => { const key = e.target.closest?.('[data-fact]')?.dataset.fact ?? null; if (key !== hover) { hover = key; lit(); } });
  box.addEventListener('pointerleave', () => { if (hover) { hover = null; lit(); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) close(); });
  setInterval(() => {
    const v = view(); if (!open || !v?.clock) return;
    const gone = passed(v.clock, readAt ? readAt() : lookedAt);
    for (const el of box.querySelectorAll('.count-down')) {
      const left = Math.max(0, Math.ceil(Number(el.dataset.left) - gone));
      if (el.dataset.seconds !== String(left)) { el.dataset.seconds = String(left); el.textContent = clockText(left); }
      shownLeft.set(el.dataset.key, left);
    }
  }, 200);
  if (watch) setInterval(() => { if (picked() !== drawn && view()) render(); }, 300);

  return {
    render, open: (kind) => { open = kind ?? null; byHover = false; hover = null; render(); },
    // which side of the page the open list stands on ('left' | 'right', right by default): a picture whose result sits under the list (the Town Hall's board) is read with the list on its other side
    place: (side) => { box.classList.toggle('left', side === 'left'); },
    pin: (key, on = true) => { if (on) pinned.add(key); else pinned.delete(key); render(); },
    facts: () => now, chosen, isOpen: () => !!open,
  };
}

// The one drawing a visualizer other than the street gives the lines it lights: the links among them, lit on its picture and nothing else (street/widgets/links.js `light`),
// and the picture's own pick drawn again when they are let go. Hovering a line of a list lights it, a click keeps it lit.
//   draw: lightFacts({ Links, pick: () => Pick, view: () => view })        (pick: a function, since a visualizer makes its Pick after this)
export function lightFacts({ Links, pick, view }) {
  let on = false;
  return (chosen) => {
    const links = chosen.filter((f) => f.kind === 'link').map((f) => [f.subject, f.property, f.object]);
    if (links.length) { on = true; Links.light(links, view().links); return; }
    // (a page that asked for quiet, light([], facts, true), is let go back to quiet: a line that lights no link must not bring the whole hover of the pick back)
    if (on) { on = false; const quiet = !!Links.quiet?.(); Links.light([], undefined, quiet); if (!quiet) pick().sync(); }
  };
}
