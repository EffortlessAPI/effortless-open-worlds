// The world's own clock, on the band of every page of the line (beside the chat button): what time it is in the world, and
// its controls: run or stop it, how fast it runs, wind it back or on, or set it to a time. Its box (owner, 2026-12-27: "The time window needs to be better
// designed. We need to be able to set the time. But also copy/paste that time. The speed should be a slider rather than a series of buttons. And all of the
// wrapping is kind of distracting"): the time and its day as text a person can select, Copy (the ISO instant), the speed a slider over the speeds offered,
// the wind steps one line, and a field a time is pasted or typed into (ISO, or as the box shows it), with the browser's chooser behind a calendar beside it.
// Nothing in it wraps, at the band's width or on a phone (world-clock-panel.test.mjs).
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
    const CALENDAR = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.2" y="3.2" width="11.6" height="10.6" rx="1.6"/><path d="M2.2 6.6h11.6M5.4 1.8v2.8M10.6 1.8v2.8"/></svg>';
    const COPY = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5.2" y="5.2" width="8.6" height="8.6" rx="1.5"/><path d="M10.8 5.2V3.6a1.4 1.4 0 0 0-1.4-1.4H3.6a1.4 1.4 0 0 0-1.4 1.4v5.8a1.4 1.4 0 0 0 1.4 1.4h1.6"/></svg>';
    const speedLabel = (n) => S('clock-speed-n').replace('{n}', speedWords(n));
    wrap.innerHTML = `<button type="button" class="clock-open" aria-haspopup="dialog" aria-expanded="false" title="${esc(S('clock-hint'))}" aria-label="${esc(S('clock-title'))}">` +
      '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2"/><path class="hands" d="M8 4.4V8l2.6 1.6"/></svg>' +
      '<span class="clock-dot" aria-hidden="true"></span><span class="clock-time">--:--:--</span><span class="clock-state"></span></button>' +
      `<div class="clock-pop" role="dialog" aria-label="${esc(S('clock-title'))}" hidden>` +
      `<div class="clock-bar"><b>${esc(S('clock-title'))}</b><button type="button" class="clock-x" aria-label="${esc(S('bar-close'))}">\u00d7</button></div>` +
      // the time and its day, text a person can select, and Copy: the whole instant, ISO (time-words.js isoInstant)
      '<div class="clock-face"><div class="clock-now"><span class="clock-big">--:--:--</span><span class="clock-day"></span></div>' +
      `<button type="button" class="clock-copy" title="${esc(S('clock-copy-title'))}">${COPY}<span>${esc(S('clock-copy'))}</span></button></div>` +
      '<p class="clock-says"></p>' +
      // Run or Stop, and the speed: a slider whose stops are the speeds offered, said as it moves and set when it is let go
      `<div class="clock-sec"><span class="clock-label">${esc(S('clock-speed'))}</span><div class="clock-speed-row">` +
      '<button type="button" class="clock-run"></button>' +
      `<input type="range" class="clock-speed" min="0" max="${SPEEDS.length - 1}" step="1" value="0" data-speeds="${SPEEDS.join(',')}" aria-label="${esc(S('clock-speed'))}">` +
      '<output class="clock-speed-now"></output>' +
      `<div class="clock-marks" aria-hidden="true">${SPEEDS.map((n) => `<span>${esc(speedLabel(n))}</span>`).join('')}</div></div></div>` +
      // wind it back or on: one line of steps, back on the left and on on the right
      `<div class="clock-sec"><span class="clock-label">${esc(S('clock-wind'))}</span><div class="clock-steps" role="group" aria-label="${esc(S('clock-wind'))}">` +
      STEPS.map((by) => `<button type="button" data-by="${by}"${by > 0 && by === Math.min(...STEPS.filter((x) => x > 0)) ? ' class="on-side"' : ''}>${esc(step(S, by))}</button>`).join('') + '</div></div>' +
      // set it: a time pasted or typed (ISO, or as the box shows it), or chosen with the browser's own date and time chooser behind the calendar
      `<div class="clock-sec"><div class="clock-set-head"><span class="clock-label">${esc(S('clock-set'))}</span>` +
      `<button type="button" class="clock-today" title="${esc(S('clock-now-title'))}">${esc(S('clock-now'))}</button></div><form class="clock-set" novalidate>` +
      `<input type="text" name="paste" autocomplete="off" spellcheck="false" placeholder="${esc(S('clock-paste'))}" title="${esc(S('clock-paste-title'))}" aria-label="${esc(S('clock-set'))}">` +
      `<span class="clock-pick-wrap"><button type="button" class="clock-pick" title="${esc(S('clock-pick'))}" aria-label="${esc(S('clock-pick'))}">${CALENDAR}</button>` +
      '<input type="datetime-local" step="1" name="at" tabindex="-1" aria-hidden="true"></span>' +
      `<button type="submit" class="clock-go">${esc(S('clock-set-go'))}</button></form></div>` +
      '<p class="clock-error" role="alert" hidden></p></div>';
    const chat = el.querySelector('.chat-wrap');
    if (chat) el.insertBefore(wrap, chat); else el.append(wrap);
    const button = wrap.querySelector('.clock-open'), pop = wrap.querySelector('.clock-pop');
    const slider = wrap.querySelector('.clock-speed'), speedNow = wrap.querySelector('.clock-speed-now'), error = wrap.querySelector('.clock-error');
    const form = wrap.querySelector('.clock-set'), paste = form.elements.paste, picker = form.elements.at;
    let clock = null, readAt = 0, busy = false, sliding = false;

    // The world's now as drawn: the engine's reading, moved on at the clock's speed while it runs (the next reading replaces it).
    const shown = () => {
      if (!clock?.now) return null;
      const t = Date.parse(clock.now);
      return new Date(clock.running ? t + (Date.now() - readAt) * (Number(clock.speed) || 0) : t);
    };
    // (a time as a person reads it, copied, pasted or chosen: the app's one way of handling one, time-words.js; drawn once it is loaded)
    let TW = null;
    import('/time-words.js').then((m) => { TW = m; draw(); });
    const hms = (d) => (TW ? TW.clockTime(d) : '--:--:--');
    // The stop of the slider nearest a speed (a speed set elsewhere, 3.19, stands at 2): the nearest by ratio, the stops being a ratio apart.
    const stopOf = (speed) => { const n = Number(speed) || 1; let best = 0; SPEEDS.forEach((s, i) => { if (Math.abs(Math.log(s / n)) < Math.abs(Math.log(SPEEDS[best] / n))) best = i; }); return best; };
    const say = (text) => { error.textContent = text; error.hidden = !text; };
    function draw() {
      const now = shown();
      wrap.classList.toggle('none', !clock);
      wrap.classList.toggle('running', !!clock?.running);
      wrap.classList.toggle('stopped', !!clock && !clock.running);
      wrap.dataset.state = !clock ? 'none' : clock.running ? 'running' : 'stopped';     // (running: a dot that pulses; stopped: a badge that says so)
      wrap.querySelector('.clock-time').textContent = now ? hms(now) : S('clock-none');
      button.title = `${now ? `${hms(now)} ${now.toISOString().slice(0, 10)}. ` : ''}${S('clock-hint')}`;
      wrap.querySelector('.clock-state').textContent = !clock ? '' : clock.running ? (Number(clock.speed) !== 1 ? speedLabel(clock.speed) : '') : S('clock-stopped');
      if (pop.hidden) return;
      const big = wrap.querySelector('.clock-big'), day = wrap.querySelector('.clock-day');
      // (the time is not written again while a person is selecting it: a selection inside it would go at every draw)
      const selecting = !document.getSelection()?.isCollapsed && wrap.querySelector('.clock-now').contains(document.getSelection()?.anchorNode);
      if (!selecting) {
        const t = now ? hms(now) : '--:--:--', d = now ? now.toISOString().slice(0, 10) : '';
        if (big.textContent !== t) big.textContent = t;
        if (day.textContent !== d) day.textContent = d;
      }
      wrap.querySelector('.clock-says').textContent = !clock ? S('clock-none') : clock.running ? S('clock-runs').replace('{n}', speedWords(clock.speed)) : S('clock-is-stopped');
      const run = wrap.querySelector('.clock-run');
      run.textContent = clock?.running ? S('clock-stop') : S('clock-run');
      run.classList.toggle('stop', !!clock?.running);
      run.disabled = !clock || busy;
      // (a slider being moved is the person's: it is not put back by a draw until what it set has come back)
      if (!sliding) { slider.value = String(stopOf(clock?.speed)); speedNow.textContent = clock ? speedLabel(clock.speed) : ''; }
      slider.setAttribute('aria-valuetext', speedNow.textContent);
      slider.disabled = !clock || busy;
      for (const b of wrap.querySelectorAll('[data-by], .clock-go, .clock-today')) b.disabled = !clock || busy;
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
      try {
        const r = await fetch('/api/world/edit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ops: [{ op: 'clock', ...op }] }) });
        const body = await r.json();
        if (!r.ok) throw new Error(body.error || r.statusText);
        say('');
        if (body.view?.clock) { clock = body.view.clock; readAt = Date.now(); }
        window.postMessage({ type: 'erb-changed' }, location.origin);          // (the stop's page has the pages beside it look again)
        if (window.RulebookAdmin?.refresh) window.RulebookAdmin.refresh();
      } catch (e) { say(e.message); }
      busy = false; sliding = false; draw();
    }
    // The box is placed under the clock, its right edge at the clock's; on a narrow screen it is moved in until it is whole on it.
    const place = () => {
      pop.style.right = '';
      const r = pop.getBoundingClientRect(), margin = 8;
      if (r.left < margin) pop.style.right = `${r.left - margin}px`;
      else if (r.right > innerWidth - margin) pop.style.right = `${r.right - (innerWidth - margin)}px`;
    };
    const open = (yes) => { pop.hidden = !yes; button.setAttribute('aria-expanded', String(yes)); wrap.classList.toggle('open', yes); if (yes) { say(''); place(); read(); } draw(); };
    button.addEventListener('click', () => open(pop.hidden));
    addEventListener('resize', () => { if (!pop.hidden) place(); });
    wrap.querySelector('.clock-x').addEventListener('click', () => { open(false); button.focus(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) open(false); });
    // A press outside closes it, as the other boxes of the band do: on this page (heard on the way down, whatever a picture does with it), or in a frame
    // beside it, which tells the page around it (erb-pointer).
    document.addEventListener('pointerdown', (e) => { if (!pop.hidden && !wrap.contains(e.target)) open(false); }, true);
    window.addEventListener('message', (e) => { if (!pop.hidden && e.origin === location.origin && e.data?.type === 'erb-pointer') open(false); });
    wrap.querySelector('.clock-today').addEventListener('click', () => { if (TW) change({ at: TW.isoInstant(Date.now()) }); });
    wrap.querySelector('.clock-run').addEventListener('click', () => change({ running: !clock?.running }));
    slider.addEventListener('input', () => { sliding = true; speedNow.textContent = speedLabel(SPEEDS[Number(slider.value)]); draw(); });
    slider.addEventListener('change', () => { sliding = true; change({ speed: SPEEDS[Number(slider.value)], running: true }); });
    for (const b of wrap.querySelectorAll('[data-by]')) b.addEventListener('click', () => change({ by: Number(b.dataset.by) }));
    // Copy: the instant shown, to the second, as ISO; the button says so for a moment.
    const copy = wrap.querySelector('.clock-copy');
    copy.addEventListener('click', async () => {
      const now = shown();
      if (!now || !TW) return;
      try {
        await navigator.clipboard.writeText(TW.isoInstant(now));
        copy.querySelector('span').textContent = S('clock-copied'); copy.classList.add('done');
        setTimeout(() => { copy.querySelector('span').textContent = S('clock-copy'); copy.classList.remove('done'); }, 1600);
      } catch (e) { say(e.message); }
    });
    // The calendar opens the browser's chooser at the time in the field (or the time shown); what it chooses is written in the field, set by Set or Enter.
    // (a pointer's press lands on the chooser, lying over the calendar (stops.css); the button is what the keyboard reaches)
    const atTypedTime = () => { if (!TW) return; const typed = TW.readInstant(paste.value); picker.value = TW.pickerValue(Number.isFinite(typed) ? typed : shown() ?? ''); };
    picker.addEventListener('pointerdown', atTypedTime);
    wrap.querySelector('.clock-pick').addEventListener('click', () => {
      if (!TW) return;
      atTypedTime();
      try { picker.showPicker(); } catch { picker.focus(); }
    });
    picker.addEventListener('input', () => { if (TW && picker.value) { paste.value = `${TW.fromPicker(picker.value)}Z`; say(''); } });
    picker.addEventListener('change', () => { if (TW && picker.value) { paste.value = `${TW.fromPicker(picker.value)}Z`; say(''); } });
    paste.addEventListener('input', () => say(''));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = paste.value.trim();
      if (!text || !TW) return;
      const ms = TW.readInstant(text);
      if (!Number.isFinite(ms)) { say(S('clock-unreadable').replace('{text}', text)); return; }
      change({ at: TW.isoInstant(ms) });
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
