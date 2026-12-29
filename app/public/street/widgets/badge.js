// Badge: the little discs worn on a picture: the bus on a child of a big school, the graduation cap on a student.
// Words kept here: plan.people[].bigSchool, .student.
import { mk, why } from '../scene/svg.js';

let S;

function syncActor(q, p) {
  const { plan } = S;
      // A child at a big school wears a little bus on their picture: the bus takes them there and back.
      const badge = p.g.querySelector('.badge');
      if (q.bigSchool && !badge) {
        // A bright orange disc with a white bus on it and a white rim: a badge, which cannot be taken for the colour of somebody's clothes.
        const b = mk('g', { class: 'badge', transform: 'translate(20 20) scale(0.8)' }, p.g.querySelector('.body'));       // off the face, at its bottom right (owner, 2026-12-18)
        mk('circle', { r: 12.5, fill: '#fff', stroke: '#1c2a3a', 'stroke-width': 1.5 }, b);
        mk('circle', { r: 10, fill: '#ff6a00' }, b);
        mk('rect', { x: -7.5, y: -5, width: 15, height: 9, rx: 2.2, fill: '#fff' }, b);
        for (const wx of [-5.5, -1.3, 2.9]) mk('rect', { x: wx, y: -3.4, width: 3.2, height: 3.2, rx: 0.6, fill: '#ff6a00' }, b);
        for (const wx of [-4.2, 4.2]) mk('circle', { cx: wx, cy: 4.6, r: 1.9, fill: '#fff', stroke: '#ff6a00', 'stroke-width': 0.8 }, b);
      } else if (!q.bigSchool && badge) badge.remove();
      { const t = p.g.querySelector('.badge'); if (t) { const sc = plan.schools.find((x) => x.big && x.students.includes(q.id)), w = S.words, attends = S.propertyWords(S.term('DailyTrip', 'goesTo'));
        why(t, w('street-bus-head'), w('street-bus-lead', { school: sc ? sc.label : '' }), { facts: [...(sc ? [`${attends} ${sc.label}`, w(sc.students.length === 1 ? 'street-notes-students-one' : 'street-notes-students', { count: sc.students.length })] : []), ...(sc?.minSize != null ? [w('street-school-big-from', { min: sc.minSize })] : [])], rows: [{ id: q.id }] }); } }
      // A student (stated, or concluded by the world: Domain and range) wears a little graduation cap on a badge: their credentials, as the bus is
      // the big school's. Blue with a white rim, on the other side of the picture from the bus, so both can be worn.
      const cap = p.g.querySelector('.student-badge');
      if (q.student && !cap) {
        // Worn: the cap sits on the top edge of the head, a little shorter than the head is wide, and the tassel hangs at the side (owner, 2026-12-18).
        const b = mk('g', { class: 'student-badge', transform: 'translate(0 -14) rotate(-5)' }, p.g.querySelector('.body'));
        mk('path', { d: 'M-8 1 Q-8 -2.5 0 -2.5 Q8 -2.5 8 1 V4.5 Q0 7.5 -8 4.5 Z', fill: '#1b2a5c', stroke: '#fff', 'stroke-width': 1, 'stroke-linejoin': 'round' }, b);    // the cap
        mk('path', { d: 'M-13 -3 L0 -9 L13 -3 L0 3 Z', fill: '#1b2a5c', stroke: '#fff', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, b);                              // the board
        mk('path', { d: 'M0 -3 L10.5 -0.5 V5', fill: 'none', stroke: '#ffc400', 'stroke-width': 1.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, b);          // the tassel's cord
        mk('circle', { cx: 10.5, cy: 5.6, r: 1.5, fill: '#ffc400' }, b);
      } else if (!q.student && cap) cap.remove();
      { const t = p.g.querySelector('.student-badge'); if (t) { const w = S.words, cls = S.classWords(S.term('Badge', 'student')), attends = S.propertyWords(S.term('DailyTrip', 'goesTo')), grade = S.propertyWords(S.term('Badge', 'grade'));
        why(t, cls, w('street-cap-lead', { class: cls }), { facts: [...(plan.attends[q.id] ? [`${attends} ${plan.schools.find((x) => x.id === plan.attends[q.id])?.label ?? plan.attends[q.id]}`] : []), ...(q.grade != null ? [`${grade} ${q.grade}`] : [])], rows: [{ id: q.id }] }); } }
}

export default {
  id: 'badge',
  roles: { requires: ['a person at a big school, or a Student'], supports: ['ride', 'place'] },
  install(scene) { S = scene; },
  syncActor,
};
