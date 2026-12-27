#!/usr/bin/env node
// Starts one copy of the site as a Control Plane workload (app/lib/copies.mjs: WORLD_COPY_START), and prints the address it answers at as its last line.
// In its environment: COPY_ID, RUN_AS, WORLD_TOKEN, WORLD_TICKET, WORLD_FRONT_ORIGIN (from the front, for this one copy), and lib.mjs's settings.
// The workload is one container of the copy's image, open to the internet on 8080 (the copy itself answers nobody but the front and the one browser:
// app/server.js, RUN_AS=world), one replica, never scaled: stop-copy.mjs deletes it, and nothing of it is kept.
// NOT YET RUN against Control Plane (2026-12-14): it is written from the platform's own client and the published stage's workload, and waits for the owner's yes.
import { settings, copyId, nameOf, call, COPY_TAG, STAGE_TAG } from './lib.mjs';

const s = settings(), id = copyId(), name = nameOf(id);
const image = process.env.WORLD_COPY_IMAGE;
if (!image) { console.error('WORLD_COPY_IMAGE is not set'); process.exit(1); }
const env = ['RUN_AS', 'WORLD_TOKEN', 'WORLD_TICKET', 'WORLD_FRONT_ORIGIN'].map((n) => { if (!process.env[n]) { console.error(`${n} is not set`); process.exit(1); } return { name: n, value: process.env[n] }; });
const LIMIT_MS = Number(process.env.WORLD_COPY_START_LIMIT_MS || 240000);
try {
  await call(s, 'PUT', `/org/${s.org}/gvc/${s.gvc}/workload/${name}`, {
    kind: 'workload', name, description: 'A copy of the South Park site that runs one world; deleted when its house is closed',
    // the stage that started it (sweep-copies.mjs deletes only its own stage's editors): STAGE, which a published stage sets, or `dev` where none is set
    tags: { [COPY_TAG]: 'true', [STAGE_TAG]: process.env.STAGE || 'dev' },
    spec: {
      type: 'standard',
      defaultOptions: { capacityAI: false, timeoutSeconds: 180, autoscaling: { metric: 'disabled', minScale: 1, maxScale: 1 } },
      firewallConfig: { external: { inboundAllowCIDR: ['0.0.0.0/0'], outboundAllowCIDR: ['0.0.0.0/0'] } },
      containers: [{ name: 'world', image, cpu: process.env.WORLD_COPY_CPU || '500m', memory: process.env.WORLD_COPY_MEMORY || '1024Mi', env,
        ports: [{ number: 8080, protocol: 'http' }], readinessProbe: { httpGet: { path: '/api/health', port: 8080 }, periodSeconds: 5 } }],
    },
  });
  // The address is the workload's own, once Control Plane has given it one and the copy answers there. On the way, what Control Plane says of the workload's
  // deployment is said as PHASE lines (app/lib/copies.mjs): `running` when its container runs, `answering` when the deployment is ready (it answers inside).
  // Every wait inside the loop ends by the limit, and what Control Plane last said of the deployment (an image it cannot pull, a container that keeps
  // stopping) is kept: it is the reason a person reads when the copy does not answer in time (testing/app/copy-start-says-why.test.mjs).
  const began = Date.now(), said = new Set(), left = () => LIMIT_MS - (Date.now() - began);
  const sayPhase = (p) => { if (!said.has(p)) { said.add(p); console.log(`PHASE ${p}`); } };
  let heard = [];
  for (;;) {
    const deployments = await call(s, 'GET', `/org/${s.org}/gvc/${s.gvc}/workload/${name}/deployment`, undefined, left()).catch(() => null);
    for (const d of deployments?.items ?? []) {
      if ((d.status?.versions ?? []).some((v) => Object.values(v.containers ?? {}).some((c) => c.ready))) sayPhase('running');
      if (d.status?.ready) { sayPhase('running'); sayPhase('answering'); }
      const words = [d.status?.message, ...(d.status?.versions ?? []).flatMap((v) => [v.message, ...Object.values(v.containers ?? {}).map((c) => c.message)])]
        .filter((m) => typeof m === 'string' && m.trim()).map((m) => `${d.name ? `${d.name}: ` : ''}${m.trim()}`);
      if (words.length) heard = [...new Set(words)];
    }
    const w = await call(s, 'GET', `/org/${s.org}/gvc/${s.gvc}/workload/${name}`, undefined, left()).catch(() => null);
    const endpoint = w?.status?.endpoint;
    if (endpoint && await fetch(`${endpoint}/api/health`, { signal: AbortSignal.timeout(Math.max(1000, Math.min(10000, left()))) }).then((r) => r.ok, () => false)) { console.log(endpoint.replace(/\/$/, '')); break; }
    if (left() <= 0) throw new Error(`The copy ${name} did not answer within ${LIMIT_MS / 1000} s${endpoint ? ` at ${endpoint}` : ' (Control Plane gave it no address)'}${heard.length ? `. Control Plane said: ${heard.slice(0, 3).join('; ')}` : ''}`);
    await new Promise((r) => setTimeout(r, Math.min(2000, Math.max(0, left()))));
  }
} catch (e) {
  console.error(e.message);
  await call(s, 'DELETE', `/org/${s.org}/gvc/${s.gvc}/workload/${name}`).catch(() => {});      // a copy that did not start is not left behind
  process.exit(1);
}
