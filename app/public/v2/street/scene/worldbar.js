// The world's bar, + ⚙ ?, in the top right corner of a visualizer (owner, 2026-12-20, of the graph's bar: "This construct needs to also appear on the
// visualizers page. It is a little disorienting not having these controls on the bespoke editor"). It is the graph's own bar, never a copy of it: the
// graph page in a frame that shows only its bar (/v2/graph.html?frame=bar): the + (who could join, somebody new, the other worlds' portraits, everyone
// leaves), the gear (the kinds of fact, the rules and the classes the world works out) and the ?. Shared by every visualizer, as the card is (card.js).
//   const bar = worldBar({ engine: () => '<engine id or blank>', onChanged: () => {...} });
//   bar.lookAgain()   (the bar draws again from the world as it is now: its counts, who could join)
// The frame says how big it is (erb-bar-size: the bar, or the bar and the box it has open) and that it changed the world (erb-changed); a press anywhere
// else closes what it has open (erb-bar-close). Its looks are `#world-bar` (worldbar.css beside this file).
const STYLE = 'world-bar-style';

export function worldBar({ engine = () => '', onChanged = () => {} } = {}) {
  if (!document.getElementById(STYLE)) {
    const link = document.createElement('link');
    link.id = STYLE; link.rel = 'stylesheet'; link.href = new URL('./worldbar.css', import.meta.url).href;
    document.head.append(link);
  }
  document.documentElement.classList.add('has-world-bar');   // worldbar.css keeps the bar's corner clear of the header and of the lists (below)
  const host = document.createElement('div');
  host.id = 'world-bar';
  const frame = document.createElement('iframe');
  frame.title = 'The world: add somebody, what it works out, help';
  frame.src = `/v2/graph.html?frame=bar${engine() ? `&backend=${encodeURIComponent(engine())}` : ''}`;
  host.append(frame);
  document.body.append(host);
  let ready = false, open = false;
  window.addEventListener('message', (e) => {
    if (e.origin !== location.origin || e.source !== frame.contentWindow) return;
    if (e.data?.type === 'erb-bar-size') {
      ready = true; open = !!e.data.open;
      host.style.width = `${Math.ceil(Number(e.data.width) || 0)}px`;
      // (never taller than the window: a box longer than that scrolls inside the frame, so its foot can be reached; the gear's Advanced list is long)
      host.style.height = `${Math.min(Math.ceil(Number(e.data.height) || 0), Math.max(120, innerHeight - host.getBoundingClientRect().top - 8))}px`;
      host.classList.toggle('open', open);
      // The box has a room of its own beside the picture and never lies over it (the Town Hall film, 2026-12-21: it covered the results board and the bakery):
      // while one is open the page keeps that much of its right side free, and the picture, which is drawn to the width it has, is drawn in what is left.
      const reserve = open ? Math.ceil(Number(e.data.width) || 0) + 16 : 0;
      document.documentElement.style.setProperty('--world-bar-reserve', `${reserve}px`);
      // In a stop the room is not taken from the picture: the stop widens this frame over the graph's side by as much (stops.js, `erb-bar-room`), so the picture keeps
      // the width it had (2026-12-22, the Linden Family film: the tree was squeezed to half while a newcomer was chosen) and the box lies over the graph, not the picture.
      if (window.parent !== window) window.parent.postMessage({ type: 'erb-bar-room', px: reserve }, location.origin);
      document.documentElement.classList.toggle('world-bar-open', open);
    }
    if (e.data?.type === 'erb-changed') onChanged();
    // The ? is the page's own words (its lede, what it shows), beside the bar.
    if (e.data?.type === 'erb-bar-help') help(!!e.data.open);
  });
  const said = document.createElement('div');
  said.id = 'world-bar-help'; said.className = 'world-bar-help'; said.hidden = true;
  document.body.append(said);
  function help(on) {
    const words = [...document.querySelectorAll('header h1, header .lede, #title, #lede')].map((el) => el.textContent.trim()).filter(Boolean);
    said.innerHTML = words.length ? `<b>${words[0].replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])}</b>${words.slice(1).map((w) => `<p>${w.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c])}</p>`).join('')}` : '';
    said.hidden = !on || !words.length;
    const r = host.getBoundingClientRect();
    said.style.top = `${Math.round(r.bottom + 4)}px`;
  }
  // A press anywhere else closes what the bar has open (as on the graph, where a press outside a box closes it).
  document.addEventListener('pointerdown', (e) => { if ((open || !said.hidden) && !host.contains(e.target) && !said.contains(e.target)) frame.contentWindow?.postMessage({ type: 'erb-bar-close' }, location.origin); }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && (open || !said.hidden)) frame.contentWindow?.postMessage({ type: 'erb-bar-close' }, location.origin); });
  const lookAgain = () => { if (ready) frame.contentWindow?.postMessage({ type: 'erb-look', force: true }, location.origin); };
  return { lookAgain, frame, isOpen: () => open };
}
