// The Town Hall's plan: what of a world it draws, and where each thing stands. Pure: the world's own answer (GET /api/world) and the catalog's bindings of
// the Town Hall's widgets (GET /api/visualizers/TownHall: widgets) in, the plan out. It names no class and no property: every term it reads is a role of one
// of its widgets, as the catalog binds it (worlds/administration.world.json: `Ballot binds votedBy=isVotedForBy`, ...). It concludes nothing either: who is
// of which class, which links hold and every value worked out by a formula (a candidate's count, whether a regulation is in force) are the world's answer
// (stated, or concluded by a rule that is on), read as they are. In particular it never counts votes: the count on the board is the world's own value.
//
//   Capitol       the capitol (capitol): the building on the hill, with the council chamber behind its columns, when its polls close (closesAt) and whether
//                 they have (closed)
//   Council       a council member (councillor), seated in the chamber; a mayor (mayor) among them in the high chair; the ward each sits for (sitsFor), and
//                 the councillor a ward has (hasCouncillor: who its banner names)
//   Ballot        a candidate (candidate) on the results board with the world's count of their votes (count), who votes for whom (votesFor), who a
//                 candidate is voted for by (votedBy), who has the most votes so far (leading), who shares the most votes with another (tied) and who is
//                 elected (elected: the most votes once the polls have closed) and who has lost (lost: the polls have closed and they are not elected). How many votes it takes to win is nowhere: it is not known until the polls close.
//   Constituency  a resident (resident) on the square, in the ward they live in (livesIn), with whom the world says represents them (representedBy)
//   Ordinance     a regulation (regulation) on the world's notice board, what it says (says), when it takes effect (effective), whether it is in force
//                 (inForce), whether its champion lost so that it failed (failed), and where it applies (appliesIn); a business (business) on the square, in its ward (inWard), with each regulation it is subject to
//                 (subjectTo) posted in its window; whether it has passed (passed: its champion, championedBy, is elected)
//
// Each individual is drawn as ONE thing, the first of: capitol, ward, council member, resident, business, regulation, a candidate who is none of those (on
// the capitol's steps). Being a candidate is drawn on the board, beside wherever they stand. Whatever is none of them is carried: kept in the world as it
// is, listed at the side, never drawn as something it is not. A kind of fact no widget reads is carried too.
export function townHallPlan(view, bindings) {
  const term = (widget, role) => {
    if (!bindings?.[widget]) return null;                    // (a widget the catalog does not say this picture implements: not drawn, what it would draw is carried)
    const t = bindings[widget].roles?.[role];
    if (!t) throw new Error(`The catalog says nothing of the role ${role} of the widget ${widget}, which it says this picture implements`);
    return t;
  };
  const T = {
    capitol: term('Capitol', 'capitol'), closesAt: term('Capitol', 'closesAt'), closed: term('Capitol', 'closed'), closeCountdown: term('Capitol', 'countdown'),
    councillor: term('Council', 'councillor'), mayor: term('Council', 'mayor'), sitsFor: term('Council', 'sitsFor'), hasCouncillor: term('Council', 'hasCouncillor'), ward: term('Council', 'ward'),
    candidate: term('Ballot', 'candidate'), votesFor: term('Ballot', 'votesFor'), votedBy: term('Ballot', 'votedBy'), count: term('Ballot', 'count'), leading: term('Ballot', 'leading'), tied: term('Ballot', 'tied'), elected: term('Ballot', 'elected'), lost: term('Ballot', 'lost'),
    resident: term('Constituency', 'resident'), livesIn: term('Constituency', 'livesIn'), representedBy: term('Constituency', 'representedBy'),
    regulation: term('Ordinance', 'regulation'), business: term('Ordinance', 'business'), inWard: term('Ordinance', 'inWard'), appliesIn: term('Ordinance', 'appliesIn'),
    subjectTo: term('Ordinance', 'subjectTo'), effective: term('Ordinance', 'effective'), inForce: term('Ordinance', 'inForce'), says: term('Ordinance', 'says'),
    passed: term('Ordinance', 'passed'), failed: term('Ordinance', 'failed'), championedBy: term('Ordinance', 'championedBy'),
    // (how the world works the race out, read by this picture through the classes above, so listed nowhere as carried)
    standsAt: term('Ballot', 'standsAt'), hasCandidate: term('Ballot', 'hasCandidate'), mostVotes: term('Ballot', 'mostVotes'), hasTheMost: term('Ballot', 'hasTheMost'), leaderMark: term('Ballot', 'leaderMark'), leaderCount: term('Ballot', 'leaderCount'), isLeading: term('Ballot', 'isLeading'), isTied: term('Ballot', 'isTied'), isWinner: term('Ballot', 'isWinner'), hasLost: term('Ballot', 'hasLost'), isInRunoff: term('Ballot', 'isInRunoff'),
    // (the same facts the world holds from the other end, and the figures it counts down: read by this picture, so listed nowhere as carried)
    champions: term('Ordinance', 'champions'), posted: term('Ordinance', 'posted'), countdown: term('Ordinance', 'countdown'), due: term('Ordinance', 'due'),
  };
  for (const key of ['individuals', 'isA', 'links', 'values']) if (!Array.isArray(view?.[key])) throw new Error(`The world's answer has no list of ${key}`);
  const who = new Map(view.individuals.map((i) => [i.id, i]));
  const classes = new Map();
  for (const m of view.isA) { if (!classes.has(m.individual)) classes.set(m.individual, new Set()); classes.get(m.individual).add(m.class); }
  const is = (id, c) => classes.get(id)?.has(c) === true;
  const taken = new Set();
  const claim = (c) => view.individuals.filter((i) => !taken.has(i.id) && is(i.id, c)).map((i) => { taken.add(i.id); return i.id; });
  const objects = (property, subject) => view.links.filter((l) => l.property === property && l.subject === subject).map((l) => l.object);
  const valueOf = (property, id) => { const v = view.values.filter((x) => x.property === property && x.individual === id); return v.length ? v[v.length - 1].value : null; };
  const face = (id) => ({ id, label: who.get(id).label ?? id, image: who.get(id).image ?? null });
  // The most specific class of a thing among those it is of: what its sign says it is (a Shop, a Café), as the world names it.
  const kindOf = (id, root) => {
    const mine = [...(classes.get(id) ?? [])].map((c) => view.classes?.find((x) => x.id === c)).filter(Boolean);
    const below = (c) => { for (let at = c, n = 0; at && n < 20; at = view.classes?.find((x) => x.id === at)?.subClassOf, n++) if (at === root) return true; return false; };
    const ranked = mine.filter((c) => below(c.id)).sort((a, b) => depth(b.id) - depth(a.id));
    return ranked[0]?.label ?? null;
  };
  const depth = (c) => { let n = 0; for (let at = c; at && n < 20; at = view.classes?.find((x) => x.id === at)?.subClassOf) n++; return n; };

  const capitols = claim(T.capitol).map((id) => ({ ...face(id), closesAt: T.closesAt ? valueOf(T.closesAt, id) : null, closed: T.closed ? valueOf(T.closed, id) === true || valueOf(T.closed, id) === 'true' : false }));
  const wards = claim(T.ward).map((id) => ({ ...face(id), councillors: [], residents: [], businesses: [], regulations: [] }));
  const ward = new Map(wards.map((w) => [w.id, w]));
  const councillors = claim(T.councillor).map((id) => ({ ...face(id), mayor: is(id, T.mayor), wards: objects(T.sitsFor, id).filter((w) => ward.has(w)) }));
  // A ward's councillor is who the ward HAS (the Inverse rule's, from each councillor's "sits for"): the banner reads the ward's own link.
  for (const w of wards) w.councillors = objects(T.hasCouncillor, w.id).filter((c) => councillors.some((x) => x.id === c));
  const residents = claim(T.resident).map((id) => {
    const r = { ...face(id), ward: objects(T.livesIn, id).find((w) => ward.has(w)) ?? null, representedBy: objects(T.representedBy, id).filter((c) => councillors.some((x) => x.id === c)) };
    if (r.ward) ward.get(r.ward).residents.push(id);
    return r;
  });
  // Candidates: everyone the world says is one, on the board; one who is drawn as nothing else stands on the capitol's steps.
  const onSteps = new Set(claim(T.candidate));
  const businesses = claim(T.business).map((id) => {
    const b = { ...face(id), kind: kindOf(id, T.business), ward: objects(T.inWard, id).find((w) => ward.has(w)) ?? null, subjectTo: [] };
    if (b.ward) ward.get(b.ward).businesses.push(id);
    return b;
  });
  const regulations = claim(T.regulation).map((id) => {
    const r = { ...face(id), says: valueOf(T.says, id), effective: valueOf(T.effective, id), inForce: is(id, T.inForce), passed: T.passed ? is(id, T.passed) : false, failed: T.failed ? is(id, T.failed) : false, championedBy: T.championedBy ? objects(T.championedBy, id) : [], wards: objects(T.appliesIn, id).filter((w) => ward.has(w)) };
    for (const w of r.wards) ward.get(w).regulations.push(id);
    return r;
  });
  for (const b of businesses) b.subjectTo = objects(T.subjectTo, b.id).filter((r) => regulations.some((x) => x.id === r));
  const candidates = view.individuals.filter((i) => is(i.id, T.candidate)).map((i) => ({
    ...face(i.id), count: valueOf(T.count, i.id), voters: objects(T.votedBy, i.id), leading: is(i.id, T.leading), tied: is(i.id, T.tied), elected: is(i.id, T.elected), lost: T.lost ? is(i.id, T.lost) : false, onSteps: onSteps.has(i.id),
  }));
  // Everybody drawn as a person can vote: each vote is the world's votesFor link, as it holds (stated by the voter).
  const persons = [...councillors.map((c) => c.id), ...residents.map((r) => r.id), ...[...onSteps]];
  const votes = view.links.filter((l) => l.property === T.votesFor && persons.includes(l.subject) && candidates.some((c) => c.id === l.object))
    .map((l) => ({ voter: l.subject, candidate: l.object, stated: !!l.stated }));
  const carried = view.individuals.filter((i) => !taken.has(i.id)).map((i) => face(i.id));
  const read = new Set(Object.values(T));
  const kinds = new Map();
  for (const f of [...view.links, ...view.values]) {
    if (read.has(f.property)) continue;
    const k = kinds.get(f.property) ?? { property: f.property, words: f.words || f.property, count: 0 };
    k.count += 1; kinds.set(f.property, k);
  }
  return {
    terms: T, capitols, wards, councillors, residents, candidates, onSteps: [...onSteps], businesses, regulations, votes, persons,
    // who the world says contradicts itself (a Ward that is, stated or concluded, also a Person): the picture marks each in red; the world's checks, read as they are
    clashes: [...new Set((view.checks ?? []).map((c) => String(c.subject)))].sort(),
    carried, carriedKinds: [...kinds.values()],
    none: !capitols.length && !councillors.length && !residents.length && !candidates.length && !regulations.length && !businesses.length,
  };
}
