// The Manager's desk (see index.html): the tickets and the deliveries as a list. What it draws is the Kitchen's plan.js reading of the world (the catalog's terms);
// what it says is facts: a late supplier was called, a delivery arrived, a delivery left.
import { desk } from '../kitchen/desk.js';

const stageOf = (s) => (s.left ? 'left' : s.arrived ? 'arrived' : s.late ? 'late' : s.soon ? 'soon' : s.secondsLate != null ? 'ahead' : 'none');
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const callSeen = new Map();   // when each call was first seen: the phone rings on the row for three seconds, as it does on the van's sign in the Kitchen
desk('Manager', ({ plan, words, labelOf, edit, timeOf, $ }) => {
  // A call that is new rings on its row; after that the row says what the world says of the delivery (how late it is, when it is due) beside its Called button.
  // The page has no answer of its own to give: what the driver said is the due time the manager then states. (Until 2026-12-25 every call was answered "Right
  // around the corner, just a few minutes late", whatever the world said.)
  const ringingOn = (s) => {
    if (!s.called || s.arrived) return false;
    if (!callSeen.has(s.id)) callSeen.set(s.id, Date.now());
    const ringing = Date.now() - callSeen.get(s.id) < 3000;
    if (ringing) setTimeout(() => document.querySelector(`.delivery[data-delivery="${s.id}"] [data-call-words]`)?.remove(), 3100);
    return ringing;
  };
  $('title').textContent = words('manager-title'); $('lede').textContent = words('manager-lede');
  $('tickets-title').textContent = words('manager-tickets'); $('deliveries-title').textContent = words('manager-deliveries');
  // A ticket's table is one of the world's tables, picked from their list (a world with no tables of its own has the text its ticket says).
  const tablePick = (d) => (plan.tables.length
    ? `<select data-table-of="${esc(d.id)}"><option value=""${d.tableId ? '' : ' selected'}>${esc(d.tableId ? words('manager-no-table') : d.table ?? words('manager-no-table'))}</option>${plan.tables.map((t) => `<option value="${esc(t.id)}"${t.id === d.tableId ? ' selected' : ''}>${esc(t.label)}</option>`).join('')}</select>`
    : esc(d.table ?? ''));
  const rows = plan.dishes.slice().sort((a, b) => String(a.table).localeCompare(String(b.table)));
  $('tickets').innerHTML = rows.length
    ? `<thead><tr><th>${esc(words('manager-col-table'))}</th><th>${esc(words('manager-col-dish'))}</th><th>${esc(words('manager-col-cook'))}</th><th>${esc(words('manager-col-left'))}</th><th>${esc(words('manager-col-needs'))}</th><th>${esc(words('manager-col-status'))}</th></tr></thead><tbody>`
      + rows.map((d) => {
        const mins = d.minutesPast == null ? null : -d.minutesPast;
        // (on track is said only where the world's clock has something to say of every delivery the dish depends on; where it has not, the board says not known)
        const level = d.served ? 'served' : d.atRisk ? 'late' : d.warned ? 'warned' : d.timed ? 'ok' : 'unknown';
        return `<tr data-dish="${esc(d.id)}" class="${level}${d.pastServe && !d.served ? ' over' : ''}"><td>${tablePick(d)}</td><td>${esc(d.label)}</td>`
          + `<td>${esc(d.cookedBy.length ? d.cookedBy.map(labelOf).join(', ') : words('manager-no-cook'))}</td>`
          + `<td class="left">${esc(d.served ? '' : mins == null ? '' : mins >= 0 ? words('manager-left-minutes', { minutes: mins }) : words('manager-over-minutes', { minutes: -mins }))}</td>`
          + `<td class="needs">${esc(d.served || d.least == null ? '' : words('manager-needs-minutes', { minutes: d.least }))}</td>`
          + `<td class="status">${esc(words(d.served ? 'manager-served' : d.atRisk ? 'manager-late-dish' : d.warned ? 'manager-risk' : d.timed ? 'manager-ok' : 'manager-not-known'))}</td></tr>`; }).join('') + '</tbody>'
    : `<tbody><tr><td>${esc(words('manager-none'))}</td></tr></tbody>`;
  // each delivery in progress (or done) on the delivery workflow: its five states with the one it is in lit; the workflow itself is designed on its own page (the gear)
  const STAGES = ['ahead', 'soon', 'late', 'arrived', 'left'];
  $('deliveries').innerHTML = plan.suppliers.map((s) => {
    const st = stageOf(s);
    const said = st === 'left' ? words('manager-left') : st === 'arrived' ? words('manager-arrived') : st === 'late' ? words('manager-late', { minutes: s.minutesLate })
      : s.secondsLate != null ? words('manager-ahead', { minutes: Math.max(1, Math.ceil(-s.secondsLate / 60)) }) : '';
    const risk = plan.risks[s.id]?.dishes ?? [];
    const asked = s.asked && !s.called && !s.arrived;
    return `<div class="delivery ${st}${asked ? ' asked' : ''}${s.called && !s.arrived ? ' calling' : ''}" data-delivery="${esc(s.id)}" data-stage="${st}"><span class="dot"></span><b>${esc(labelOf(s.id))}</b>
      <ol class="flow">${STAGES.map((k) => `<li class="${k}${k === st ? ' now' : ''}" data-state="${k}">${esc(words(`deliveries-state-${k}`))}</li>`).join('')}</ol>
      <span class="said">${esc(said)}</span>${asked ? `<span class="asked-tag">${esc(words('manager-asked'))}</span>` : ''}${ringingOn(s) ? `<span class="called" data-call-words>${esc(`\u{1F4DE} ${words('kitchen-call-ring')}`)}</span>` : ''}${risk.length ? `<span class="puts">${esc(risk.map(labelOf).join(', '))}</span>` : ''}
      <span class="acts">
        <button type="button" data-call="${esc(s.id)}"${s.called || s.arrived ? ' disabled' : ''}>${esc(words(s.called ? 'manager-called' : 'manager-call'))}</button>
        <button type="button" data-arrived="${esc(s.id)}"${s.arrived ? ' disabled' : ''}>${esc(words('manager-arrived-button'))}</button>
        <button type="button" data-left="${esc(s.id)}"${!s.arrived || s.left ? ' disabled' : ''}>${esc(words('manager-left-button'))}</button></span></div>`;
  }).join('');
  // the gear: the delivery workflow these deliveries follow, opened in its own visualizer (the same world, another tab)
  const gear = $('workflow');
  gear.textContent = `\u2699 ${words('manager-workflow')}`; gear.title = words('manager-workflow-title');
  gear.href = self !== top ? '/?stop=Deliveries' : '/deliveries/'; gear.target = '_parent';   // (the stop's page is a frame of the editor: the gear opens the workflow in the editor's own tab, not outside it)
  const t = plan.terms;
  // The tables: the restaurant's own list. Each is a thing of the world, so adding one, naming it, seating it and taking it away are facts said, and the
  // minutes the restaurant promises is a value of the restaurant. Shown where the world has the terms (a restaurant, or a table): the catalog's Tables.
  const house = plan.restaurants[0] ?? null;
  $('tables-section').hidden = !t.tableClass || (!house && !plan.tables.length);
  if (!$('tables-section').hidden) {
    $('tables-title').textContent = words('manager-tables');
    $('promise').innerHTML = house && t.serveWithin
      ? `${esc(words('manager-promise-before'))} <input id="serve-within" type="number" min="1" max="600" value="${house.serveWithin ?? ''}"> ${esc(words('manager-promise-after'))}` : '';
    $('tables').innerHTML = `<thead><tr><th>${esc(words('manager-col-table'))}</th><th>${esc(words('manager-col-seated'))}</th><th>${esc(words('manager-col-due'))}</th><th>${esc(words('manager-col-tickets'))}</th><th></th></tr></thead><tbody>`
      + plan.tables.map((x) => `<tr data-table="${esc(x.id)}"><td><input data-rename="${esc(x.id)}" value="${esc(x.label)}"></td>`
        + `<td>${esc(x.seatedAt ? timeOf(x.seatedAt) : words('manager-not-seated'))} <button type="button" data-seat="${esc(x.id)}">${esc(words('manager-seat-now'))}</button></td>`
        + `<td>${esc(x.foodDueAt ? timeOf(x.foodDueAt) : '')}</td><td>${esc(x.dishes.map(labelOf).join(', '))}</td>`
        + `<td><button type="button" data-remove-table="${esc(x.id)}">${esc(words('manager-remove-table'))}</button></td></tr>`).join('') + '</tbody>';
    $('new-table').placeholder = words('manager-new-table'); $('add-table-button').textContent = words('manager-add-table');
    $('add-table').onsubmit = (e) => {
      e.preventDefault();
      const label = $('new-table').value.trim();
      if (!label) return;
      $('new-table').value = '';
      edit([{ op: 'join', label }, { op: 'state', subjectNamed: label, property: 'isA', object: t.tableClass }, ...(house && t.hasTable ? [{ op: 'state', subject: house.id, property: t.hasTable, objectNamed: label }] : [])]);
    };
    const within = $('serve-within');
    if (within) within.onchange = () => { const n = Number(within.value); if (Number.isInteger(n) && n > 0) edit([{ op: 'state', subject: house.id, property: t.serveWithin, value: n }]); };
    for (const i of document.querySelectorAll('[data-rename]')) i.onchange = () => { const label = i.value.trim(); if (label && label !== labelOf(i.dataset.rename)) edit([{ op: 'rename', id: i.dataset.rename, label }]); };
    for (const b of document.querySelectorAll('[data-seat]')) b.onclick = () => edit([{ op: 'state', subject: b.dataset.seat, property: t.seatedAt, value: plan.clock?.now ?? new Date().toISOString() }]);
    for (const b of document.querySelectorAll('[data-remove-table]')) b.onclick = () => edit([{ op: 'leave', id: b.dataset.removeTable }]);
  }
  // a ticket moved to another table: the link to the table it was for is taken back, the one to the table picked is stated
  for (const pick of document.querySelectorAll('[data-table-of]')) pick.onchange = () => {
    const d = plan.dishes.find((x) => x.id === pick.dataset.tableOf);
    edit([...(d.tableId ? [{ op: 'unstate', subject: d.id, property: t.servedAt, object: d.tableId }] : []), ...(pick.value ? [{ op: 'state', subject: d.id, property: t.servedAt, object: pick.value }] : [])]);
  };
  for (const b of document.querySelectorAll('[data-call]')) b.addEventListener('click', () => edit([{ op: 'state', subject: b.dataset.call, property: t.called, value: true }]));
  for (const b of document.querySelectorAll('[data-arrived]')) b.addEventListener('click', () => edit([{ op: 'state', subject: b.dataset.arrived, property: t.arrived, value: true }]));
  for (const b of document.querySelectorAll('[data-left]')) b.addEventListener('click', () => edit([{ op: 'state', subject: b.dataset.left, property: t.hasLeft, value: true }]));
});
