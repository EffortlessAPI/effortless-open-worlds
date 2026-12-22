// "Computing with <engine>…": the cue a page that shows the world wears while the world is being computed (owner, 2026-12-19: "OWL/SHACL
// takes a minute for it to compute - and we need to know that ... right now, the UI just looked broken"). The street, the graph and the
// stop's page around them use it; see testing/app/computing-cue.test.mjs.
//
// What it watches is the page's own requests to the world: a change on its way (POST /api/world/edit) and a look at the world
// (GET /api/world). Every engine's answer is kept for the rows it was computed from (lib/tables-engine.mjs), so a look at a world that did
// not change answers at once, and a request still out after WAIT_MS is the engine computing the world for rows that changed. While it is
// out, the pill says so, the marks (the numbers that are about to change) wear the class `stale`, and the page tells the page around it
// (`erb-computing`), which tells its other frames (stops.js): the graph beside the street is dimmed while the street's change is made.
// A frame that is computing says so again every BEAT_MS, and a cue told by another frame lapses after LAPSE_MS without it, so a frame
// that went away while it computed leaves no cue behind.
(function () {
  const WAIT_MS = 300, BEAT_MS = 2000, LAPSE_MS = 6000;
  const me = Math.random().toString(36).slice(2);
  // The words. The world's page texts (WorldTexts) have none for this yet and the rulebook is not edited from here: they are the page's own
  // until a row `computing` says them ({engine}).
  const words = (engine) => `Computing with ${engine || 'the engine'}…`;
  const style = document.createElement('style');
  style.textContent = `
    .computing-pill { display: inline-block; padding: 2px 10px 2px 8px; border-radius: 999px; font: 600 12px/1.5 Figtree, system-ui, sans-serif;
      background: #fff4d6; color: #7a5200; border: 1px solid #f0c75e; white-space: nowrap; box-shadow: 0 1px 3px rgba(0,0,0,.12);
      min-width: 0; overflow: hidden; text-overflow: ellipsis; align-self: center; }
    .computing-pill[hidden] { display: none; }
    .computing-pill::before { content: ''; display: inline-block; vertical-align: -1px; margin-right: 6px; width: 8px; height: 8px; border-radius: 50%;
      border: 2px solid currentColor; border-right-color: transparent; animation: computing-spin .8s linear infinite; }
    .stale { opacity: .45; transition: opacity .2s; }
    @keyframes computing-spin { to { transform: rotate(360deg); } }`;
  document.head.appendChild(style);

  // pill: the element that says it; marks(): the elements to dim; label(): the engine's name as the page shows it.
  window.WorldComputing = function ({ pill, marks = () => [], label = () => '' }) {
    let mine = 0, timer = null, beat = null, shown = false;
    const others = new Map();                                    // another frame's cue: its id -> { label, at }
    const tell = (on) => { if (window.parent !== window) window.parent.postMessage({ type: 'erb-computing', id: me, on, label: label() }, location.origin); };
    function draw() {
      const now = Date.now();
      for (const [id, o] of others) if (now - o.at > LAPSE_MS) others.delete(id);
      const on = shown || others.size > 0, el = typeof pill === 'function' ? pill() : pill;
      if (el) { el.hidden = !on; el.textContent = on ? words(shown ? label() : [...others.values()].pop().label) : ''; }
      for (const m of marks()) m?.classList.toggle('stale', on);
    }
    const begin = () => {
      mine += 1;
      if (mine === 1) timer = setTimeout(() => { shown = true; draw(); tell(true); beat = setInterval(() => tell(true), BEAT_MS); }, WAIT_MS);
    };
    const end = () => {
      mine -= 1;
      if (mine > 0) return;
      clearTimeout(timer); clearInterval(beat);
      if (shown) { shown = false; draw(); tell(false); }
    };
    window.addEventListener('message', (e) => {
      if (e.origin !== location.origin || e.data?.type !== 'erb-computing' || e.data.id === me) return;
      if (e.data.on) others.set(e.data.id, { label: e.data.label, at: Date.now() }); else others.delete(e.data.id);
      draw();
    });
    setInterval(() => { if (others.size) draw(); }, 1000);     // a cue whose frame stopped saying it lapses
    return {
      // a request to the world: the cue is on while it is out
      track: async (promise) => { begin(); try { return await promise; } finally { end(); } },
      draw,
    };
  };
})();
