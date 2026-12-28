// Every picture draws exactly the widgets the catalog says it implements, and lists the rest (owner, 2026-12-21, of video 08: "every picture draws exactly the
// widgets the catalog says it implements"). A catalog that omits a widget of a picture must never make the picture throw: what the widget would have drawn is
// carried and listed at the side. With none of its widgets a picture draws nothing and everybody is listed. // Run: node --test testing/app/visualizers-draw-what-the-catalog-implements.test.mjs        (port 43456)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { garagePlan } from '../../app/public/garage/plan.js';
import { fairPlan } from '../../app/public/fair/plan.js';
import { railwayPlan } from '../../app/public/railway/plan.js';
import { kitchenPlan } from '../../app/public/kitchen/plan.js';
import { townHallPlan } from '../../app/public/town-hall/plan.js';
import { familyMapPlan } from '../../app/public/family-map/plan.js';
import { familyTreePlan } from '../../app/public/family-tree/plan.js';
import { pizzeriaPlan } from '../../app/public/pizzeria/plan.js';
import { classTreePlan } from '../../app/public/class-tree/plan.js';
import { ordersPlan } from '../../app/public/orders/plan.js';
import { readWorld } from '../../app/public/workflow/read.js';

const PORT = 43456;
const PICTURES = [
  { visualizer: 'Garage', template: 'rosas-garage', plan: garagePlan },
  { visualizer: 'Fair', template: 'family-fair', plan: fairPlan },
  { visualizer: 'Railway', template: 'valley-line', plan: railwayPlan },
  { visualizer: 'Kitchen', template: 'corner-kitchen', plan: kitchenPlan },
  { visualizer: 'TownHall', template: 'town-hall', plan: townHallPlan },
  { visualizer: 'FamilyMap', template: 'linden-family', plan: familyMapPlan },
  { visualizer: 'FamilyTree', template: 'linden-family', plan: familyTreePlan },
  { visualizer: 'Workflow', template: 'brake-job', plan: readWorld },
  { visualizer: 'Pizzeria', template: 'open-crust', plan: pizzeriaPlan },
  { visualizer: 'Pizzeria', template: 'pizza-bites', plan: pizzeriaPlan },      // (the rope crust, the guests, the promised time: each left out in turn)
  { visualizer: 'ClassTree', template: 'open-crust', plan: classTreePlan },
  { visualizer: 'Orders', template: 'roccos-rope-crust', plan: ordersPlan },      // (a pizza's stages, the ovens, the clashes: each left out in turn)
  { visualizer: 'Pizzeria', template: 'roccos-rope-crust', plan: pizzeriaPlan },
];
function visitor(origin) {
  let cookie = null;
  const ok = async (method, url, body) => {
    const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie'); if (set) cookie = set.split(';')[0];
    const b = await r.json().catch(() => null);
    if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${b?.error ?? ''}`);
    return b;
  };
  return { ok };
}

test('a catalog that omits a widget of a picture never makes it throw, and with none of them nothing is drawn and everybody is listed', { timeout: 15 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RUN_AS: '' } });
  try {
    const donny = visitor(`http://localhost:${PORT}`);
    await donny.ok('POST', '/api/auth/simulated/sign-in', { email: 'donny@towns.test' });
    const made = new Map();
    for (const { visualizer, template, plan } of PICTURES) {
      if (!made.has(template)) {
        await donny.ok('POST', '/api/worlds', { from: `world:${template}`, label: template });
        const home = await donny.ok('GET', '/api/home');
        made.set(template, home.worlds.find((t) => t.label === template).slug);
      }
      await donny.ok('POST', '/api/houses/open', { at: { world: made.get(template), number: 1 } });
      const view = await donny.ok('GET', '/api/world');
      const widgets = (await donny.ok('GET', `/api/visualizers/${visualizer}`)).widgets;
      assert.ok(Object.keys(widgets).length > 1, `${visualizer}: the catalog binds its widgets`);
      assert.doesNotThrow(() => plan(view, widgets), `${visualizer}: all of its widgets`);
      for (const w of Object.keys(widgets)) {
        const without = Object.fromEntries(Object.entries(widgets).filter(([k]) => k !== w));
        assert.doesNotThrow(() => plan(view, without), `${visualizer}: the catalog omits ${w}`);
      }
      const none = plan(view, {});
      const carried = none.carried ?? none.unknowns;
      assert.ok(Array.isArray(carried), `${visualizer}: a plan with none of its widgets lists what it does not draw`);
      assert.equal(carried.length, view.individuals.length, `${visualizer}: with none of its widgets everybody is listed`);
    }
  } finally { app.stop(); }
});
