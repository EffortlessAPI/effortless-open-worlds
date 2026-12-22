// The Workflow's reading of a world: pure, so a test can hand it the catalog's bindings (GET /api/visualizers/Workflow: widgets) and a world's answer.
// A widget the catalog does not say the Workflow implements is not drawn (its roles are null, so what it would have drawn is carried and listed at the
// side); a widget it states and whose role it does not bind is an error that says so (owner, 2026-12-21: every picture draws exactly the widgets the
// catalog says it implements).
export const termsOf = (CATALOG) => {
  const termOf = (widget, role) => {
    if (!CATALOG?.[widget]) return null;
    const term = CATALOG[widget].roles?.[role];
    if (!term) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget} of the Workflow`);
    return term;
  };
  return {
    step: termOf('StepCard', 'step'), done: termOf('StepCard', 'done'), minutes: termOf('StepCard', 'minutes'),
    next: termOf('FlowArrows', 'next'), before: termOf('FlowArrows', 'before'),
    needs: termOf('SkillChips', 'needs'), skill: termOf('SkillChips', 'skill'),
  };
};
// Whether the world has a term at all: a class of it, or a kind of fact of it that is in its ontology. A widget whose required term the world lacks draws nothing.
export const lens = (CATALOG) => {
  const T = termsOf(CATALOG);
  const hasTerm = (v, term) => !!term && (v.classes.some((c) => c.id === term) || v.properties.some((p) => p.PropertyId === term && p.IsOutOfOntology !== true));
  const active = (v, widget) => !!CATALOG?.[widget] && (CATALOG[widget].requires ?? []).every((t) => hasTerm(v, t));
  return { T, BOUND: new Set(Object.values(T).filter(Boolean)), hasTerm, active };
};
export function readWorld(v, CATALOG) {
  const { T, BOUND, hasTerm, active } = lens(CATALOG);
  const label = new Map(v.individuals.map((i) => [i.id, i.label || i.id]));
  const ofClass = (cls) => new Set(v.isA.filter((m) => m.class === cls).map((m) => m.individual));
  const steps = active(v, 'StepCard') ? v.individuals.filter((i) => ofClass(T.step).has(i.id)) : [];
  const isStep = new Set(steps.map((s) => s.id));
  const links = (property) => (hasTerm(v, property) ? v.links.filter((l) => l.property === property) : []);
  const next = active(v, 'FlowArrows') ? links(T.next).filter((l) => isStep.has(l.subject) && isStep.has(l.object) && l.subject !== l.object) : [];
  const before = links(T.before).filter((l) => isStep.has(l.subject) && isStep.has(l.object) && l.subject !== l.object);
  const needs = active(v, 'SkillChips') ? links(T.needs).filter((l) => isStep.has(l.subject)) : [];
  const valueOf = (property, id) => v.values.filter((x) => x.property === property && x.individual === id).map((x) => x.value).at(-1);
  const done = new Set(steps.filter((s) => hasTerm(v, T.done) && [true, 'true'].includes(valueOf(T.done, s.id))).map((s) => s.id));
  const minutes = new Map(steps.map((s) => [s.id, hasTerm(v, T.minutes) ? Number(valueOf(T.minutes, s.id)) : NaN]).filter(([, m]) => Number.isFinite(m)));
  // The skills: what a step needs, and whatever else the world says is of the class of a skill.
  const skillIds = new Set([...needs.map((l) => l.object), ...(hasTerm(v, T.skill) ? ofClass(T.skill) : [])]);
  const skills = v.individuals.filter((i) => skillIds.has(i.id) && !isStep.has(i.id));

  // Columns: a step stands one column right of the furthest step that leads to it. Steps in a circle have no order, and stand last, said so.
  const preds = new Map(steps.map((s) => [s.id, []])), succs = new Map(steps.map((s) => [s.id, []]));
  for (const l of next) { preds.get(l.object).push(l.subject); succs.get(l.subject).push(l.object); }
  const depth = new Map(), waitingOn = new Map(steps.map((s) => [s.id, preds.get(s.id).length]));
  let frontier = steps.filter((s) => !preds.get(s.id).length).map((s) => s.id);
  frontier.forEach((id) => depth.set(id, 0));
  while (frontier.length) {
    const later = [];
    for (const id of frontier) for (const o of succs.get(id)) {
      depth.set(o, Math.max(depth.get(o) ?? 0, depth.get(id) + 1));
      waitingOn.set(o, waitingOn.get(o) - 1);
      if (waitingOn.get(o) === 0) later.push(o);
    }
    frontier = later;
  }
  const circle = steps.filter((s) => !depth.has(s.id)).map((s) => s.id);
  const last = Math.max(-1, ...depth.values()) + 1;
  for (const id of circle) depth.set(id, last);
  const columns = [];
  for (const s of steps) (columns[depth.get(s.id)] ||= []).push(s.id);
  // Inside a column, a step stands near the steps that lead to it (the mean of their places), so arrows cross as little as they can.
  const place = new Map(), order = new Map(steps.map((s, n) => [s.id, n]));
  columns.forEach((col, c) => {
    const at = (id) => { const p = preds.get(id).filter((x) => place.has(x)); return p.length ? p.reduce((a, x) => a + place.get(x), 0) / p.length : order.get(id); };
    if (c > 0) col.sort((a, b) => at(a) - at(b) || order.get(a) - order.get(b));
    col.forEach((id, n) => place.set(id, n - (col.length - 1) / 2));
  });

  // What comes before a step: what leads to it, and what the world concludes comes before it. Ready: all of it done; waiting: not.
  const earlier = new Map(steps.map((s) => [s.id, new Set([...preds.get(s.id), ...before.filter((l) => l.object === s.id).map((l) => l.subject)])]));
  const state = new Map(steps.map((s) => [s.id, done.has(s.id) ? 'done' : [...earlier.get(s.id)].every((x) => done.has(x)) ? 'ready' : 'waiting']));
  const waitingFor = new Map(steps.map((s) => {
    const direct = preds.get(s.id).filter((x) => !done.has(x));
    return [s.id, direct.length ? direct : [...earlier.get(s.id)].filter((x) => !done.has(x))];
  }));

  // What the world says that the Workflow does not draw: whatever is neither a step nor a skill, and every kind of fact no widget of it reads.
  const drawn = new Set([...isStep, ...skillIds]);
  const carried = v.individuals.filter((i) => !drawn.has(i.id));
  const kinds = new Map();
  const count = (property, words) => { const k = kinds.get(property) || kinds.set(property, { property, words, count: 0 }).get(property); k.count += 1; };
  for (const l of v.links) if (!BOUND.has(l.property) || !drawn.has(l.subject)) count(l.property, l.words || l.property);
  for (const x of v.values) if (!BOUND.has(x.property) || !drawn.has(x.individual)) count(x.property, x.words || x.property);
  for (const m of v.isA) if (!drawn.has(m.individual)) count(`isA:${m.class}`, m.words || m.class);

  return { label, steps, skills, next, before, needs, done, minutes, columns, place, depth, circle, earlier, state, waitingFor, carried, kinds: [...kinds.values()] };
}
