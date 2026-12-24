// The Delivery workflow (see index.html): the process every delivery of the world follows, drawn once as a designer draws it: its states and the moves between them,
// each move said with what makes it happen (the clock, or somebody saying so). It is the process, not the deliveries in progress: where each delivery is now is the
// Manager's board. What it draws is the Kitchen's plan.js reading of the world (the catalog's terms); its one edit is a fact said of every delivery: how many minutes
// before the due time "due soon" starts (owner, 2026-12-23: "the designer is not the active deliveries ... what it is showing is the process").
import { desk } from '../kitchen/desk.js';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

desk('Deliveries', ({ plan, words, edit, $ }) => {
  $('title').textContent = words('deliveries-title');
  $('lede').textContent = words('deliveries-lede');
  const host = $('machines');
  if (!plan.suppliers.length) { host.innerHTML = `<p class="none">${esc(words('deliveries-none'))}</p>`; return; }
  // the window the process uses: the world's own value (said of every delivery; the first one's is shown when they differ)
  const windows = plan.suppliers.map((s) => s.window).filter((w) => w != null);
  const win = windows[0] ?? 0;
  const state = (k) => `<div class="state ${k}" data-state="${k}">${esc(words(`deliveries-state-${k}`))}</div>`;
  const move = (key, text, extra = '') => `<div class="move" data-move="${key}"><span class="arrow">→</span><span class="rule">${text}</span>${extra}</div>`;
  host.innerHTML = `<section class="workflow" data-window-now="${win}">
    <div class="flow">
      ${state('ahead')}
      ${move('soon', `${esc(words('deliveries-window'))} <input type="number" min="1" step="1" value="${win}" data-window aria-label="${esc(words('deliveries-window'))}"> ${esc(words('deliveries-window-unit'))}`)}
      ${state('soon')}
      ${move('late', esc(words('deliveries-move-late')))}
      ${state('late')}
      ${move('arrived', esc(words('deliveries-move-arrived')))}
      ${state('arrived')}
      ${move('left', esc(words('deliveries-move-left')))}
      ${state('left')}
    </div>
    <div class="early" data-move="early"><span class="arrow">↘</span>${esc(words('deliveries-move-early'))}</div>
    <p class="every">${esc(words('deliveries-every'))}</p>
  </section>`;
  const input = host.querySelector('[data-window]');
  input.addEventListener('change', () => {
    const minutes = Number(input.value);
    if (Number.isInteger(minutes) && minutes > 0) edit(plan.suppliers.map((s) => ({ op: 'state', subject: s.id, property: plan.terms.window, value: minutes })));
  });
});
