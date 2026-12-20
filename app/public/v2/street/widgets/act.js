// Act: the juggler: a clown hat, three balls going round over their hands, a badge of three balls; they juggle beside the park and ignore their friends.
// Words kept here: isJuggler (plan.people[].juggler).
import { mk, why } from '../scene/svg.js';

let S;

function buildActor(g, q) {
        const clown = mk('g', { class: 'clown', display: 'none' }, g);
        mk('polygon', { points: '-11,-13 11,-13 0,-46', fill: '#e53935', stroke: '#1c2a3a', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }, clown);
        mk('polygon', { points: '-8,-21 8,-21 6.4,-27 -6.4,-27', fill: '#ffd84a' }, clown);
        mk('polygon', { points: '-4.6,-34 4.6,-34 3,-40 -3,-40', fill: '#ffd84a' }, clown);
        mk('ellipse', { cx: 0, cy: -13, rx: 13, ry: 3.4, fill: '#4b32c3', stroke: '#1c2a3a', 'stroke-width': 1.2 }, clown);
        mk('circle', { cx: 0, cy: -47, r: 4.6, fill: '#ffd84a', stroke: '#1c2a3a', 'stroke-width': 1.2 }, clown);
        why(clown, 'Juggling', 'In the afternoon they juggle beside the park in a clown hat, and ignore their friends.', { facts: ['is juggler: true'], rows: [{ id: q.id }] });
        const balls = mk('g', { class: 'balls', display: 'none' }, g);
        for (const fill of ['#e53935', '#3b8ee8', '#46b36b']) mk('circle', { r: 4.2, fill, stroke: '#1c2a3a', 'stroke-width': 1.2 }, balls);
        why(balls, 'Juggling', 'In the afternoon they juggle beside the park in a clown hat, and ignore their friends.', { facts: ['is juggler: true'], rows: [{ id: q.id }] });
}

function syncActor(q, p) {
      // A juggler wears three balls on a badge at the bottom left of their picture, beside where the bus is worn (owner, 2026-12-18).
      const jug = p.g.querySelector('.juggle-badge');
      if (q.juggler && !jug) {
        const b = mk('g', { class: 'juggle-badge', transform: 'translate(-20 20) scale(0.8)' }, p.g.querySelector('.body'));
        mk('circle', { r: 12.5, fill: '#fff', stroke: '#1c2a3a', 'stroke-width': 1.5 }, b);
        mk('circle', { cx: -5, cy: 3.4, r: 3.9, fill: '#e53935', stroke: '#1c2a3a', 'stroke-width': 0.9 }, b);
        mk('circle', { cx: 5, cy: 3.4, r: 3.9, fill: '#3b8ee8', stroke: '#1c2a3a', 'stroke-width': 0.9 }, b);
        mk('circle', { cx: 0, cy: -4.4, r: 3.9, fill: '#46b36b', stroke: '#1c2a3a', 'stroke-width': 0.9 }, b);
      } else if (!q.juggler && jug) jug.remove();
      { const t = p.g.querySelector('.juggle-badge'); if (t) why(t, 'Juggling', 'In the afternoon they juggle beside the park in a clown hat, and ignore their friends.', { facts: ['is juggler: true'], rows: [{ id: q.id }] }); }
}

// The juggler, once there: a clown hat on, and three balls going round over their hands.
function tick(p, t, now) {
      const juggling = t.mode === 'juggle';
      p.g.querySelector('.clown').setAttribute('display', juggling ? 'inline' : 'none');
      const balls = p.g.querySelector('.balls');
      balls.setAttribute('display', juggling ? 'inline' : 'none');
      if (juggling) [...balls.children].forEach((b, i) => { const a = now / 330 + (i * Math.PI * 2) / 3; b.setAttribute('cx', (21 * Math.sin(a)).toFixed(1)); b.setAttribute('cy', (8 - 24 * Math.max(0, Math.cos(a)) - 2 * Math.abs(Math.sin(a))).toFixed(1)); });
}

export default {
  id: 'act',
  roles: { requires: ['the juggler property (the catalog\'s `juggler` role)'], supports: ['gathering'] },
  install(scene) { S = scene; },
  buildActor, syncActor, tick,
};
