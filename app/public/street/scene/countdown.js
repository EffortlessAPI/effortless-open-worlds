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
// facts lists in factsbar.js). The world reads NOW() to the whole second, a moment before the page has its answer, so a look can come back a second lower than the count
// already shown: `meet` makes the count go down by one and meet the world at the next second, never by two at once; a look that says more is believed at once.
export const COUNTS_DOWN = /DATETIME_DIFF\s*\([^()]*,\s*NOW\s*\(\s*\)\s*,\s*"seconds"\s*\)/i;
export const meet = (was, n) => (was !== undefined && n < was - 1 ? was - 1 : n);

// Seconds as a clock reads them: m:ss under an hour, h:mm:ss over it.
export const clockText = (seconds) => {
  const s = Math.max(0, Math.floor(seconds)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`;
};

export function countdownRing(parent, { cls = 'countdown', data = {} } = {}) {
  const g = mk('g', { class: cls }, parent);
  for (const [k, v] of Object.entries(data)) g.dataset[k] = v;
  mk('circle', { class: 'track' }, g);
  const arc = mk('circle', { class: 'arc' }, g);
  const t = mk('text', { class: 'left' }, g);
  const title = mk('title', {}, g);
  return {
    g,
    paint({ x, y, r, frac, text, late = false, title: words = '', textInside = false }) {
      const circ = 2 * Math.PI * r, f = Math.max(0, Math.min(1, frac));
      g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      for (const el of g.querySelectorAll('circle')) el.setAttribute('r', r.toFixed(1));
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
