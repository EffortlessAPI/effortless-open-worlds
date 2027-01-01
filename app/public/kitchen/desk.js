// What the pages that keep a world as a list share with each other (the Deliveries, the Manager's desk, the railway's Control room), never copy: the catalog's bindings for the visualizer asked
// (GET /api/visualizers/<id>), the world's answer (GET /api/world, looked at again every couple of seconds, every second while the clock runs, and at once when another page changed the world), the
// plan.js read of it (the Kitchen's, unless the page names another: `plan`, and `drawn`, what of the plan the page shows), the page's words (WorldTexts rows) and the one way a page changes the world (POST /api/world/edit: facts said, nothing decided here).
import { kitchenPlan } from './plan.js';
import { clockTime } from '../time-words.js';
import { steadyReadAt } from '../street/scene/clock.js';
import { worldChanged, onWorldChanged } from '../world-changes.js';

export async function desk(visualizer, draw, { plan: planOf = kitchenPlan, drawn = (p) => [p.suppliers, p.dishes, p.cooks, p.tables, p.restaurants] } = {}) {
  const res = await fetch(`/api/visualizers/${visualizer}`), body = await res.json();
  if (!res.ok) throw new Error(body.error || `/api/visualizers/${visualizer} answered ${res.status}`);
  const bindings = body.widgets;
  const engine = new URLSearchParams(location.search).get('backend') || '';
  const headers = engine ? { 'X-ERB-Backend': engine } : {};
  const $ = (id) => document.getElementById(id);
  const say = (text) => { $('message').textContent = text || ''; };
  let view = null, plan = null, seen = '', readAt = 0;
  const words = (key, values) => {
    const t = view?.texts?.[key];
    if (t == null) throw new Error(`The world has no page text ${key}`);
    return values ? t.replace(/\{(\w+)\}/g, (_, k) => values[k]) : t;
  };
  const labelOf = (id) => view.individuals.find((i) => i.id === id)?.label ?? id;
  const edit = async (ops) => {
    const r = await fetch('/api/world/edit', { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify({ ops }) });
    const j = await r.json();
    if (!r.ok) { say(j.error || `the world answered ${r.status}`); throw new Error(j.error); }
    say(''); await look(true);
    worldChanged();                                                    // (the page around this one, or the browser's other pages: ../world-changes.js)
  };
  const timeOf = (iso) => clockTime(iso, { seconds: false });          // (the app's one way of writing a time: a 12-hour clock, ../time-words.js)
  async function look(force = false) {
    const r = await fetch('/api/world', { headers }), next = await r.json();
    if (!r.ok) throw new Error(next.error || `/api/world answered ${r.status}`);
    readAt = steadyReadAt(view?.clock, readAt, next.clock, Date.now()); view = next; plan = planOf(view, bindings);
    const key = JSON.stringify([...drawn(plan), view.texts]);
    // (never drawn again under somebody typing: a table's name or the restaurant's minutes half written is theirs until it is said)
    if (!force && document.activeElement?.matches?.('input, select')) return view.clock?.running;
    if (force || key !== seen) { seen = key; draw({ view, plan, words, labelOf, edit, timeOf, readAt, $ }); }
    return view.clock?.running;
  }
  onWorldChanged(() => look().catch((e) => say(e.message)));
  (async function again() { let running = false; try { running = await look(); } catch (e) { say(e.message); } setTimeout(again, running ? 1000 : 2500); })();
}
