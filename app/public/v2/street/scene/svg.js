// What every widget shares to draw with: SVG elements, escaping, a popup that says why.
export const SVG = 'http://www.w3.org/2000/svg';
export const mk = (name, attrs = {}, parent) => { const e = document.createElementNS(SVG, name); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (parent) parent.append(e); return e; };
export const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const ordinal = (n) => `${n}${[11, 12, 13].includes(n % 100) ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'}`;
export const clear = (g) => { while (g.firstChild) g.removeChild(g.firstChild); };
// An indicator says WHY it is there in a popup of its own (owner, 2026-12-18: "not hints or tooltips ... a bespoke popup (like the user popup, but on hover) with an arrow
// pointing to the thing itself, and an explanation"). The element carries what to say (data-why: a head, a lead sentence, chips and the people it is about); the school's size sign and count carry the school
// (data-why-school), whose popup is drawn live from the plan and has the size stepper in it. See the popup near the end of this file.
// `lead` is one short sentence; `facts` are small chips (what is true that makes it so); `rows` are the people it is about, each with their own chips.
export const why = (el, head, lead, { facts = [], rows = [] } = {}) => { el.classList.add('why-target'); el.dataset.why = JSON.stringify({ head, lead, facts, rows }); return el; };
export const trim = (t, n) => (t.length > n ? `${t.slice(0, n - 1)}…` : t);
