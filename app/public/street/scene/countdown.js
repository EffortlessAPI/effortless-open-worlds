// A countdown ring over something timed by the world's clock: the Fair's ride over its rider, the Garage's job over its vehicle. Shared, never copied.
// What it counts is the world's own derived value (seconds left, seconds past a promise), read at a look at the world; between two looks it moves on at
// the clock's speed while the clock runs, and stands still while it is stopped (`passed`). Nothing here decides a fact: the page hands in the numbers.
//   const ring = countdownRing(layer, { cls: 'countdown', data: { countdown: id } });
//   ring.paint({ x, y, r, frac, text, late, title });      (frac: how much of the arc is drawn, 0 to 1; late: drawn as late, in its own colour)
//   ring.remove();
// Its looks are the page's (.countdown .track, .arc, .left; .countdown.late for late).
import { mk } from './svg.js';

// The world's seconds that have passed since the page read the world (`readAt`, the time outside in ms): the clock's speed while it runs, 0 while stopped.
export const passed = (clock, readAt) => (clock?.running ? ((Date.now() - readAt) / 1000) * (Number(clock.speed) || 0) : 0);

// Which derived values count down between two looks: the seconds from NOW() to an instant, read from the world's own formula (a card's value in graph.js, a line of the
// facts lists in factsbar.js). A formula that does arithmetic on those seconds (divides them into minutes) is not a count of seconds, and is not counted: it changes
// at the world's next look (owner, 2026-12-22, the Valley Flyer at 3:45: its minutes to go were counted down as seconds, ten a second at the clock's speed, and each
// look put them back up: "the numbers are all over the map"). The world reads NOW() to the whole second, a moment before the page has its answer, so a look can come
// back a second lower than the count already shown: `meet` makes the count go down by one and meet the world at the next second, never by two at once; a look that
// says more is believed at once. A count is shown as a clock reads it (clockText, below): the Fair's ring, a card and the lists alike.
const SECONDS_FROM_NOW = /DATETIME_DIFF\s*\([^()]*,\s*NOW\s*\(\s*\)\s*,\s*"seconds"\s*\)/gi;
export const countsDown = (formula) => {
  const f = String(formula ?? ''), found = [...f.matchAll(SECONDS_FROM_NOW)];
  return found.length > 0 && found.every((m) => !/^\s*[*/+-]/.test(f.slice(m.index + m[0].length)) && !/[*/+-]\s*$/.test(f.slice(0, m.index)));
};
// `speed` is the clock's: a look's own delay (the world read NOW() before the page heard its answer) puts it off by up to two seconds of outside time, so by
// twice the speed in the count. A look that says more than the count shown by no more than that is late, and the count stands until it catches up: it never
// goes up for that (owner, 2026-12-22, the Valley Flyer: a countdown "that actually moves in the right direction"). More than that, the world changed: believed.
export const meet = (was, n, speed = 1) => {
  if (was === undefined) return n;
  const step = Math.max(1, Number(speed) || 1), late = 2 * step;
  if (n > was) return n - was <= late ? was : n;
  // (lower: down by one second of the clock's at most, which at one times is one, never two at once; far lower, the world changed)
  return n < was - 1 && n >= was - late ? Math.max(n, was - step) : n;
};
// The number a page counts down from, for a look: `n` the world's number at the look, `gone` the world's seconds since the look (passed), `was` the count shown
// now. What is shown is this less the seconds gone since the look.
export const countAt = (was, n, gone, speed) => meet(was, n - gone, speed) + gone;
// The counts a page shows (a card's, the facts lists'), kept so each goes down one second at a time and each second can be read: by one second of the clock's at most
// each time it is drawn, and at most twice as fast as the clock, so a second stands for at least half of one. A look that says one less can come just as the count
// has stepped, and a page held up for a moment finds two seconds gone: stepped at once, the second between was on the card for 46 ms and nobody read it (GitHub's
// runner, 2026-12-28: "10,9,8,6,5"). A look that says no more than the rest of the second shown changes nothing, so a late one does not start that second again.
// More than five seconds of outside time behind, the world changed: believed at once.
//   const counts = countsShown();
//   const { from, n } = counts.look(key, value, clock, readAt);     (at a look: `from` is what to count down from until the next one, n the number to show)
//   const n = counts.draw(key, from, clock, readAt);                (between two looks)
//   counts.keep(keys);                                              (the counts on the page now: one that is gone is met afresh when it comes back)
export function countsShown() {
  const shown = new Map();          // key -> { left, at }: the count as it was last drawn, and when (ms)
  const speedOf = (clock) => (clock?.running ? Number(clock.speed) || 1 : 1);
  const draw = (key, from, clock, readAt) => {
    const now = Date.now(), was = shown.get(key), step = Math.max(1, speedOf(clock));
    let left = Math.max(0, from - passed(clock, readAt));
    if (was && left < was.left && was.left - left <= 5 * step) left = Math.max(left, Math.ceil(was.left) - step, was.left - (2 * step * (now - was.at)) / 1000);
    shown.set(key, { left, at: now });
    return Math.ceil(left);
  };
  const look = (key, value, clock, readAt) => {
    const gone = passed(clock, readAt), n = Number(value) - gone, was = shown.get(key)?.left, speed = speedOf(clock);
    const from = (was === undefined || n <= was ? n : meet(n - was <= Math.max(1, speed) ? was : Math.ceil(was), n, speed)) + gone;
    return { from, n: draw(key, from, clock, readAt) };
  };
  const keep = (keys) => { const on = new Set(keys); for (const key of shown.keys()) if (!on.has(key)) shown.delete(key); };
  return { look, draw, keep };
}

// Seconds as a clock reads them: m:ss under an hour, h:mm:ss over it.
export const clockText = (seconds) => {
  const s = Math.max(0, Math.floor(seconds)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`;
};

// Seconds as whole minutes, for a countdown that needs no seconds: "23m", "<1m" in the last minute (owner, 2026-12-25, of the Valley Flyer: "I don't think we
// probably need the seconds in the visualizer"). A count that ends at 0s says 0m.
export const minutesText = (seconds) => { const s = Math.max(0, Math.ceil(seconds)); return s === 0 ? '0m' : s < 60 ? '<1m' : `${Math.ceil(s / 60)}m`; };

export function countdownRing(parent, { cls = 'countdown', data = {} } = {}) {
  const g = mk('g', { class: cls }, parent);
  for (const [k, v] of Object.entries(data)) g.dataset[k] = v;
  const track = mk('circle', { class: 'track' }, g);
  const arc = mk('circle', { class: 'arc' }, g);
  const t = mk('text', { class: 'left' }, g);
  const title = mk('title', {}, g);
  return {
    g,
    paint({ x, y, r, frac, text, late = false, title: words = '', textInside = false }) {
      const circ = 2 * Math.PI * r, f = Math.max(0, Math.min(1, frac));
      g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      // (the ring's own two circles and no other: a pencil a page puts in the ring is a circle too, and was drawn as large as the ring, 2027-01-01)
      for (const el of [track, arc]) el.setAttribute('r', r.toFixed(1));
      arc.setAttribute('stroke-dasharray', `${(circ * f).toFixed(1)} ${circ.toFixed(1)}`);
      t.setAttribute('y', textInside ? '5' : (-r - 6).toFixed(1));
      t.textContent = text;
      // A word inside the ring is made to fit it ("+30:00" ran past the ring's edge on the Garage, film 10's second cut): its size follows its length.
      if (textInside) t.style.fontSize = `${Math.min(11.5, (2 * r - 8) / (String(text).length * 0.7)).toFixed(1)}px`; else t.style.fontSize = '';
      g.classList.toggle('late', !!late);
      title.textContent = words;
    },
    remove() { g.remove(); },
  };
}
