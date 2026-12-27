// The world explainer's server.
//
// One workspace holds the rulebook's stored rows as they are right now. Every
// click and every admin edit writes there. Whichever engine a request names
// (X-ERB-Backend: postgres | typescript | owl) computes everything else from
// those rows. The server holds no rule of its own.
//
// This file is the wiring and nothing else: it makes the app and mounts each area's routes (app/routes/<area>.mjs) in the order
// they have always been registered, which is behaviour (Express answers the first route that matches). What every area shares
// (the rows, the engines, the write queue, the rulebook's files) is app/core/. testing/app/server-is-wiring.test.mjs holds it.
import express from 'express';
import path from 'node:path';
import { PROJECT, HUB, PORT, DATABASE_URL, AS_WORLD } from './core/env.mjs';
import * as door from './routes/door.mjs';
import * as explainerPage from './routes/explainer.mjs';
import { bootChecks } from './routes/explainer.mjs';
import * as admin from './routes/admin.mjs';
import * as jobs from './routes/jobs.mjs';
import * as conceptsAndOwl from './routes/concepts-and-owl.mjs';
import * as conflict from './routes/conflict.mjs';
import * as discuss from './routes/discuss.mjs';
import * as world from './routes/world.mjs';
import * as validator from './routes/validator.mjs';
import * as formats from './routes/formats.mjs';
import * as versions from './routes/versions.mjs';
import * as compare from './routes/compare.mjs';
import * as views from './routes/views.mjs';
import * as front from './routes/front.mjs';
import * as editors from './routes/editors.mjs';
import * as pages from './routes/pages.mjs';

const app = express();
await door.mount(app);
explainerPage.mount(app);
admin.mount(app);
jobs.mount(app);
conceptsAndOwl.mount(app);
conflict.mount(app);
discuss.mount(app);
world.mount(app);
validator.mount(app);
formats.mount(app);
versions.mount(app);
views.mount(app);
front.mount(app);
compare.mount(app);
versions.mountPullAndReset(app);
editors.mount(app);
pages.mount(app);

// The app answers on this machine only, unless it is told otherwise: a copy of the site in a container of its own (notes/service-plan.md) is reached from
// outside the container, so it is started with HOST=0.0.0.0.
app.listen(PORT, process.env.HOST || '127.0.0.1', () => {
  console.log(`Effortless Open Worlds on http://localhost:${PORT} (rulebook ${path.relative(PROJECT, HUB) || HUB}, database ${DATABASE_URL.replace(/:[^:@/]*@/, ':***@')})`);
  if (AS_WORLD) bootChecks().catch((e) => console.error(`getting ready: ${e.message}`));
});
