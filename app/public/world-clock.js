// The world's own clock, on the band of every page of the line (beside the chat button): what time it is in the world, and
// its controls: run or stop it, how fast it runs, wind it back or on, or set it to a time.
//
// The clock is the world's (fields of its one world row: ClockInstant, ClockSetAt, ClockIsRunning, ClockSpeed), a setting like
// any other: an unsaved change, in every saved version, carried by a world's file. Its time now is the tables' WorldNow, computed
// by the engine like every other value (GET /api/world/clock, the same reading as /api/world's `clock`); between two readings the
// time shown moves on at the clock's speed, which is drawing only. Every change is POST /api/world/edit { op: 'clock' }, and the
// pages beside it are told to look again (erb-changed), so a ride's seconds left follow at once. The words are PageTexts clock-*.
// The time and whether the clock runs are readable at a glance at every width of the band (owner, 2026-12-20: "the time should start by default, and
// should maybe be more prominent"): a dot that pulses while it runs, a "stopped" badge while it does not (stops.css).
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SPEEDS = [1, 2, 5, 10, 60];
// A speed as a person reads it: at most one decimal, whatever a caller set (the world's edit takes any speed above 0: 3.188... read '3.2').
const speedWords = (n) => String(Math.round(Number(n) * 10) / 10);
  const STEPS = [-600, -60, -10, 10, 60, 600];

  function worldClock(el, S) {
    const wrap = document.createElement('span');
    wrap.className = 'world-clock';
    wrap.innerHTML = `<button type="button" class="clock-open" aria-haspopup="dialog" aria-expanded="false" title="${esc(S('clock-hint'))}" aria-label="${esc(S('clock-title'))}">` +
      '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2"/><path class="hands" d="M8 4.4V8l2.6 1.6"/></svg>' +
      '<span class="clock-dot" aria-hidden="true"></span><span class="clock-time">--:--:--</span><span class="clock-state"></span></button>' +
      `<div class="clock-pop" role="dialog" aria-label="${esc(S('clock-title'))}" hidden>` +
      `<div class="clock-bar"><b>${esc(S('clock-title'))}</b><button type="button" class="clock-x" aria-label="${esc(S('bar-close'))}">\u00d7</button></div>` +
      '<div class="clock-now"><span class="clock-big">--:--:--</span> <span class="clock-day"></span></div>' +
      '<p class="clock-says"></p>' +
      '<div class="clock-row"><button type="button" class="clock-run"></button></div>' +
      `<div class="clock-row clock-speeds" aria-label="${esc(S('clock-speed'))}"><span>${esc(S('clock-speed'))}</span>` +
      SPEEDS.map((n) => `<button type="button" data-speed="${n}">${esc(S('clock-speed-n').replace('{n}', n))}</button>`).join('') + '</div>' +
      `<div class="clock-row clock-steps" aria-label="${esc(S('clock-wind'))}"><span>${esc(S('clock-wind'))}</span>` +
      STEPS.map((by) => `<button type="button" data-by="${by}">${esc(step(S, by))}</button>`).join('') + '</div>' +
      `<form class="clock-row clock-set"><label><span>${esc(S('clock-set'))}</span> <input type="datetime-local" step="1" name="at"></label> ` +
      `<button type="submit">${esc(S('clock-set-go'))}</button></form>` +
      '<p class="clock-error" hidden></p></div>';
    const chat = el.querySelector('.chat-wrap');
    if (chat) el.insertBefore(wrap, chat); else el.append(wrap);
    const button = wrap.querySelector('.clock-open'), pop = wrap.querySelector('.clock-pop');
    let clock = null, readAt = 0, busy = false;

    // The world's now as drawn: the engine's reading, moved on at the clock's speed while it runs (the next reading replaces it).
    const shown = () => {
      if (!clock?.now) return null;
      const t = Date.parse(clock.now);
      return new Date(clock.running ? t + (Date.now() - readAt) * (Number(clock.speed) || 0) : t);
    };
    // (a time as a person reads it: the app's one way of writing one, a 12-hour clock, time-words.js; drawn once it is loaded)
    let clockTime = null;
    import('/time-words.js').then((m) => { clockTime = m.clockTime; draw(); });
    const hms = (d) => (clockTime ? clockTime(d) : '--:--:--');
    function draw() {
      const now = shown();
      wrap.classList.toggle('none', !clock);
      wrap.classList.toggle('running', !!clock?.running);
      wrap.classList.toggle('stopped', !!clock && !clock.running);
      wrap.dataset.state = !clock ? 'none' : clock.running ? 'running' : 'stopped';     // (running: a dot that pulses; stopped: a badge that says so)
      wrap.querySelector('.clock-time').textContent = now ? hms(now) : S('clock-none');
      button.title = `${now ? `${hms(now)} ${now.toISOString().slice(0, 10)}. ` : ''}${S('clock-hint')}`;
      wrap.querySelector('.clock-state').textContent = !clock ? '' : clock.running ? (Number(clock.speed) !== 1 ? S('clock-speed-n').replace('{n}', speedWords(clock.speed)) : '') : S('clock-stopped');
      if (pop.hidden) return;
      wrap.querySelector('.clock-big').textContent = now ? hms(now) : '--:--:--';
      wrap.querySelector('.clock-day').textContent = now ? now.toISOString().slice(0, 10) : '';
      wrap.querySelector('.clock-says').textContent = !clock ? S('clock-none') : clock.running ? S('clock-runs').replace('{n}', speedWords(clock.speed)) : S('clock-is-stopped');
      const run = wrap.querySelector('.clock-run');
      run.textContent = clock?.running ? S('clock-stop') : S('clock-run');
      run.disabled = !clock || busy;
      for (const b of wrap.querySelectorAll('[data-speed]')) { b.classList.toggle('on', Number(b.dataset.speed) === Number(clock?.speed)); b.disabled = !clock || busy; }
      for (const b of wrap.querySelectorAll('[data-by], .clock-set button')) b.disabled = !clock || busy;
    }
    async function read() {
      try {
        const r = await fetch('/api/world/clock', { cache: 'no-store' });
        const body = await r.json();
        if (!r.ok) throw new Error(body.error || r.statusText);
        clock = body.clock; readAt = Date.now();
      } catch { /* the next reading says it again; the time shown keeps moving meanwhile */ }
      draw();
    }
    async function change(op) {
      busy = true; draw();
      const error = wrap.querySelector('.clock-error');
      try {
        const r = await fetch('/api/world/edit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ops: [{ op: 'clock', ...op }] }) });
        const body = await r.json();
        if (!r.ok) throw new Error(body.error || r.statusText);
        error.hidden = true;
        if (body.view?.clock) { clock = body.view.clock; readAt = Date.now(); }
        window.postMessage({ type: 'erb-changed' }, location.origin);          // (the stop's page has the pages beside it look again)
        if (window.RulebookAdmin?.refresh) window.RulebookAdmin.refresh();
      } catch (e) { error.textContent = e.message; error.hidden = false; }
      busy = false; draw();
    }
    const open = (yes) => { pop.hidden = !yes; button.setAttribute('aria-expanded', String(yes)); wrap.classList.toggle('open', yes); if (yes) { const now = shown(); if (now) pop.querySelector('[name=at]').value = now.toISOString().slice(0, 19); read(); } draw(); };
    button.addEventListener('click', () => open(pop.hidden));
    wrap.querySelector('.clock-x').addEventListener('click', () => { open(false); button.focus(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) open(false); });
    document.addEventListener('pointerdown', (e) => { if (!pop.hidden && !wrap.contains(e.target)) open(false); });
    wrap.querySelector('.clock-run').addEventListener('click', () => change({ running: !clock?.running }));
    for (const b of wrap.querySelectorAll('[data-speed]')) b.addEventListener('click', () => change({ speed: Number(b.dataset.speed), running: true }));
    for (const b of wrap.querySelectorAll('[data-by]')) b.addEventListener('click', () => change({ by: Number(b.dataset.by) }));
    wrap.querySelector('.clock-set').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = e.target.elements.at.value;
      if (v) change({ at: `${v.length === 16 ? `${v}:00` : v}Z` });
    });
    window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-changed' && e.source !== window) read(); });
    read();
    setInterval(read, 5000);
    setInterval(draw, 250);
    window.worldClock = { read, change, now: () => shown()?.toISOString() ?? null, state: () => clock };
  }

  function step(S, by) {
    const sign = by < 0 ? '\u2212' : '+', n = Math.abs(by);
    return n >= 60 ? S('clock-step-min').replace('{sign}', sign).replace('{n}', n / 60) : S('clock-step-s').replace('{sign}', sign).replace('{n}', n);
  }

  window.WorldClock = { attach: worldClock };
})();
