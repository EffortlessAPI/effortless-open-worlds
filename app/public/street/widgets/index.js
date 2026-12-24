// The street is this list. A widget is one module of one shape:
//   { id, roles: { requires: [...], supports: [...] },
//     install(scene)                       the scene every widget shares (nothing is copied: it reads the same plan, map, people and layers)
//     arrange / settle / layout(...)       what it adds to the map's layout
//     drawGround(scene) / draw(scene)      what it draws on the static map (ground first, then the rest)
//     buildBody(body, q) / buildActor(g, q) / syncActor(q, p) / tick(p, t, now)   what it does to a person
//     ... and its own functions (where, busAt, neon...) that other widgets reach as scene.w.<id> }
// The order is the order of drawing and of person hooks. All widgets share state directly in this one page: no frames, no messages between them.
import dwelling from './dwelling.js';
import gathering from './gathering.js';
import place from './place.js';
import lane from './lane.js';
import sign from './sign.js';
import ride from './ride.js';
import trip from './trip.js';
import unknowns from './unknowns.js';
import links from './links.js';
import quarrel from './quarrel.js';
import badge from './badge.js';
import ring from './ring.js';
import act from './act.js';

export const WIDGETS = [dwelling, gathering, place, lane, sign, ride, trip, unknowns, links, quarrel, badge, ring, act];
export const byId = Object.fromEntries(WIDGETS.map((w) => [w.id, w]));
