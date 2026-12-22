// The Deliveries (see index.html): each delivery as a small state machine. What it draws is the Kitchen's plan.js reading of the world (the catalog's terms);
// the machine's moves are said in words, and the edits are facts: how many minutes before the due time "due soon" starts, that the delivery arrived, that it left.
import { desk } from '../kitchen/desk.js';

const STAGES = ['ahead', 'soon', 'late', 'arrived', 'left'];
const stageOf = (s) => (s.left ? 'left' : s.arrived ? 'arrived' : s.late ? 'late' : s.soon ? 'soon' : s.secondsLate != null ? 'ahead' : 'none');
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

desk('Deliveries', ({ plan, words, labelOf, edit, timeOf, $ }) => {
  $('title').textContent = words('deliveries-title');
  $('lede').textContent = words('deliveries-lede');
  const host = $('machines');
  if (!plan.suppliers.length) { host.innerHTML = `<p class="none">${esc(words('deliveries-none'))}</p>`; return; }
  host.innerHTML = plan.suppliers.map((s) => {
    const now = stageOf(s), win = s.window ?? 0;
    const move = (text) => `<li class="move"><span class="arrow">→</span><span class="rule">${esc(text)}</span></li>`;
    return `<section class="machine" data-delivery="${esc(s.id)}" data-stage="${now}">
      <h2>${esc(labelOf(s.id))} <small>${s.due ? esc(words('deliveries-due', { time: timeOf(s.due) })) : ''}</small></h2>
      <ol class="states">${STAGES.map((k) => `<li class="state ${k}${k === now ? ' now' : ''}" data-state="${k}">${esc(words(`deliveries-state-${k}`))}</li>`).join('')}</ol>
      <ul class="moves">
        ${move(words('deliveries-move-soon', { minutes: win }))}${move(words('deliveries-move-late'))}${move(words('deliveries-move-arrived'))}${move(words('deliveries-move-left'))}
      </ul>
      <div class="edits">
        <label class="window">${esc(words('deliveries-window'))} <input type="number" min="1" step="1" value="${win}" data-window="${esc(s.id)}"> ${esc(words('deliveries-window-unit'))}</label>
        <button type="button" data-arrived="${esc(s.id)}"${s.arrived ? ' disabled' : ''}>${esc(words('deliveries-arrived-button'))}</button>
        <button type="button" data-left="${esc(s.id)}"${!s.arrived || s.left ? ' disabled' : ''}>${esc(words('deliveries-left-button'))}</button>
      </div></section>`;
  }).join('');
  const prop = plan.terms;
  for (const el of host.querySelectorAll('[data-window]')) el.addEventListener('change', () => {
    const minutes = Number(el.value);
    if (Number.isInteger(minutes) && minutes > 0) edit([{ op: 'state', subject: el.dataset.window, property: prop.window, value: minutes }]);
  });
  for (const b of host.querySelectorAll('[data-arrived]')) b.addEventListener('click', () => edit([{ op: 'state', subject: b.dataset.arrived, property: prop.arrived, value: true }]));
  for (const b of host.querySelectorAll('[data-left]')) b.addEventListener('click', () => edit([{ op: 'state', subject: b.dataset.left, property: prop.hasLeft, value: true }]));
});
