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
    startsAt: termOf('StepSchedule', 'startsAt'), took: termOf('StepSchedule', 'took'), over: termOf('StepSchedule', 'over'), startedAt: termOf('StepSchedule', 'began'), finishedAt: termOf('StepSchedule', 'ended'),
    readyAt: termOf('StepSchedule', 'readyAt'), behind: termOf('StepSchedule', 'behind'),
    running: termOf('StepSchedule', 'running'), lateNow: termOf('StepSchedule', 'lateNow'), delay: termOf('StepSchedule', 'delay'),
    ready: termOf('StepCard', 'ready'), waiting: termOf('StepCard', 'waiting'), open: termOf('StepCard', 'open'),
    next: termOf('FlowArrows', 'next'), before: termOf('FlowArrows', 'before'),
    needs: termOf('SkillChips', 'needs'), skill: termOf('SkillChips', 'skill'),
  };
};
// Whether the world has a term at all: a class of it, a class it defines (ClassDefinitions: a class the world works out), or a kind of fact of it that is in its ontology. A widget whose required term the world lacks draws nothing.
export const lens = (CATALOG) => {
  const T = termsOf(CATALOG);
  const hasTerm = (v, term) => !!term && (v.classes.some((c) => c.id === term) || (v.definitions ?? []).some((d) => d.ClassDefinitionId === term) || v.properties.some((p) => p.PropertyId === term && p.IsOutOfOntology !== true));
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
  // What the world concludes of each step's time, and of the job's: when it is expected to start (every step before it, its actual time once it is done, its
  // estimate until then), what it actually took and how far over its estimate that was, and when the job is expected to be ready and how far behind its quote
  // (the formulas of the world; the page only reads them).
  const valueIf = (term, id) => (hasTerm(v, term) ? valueOf(term, id) : undefined);
  const startsAt = new Map(steps.map((s) => [s.id, valueIf(T.startsAt, s.id)]).filter(([, x]) => x != null && x !== ''));
  const took = new Map(steps.map((s) => [s.id, Number(valueIf(T.took, s.id))]).filter(([, x]) => Number.isFinite(x)));
  const over = new Map(steps.map((s) => [s.id, Number(valueIf(T.over, s.id))]).filter(([, x]) => Number.isFinite(x)));
  const lateNow = new Map(steps.map((s) => [s.id, Number(valueIf(T.lateNow, s.id))]).filter(([, x]) => Number.isFinite(x) && x > 0));   // (a step that has run past its estimate and is not done: red, and still climbing)
  const delay = new Map(steps.map((s) => [s.id, Number(valueIf(T.delay, s.id))]).filter(([, x]) => Number.isFinite(x) && x > 0));    // (a step the steps before it have put behind its plan)
  const jobOf = (term) => (hasTerm(v, term) ? v.values.filter((x) => x.property === term && !isStep.has(x.individual) && x.value != null && x.value !== '').at(0)?.value : undefined);
  const job = { readyAt: jobOf(T.readyAt), behind: jobOf(T.behind) == null ? undefined : Number(jobOf(T.behind)) };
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

  // What comes before a step: what leads to it, and what the world concludes comes before it.
  const earlier = new Map(steps.map((s) => [s.id, new Set([...preds.get(s.id), ...before.filter((l) => l.object === s.id).map((l) => l.subject)])]));
  // Each step's state is the class the world puts it in (the classes the catalog binds to the step card: Ready and Waiting, which the world's own
  // definitions conclude on every engine); a world that defines neither says nothing of it ('open'), and the page works out nothing. Done is the
  // stated fact the tick states.
  const isOf = (term, id) => hasTerm(v, term) && v.isA.some((m) => m.class === term && m.individual === id);
  const state = new Map(steps.map((s) => [s.id, done.has(s.id) ? 'done' : isOf(T.ready, s.id) ? 'ready' : isOf(T.waiting, s.id) ? 'waiting' : 'open']));
  // What a step is waiting for: the steps that lead to it, else the ones the world concludes come before it, that the world says are not done.
  const notDone = (ids) => ids.filter((x) => isOf(T.open, x));
  const waitingFor = new Map(steps.map((s) => {
    const direct = notDone(preds.get(s.id));
    return [s.id, direct.length ? direct : notDone([...earlier.get(s.id)])];
  }));

  // What the world says that the Workflow does not draw: whatever is neither a step nor a skill, and every kind of fact no widget of it reads.
  const drawn = new Set([...isStep, ...skillIds]);
  const carried = v.individuals.filter((i) => !drawn.has(i.id));
  const kinds = new Map();
  const count = (property, words) => { const k = kinds.get(property) || kinds.set(property, { property, words, count: 0 }).get(property); k.count += 1; };
  for (const l of v.links) if (!BOUND.has(l.property) || !drawn.has(l.subject)) count(l.property, l.words || l.property);
  for (const x of v.values) if (!BOUND.has(x.property) || !drawn.has(x.individual)) count(x.property, x.words || x.property);
  for (const m of v.isA) if (!drawn.has(m.individual)) count(`isA:${m.class}`, m.words || m.class);

  return { label, steps, skills, next, before, needs, done, minutes, startsAt, took, over, lateNow, delay, job, columns, place, depth, circle, earlier, state, waitingFor, carried, kinds: [...kinds.values()] };
}
