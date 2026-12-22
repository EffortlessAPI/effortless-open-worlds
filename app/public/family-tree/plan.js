// The Family Tree's plan: who of a world is drawn in its tree, in which generation and next to whom, which parents each child hangs from, and who is an
// ancestor or a grandparent of whom. Pure: the world's own answer (GET /api/world) and the catalog's bindings of the tree's widgets (GET
// /api/visualizers/FamilyTree: widgets) in, the plan out. It names no class and no property: every term it reads is a role of one of its widgets, as the
// catalog binds it (worlds/administration.world.json: `Generations binds parentOf=isParentOf`, ...). It concludes nothing either: who is a person and which
// links hold are the world's answer (stated, or concluded by a rule that is on), read as they are, and read ONE WAY ROUND: a child hangs from a parent
// only by a parent link that holds from the parent's end, and somebody stands beside a spouse or a sibling only by a link of their OWN. So a link stated
// from the other end (a child's "is child of", a marriage said once) places nobody until a rule of the world concludes it.
//
//   Generations  a person (person), their parents (parentOf: who holds it OF whom), the year they were born (born)
//   Couples      somebody's spouse (spouseOf)
//   SiblingBar   somebody's sibling (siblingOf): a sibling whose parents the world does not say hangs under the same bar as the one they are a sibling of
//   Lineage      who is an ancestor and a grandparent of whom (ancestorOf, grandparentOf): what lights when somebody is picked
//   Pets         a pet (pet) and whose pet it is (petOf): it sits at the feet of the one it is the pet of, read one way round (the pet's own link)
//
// WHAT THE CATALOG SAYS THE TREE IMPLEMENTS (owner, 2026-12-21, of video 08: "every picture draws exactly the widgets the catalog says it implements, and
// lists the rest"). The bindings are the widgets the catalog states the Family Tree implements, and nothing else: a widget it does not state is not drawn
// (its roles name no term, so what it would have drawn is carried and listed at the side), as the street does with a widget whose required terms the
// world lacks. Without Generations the tree has nobody to draw. A widget the catalog states and whose role it does not bind is an error that says so.
//
// THE GENERATIONS. A parent is one row above each child: a child is a row below the lowest of its parents (the longest line of parents down to it), and a
// parent with no parents of their own stands one row above their lowest child (somebody who married in stands beside the one they married). Somebody with no parent and no child of their own
// stands in the row of the one they are a spouse of, or a sibling of, by their own link. Each family (people joined by those links) ends on the bottom row,
// so the youngest of every family stand side by side. A person nothing places is `loose`: drawn apart, under the tree, never guessed into it.
// Each row is in an order the families make: couples side by side, children under their parents, each family's children in the world's order.
export function familyTreePlan(view, bindings) {
  if (!bindings || typeof bindings !== 'object') throw new Error('The Family Tree needs the catalog\'s bindings of its widgets');
  const term = (widget, role) => {
    if (!bindings[widget]) return null;                    // (a widget the catalog does not say the tree implements: not drawn)
    const t = bindings[widget].roles?.[role];
    if (!t) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}, which it says the Family Tree implements`);
    return t;
  };
  const T = {
    person: term('Generations', 'person'), parentOf: term('Generations', 'parentOf'), born: term('Generations', 'born'),
    spouseOf: term('Couples', 'spouseOf'), siblingOf: term('SiblingBar', 'siblingOf'),
    ancestorOf: term('Lineage', 'ancestorOf'), grandparentOf: term('Lineage', 'grandparentOf'),
    pet: term('Pets', 'pet'), petOf: term('Pets', 'petOf'),
  };
  const implemented = ['Generations', 'Couples', 'SiblingBar', 'Lineage', 'Pets'].filter((w) => bindings[w]);
  for (const key of ['individuals', 'isA', 'links', 'values']) if (!Array.isArray(view?.[key])) throw new Error(`The world's answer has no list of ${key}`);
  const who = new Map(view.individuals.map((i, n) => [i.id, { ...i, n }]));
  const isPerson = new Set(T.person ? view.isA.filter((m) => m.class === T.person).map((m) => m.individual) : []);
  const people = view.individuals.filter((i) => isPerson.has(i.id)).map((i) => i.id);
  const among = (l) => isPerson.has(l.subject) && isPerson.has(l.object) && l.subject !== l.object;
  const linksOf = (property) => view.links.filter((l) => l.property === property && among(l));
  const valueOf = (property, id) => { const v = view.values.filter((x) => x.property === property && x.individual === id); return v.length ? v[v.length - 1].value : null; };
  const order = (ids) => [...new Set(ids)].sort((a, b) => who.get(a).n - who.get(b).n);

  const parentLinks = linksOf(T.parentOf);
  const parentsOf = new Map(people.map((p) => [p, []])), childrenOf = new Map(people.map((p) => [p, []]));
  for (const l of parentLinks) { parentsOf.get(l.object).push(l.subject); childrenOf.get(l.subject).push(l.object); }
  const own = (property, id) => order(view.links.filter((l) => l.property === property && l.subject === id && among(l)).map((l) => l.object));

  // The generations, worked out as above; the passes stop when nothing moves (a loop of parent links stops at the number of people).
  const gen = new Map(), placedBy = new Map();
  const inFamily = people.filter((p) => parentsOf.get(p).length || childrenOf.get(p).length);
  for (const p of inFamily) gen.set(p, 0);
  for (let pass = 0; pass < people.length + 2; pass++) {
    let moved = false;
    for (const p of inFamily) {
      const ps = parentsOf.get(p), cs = childrenOf.get(p);
      const g = ps.length ? Math.max(...ps.map((x) => gen.get(x))) + 1 : Math.max(...cs.map((x) => gen.get(x))) - 1;
      if (g !== gen.get(p) && Math.abs(g) <= people.length) { gen.set(p, g); moved = true; }
    }
    if (!moved) break;
  }
  for (const p of inFamily) placedBy.set(p, 'parents');
  // Somebody with no parent and no child stands beside a spouse, or under a sibling's bar, by a link of their own.
  for (let pass = 0; pass < people.length; pass++) {
    let moved = false;
    for (const p of people) {
      if (gen.has(p)) continue;
      const spouse = own(T.spouseOf, p).find((q) => gen.has(q)), sibling = !spouse && own(T.siblingOf, p).find((q) => gen.has(q));
      if (spouse) { gen.set(p, gen.get(spouse)); placedBy.set(p, 'spouse'); moved = true; }
      else if (sibling) { gen.set(p, gen.get(sibling)); placedBy.set(p, 'sibling'); moved = true; }
    }
    if (!moved) break;
  }
  // The families: people joined by the links that placed them. Each ends on the bottom row.
  const root = new Map(people.map((p) => [p, p]));
  const find = (p) => { while (root.get(p) !== p) p = root.get(p); return p; };
  const join = (a, b) => { const [x, y] = [find(a), find(b)]; if (x !== y) root.set(y, x); };
  for (const l of parentLinks) join(l.subject, l.object);
  for (const p of people) if (placedBy.get(p) === 'spouse') join(p, own(T.spouseOf, p).find((q) => gen.has(q)));
  for (const p of people) if (placedBy.get(p) === 'sibling') join(p, own(T.siblingOf, p).find((q) => gen.has(q)));
  const placed = people.filter((p) => gen.has(p));
  // Each family from row 0 down, then moved down so it ends on the bottom row.
  const top = new Map();
  for (const p of placed) top.set(find(p), Math.min(top.get(find(p)) ?? Infinity, gen.get(p)));
  for (const p of placed) gen.set(p, gen.get(p) - top.get(find(p)));
  const bottom = placed.length ? Math.max(...placed.map((p) => gen.get(p))) : 0;
  const lowest = new Map();
  for (const p of placed) lowest.set(find(p), Math.max(lowest.get(find(p)) ?? 0, gen.get(p)));
  for (const p of placed) gen.set(p, gen.get(p) + bottom - lowest.get(find(p)));

  // Couples: two people of one row, either holding the link to the other; each stands beside one spouse only.
  const holds = (property, s, o) => view.links.find((l) => l.property === property && l.subject === s && l.object === o) ?? null;
  const couples = [], spouseIn = new Map();
  for (const a of order(placed)) for (const b of order(placed)) {
    if (a === b || spouseIn.has(a) || spouseIn.has(b) || gen.get(a) !== gen.get(b)) continue;
    const ab = holds(T.spouseOf, a, b), ba = holds(T.spouseOf, b, a);
    if (!ab && !ba) continue;
    const c = { a, b, ab: ab ? (ab.stated ? 'stated' : 'concluded') : null, ba: ba ? (ba.stated ? 'stated' : 'concluded') : null };
    couples.push(c); spouseIn.set(a, c); spouseIn.set(b, c);
  }
  // Families: the children of one set of parents, under one bar. A child's line from each parent says whether that parent link was stated or concluded.
  const families = new Map();
  for (const c of order(placed)) {
    const ps = order(parentsOf.get(c).filter((p) => gen.has(p)));
    if (!ps.length) continue;
    const key = ps.join('+');
    if (!families.has(key)) families.set(key, { key, parents: ps, children: [], lines: [] });
    const f = families.get(key);
    f.children.push(c);
    for (const p of ps) { const l = holds(T.parentOf, p, c); f.lines.push({ parent: p, child: c, state: l.stated ? 'stated' : 'concluded', rules: l.rules ?? [] }); }
  }
  // A sibling placed by their own sibling link hangs under that sibling's bar (a bar of the two of them when the sibling has no parents in the tree).
  const halves = [];
  for (const p of order(placed)) {
    if (placedBy.get(p) !== 'sibling') continue;
    const s = own(T.siblingOf, p).find((q) => gen.has(q) && placedBy.get(q) !== 'sibling') ?? own(T.siblingOf, p).find((q) => gen.has(q));
    let f = [...families.values()].find((x) => x.children.includes(s));
    if (!f) { f = { key: `sibling:${s}`, parents: [], children: [s], lines: [] }; families.set(f.key, f); }
    f.children.push(p);
    halves.push({ person: p, sibling: s, family: f.key });
  }

  // The rows, each in its families' order: a row's people as couples and singles, ordered by where their parents stand, then the world's order.
  const rows = [];
  for (let g = 0; g <= bottom && placed.length; g++) rows.push({ generation: g, units: [] });
  const unitOf = new Map();
  for (const p of order(placed)) {
    if (unitOf.has(p)) continue;
    const c = spouseIn.get(p);
    // In a couple, the one whose parents are in the tree stands on the side of the family they come from (worked out when the row is ordered).
    const unit = { people: c ? [c.a, c.b] : [p], couple: c ?? null };
    for (const q of unit.people) unitOf.set(q, unit);
    rows[gen.get(p)].units.push(unit);
  }

  const lineage = Object.fromEntries(placed.map((p) => {
    const up = (property) => order(view.links.filter((l) => l.property === property && l.object === p && isPerson.has(l.subject)).map((l) => l.subject));
    const down = (property) => order(view.links.filter((l) => l.property === property && l.subject === p && isPerson.has(l.object)).map((l) => l.object));
    return [p, { ancestors: up(T.ancestorOf), descendants: down(T.ancestorOf), grandparents: up(T.grandparentOf), grandchildren: down(T.grandparentOf), parents: order(parentsOf.get(p)), children: order(childrenOf.get(p)) }];
  }));
  const face = (id) => ({ id, label: who.get(id).label ?? id, image: who.get(id).image ?? null });
  const person = (id) => ({ ...face(id), generation: gen.has(id) ? gen.get(id) : null, placedBy: placedBy.get(id) ?? null, born: valueOf(T.born, id) });
  // A pet sits at the feet of the one it is the pet of, by its own link to somebody on the tree (Pets: pet, petOf); any other pet is carried.
  const isPet = new Set(T.pet ? view.isA.filter((m) => m.class === T.pet).map((m) => m.individual) : []);
  const pets = T.pet ? order(view.individuals.map((i) => i.id).filter((id) => isPet.has(id) && !isPerson.has(id))).map((id) => {
    const l = view.links.find((x) => x.property === T.petOf && x.subject === id && gen.has(x.object));
    return l ? { ...face(id), of: l.object, state: l.stated ? 'stated' : 'concluded' } : null;
  }).filter(Boolean) : [];
  const drawnPet = new Set(pets.map((p) => p.id));
  const carried = view.individuals.filter((i) => !isPerson.has(i.id) && !drawnPet.has(i.id)).map((i) => face(i.id));
  const read = new Set(Object.values(T).filter(Boolean));
  const kinds = new Map();
  for (const f of [...view.links, ...view.values]) {
    if (read.has(f.property)) continue;
    const k = kinds.get(f.property) ?? { property: f.property, words: f.words || f.property, count: 0 };
    k.count += 1; kinds.set(f.property, k);
  }
  // Whether the world's ontology has the lineage's kinds of fact in it (a kind that is out keeps its facts, and none of them holds): the tree offers to bring one in.
  // A kind the world does not hold is absent from view.properties (world-kinds.mjs, 2026-12-21: hidden, not just switched out), and that is OUT, as the Family Map reads it.
  const inOntology = (property) => property !== null && view.properties?.some((p) => p.PropertyId === property && p.IsOutOfOntology !== true) === true;
  return {
    terms: T, people: order(placed).map(person), lineageIn: { ancestorOf: inOntology(T.ancestorOf), grandparentOf: inOntology(T.grandparentOf) }, loose: order(people.filter((p) => !gen.has(p))).map(person), rows, couples, families: [...families.values()],
    halves, lineage, pets, carried, carriedKinds: [...kinds.values()], none: !parentLinks.length && !couples.length, implemented,
  };
}

// Where each person of the plan stands: a pure layout of its rows (x in slots), so the tree reads top to bottom. Each row is ordered by where the parents
// of its people stand (the mean of their places), its units packed apart by `gap`; then each row of parents is moved over its children where it can be,
// and the children's row again under them. Returns { x: Map(id -> x), width, rows: [{ generation, ids }] }.
export function treeLayout(plan, { slot = 110, gap = 30, margin = 40 } = {}) {
  const x = new Map();
  const unitWidth = (u) => u.people.length * slot;
  const parentsOf = (id) => plan.lineage[id]?.parents.filter((p) => x.has(p)) ?? [];
  const halfOf = new Map(plan.halves.map((h) => [h.person, h.sibling]));
  const anchor = (id) => { const ps = parentsOf(id); if (ps.length) return ps.reduce((s, p) => s + x.get(p), 0) / ps.length; const s = halfOf.get(id); return s && x.has(s) ? x.get(s) + slot / 2 : null; };
  const pack = (row, want) => {
    let at = margin;
    for (const u of row.units) {
      const w = unitWidth(u), start = Math.max(at, (want.get(u) ?? at + w / 2) - w / 2);
      u.people.forEach((p, i) => x.set(p, start + slot / 2 + i * slot));
      at = start + w + gap;
    }
  };
  // A unit's centre as its parents want it: a child of the tree stands under its parents, and the one who married in beside them, on the outer side.
  const centreOf = (u) => {
    const as = u.people.map(anchor);
    if (u.people.length === 2 && (as[0] === null) !== (as[1] === null)) return as[0] !== null ? as[0] + slot / 2 : as[1] - slot / 2;
    const ok = as.filter((v) => v !== null);
    return ok.length ? ok.reduce((s, v) => s + v, 0) / ok.length : null;
  };
  for (const row of plan.rows) {
    // Ordered by where the parents stand (a couple by its child of the tree), then in the world's order: one family's children in the order they were said.
    const keyOf = (u) => { const as = u.people.map(anchor).filter((v) => v !== null); return as.length ? as.reduce((s, v) => s + v, 0) / as.length : null; };
    const ranked = row.units.map((u, i) => ({ u, i, k: keyOf(u) }));
    let last = -Infinity;
    for (const r of ranked) { if (r.k === null) r.k = last + 0.001; last = r.k; }
    ranked.sort((a, b) => a.k - b.k || a.i - b.i);
    row.units = ranked.map((r) => r.u);
    // Whoever married in stands on the outer side of their spouse: left of the first of a family's children, right of the others.
    ranked.forEach((r, n) => {
      const u = r.u;
      if (u.people.length !== 2) return;
      const [a, b] = u.people, [pa, pb] = [anchor(a), anchor(b)];
      if ((pa === null) === (pb === null)) { if (pa !== null && pa > pb) u.people = [b, a]; return; }
      const child = pa !== null ? a : b, inlaw = pa !== null ? b : a;
      const first = n === 0 || Math.abs(ranked[n - 1].k - r.k) > 1;
      u.people = first ? [inlaw, child] : [child, inlaw];
    });
    pack(row, new Map(ranked.filter((r) => r.k > -1e6).map((r) => [r.u, centreOf(r.u)])));
  }
  // Parents over their children: each row of parents is moved to the middle of its children, keeping the row's order and its gaps.
  for (let pass = 0; pass < 2; pass++) {
    for (let g = plan.rows.length - 2; g >= 0; g--) {
      const row = plan.rows[g], want = new Map();
      for (const u of row.units) {
        const kids = u.people.flatMap((p) => plan.lineage[p]?.children ?? []).filter((c) => x.has(c));
        if (kids.length) want.set(u, kids.reduce((s, c) => s + x.get(c), 0) / kids.length);
        else want.set(u, u.people.reduce((s, p) => s + x.get(p), 0) / u.people.length);
      }
      pack(row, want);
    }
    for (let g = 1; g < plan.rows.length; g++) {
      const row = plan.rows[g], want = new Map();
      for (const u of row.units) { const c = centreOf(u); if (c !== null) want.set(u, c); }
      pack(row, want);
    }
  }
  const width = Math.max(margin * 2, ...[...x.values()].map((v) => v + slot / 2 + margin));
  return { x, width, rows: plan.rows.map((r) => ({ generation: r.generation, ids: r.units.flatMap((u) => u.people) })) };
}
