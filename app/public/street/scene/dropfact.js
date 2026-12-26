// A drag that states a fact, on a page laid out in HTML (the Pizzeria, the Class tree): a thing is dragged onto another, what it would say is said in
// words before it is dropped, and the drop is one change of the world. Shared, never copied. Nothing here decides what a drop means: the page says, for a
// thing and a place, the change and its words (`dropOf`), and makes the change (`onDrop`).
//   const Drag = dropFact({ root, sourceOf, dropOf, ghost, onDrop, hint });
//     root       where a drag starts (a press on `[data-drag]` inside it; a press on a button, a pencil or a box inside the thing starts none)
//     sourceOf   (element) => what is dragged, in the page's own terms ({ kind, id, ... }), or null
//     dropOf     (source, element with data-drop) => { ops, says } or null: the change a drop there makes and the fact in the world's words; ops [] where
//                the fact is stated already (`says` then says so)
//     ghost      (source, element) => the HTML of the copy that follows the pointer
//     onDrop     (ops) => Promise: the change, made
//     hint       the element that says the fact while the pointer is over a place (hidden otherwise)
//   Drag.active()      whether a drag is under way        Drag.justEnded()   true for the click that ends a drag (the page ignores that click)
// While a drag is under way <html> wears .dragging, every place the thing may be dropped wears .drop-ok, the one under the pointer .drop-on, the copy is
// .drag-ghost and the hint wears .nothing where a drop would state nothing new: the looks are the page's own.
export function dropFact({ root, sourceOf, dropOf, ghost, onDrop, hint, started = () => {} }) {
  let dragging = null, ended = false;
  const targetAt = (x, y) => {
    for (const el of document.elementsFromPoint(x, y)) {
      for (let at = el.closest?.('[data-drop]'); at; at = at.parentElement?.closest?.('[data-drop]')) if (dropOf(dragging, at)) return at;
    }
    return null;
  };
  root.addEventListener('pointerdown', (e) => {
    if (dragging || e.button !== 0) return;      // (one drag at a time: a second finger starts nothing)
    const el = e.target.closest('[data-drag]'), inside = e.target.closest('button, .pencil, .pencil-host, input, select, a');
    if (inside && inside !== el) return;          // (a button, a pencil or a box inside the thing is pressed, not dragged; a thing that is itself a button is dragged)
    const src = el ? sourceOf(el) : null;
    if (!src) return;
    const start = { x: e.clientX, y: e.clientY };
    let copy = null;
    const move = (ev) => {
      if (!dragging && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 6) return;
      if (!dragging) {
        dragging = src;
        copy = document.createElement('div');
        copy.className = 'drag-ghost';
        copy.innerHTML = ghost(src, el);
        document.body.append(copy);
        document.documentElement.classList.add('dragging');
        started(src);
        for (const t of document.querySelectorAll('[data-drop]')) t.classList.toggle('drop-ok', !!dropOf(src, t)?.ops.length);
      }
      ev.preventDefault();
      copy.style.transform = `translate(${ev.clientX + 10}px, ${ev.clientY + 10}px)`;
      const at = targetAt(ev.clientX, ev.clientY), would = at ? dropOf(src, at) : null;
      for (const t of document.querySelectorAll('.drop-on')) if (t !== at) t.classList.remove('drop-on');
      at?.classList.add('drop-on');
      hint.hidden = !would; hint.textContent = would?.says ?? '';
      hint.classList.toggle('nothing', !!would && !would.ops.length);
      hint.style.transform = `translate(${Math.max(4, Math.min(ev.clientX + 14, innerWidth - 260))}px, ${ev.clientY + 44}px)`;
    };
    const up = async (ev) => {
      for (const [type, fn] of [['pointermove', move], ['pointerup', up], ['pointercancel', up]]) document.removeEventListener(type, fn);
      if (!dragging) return;
      const at = ev.type === 'pointerup' ? targetAt(ev.clientX, ev.clientY) : null, would = at ? dropOf(src, at) : null;
      copy?.remove(); hint.hidden = true; dragging = null;
      document.documentElement.classList.remove('dragging');
      for (const t of document.querySelectorAll('.drop-ok, .drop-on')) t.classList.remove('drop-ok', 'drop-on');
      ended = true; setTimeout(() => { ended = false; }, 0);
      if (would?.ops.length) await onDrop(would.ops);
    };
    document.addEventListener('pointermove', move, { passive: false }); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
  });
  return { active: () => !!dragging, justEnded: () => ended };
}

// A small list beside a button, for a hand with no room to drag: each line is a thing and says its fact (`says`, the line's title); one that is stated
// already is greyed (`already`). Resolves with the item picked, or null when it is let go (a press elsewhere). items: [{ label, image, says, already?, note? }].
// And a name asked beside a button (`ask`): Enter says it, Escape or a press elsewhere lets it go. One is open at a time. Its looks are `.choose` (the page's).
let menu = null;
const close = () => { menu?.remove(); menu = null; };
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const place = (anchor) => {
  const r = anchor.getBoundingClientRect(), w = Math.min(280, innerWidth - 16);
  menu.style.width = `${w}px`;
  menu.style.left = `${Math.max(8, Math.min(r.left, innerWidth - w - 8))}px`;
  const h = menu.offsetHeight;
  menu.style.top = `${r.bottom + 6 + h > innerHeight && r.top - 6 - h > 0 ? r.top - 6 - h : Math.min(r.bottom + 6, Math.max(8, innerHeight - h - 8))}px`;
};
const whenAway = (done) => { const away = (e) => { if (menu && !menu.contains(e.target)) { document.removeEventListener('pointerdown', away, true); done(); } }; setTimeout(() => document.addEventListener('pointerdown', away, true), 0); return away; };
export function choose(anchor, title, items) {
  close();
  return new Promise((resolve) => {
    menu = document.createElement('div');
    menu.className = 'choose'; menu.setAttribute('role', 'dialog');
    menu.innerHTML = `<b>${esc(title)}</b>${items.map((i, n) => `<button type="button" data-n="${n}"${i.already ? ' class="already"' : ''} title="${esc(i.says)}">${i.image ? `<img src="${esc(i.image)}" alt="">` : `<span class="face">${esc(String(i.label).slice(0, 1))}</span>`}<span>${esc(i.label)}</span>${i.note ? `<small>${i.note}</small>` : ''}</button>`).join('')}`;
    document.body.append(menu);
    place(anchor);
    const away = whenAway(() => { close(); resolve(null); });
    menu.addEventListener('click', (e) => { const b = e.target.closest('button[data-n]'); if (b) { document.removeEventListener('pointerdown', away, true); close(); resolve(items[Number(b.dataset.n)]); } });
  });
}
export function ask(anchor, question) {
  close();
  return new Promise((resolve) => {
    menu = document.createElement('form');
    menu.className = 'choose ask';
    menu.innerHTML = `<b>${esc(question)}</b><input type="text" autocomplete="off" enterkeyhint="done" aria-label="${esc(question)}">`;
    document.body.append(menu);
    place(anchor);
    const box = menu.querySelector('input');
    box.focus();
    let away = null;
    const done = (v) => { document.removeEventListener('pointerdown', away, true); close(); resolve(v); };
    away = whenAway(() => done(null));
    menu.addEventListener('submit', (e) => { e.preventDefault(); done(box.value.trim() || null); });
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape') done(null); });
  });
}

// The explainer every page of the world opens, for a page that marks what the world worked out (`data-er-dag="Table.Field" data-er-row="key"`): the rule
// behind a mark and the values it came from, down to what was stated, computed from the rows of the world's tables as they are now. The page loads the
// explainer's scripts (the four of /world-tables/explainer/rulebook-explainer-dag/) and calls this after each drawing; `api(method, url)` is the page's own asking.
// A value the world worked out is marked for the explainer by a small i of its own AFTER it (whyIcon), never by marking the value itself: the explainer
// puts its ƒ inside whatever is marked, and a ƒ against a number reads as part of the number (2026-12-25: a price read "7.50ƒ", as though ƒ were its
// currency). The i is the mark the graph's cards and the validator wear (.why-icon); the explainer's own badge lies over it, unseen, so a press on the i
// opens the rule. Its looks are why-icon.css beside this file, linked the first time a page asks for its marks; the page also links the explainer's own
// stylesheet (/world-tables/explainer/rulebook-explainer-dag/dag.css).
//   whyIcon(at, words)     at: { table, field, key }, the cell of the world's tables that says the value (null: no mark); words: what the mark says ("Why this holds")
const escAttr = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const whyIcon = (at, words) => (at ? `<span class="why-icon" role="img" aria-label="${escAttr(words)}" title="${escAttr(words)}" data-er-dag="${escAttr(at.table)}.${escAttr(at.field)}" data-er-row="${escAttr(at.key)}">i</span>` : '');
const WHY_STYLE = 'why-icon-style';
if (typeof document !== 'undefined' && !document.getElementById(WHY_STYLE)) {
  const link = document.createElement('link');
  link.id = WHY_STYLE; link.rel = 'stylesheet'; link.href = new URL('./why-icon.css', import.meta.url).href;
  document.head.append(link);
}
let explainerReady = false, handed = null;
const pageWindow = () => { let w = window; for (;;) { let up = null; try { up = w.parent !== w && w.parent.document ? w.parent : null; } catch { up = null; } if (!up) return w; w = up; } };
export async function explainMarks(api) {
  const X = window.EffortlessExplainer;
  if (!X) return;
  const served = (await api('GET', '/world-tables/explainer/rulebook-explainer-dag/stamp.json')).stamp;
  if (served !== window.__EFFORTLESS_EXPLAINER__?.stamp) { handed = null; await X.refresh(); }
  if (served !== window.__EFFORTLESS_EXPLAINER__?.stamp) return;
  if (!explainerReady) { X.init({ mode: 'modal', corner: 'bottom-right', cardWindow: pageWindow, routing: { navigateTable: (table) => X.openModal(table || null) } }); explainerReady = true; } else X.enhanceCells(document);
  const { rows, at } = await api('GET', '/api/tables/rows');
  const these = JSON.stringify([rows, at]);
  if (these === handed) return;
  handed = these;
  X.setRows(rows, { now: at });
}
