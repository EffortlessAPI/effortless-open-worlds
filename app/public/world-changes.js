// How a page learns that the world changed somewhere else, without waiting for its next look.
//
// Inside one page of the editor (stops.js) a frame that changed the world tells the page around it (erb-changed), and that page has its other frames look at
// once (erb-look). Between two pages of one browser (two tabs, two windows, a view opened on a page of its own beside the editor) there was nothing until
// 2026-12-25: a view looked on its timer, so a fact stated on another page showed up to 2.5 s late. The pages of one browser now share a channel: the page
// that changed the world says so on it, and every other page looks. Only a page of its own speaks and listens on the channel (the editor's page, or a view
// opened alone); a view in a frame goes on telling, and hearing, the page around it. A change made outside the browser (the conversation, another person's
// engine) is still found by the page's own look.
//   worldChanged(message)    a view changed the world: the page around it is told, or, on a page of its own, the browser's other pages
//   onWorldChanged(look)     look again: when the page around says so (look is handed its message), or when another page of the browser changed the world
//   tellOtherPages(), onOtherPages(look)     the same channel for the editor's page, which passes a frame's word on and has its frames look
const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('erb-world-changed') : null;
const alone = window.parent === window;
export const tellOtherPages = () => channel?.postMessage({ type: 'erb-changed' });
export const onOtherPages = (look) => channel?.addEventListener('message', (e) => { if (e.data?.type === 'erb-changed') look(); });
export function worldChanged(message = { type: 'erb-changed', reload: true }) {
  if (alone) tellOtherPages(); else window.parent.postMessage(message, location.origin);
}
export function onWorldChanged(look) {
  window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data?.type === 'erb-look') look(e.data); });
  if (alone) onOtherPages(() => look({ type: 'erb-look', force: true }));
}
