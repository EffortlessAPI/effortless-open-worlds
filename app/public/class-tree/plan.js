// The Class tree's plan: every class of a world as the tree the world says it is, and who is in each. Pure: the world's own answer (GET /api/world) and the
// catalog's bindings of the Class tree's widgets (GET /api/visualizers/ClassTree: widgets) in, the plan out. It reads no term by name: a class is whatever
// the world lists as one, so it shows a world of any type. It concludes nothing: which class is a kind of which is the world's stated tree (a class's
// subClassOf; a class the world works out stands under the first class its own definition names), who is in a class is the world's answer (stated, or
// concluded by a rule that is on), and which classes clash is what the world's checks found.
//
//   ClassBranches  the classes as a tree: each with the classes it shares no member with (the world's own checks), and whether the world works it out
//                  (a definition, with its meaning) or somebody has to state its members
//   ClassMembers   who is in each class: stated (somebody said so) or concluded (a rule that is on, or the class's definition), listed under the most
//                  specific classes they are in, and counted in every class above
//   Clashes        the contradictions the world found: whoever is in two classes that share no member
//
// Whoever is in no class at all is carried: listed at the side, never put in a class the world did not put them in.
export function classTreePlan(view, bindings) {
  const draws = (widget) => !!bindings?.[widget];
  for (const key of ['individuals', 'isA']) if (!Array.isArray(view?.[key])) throw new Error(`The world's answer has no list of ${key}`);
  const who = new Map(view.individuals.map((i) => [i.id, i]));
  const face = (id) => ({ id, label: who.get(id)?.label ?? id, image: who.get(id)?.image ?? null });
  const classes = (view.classes ?? []).filter((c) => c.in !== false);
  const classIds = new Set(classes.map((c) => c.id));
  const definitions = view.definitions ?? [];
  const defined = new Map(definitions.map((d) => [d.ClassDefinitionId, d]));
  const list = (v) => String(v ?? '').split(/,\s*/).filter(Boolean);
  // A class the world works out stands under the first class its definition says a member is of (its IntersectionOf), when that is a class of the tree.
  const parentOf = new Map(classes.map((c) => [c.id, c.subClassOf && classIds.has(c.subClassOf) ? c.subClassOf : null]));
  const ids = [...classIds];
  for (const d of definitions) {
    if (classIds.has(d.ClassDefinitionId)) continue;
    const under = list(d.IntersectionOf).find((c) => classIds.has(c) || defined.has(c)) ?? null;
    parentOf.set(d.ClassDefinitionId, under); ids.push(d.ClassDefinitionId);
  }
  const labelOf = (c) => classes.find((x) => x.id === c)?.label ?? defined.get(c)?.Label ?? c;
  const isUnder = (c, ancestor) => { const seen = new Set(); for (let at = parentOf.get(c); at && !seen.has(at); at = parentOf.get(at)) { if (at === ancestor) return true; seen.add(at); } return false; };
  const disjoint = new Map();
  for (const k of view.checkKinds ?? []) {
    if (k.kind !== 'disjoint-classes') continue;
    const [a, b] = list(k.terms);
    for (const [x, y] of [[a, b], [b, a]]) { if (!disjoint.has(x)) disjoint.set(x, []); disjoint.get(x).push(y); }
  }
  // Who is in which class, as the world says it; a member is listed under the classes it is in that have no class under them holding it too.
  const memberships = new Map();
  for (const m of view.isA) { if (!memberships.has(m.individual)) memberships.set(m.individual, new Map()); memberships.get(m.individual).set(m.class, m); }
  const cellOf = (m) => (m?.at?.table && (m.at.holds || m.at.field) ? { table: m.at.table, field: m.at.holds ?? m.at.field, key: m.at.key } : null);
  const membersOf = (c) => (draws('ClassMembers') ? view.individuals.filter((i) => memberships.get(i.id)?.has(c)).map((i) => {
    const m = memberships.get(i.id).get(c), mine = [...memberships.get(i.id).keys()];
    // (narrowest: no class of the stated tree under this one holds them too; a class the world works out is no step of that tree, so its members are listed under it and under their own class both)
    return { ...face(i.id), stated: m.stated === true, rules: m.rules ?? [], at: cellOf(m), narrowest: !mine.some((o) => o !== c && classIds.has(o) && isUnder(o, c)) };
  }) : []);
  const clashes = draws('Clashes') ? (view.checks ?? []).filter((c) => c.kind === 'disjoint-classes').map((c) => ({ subject: c.subject, terms: list(c.terms), labels: list(c.terms).map(labelOf),
    at: c.at?.table && c.at?.field ? { table: c.at.table, field: c.at.field, key: c.at.key } : null })) : [];
  const clashing = new Set(clashes.flatMap((c) => c.terms.map((t) => `${c.subject}|${t}`)));
  // The classes nothing can be (a kind of two classes that share no member), when the world says which: its own check, never worked out here.
  const impossible = new Map((view.unsatisfiable ?? []).map((u) => [u.class, u]));
  const nodes = [];
  const walk = (c, depth) => {
    const d = defined.get(c) ?? null, members = membersOf(c);
    nodes.push({ id: c, label: labelOf(c), depth, parent: parentOf.get(c), own: classes.find((x) => x.id === c)?.carried === true || d?.IsCarried === true,
      defined: d ? { meaning: d.Meaning ?? '', closedWorld: d.IsClosedWorld === true } : null, disjointWith: (disjoint.get(c) ?? []).map((x) => ({ id: x, label: labelOf(x) })),
      impossible: impossible.has(c) ? { because: impossible.get(c).because ?? [], at: impossible.get(c).at ?? null } : null,
      members: members.map((m) => ({ ...m, clash: clashing.has(`${m.id}|${c}`) })), count: members.length, statedCount: members.filter((m) => m.stated).length });
    for (const k of ids.filter((x) => parentOf.get(x) === c)) walk(k, depth + 1);
  };
  if (draws('ClassBranches')) for (const root of ids.filter((x) => !parentOf.get(x))) walk(root, 0);
  const placed = new Set(nodes.flatMap((n) => n.members.map((m) => m.id)));
  const carried = view.individuals.filter((i) => !placed.has(i.id)).map((i) => face(i.id));
  return { nodes, clashes, carried, none: !nodes.length, drawn: [...placed] };
}
