// The bridge between the platform and a visualizer hosted outside it (owner, 2026-12-19: "It is ESSENTIAL that the iframe ... NOT LOSE A SINGLE STATE
// CONNECTION WITH THE REST OF THE PLATFORM"). This is the outside page's side; the other side is the stop page that frames it (v2/stops.js, `bridge`).
//
// The catalog registers the visualizer (an individual of class Visualizer with hosting "external" and hasPage the whole address of its page, and the types of
// world it shows). A stop shows it in a frame, at that address with ?platform=<the platform's own address> added, and that stop page is the page's ONLY
// connection to the world: the outside page never calls the platform's API (it could not: the API answers only the platform's own pages).
//
//   <script src="https://<the platform>/v2/bridge.js"></script>        (from the platform itself: the address this script came from is the only one it trusts)
//   const bridge = WorldBridge.connect({ onWorld: (world) => draw(world), onError: (message) => say(message) });
//   await bridge.edit([{ op: 'state', subject: 'Milo', property: 'isFriendOf', object: 'Donny' }]);
//
// onWorld is handed the same answer as GET /api/world (individuals, links, isA, values, classes, properties, rules...) when the page connects and again after every
// change to the world, made anywhere: on this stop, beside it, in another tab of the platform. edit sends ops of POST /api/world/edit ({ op: 'state' | 'unstate',
// subject, property, object | value }, { op: 'rule', id, on }, { op: 'join', label }...), which the stop page performs; it resolves when the world took them,
// and rejects with the platform's own words when it did not. Messages from any other origin, or from any window but the page's own parent, are ignored.
(function () {
  const script = document.currentScript;
  if (!script || !script.src) throw new Error('bridge.js is loaded by a <script src> tag of its own, from the platform: the address it came from is the platform it answers to');
  const PLATFORM = new URL(script.src).origin;
  const EDIT_LIMIT_MS = 30000;
  function connect({ onWorld = () => {}, onError = (message) => console.error(message) } = {}) {
    if (window.parent === window) throw new Error(`This page is a visualizer of the platform at ${PLATFORM}: it is shown inside a stop of a world there, never on its own`);
    let world = null, next = 1;
    const waiting = new Map();
    window.addEventListener('message', (e) => {
      if (e.origin !== PLATFORM || e.source !== window.parent) return;
      const d = e.data || {};
      if (d.type === 'erb-bridge-world') { world = d.world; onWorld(d.world); }
      else if (d.type === 'erb-bridge-error') onError(d.error);
      else if (d.type === 'erb-bridge-done') {
        const w = waiting.get(d.id);
        if (!w) return;
        waiting.delete(d.id); clearTimeout(w.timer);
        if (d.ok) w.resolve(); else w.reject(new Error(d.error));
      }
    });
    window.parent.postMessage({ type: 'erb-bridge-hello' }, PLATFORM);
    return {
      platform: PLATFORM,
      world: () => world,
      edit(ops) {
        const id = next++;
        return new Promise((resolve, reject) => {
          const timer = setTimeout(() => { waiting.delete(id); reject(new Error(`The platform at ${PLATFORM} did not answer the edit in ${EDIT_LIMIT_MS / 1000} s (is this page still the visualizer shown?)`)); }, EDIT_LIMIT_MS);
          waiting.set(id, { resolve, reject, timer });
          window.parent.postMessage({ type: 'erb-bridge-edit', id, ops }, PLATFORM);
        });
      },
    };
  }
  window.WorldBridge = { connect };
})();
