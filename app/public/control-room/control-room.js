// The control room (see index.html): a split-flap departure board of a railway's trains. Which trains there are, what moves each, what it goes over and how long it has is the
// Railway's plan.js reading of the world; whether it must not go, and for what, is a class the world puts it in. The page works out none of it: the reason under a train is the
// name of the most particular class of "must not go" it is in, beside the engines and the bridge the world says it has.
import { desk } from '../kitchen/desk.js';
import { railwayPlan } from '../railway/plan.js';
import { engineImage } from '../railway/engine.js';
import { passed, clockText } from '../street/scene/countdown.js';
import { worldNowOf } from '../street/scene/clock.js';
import { clockTime, instantMs } from '../time-words.js';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const still = matchMedia('(prefers-reduced-motion: reduce)');
const AZ = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:-';

// A row of flaps that turns over to what it is told: each letter goes round through the alphabet and lands a little after the one before it. What it says is its aria-label at once.
function flaps(el, text, width) {
  const to = String(text).toUpperCase().slice(0, width).padEnd(width, ' '), was = el.dataset.text ?? '';
  if (was === to) return;
  el.dataset.text = to; el.setAttribute('aria-label', String(text)); el.setAttribute('role', 'img');
  while (el.children.length < width) { const s = document.createElement('span'); s.className = 'flap'; s.textContent = ' '; el.append(s); }
  while (el.children.length > width) el.lastElementChild.remove();
  const turn = (el._turn = (el._turn ?? 0) + 1), cells = [...el.children];
  if (still.matches || !was) { cells.forEach((c, i) => { c.textContent = to[i]; }); return; }
  cells.forEach((c, i) => {
    if (c.textContent === to[i]) return;
    let left = 4 + (i % 3) + Math.floor(i / 3), k = Math.max(0, AZ.indexOf(c.textContent));
    (function next() { if (el._turn !== turn) return; if (left-- <= 0) { c.textContent = to[i]; c.classList.remove('turning'); return; }
      k = (k + 7) % AZ.length; c.textContent = AZ[k]; c.classList.remove('turning'); void c.offsetWidth; c.classList.add('turning'); setTimeout(next, 46); })();
  });
}

const rows = new Map();   // a train's row, kept from look to look so that only what changed turns over
let now = null;           // what the last look gave: the seconds go on between two looks
desk('ControlRoom', ({ view, plan, words, labelOf, edit, readAt, $ }) => {
  now = { view, plan, words, readAt, $ };
  $('title').textContent = words('control-title'); $('lede').textContent = words('control-lede'); document.title = words('control-title');
  const t = plan.terms, board = $('board'), kinds = new Map(view.classes.map((c) => [c.id, c]));
  const under = (c, top) => { for (let k = kinds.get(c), n = 0; k && n < 50; k = kinds.get(k.subClassOf), n += 1) if (k.id === top) return true; return false; };
  // why it must not go: the classes it is in under "must not go", less any that another of them is a kind of
  const reasons = (id) => { const all = view.isA.filter((m) => m.individual === id && m.class !== t.barred && under(m.class, t.barred)).map((m) => m.class);
    return all.filter((c) => !all.some((d) => d !== c && under(d, c))).map((c) => kinds.get(c).label); };
  const order = plan.trains.slice().sort((a, b) => Number(a.left === true) - Number(b.left === true) || (instantMs(a.departs) || Infinity) - (instantMs(b.departs) || Infinity));
  if (!order.length) { rows.clear(); board.innerHTML = `<p class="none">${esc(words('control-none', { world: view.world?.name ?? '' }))}</p>`; return; }
  board.querySelector('.none')?.remove();
  for (const [id, row] of rows) if (!order.some((x) => x.id === id)) { row.remove(); rows.delete(id); }
  const before = new Map([...rows].map(([id, r]) => [id, r.getBoundingClientRect().top]));
  order.forEach((x, n) => {
    let row = rows.get(x.id);
    if (!row) { row = document.createElement('article'); row.dataset.train = x.id; rows.set(x.id, row);
      row.innerHTML = `<div class="time flaps"></div><div class="who"><div class="names"><img class="face" alt=""><b class="flaps name"></b></div><div class="to"></div></div>
        <div class="engines"></div><div class="over"></div><div class="wait"><div class="left flaps"></div><small></small></div>
        <div class="state"><div class="flaps word"></div><p class="why"></p></div>
        <button type="button" class="lever" role="switch"><span class="slot"><span class="arm"></span></span><span class="says"></span></button>`; }
    if (board.children[n] !== row) board.insertBefore(row, board.children[n] ?? null);
    const q = (s) => row.querySelector(s), state = x.left === true ? 'gone' : x.barred ? 'barred' : x.held ? 'held' : x.clear ? 'clear' : 'open';
    row.dataset.state = state; row.dataset.held = x.held ? 'yes' : 'no'; row.classList.toggle('next', n === 0 && x.left !== true);
    flaps(q('.time'), x.departs ? clockTime(x.departs, { seconds: false }).replace(/\s?[AP]M$/i, '') : '', 5);
    flaps(q('.name'), x.label, 13); if (x.image) q('.face').src = x.image; q('.face').hidden = !x.image;
    q('.to').textContent = [x.headsTo ? words('control-to', { station: labelOf(x.headsTo) }) : '', x.children ? words('control-children', { count: x.children }) : '', x.driver ? words('control-driver', { name: labelOf(x.driver) }) : ''].filter(Boolean).join('  ·  ');
    const engine = (e, role) => (e ? `<figure data-engine="${esc(e.id)}" title="${esc(words(role, { name: e.label }))}">${engineImage(e)}<figcaption>${esc(e.label)}${e.tons != null ? ` <i>${esc(words('control-tons', { tons: e.tons }))}</i>` : ''}</figcaption></figure>` : '');
    const drawn = engine(x.front, 'control-pulls') + (x.back ? engine(x.back, 'control-pushes') : ''); if (q('.engines').innerHTML !== drawn && row._engines !== drawn) { q('.engines').innerHTML = drawn; row._engines = drawn; }
    // the bridge it goes over; where the world has another, a press turns the flap to it: one fact taken back and one stated
    const over = x.over[0] ?? null, other = plan.bridges.length > 1 && over ? plan.bridges[(plan.bridges.findIndex((b) => b.id === over) + 1) % plan.bridges.length] : null;
    const bridge = over ? `<${other ? 'button type="button"' : 'span'} data-over="${esc(over)}"${other ? ` title="${esc(words('control-send-over', { bridge: other.label, train: x.label }))}"` : ''}>${esc(words('control-over', { bridge: labelOf(over) }))}${other ? '<span class="swap" aria-hidden="true">⇄</span>' : ''}</${other ? 'button' : 'span'}>` : '';
    if (row._over !== bridge) { q('.over').innerHTML = bridge; row._over = bridge; }
    const turn = q('.over button'); if (turn) turn.onclick = () => edit([{ op: 'unstate', subject: x.id, property: t.over, object: over }, { op: 'state', subject: x.id, property: t.over, object: other.id }]);
    q('.wait small').textContent = x.secondsLeft == null || x.left === true ? '' : words('control-left');
    flaps(q('.word'), words(`control-${state}`), 11);
    const why = x.barred ? [...reasons(x.id), ...(x.held ? [words('control-held-too')] : [])].join('  ·  ') : '';
    q('.why').textContent = why; q('.why').hidden = !why;
    const lever = q('.lever'); lever.hidden = !t.hold; lever.setAttribute('aria-checked', String(x.held)); lever.disabled = x.left === true;
    q('.says').textContent = words(x.held ? 'control-let-go' : 'control-hold'); lever.title = words(x.held ? 'railway-signal-release' : 'railway-signal-hold', { train: x.label });
    lever.onclick = () => { lever.classList.add('pulled'); setTimeout(() => lever.classList.remove('pulled'), 400); edit([{ op: x.held ? 'unstate' : 'state', subject: x.id, property: t.hold, value: 'true' }]); };
  });
  // a row that changed its place slides to it
  if (!still.matches) for (const [id, r] of rows) { const d = before.has(id) ? before.get(id) - r.getBoundingClientRect().top : 0; if (d) r.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,1.3,.5,1)' }); }
  tick();
}, { plan: railwayPlan, drawn: (p) => [p.trains, p.bridges] });

// The clock on the wall and the time each train has left, as the world counts it, between two looks too.
function tick() {
  if (!now) return;
  const { view, plan, readAt, $ } = now, gone = passed(view.clock, readAt), at = worldNowOf(view.clock, readAt);
  $('clock').textContent = at ? clockTime(at, { seconds: !!view.clock?.running }) : '';
  for (const x of plan.trains) { const el = rows.get(x.id)?.querySelector('.left'); if (!el) continue;
    const s = x.secondsLeft == null || x.left === true ? null : Math.max(0, x.secondsLeft - gone); const says = s == null ? '' : clockText(s); flaps(el, says, Math.max(5, says.length)); el.classList.toggle('soon', s != null && s <= 300); }
}
setInterval(tick, 250);
window.controlRoom = { plan: () => now?.plan ?? null };
