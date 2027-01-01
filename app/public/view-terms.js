// The list under a view of what it can draw (owner, 2027-01-01: "we can also list those things (hopefully presented in a friendly way) underneath any visualizers
// at the bottom", "I want to be able to go to a visualizer, and then be able to easily populate that visualizer manually, or with the help of discuss").
//
// A view's page loads this file and nothing else: it finds which view the page is, by its address, and draws itself after the page's `main`. Each kind of thing
// and kind of fact the view knows stands there with its name, what it is (the rulebook's ViewTerms) and how many the world has. A + puts one in: a thing by its
// name, a fact through the one popup that states facts (fact-pop.js). One this world does not have yet is taken into its ontology first, with what it needs.
// "Add several at once" is the popup of ticks (terms-pick.js); "Ask Discuss" opens the conversation with a first sentence in its box. What the world works out is
// folded at the foot. Nothing is decided here: the terms are GET /api/world/terms, the world GET /api/world, a change POST /api/world/edit.
import { worldChanged, onWorldChanged } from './world-changes.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const engine = () => new URL(location.href).searchParams.get('backend') ?? '';
const call = async (method, url, body) => {
  const res = await fetch(url, { method, headers: { 'content-type': 'application/json', ...(engine() ? { 'X-ERB-Backend': engine() } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) });
  const said = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(said.error || `${url} answered ${res.status}`);
  return said;
};
const script = (src, has) => (has() ? Promise.resolve() : new Promise((resolve, reject) => { const s = document.createElement('script'); s.src = src; s.onload = resolve; s.onerror = () => reject(new Error(`${src} did not load`)); document.head.append(s); }));

const CSS = `#view-terms { margin: 12px; padding: 16px 18px 14px; background: #fff; border: 1px solid #d6dde4; border-radius: 12px; font: 14px/1.4 Figtree, system-ui, sans-serif; color: #1c2a3a; text-align: left; }
/* (a view's page has headings and bold of its own: the list looks the same under each) */
#view-terms h2, #view-terms h3, #view-terms b { font-family: inherit; text-transform: none; letter-spacing: normal; }
#view-terms h2 { margin: 0; font-size: 18px; line-height: 1.25; font-weight: 700; color: inherit; } #view-terms h3 { margin: 16px 0 8px; font-size: 14px; font-weight: 700; color: #4b5866; }
#view-terms .vt-head { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 10px; } #view-terms .vt-head p { margin: 3px 0 0; color: #5a6877; }
#view-terms .vt-head span { display: inline-flex; flex-wrap: wrap; gap: 8px; }
#view-terms button { font: inherit; cursor: pointer; } #view-terms button:disabled { opacity: .5; cursor: default; }
#view-terms .vt-several, #view-terms .vt-ask { padding: 7px 14px; border: 1px solid #3b2fb8; border-radius: 999px; background: #3b2fb8; color: #fff; font-weight: 600; } #view-terms .vt-ask { background: #fff; color: #3b2fb8; }
#view-terms ul { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 8px; }
#view-terms li { display: flex; align-items: flex-start; gap: 10px; padding: 9px 10px; border: 1px solid #e0e6ec; border-radius: 10px; } #view-terms li.absent { border-style: dashed; }
#view-terms li > div { flex: 1; min-width: 0; } #view-terms li b { font-weight: 600; font-size: 14px; color: inherit; } #view-terms li small { color: #5a6877; margin-left: 6px; font-size: 12px; } #view-terms li p { margin: 2px 0 0; color: #44525f; font-size: 13px; }
#view-terms .vt-plus { flex: none; width: 26px; height: 26px; padding: 0; border: 1px solid #3b2fb8; border-radius: 50%; background: #fff; color: #3b2fb8; font-weight: 700; font-size: 16px; line-height: 1; } #view-terms .vt-plus:hover { background: #3b2fb8; color: #fff; }
#view-terms form { margin: 6px 0 0; } #view-terms input { width: 100%; box-sizing: border-box; padding: 5px 10px; border: 1px solid #b8c2cc; border-radius: 999px; background: #fff; color: inherit; font: inherit; }
#view-terms details { margin-top: 14px; } #view-terms summary { cursor: pointer; color: #4b5866; } #view-terms details ul { margin-top: 8px; }
#view-terms .vt-said { margin: 10px 0 0; color: #b42318; } #view-terms .vt-said:empty { display: none; }
@media (prefers-color-scheme: dark) { #view-terms { background: #162231; border-color: #33465a; color: #e6edf5; } #view-terms li { border-color: #33465a; } #view-terms h3, #view-terms .vt-head p, #view-terms li small, #view-terms li p, #view-terms summary { color: #9fb0c3; }
  #view-terms input, #view-terms .vt-plus, #view-terms .vt-ask { background: #0f1926; } #view-terms .vt-plus, #view-terms .vt-ask { color: #b9b3ff; border-color: #8d86dd; } #view-terms .vt-said { color: #ff9c8f; } }`;

const box = document.createElement('section');
box.id = 'view-terms'; box.hidden = true;
let view = null, mine = null, naming = null, busy = false, trouble = '', drawn = '';
const words = (key, values) => { const t = view?.texts?.[key]; if (t == null) throw new Error(`The world has no page text ${key}`); return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t; };
const term = (id) => mine.terms.find((t) => t.id === id);

async function look() {
  const [terms, world] = await Promise.all([call('GET', `/api/world/terms?page=${encodeURIComponent(location.pathname)}`), call('GET', '/api/world')]);
  // (the view this page is the page of, though the world does not list it among its views, as when a page is opened by its own address: nothing is listed then)
  view = world; mine = terms.views.find((v) => v.id === terms.here) ?? null;
  draw();
}
const countOf = (t) => (t.state !== 'in' ? 0 : t.kind === 'class' || t.kind === 'defined' ? new Set(view.isA.filter((m) => m.class === t.id).map((m) => m.individual)).size
  : t.kind === 'link' ? view.links.filter((l) => l.property === t.id).length : view.values.filter((v) => v.property === t.id && !(v.derived && String(v.value) === 'false')).length);

function item(t) {
  const n = countOf(t), shape = [t.of, t.to].filter(Boolean).join(' → ');
  const plus = t.workedOut ? '' : `<button type="button" class="vt-plus" data-plus="${esc(t.id)}"${busy ? ' disabled' : ''} title="${esc(words(t.kind === 'class' ? 'terms-add-thing' : 'terms-add-fact', { label: t.label }))}" aria-label="${esc(words(t.kind === 'class' ? 'terms-add-thing' : 'terms-add-fact', { label: t.label }))}">+</button>`;
  return `<li data-term="${esc(t.id)}" class="${t.state === 'in' ? 'in' : 'absent'}"${shape ? ` title="${esc(shape)}"` : ''}><div><b>${esc(t.label)}</b>${n ? `<small>${esc(words('terms-here', { count: n }))}</small>` : ''}${t.about ? `<p>${esc(t.about)}</p>` : ''}` +
    `${naming === t.id ? `<form data-name="${esc(t.id)}"><input autocomplete="off" enterkeyhint="done" placeholder="${esc(words('terms-name-it'))}" aria-label="${esc(words('terms-name-it'))}"></form>` : ''}</div>${plus}</li>`;
}
function draw() {
  box.hidden = !mine;
  if (!mine) return;
  const shown = mine.terms.filter((t) => t.state !== 'undefined'), said = shown.filter((t) => !t.workedOut), worked = shown.filter((t) => t.workedOut);
  const list = (items) => `<ul>${items.map(item).join('')}</ul>`, group = (key, items) => (items.length ? `<h3>${esc(words(key))}</h3>${list(items)}` : '');
  const html = `<div class="vt-head"><div><h2>${esc(words('terms-under-title', { view: mine.label }))}</h2><p>${esc(words('terms-under-about'))}</p></div><span>${shown.some((t) => t.state !== 'in') ? `<button type="button" class="vt-several">${esc(words('terms-several'))}</button>` : ''}` +
    `${window.parent !== window ? `<button type="button" class="vt-ask">${esc(words('terms-ask'))}</button>` : ''}</span></div><p class="vt-said" role="alert">${esc(trouble)}</p>` +
    group('terms-things', said.filter((t) => t.kind === 'class')) + group('terms-facts', said.filter((t) => t.kind !== 'class')) +
    (worked.length ? `<details${box.querySelector('details')?.open ? ' open' : ''}><summary>${esc(words('terms-worked-out', { count: worked.length }))}</summary>${list(worked)}</details>` : '');
  if (html === drawn) return;
  const typed = box.querySelector('form input')?.value ?? '';
  drawn = html; box.innerHTML = html;
  const input = box.querySelector('form input');
  if (input) { input.value = typed; input.focus({ preventScroll: true }); }
}
// A change: the world as it is then, and every page that shows it looks (this one's picture too).
async function edit(ops) {
  const said = await call('POST', '/api/world/edit', { ops });
  window.postMessage({ type: 'erb-look', force: true }, location.origin); worldChanged();
  await look();
  return said;
}
const attempt = async (fn) => { busy = true; trouble = ''; draw(); try { await fn(); } catch (e) { console.error(e); trouble = e.message; } finally { busy = false; draw(); } };
// A term this world does not have yet is taken in first, with what it needs.
const have = async (id) => { if (term(id).state !== 'in') await edit([{ op: 'bring', terms: [id] }]); };

box.addEventListener('click', (e) => {
  if (busy) return;
  if (e.target.closest('.vt-ask')) { window.TermsPick.outermost().postMessage({ type: 'erb-chat-open', draft: words('terms-ask-draft', { view: mine.label }) }, location.origin); return; }
  if (e.target.closest('.vt-several')) { window.TermsPick.open({ words, page: location.pathname, bring: (ids) => edit([{ op: 'bring', terms: ids }]) }).catch((err) => { trouble = err.message; draw(); }); return; }
  const plus = e.target.closest('[data-plus]');
  if (!plus) return;
  const t = term(plus.dataset.plus);
  if (t.kind === 'class') { naming = naming === t.id ? null : t.id; trouble = ''; draw(); return; }
  attempt(async () => {
    if (!view.individuals.length) throw new Error(words('terms-need-things'));
    await have(t.id);
  }).then(() => { const anchor = box.querySelector(`[data-plus="${t.id}"]`); if (!trouble && anchor) window.FactPop.open({ anchor, view, words, property: t.id, edit: async (ops) => { await edit(ops); return true; } }); });
});
box.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = e.target.dataset.name, label = e.target.querySelector('input').value.trim();
  if (!label || busy) return;
  attempt(async () => {
    await have(id);
    await edit([{ op: 'join', label }, { op: 'state', subjectNamed: label, property: view.properties.find((p) => p.PropertyKind === 'type').PropertyId, object: id }]);
    naming = null;
  });
});
box.addEventListener('keydown', (e) => { if (e.key === 'Escape' && naming) { e.stopPropagation(); naming = null; draw(); } });

(async () => {
  const style = document.createElement('style');
  style.textContent = CSS; document.head.append(style);
  await script('/world-tools.js', () => window.WorldTools);
  await Promise.all([script('/fact-pop.js', () => window.FactPop), script('/terms-pick.js', () => window.TermsPick)]);
  (document.querySelector('main') ?? document.body.lastElementChild).after(box);
  const again = () => { if (!busy) look().catch((e) => console.error(e)); };
  await look();
  onWorldChanged(again);
})().catch((e) => console.error(e));
