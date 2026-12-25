// Gathering: the park, and friends going to it after school to play (a juggler goes beside it instead).
// Words kept here: friends (plan.friends), juggler.
import { mk, why } from '../scene/svg.js';
import { WALK_Y, CURB_Y, LAWN_Y, DY } from '../scene/constants.js';
import { polyLength } from '../scene/geometry.js';

let S;

function layoutPlayers() {
  const { plan, L } = S;
  const park = L.park;
  const playAt = S.w.place.playAt;
    // Every afternoon, when the bell goes, friends (friends both ways) go to the park, play there, and walk home from it before home time; the one who is a
    // juggler goes to the spot just beside the park instead and juggles, and ignores their friends. Whoever goes to a school walks from its front (crossing at
    // the side of it), everybody else from the house. The walks are made quicker when the park is far, so there is always time to play.
    // (who plays with whom is the drawing's: a juggler juggles instead of playing, so a friend whose only friend juggles has nobody to play with; owner, 2026-12-13)
    const juggles = (m) => !!plan.people.find((q) => q.id === m)?.juggler;
    const mates = (m) => (plan.friends[m] || []).filter((f) => !juggles(f));
    const going = plan.people.map((q) => q.id).filter((m) => juggles(m) || mates(m).length);
    const spotJ = { x: park.x0 + park.w + 46, y: LAWN_Y };
    let slot = 0;
    going.forEach((m) => {
      const s = L.school.get(m), a = L.home.get(m).spots[m], px = park.x0 + park.w / 2, jug = juggles(m);
      const here = jug ? { x: spotJ.x, y: spotJ.y } : (() => { const q = playAt(slot, 0, park.x0, 252, park.k); return { x: q.x, y: q.y }; })();
      const mySlot = jug ? -1 : slot++;
      const out = s ? [s.spots[m], { x: s.spots[m].x, y: WALK_Y + DY }, { x: s.zx, y: WALK_Y + DY }, { x: s.zx, y: WALK_Y }, { x: px, y: WALK_Y }, here]
        : [a, { x: a.x, y: WALK_Y }, { x: px, y: WALK_Y }, here];
      const path2 = [here, { x: px, y: WALK_Y }, { x: a.x, y: WALK_Y }, a];
      const walks = (polyLength(out) + polyLength(path2)) / L.pace, f = Math.min(1, 0.1 / walks);
      // From the bus's stop at the park (the curb of the road under the houses) to their place there: a child of a big school with a bus rides it to the park (see `where`).
      const off = [{ x: px, y: CURB_Y }, { x: px, y: WALK_Y }, here];
      L.players.set(m, { slot: mySlot, juggle: jug, path1: out, path2, off, tOff: polyLength(off) / L.pace, t1: polyLength(out) / L.pace * f, t2: polyLength(path2) / L.pace * f });
    });
    L.juggleSpot = spotJ;
}

function draw() {
  const { plan, L, layers } = S;
  const playground = S.w.place.playground;
    { const g = playground(layers.places, L.park.x0, L.park.k); g.classList.add('park'); g.querySelector('title').remove();          // (no tooltip: the park says who plays here in a popup of its own)
      // Who plays here and why (hover the park): the friends, each with whose friend they are; a juggler is beside it instead.
      const name = (id) => plan.people.find((q) => q.id === id)?.label ?? id, pals = plan.people.filter((q) => (plan.friends[q.id] || []).length), w = S.words, friend = S.propertyWords(S.term('Gathering', 'friend'));
      why(g, w('street-park-head'), w(pals.length ? 'street-park-lead' : 'street-park-lead-none'),
        { facts: [friend, w('street-chip-afternoon')], rows: pals.map((q) => ({ id: q.id, chips: [`${friend} ${plan.friends[q.id].map(name).join(', ')}`, ...(q.juggler ? [w('street-chip-juggles')] : [])] })) }); }
    { const sign = mk('text', { class: 'sign park-name', x: L.park.x0 + L.park.w / 2, y: 252 - 66 }, layers.places); sign.textContent = S.words('street-park-sign'); }
}

export default {
  id: 'gathering',
  roles: { requires: ['isFriendOf (plan.friends)'], supports: ['act', 'ride'] },
  install(scene) { S = scene; },
  layout: layoutPlayers, draw,
};
