// A child too short for a ride rides it with a parent in line beside them, whether or not the ride has a number on the fair's map (2027-01-01, met filming a fair built by
// hand: a ride with a height board and no number turned Max away with his mother right ahead of him). "The same ride" was two equal numbers, and a number nobody said
// equals nothing. A ride with no number is now known by what its turns say of it: its check, its ride, its way out and its minimum. Two rides told apart before are
// told apart still. And whoever a ride turns away is told why, on the sign: which of the world's classes, the limit the world checked them against, the whole on hover.
// Run: node --test testing/app/fair-parent-without-a-ride-number.test.mjs        (ports 45120-45121; SHOTS_DIR=<folder> keeps pictures of the signs)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT } from '../her-app/lib.mjs';
import * as upgrades from '../../app/lib/upgrades.mjs';
import { onEveryEngine } from './world.mjs';
import { fairByHand, AT, joins, says, ride, person } from './fair-by-hand.mjs';
import { turnLabel } from './fair-turn.mjs';

const turn = (who, on, hms, behind) => { const label = turnLabel(who, on, AT(hms)); return [...joins(label, 'Turn'), { op: 'state', subjectNamed: label, property: 'isTurnOf', objectNamed: who }, { op: 'state', subjectNamed: label, property: 'isTurnOn', objectNamed: on },
  says(label, 'joinedLineAt', AT(hms)), ...(behind ? [{ op: 'state', subjectNamed: label, property: 'isBehind', objectNamed: turnLabel(behind[0], on, AT(behind[1])) }] : [])]; };
const shot = (page, name) => (process.env.SHOTS_DIR ? page.shot(path.join(process.env.SHOTS_DIR, `${name}.png`), { width: 1400, height: 1000 }) : null);

test('on every engine: Max rides the unnumbered ride with his mother ahead of him or behind him, and not with her on another ride', { timeout: 15 * 60 * 1000 }, async () => {
  const fair = await fairByHand(45120, { page: false, also: ['Carousel', 'TooShortToRideAlone'], rides: [...ride('Ferry', 'FerrisWheel'), ...ride('Ponies', 'Carousel', { min: 90 })],
    people: [...person('Nora', 168), ...person('Max', 104, 'Nora'), ...person('Leo', 130)] });
  const stages = async (why, want) => onEveryEngine(45120, async (w, engine) => {
    const t = await fair.turns(w);
    for (const [who, on, hms, stage, withParent] of want) {
      const it = t.find((x) => x.id === w.individuals.find((i) => i.label === turnLabel(who, on, AT(hms)))?.id);
      assert.deepEqual([it.value('stage'), it.value('ridesWithAParent')], [stage, withParent], `${engine}, ${why}: ${who} on ${on} at ${hms}`);
      assert.equal(it.classes.includes('TooShortToRideAlone'), it.value('tooShortAlone'), `${engine}: and the class says the same`);
    }
  });
  try {
    await onEveryEngine(45120, (w, engine) => assert.ok(!w.values.some((v) => v.property === 'rideNumber'), `${engine}: no ride has a number`));
    await fair.set(...turn('Nora', 'Ferry', '12:00:00'));
    await fair.set(...turn('Max', 'Ferry', '12:00:02', ['Nora', '12:00:00']));
    await fair.at('12:00:12');
    await stages('his mother right ahead of him', [['Nora', 'Ferry', '12:00:00', 'riding', false], ['Max', 'Ferry', '12:00:02', 'riding', true]]);
    await fair.at('12:02:00');
    await fair.set(...turn('Max', 'Ferry', '12:02:00'));
    await fair.set(...turn('Nora', 'Ferry', '12:02:01', ['Max', '12:02:00']));
    await fair.at('12:02:07');
    await stages('his mother right behind him', [['Max', 'Ferry', '12:02:00', 'riding', true]]);
    // At the same moments, his mother on the other ride: neither has a number, and they are not one ride.
    await fair.at('12:04:00');
    await fair.set(...turn('Nora', 'Ponies', '12:04:00'), ...turn('Max', 'Ferry', '12:04:00'));
    await fair.at('12:04:08');
    await stages('his mother on the ponies', [['Nora', 'Ponies', '12:04:00', 'riding', false], ['Max', 'Ferry', '12:04:00', 'turned-away', false]]);
    // Leo between them: her check does not touch his.
    await fair.at('12:06:00');
    await fair.set(...turn('Nora', 'Ferry', '12:06:00'));
    await fair.set(...turn('Leo', 'Ferry', '12:06:01', ['Nora', '12:06:00']));
    await fair.set(...turn('Max', 'Ferry', '12:06:02', ['Leo', '12:06:01']));
    await fair.at('12:06:16');
    await stages('Leo between them', [['Max', 'Ferry', '12:06:02', 'turned-away', false]]);
    // One ride numbered and the other not, then both: told apart by it, and one ride is one ride.
    await fair.set(says('Ferry', 'rideNumber', 1));
    await stages('the Ferry has a number', [['Max', 'Ferry', '12:00:02', 'done', true], ['Max', 'Ferry', '12:04:00', 'turned-away', false]]);
    await fair.set(says('Ponies', 'rideNumber', 2));
    await stages('both have one', [['Max', 'Ferry', '12:00:02', 'done', true], ['Max', 'Ferry', '12:04:00', 'turned-away', false]]);
  } finally { await fair.stop(); }
});

test('the picture: dropped behind his mother Max rides; alone he is turned away, and the sign says by which rule, in a world that lacked the classes that say so', { timeout: 10 * 60 * 1000 }, async () => {
  const fair = await fairByHand(45121), { page } = fair;
  const drop = (id) => page.run(`window.fair.moveTo('${id}', { ride: 'Ferry' })`), where = (id, want) => page.until(`window.fair.plan().people.find((p) => p.id === '${id}').where === '${want}'`, `${id}: ${want}`);
  const sign = () => page.run(`(() => { const s = document.querySelector('.turned-sign'); return s && { says: [...s.querySelectorAll('text')].map((t) => t.textContent), why: s.querySelector('title').textContent }; })()`);
  try {
    await drop('Nora'); await drop('Max');
    await fair.at('12:00:12');
    await where('Max', 'riding');
    assert.equal(await sign(), null, 'nobody is turned away');
    await shot(page, '1-max-rides-with-his-mother');
    await fair.at('12:01:00'); await where('Max', 'green');
    await drop('Max');
    await fair.at('12:01:07'); await where('Max', 'too-short');
    const told = await sign();
    assert.deepEqual(told.says, ['Too short to ride alone', 'at least 110 cm, or with a parent'], 'the sign says which rule, and its limit');
    assert.match(told.why, /^Max is too short to ride Ferry alone: .*their height, the ride's minimum height, and no parent/);
    await shot(page, '2-max-is-told-why');
    // (a world that holds neither class: the sign says what the world says, and never a reason nobody concluded)
    const [away, two] = await page.run(`(async () => { const { fairPlan } = await import('/fair/plan.js'), B = (await (await fetch('/api/visualizers/Fair')).json()).widgets, w = await (await fetch('/api/world', { headers: { 'X-ERB-Backend': 'typescript' } })).json();
      const p = fairPlan({ ...w, isA: w.isA.filter((m) => m.class !== 'TooShortToRideAlone') }, B).people.find((q) => q.id === 'Max'); return [p.where, p.at]; })()`);
    assert.deepEqual([away, two], ['turned-away', 'Ferry'], 'turned away, and not "too short" by a guess of the page');
    assert.deepEqual((await page.errors()).filter((e) => !/favicon/.test(e)), []);
  } finally { await fair.stop(); }
});

test('a fair saved before today reads the rule as today\'s does', () => {
  for (const id of ['family-fair', 'starter-fair']) {
    const now = JSON.parse(fs.readFileSync(path.join(PROJECT, 'worlds', `${id}.world.json`), 'utf8')), before = structuredClone(now);
    for (const p of before.properties) if (upgrades.PARENT_FORMULAS[p.id]) { assert.equal(p.formula, upgrades.PARENT_FORMULAS[p.id][1], `${id}: ${p.id}`); [p.formula] = upgrades.PARENT_FORMULAS[p.id]; }
    assert.deepEqual(upgrades.upgradedFile(before).properties, now.properties, `${id}, a file`);
    const rows = { Properties: Object.entries(upgrades.PARENT_FORMULAS).map(([PropertyId, [ValueFormula]]) => ({ PropertyId, ValueFormula })) };
    assert.deepEqual(upgrades.upgraded(rows).Properties.map((p) => p.ValueFormula), Object.values(upgrades.PARENT_FORMULAS).map((f) => f[1]), 'a version\'s rows');
  }
});
