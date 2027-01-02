// A Fair filled by hand, for a test: the empty world with the Fair in its tabs and the Fair's terms taken in as its + takes them, a ride with a height board of 110 cm
// and its timings and NO number on the fair's map, and two people, Nora (168 cm) and her child Max (104 cm). The clock stands at 12:00:00 unless told otherwise.
//   const fair = await fairByHand(port, { kind: 'FerrisWheel', also: [<a term>], size: [1400, 1000], clock: { running: true, speed: 1 } });
//   fair.app, fair.page, fair.set(...ops), fair.at('12:00:05'), fair.turns(), await fair.stop()
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, hubOf, worldOf, valueOf } from './world.mjs';

export const AT = (hms) => `2026-12-20T${hms}Z`;
export const joins = (label, cls) => [{ op: 'join', label }, { op: 'state', subjectNamed: label, property: 'isA', object: cls }];
export const says = (label, property, value) => ({ op: 'state', subjectNamed: label, property, value });
// A ride somebody puts up, and its height board (none: no board).
export const ride = (label, kind, { min = 110, check = 5, lasts = 20, out = 5 } = {}) => [...joins(label, kind), says(label, 'qualifySeconds', check), says(label, 'rideSeconds', lasts), says(label, 'exitSeconds', out),
  ...(min == null ? [] : [...joins(`${label} board`, 'HeightBoard'), { op: 'state', subjectNamed: label, property: 'hasBoard', objectNamed: `${label} board` }, says(`${label} board`, 'minHeight', min), says(`${label} board`, 'inForceFrom', AT('09:00:00'))])];
export const person = (label, cm, childOf = null) => [...joins(label, 'Person'), says(label, 'heightCm', cm), ...(childOf ? [{ op: 'state', subjectNamed: childOf, property: 'isParentOf', objectNamed: label }] : [])];
const TERMS = ['HeightBoard', 'hasBoard', 'minHeight', 'inForceFrom', 'Turn', 'isTurnOf', 'isTurnOn', 'joinedLineAt', 'isBehind', 'stage', 'secondsLeftInStage', 'stageSeconds', 'QueuingTurn', 'QualifyingTurn', 'RidingTurn',
  'ExitingTurn', 'DoneTurn', 'TurnedAway', 'hasRidden', 'Person', 'heightCm', 'qualifySeconds', 'rideSeconds', 'exitSeconds'];

export async function fairByHand(port, { kind = 'FerrisWheel', also = [], people = [...person('Nora', 168), ...person('Max', 104, 'Nora')], rides = ride('Ferry', kind), size = [1400, 1000], clock = null, path = 'fair/', page: withPage = true } = {}) {
  const app = await startApp({ engine: 'typescript', port, env: { RULEBOOK_PATH: hubOf('from-scratch') } });
  await change(app, { op: 'view', id: 'Fair', on: true });
  await change(app, { op: 'bring', terms: [kind, ...TERMS, ...also] });
  await change(app, { op: 'clock', at: AT('12:00:00'), running: false });
  await change(app, ...rides, ...people);
  if (clock) await change(app, { op: 'clock', at: AT('12:00:00'), ...clock });
  const page = withPage ? await openPage(`http://127.0.0.1:${port}/${path}?backend=typescript`, { timeoutMs: 60000 }) : null;
  if (page) { await page.size(...size); await page.until('window.fair?.plan()?.rides.length > 0 && window.fair.plan().people.every((p) => window.fair.at(p.id))', 'the Fair, drawn'); }
  const looked = () => page.run('(window.postMessage({ type: "erb-look", force: true }, location.origin), 1)');
  return {
    app, page, looked,
    set: async (...ops) => { await change(app, ...ops); if (page) await looked(); },
    at: async (hms) => { await change(app, { op: 'clock', at: AT(hms), running: false }); if (page) await looked(); },
    // every turn by whose it is: [{ who, on, stage, ...its values by their kinds }]
    turns: async (world = null) => { const w = world ?? await worldOf(app), label = (id) => w.individuals.find((i) => i.id === id)?.label;
      const end = (t, p) => label(w.links.find((l) => l.subject === t && l.property === p)?.object);
      return w.isA.filter((m) => m.class === 'Turn').map(({ individual: t }) => ({ id: t, who: end(t, 'isTurnOf'), on: end(t, 'isTurnOn'), classes: w.isA.filter((m) => m.individual === t).map((m) => m.class), value: (p) => valueOf(w, t, p) })); },
    stop: async () => { await page?.close(); app.stop(); },
  };
}
