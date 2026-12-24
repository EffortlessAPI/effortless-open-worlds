// The world the scale tests build (scale.test.mjs; the reasoner's check of a large world in testing/app/owl-reasoner.test.mjs).
// A world file of n individuals: n - 1 people in families of four, and one school.
export function world(n) {
  const people = Array.from({ length: n - 1 }, (_, i) => `P${i}`), facts = [];
  for (let i = 0; i < people.length; i += 4) {
    const [a, b, c, d] = people.slice(i, i + 4);
    if (b) facts.push([a, 'isSpouseOf', b]);
    if (c) facts.push([a, 'isParentOf', c], [c, 'attends', 'School0'], [c, 'hasGradeLevel', 3]);
    if (d) facts.push([b, 'isParentOf', d], [c, 'isSiblingOf', d], [d, 'attends', 'School0']);
    if (i >= 4) facts.push([people[i - 2], 'isFriendOf', c ?? a], [people[i - 4], 'isParentOf', a]);
  }
  facts.push(['School0', 'isA', 'School']);
  for (let i = 0; i < people.length; i += 4) facts.push([people[i], 'isA', 'Person']);
  return {
    format: 'effortless-world/1', id: `scale-${n}`, name: `A world of ${n}`, description: `Families of four and one school, ${n} individuals.`,
    source: 'Made by the scale test.',
    individuals: [...people.map((id) => ({ id, label: id, name: id, portrait: { emoji: '🙂' } })), { id: 'School0', label: 'School0', name: 'School 0', portrait: { emoji: '🏫' } }],
    facts, rules: { inverse: true, symmetric: true, chain: true, domain: true, disjoint: true, subproperty: true, transitive: true, subclass: true },
    uses: { isGrandparentOf: true, isAncestorOf: true, isSiblingOf: true }, settings: { BigSchoolMinSize: 3 },
  };
}
