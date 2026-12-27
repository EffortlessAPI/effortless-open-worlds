import { worldChanged, onWorldChanged } from '../world-changes.js';
import { clockTime } from '../time-words.js';

const $ = selector => document.querySelector(selector);
const form = $('form'), [title, desk, skill] = form.elements;
const backend = new URLSearchParams(location.search).get('backend');
const headers = backend ? { 'X-ERB-Backend': backend } : {};
async function api(url, ops) {
  const res = await fetch(url, ops ? { method:'POST', headers:{...headers,'Content-Type':'application/json'}, body:JSON.stringify({ops}) } : {headers});
  const data = await res.json();
  if (!res.ok) throw Error(data.error || res.statusText);
  return data;
}
function node(parent, tag, text='', cls='') {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = cls;
  parent.append(el);
  return el;
}
let names = new Set();
let terms, last, saving = false, generation = 0;
// the world's own property for "is a" (every world has one: the answer names it by its kind, as the class tree reads it), never a term the catalog binds
let typeProperty = null;
const showError = e => { $('#error').textContent = e.message; };
async function edit(ops) {
  if (saving) return;
  saving = true;
  $('main').inert = true;
  ++generation;
  try {
    await api('/api/world/edit', ops);
    worldChanged();
    last = null;
    $('#error').textContent = '';
    return true;
  } catch(e) { showError(e); }
  finally {
    saving = false;
    $('main').inert = false;
    refresh().catch(showError);
  }
}
function render(v) {
  const t = terms;
  typeProperty = v.properties.find(p => p.PropertyKind === 'type')?.PropertyId ?? null;
  names = new Set(v.individuals.map(i => i.label.toLowerCase()));
  const members = cls => v.individuals.filter(i => v.isA.some(m => m.individual === i.id && m.class === cls));
  const links = (s,p) => [...new Set(v.links.filter(l => l.subject === s && l.property === p).map(l => l.object))];
  const value = (s,p) => v.values.find(x => x.individual === s && x.property === p)?.value ?? '';
  const label = id => v.individuals.find(i => i.id === id)?.label ?? id;
  const mentors = members(t.mentor), skills = members(t.skill);
  const calls = members(t.call).map(({id,label}) => ({
    id,label, time:value(id,t.time), place:value(id,t.place), topic:links(id,t.needed).map(labelOf).join(', '),
    matches:links(id,t.match), owner:links(id,t.owner)[0], passed:links(id,t.skip), done:links(id,t.done)[0]
  })).sort((a,b) => a.time.localeCompare(b.time));
  function labelOf(id) { return label(id); }
  const selected = skill.value;
  skill.replaceChildren(...skills.map(s => new Option(s.label,s.id)));
  if (skills.some(s => s.id === selected)) skill.value = selected;
  form.style.display = skills.length ? 'flex' : 'none';
  const agents = $('#agents'), other = $('#other');
  agents.replaceChildren();
  other.replaceChildren();
  const waiting = calls.filter(c => !c.owner && !c.done), done = calls.filter(c => c.done);
  $('#totals').textContent = waiting.length+' waiting · '+(calls.length-waiting.length-done.length)+' in progress · '+done.length+' resolved';
  function ticket(parent,c) {
    const card = node(parent,'article','',c.owner ? 'active' : '');
    card.dataset.call = c.id;
    const row = node(card,'div','','row');
    node(row,'b',c.topic);
    const time = clockTime(c.time, { seconds: false });   // (the app's one way of saying a time: time-words.js, a 12-hour clock; what is not an instant keeps its words)
    node(row,'small',time+' · Desk '+c.place);
    node(card,'h3',c.label);
    return card;
  }
  // Display the engine's matches, keeping a returned ticket out of the returning mentor's inbox.
  const displayed = new Set();
  for (const m of mentors) {
    const lane = node(agents,'section');
    lane.dataset.mentor = m.id;
    node(lane,'h2',m.label);
    node(lane,'p',links(m.id,t.knows).map(label).join(' · '));
    for (const c of calls) {
      if (c.done || (c.owner ? c.owner !== m.id : !c.matches.includes(m.id) || c.passed.includes(m.id))) continue;
      displayed.add(c.id);
      const card = ticket(lane,c);
      const fact = (property,op='state') => ({op,subject:c.id,property,object:m.id});
      const action = (caption,ops,cls) => { node(card,'button',caption,cls).onclick = () => edit(ops); };
      if (c.owner) {
        node(card,'small','IN PROGRESS');
        node(card,'br');
        action('Resolve',[fact(t.owner,'unstate'),fact(t.done)],'primary');
        action('Pass back',[fact(t.owner,'unstate'),fact(t.skip)]);
      } else action('Pick up',[fact(t.owner)],'primary');
    }
    if (!lane.querySelector('article')) node(lane,'p','No calls waiting.');
  }
  if (!mentors.length) node(agents,'p','No mentors here. Open the Hack-q starter to try the help desk.');
  for (const [heading,list] of [['Needs another mentor',calls.filter(c => !c.done && !displayed.has(c.id))],['Resolved',done]]) {
    if (!list.length) continue;
    const section = node(other,'section');
    node(section,'h2',heading);
    for (const c of list) {
      const card = ticket(section,c);
      if (c.done) node(card,'p','Helped by '+label(c.done));
      else if (c.passed.length) node(card,'button','Ask again').onclick = () => edit(c.passed.map(object => ({op:'unstate',subject:c.id,property:t.skip,object})));
    }
  }
}
async function refresh() {
  if (saving) return;
  const n = ++generation;
  const view = await api('/api/world');
  const key = JSON.stringify([view.individuals,view.links,view.values,view.isA]);
  if (n !== generation || key === last) return;
  render(view);
  last = key;
}
form.onsubmit = async e => {
  e.preventDefault();
  const label = title.value.trim(), place = desk.value.trim();
  if (!label || !place || !skill.value) return;
  if (!typeProperty) return showError(Error('This world names no property for "is a", so a request cannot be made one'));
  if (names.has(label.toLowerCase())) return showError(Error('That name is already in use. Add a detail to distinguish this request.'));
  const state = (property,data) => ({op:'state',subjectNamed:label,property,...data});
  if (await edit([{op:'join',label},state(typeProperty,{object:terms.call}),state(terms.needed,{object:skill.value}),
    state(terms.place,{value:place}),state(terms.time,{value:new Date().toISOString()})])) form.reset();
};
try {
  terms = (await api('/api/visualizers/HelpDesk')).widgets.MentorQueue.roles;
  await refresh();
  onWorldChanged(() => refresh().catch(showError));
  setInterval(() => refresh().catch(showError),2500);
} catch(e) { showError(e); }
