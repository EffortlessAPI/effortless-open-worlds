// A world as an address asks for it: a built-in world with some of its facts said differently, in the words of the ontology itself.
//
//   /new-world/family-fair?Max.heightCm=104&CometBoard.minHeight=120
//
// Another site (ontologies.effortlessapi.com) lets a visitor change a small world on its own page and hands over exactly what they made. What an address
// can say, and all of it:
//   <Individual>.<property>=<value>    ALL that is stated of that individual in that property: one value, a link's far end, or (the name said again) several.
//                                      `Nora.isParentOf=` with nothing after it states none. A value worked out by a formula cannot be stated.
//   only=<Id>                          who and what the world keeps, the name said again for each. The others leave with every fact that names them, and their
//                                      pictures wait among the spare portraits; every class and kind of fact stays. One added again comes back as who they
//                                      were (lib/left-behind.mjs).
//   new=<Id>:<label>                   somebody or something the world does not have yet; its facts, its class (`<Id>.isA=Turn`) among them, are said as above
//   picture.<Id>=<Id>                  the picture that one wears: that of somebody in the built-in world, or one of its spare portraits
//   name.<Id>=<name>                   what that one is called here (the fairground's is the name on the gate)
//   value=<id>:<Class>:<datatype>:<label>   a value the world works out for the members of that class, which it did not work out before
//   formula.<id>=<formula>             how the world works a value out (one of its own, or one the address brings): a rule somebody chose elsewhere
//   world.<Setting>=<value>            a setting of the world file (its clock)
//   called=<name>, described=<text>    what the new world is called, and what is said of it (the file's own when it says none)
// Anything else is refused by name: a visitor's change is never dropped without a word. Pure: a world file in, a world file out; the one that came in is not touched.
import { leftPage } from './left-behind.mjs';

const ID = /^[A-Za-z][A-Za-z0-9]*$/;
const MOST = 200;                        // more than any page hands over, far less than would hold a request up
const DATATYPES = ['string', 'integer', 'number', 'boolean', 'datetime'];
// What a formula in an address is made of: the world's own values and links, numbers, plain words in quotes, operators, and these functions (worlds/README.md,
// "A value worked out by a formula"). An address is written by whoever sends the link, so a formula holding anything else is refused before it is anybody's.
const FUNCTIONS = ['IF', 'AND', 'OR', 'NOT', 'SUM', 'COUNT', 'MIN', 'MAX', 'ROUND', 'ABS', 'DATEADD', 'DATETIME_DIFF', 'NOW', 'BLANK', 'CONCAT', 'TRUE', 'FALSE'];
const FORMULA_PART = /\s*(\{\{[A-Za-z][A-Za-z0-9]*(?:\.[A-Za-z][A-Za-z0-9]*)?\}\}|\d+(?:\.\d+)?|"[A-Za-z0-9 -]*"|<=|>=|<>|[-+*/<>=(),]|[A-Za-z_]+|\S)/y;
const LONGEST_FORMULA = 2000;

export function askedWorld(file, asked) {
  const out = structuredClone(file), said = new Map();
  const pairs = [...new URLSearchParams(asked)];
  if (pairs.length > MOST) throw new Error(`The address says ${pairs.length} things of the world; it can say ${MOST}`);
  const property = (id) => out.properties?.find((p) => p.id === id);
  const isHere = (id) => out.individuals.some((i) => i.id === id);
  // (a platform's own kind of fact, is parent of, is not among the file's properties: it is a link when the file says one of it between two of its individuals)
  const everybody = new Set(file.individuals.map((i) => i.id));
  const isLink = (id) => (property(id) ? property(id).kind === 'link' : id !== 'isA' && file.facts.some(([, p, o]) => p === id && everybody.has(o)));
  const typed = (id, text) => {
    const p = property(id);
    if (isLink(id) && !isHere(text)) throw new Error(`${file.name} has nobody and nothing called ${text}`);
    if (p?.kind !== 'value') return text;
    if (p.datatype === 'integer' || p.datatype === 'number') {
      const n = Number(text);
      if (!Number.isFinite(n) || (p.datatype === 'integer' && !Number.isInteger(n))) throw new Error(`${id} is ${p.datatype === 'integer' ? 'a whole number' : 'a number'}, and the address says ${JSON.stringify(text)}`);
      return n;
    }
    if (p.datatype === 'boolean') { if (text !== 'true' && text !== 'false') throw new Error(`${id} is true or false, and the address says ${JSON.stringify(text)}`); return text === 'true'; }
    return text;
  };
  const named = (word) => pairs.filter(([key]) => key === word).map(([, value]) => value);
  const about = (word) => pairs.filter(([key]) => key.startsWith(`${word}.`)).map(([key, value]) => [key.slice(word.length + 1), value]);

  const pictures = new Map([...file.individuals, ...(file.portraits ?? [])].filter((i) => i.portrait).map((i) => [i.id, i]));
  const keep = named('only');
  for (const id of keep) if (!isHere(id)) throw new Error(`${file.name} has nobody and nothing called ${id} to keep`);
  if (keep.length) {
    const gone = new Set(out.individuals.map((i) => i.id).filter((id) => !keep.includes(id)));
    out.portraits = [...out.individuals.filter((i) => gone.has(i.id) && i.portrait).map((i) => ({ id: i.id, name: i.name ?? i.label, portrait: { ...i.portrait, page: leftPage(file.id, i.id) } })), ...(out.portraits ?? [])];
    out.individuals = out.individuals.filter((i) => !gone.has(i.id));
    out.facts = out.facts.filter(([s, p, o]) => !gone.has(s) && !(isLink(p) && gone.has(o)));
    if (out.closed) out.closed = out.closed.filter(([who]) => !gone.has(who));
    if (out.questions) out.questions = out.questions.filter((q) => !gone.has(q.subject) && !gone.has(q.object));
  }
  for (const value of named('new')) {
    const at = value.indexOf(':'), id = at < 0 ? value : value.slice(0, at), label = (at < 0 ? '' : value.slice(at + 1).trim()) || id;
    if (!ID.test(id)) throw new Error(`${JSON.stringify(id)} is not an id: letters and digits, starting with a letter`);
    if (isHere(id)) throw new Error(`The world already has ${id}`);
    out.individuals.push({ id, label, name: label });
  }
  for (const [id, whose] of about('picture')) {
    const wearer = out.individuals.find((i) => i.id === id);
    if (!wearer) throw new Error(`${file.name} has nobody and nothing called ${id}`);
    if (!pictures.has(whose)) throw new Error(`${file.name} has no picture of ${whose}`);
    wearer.portrait = structuredClone(pictures.get(whose).portrait);
    if (out.portraits) out.portraits = out.portraits.filter((p) => p.id !== whose);       // (worn now, so it is not offered to the next one who joins)
  }
  for (const [id, name] of about('name')) {
    const bearer = out.individuals.find((i) => i.id === id);
    if (!bearer) throw new Error(`${file.name} has nobody and nothing called ${id}`);
    if (!name.trim()) throw new Error(`The address says no name for ${id}`);
    bearer.label = bearer.name = name.trim();
  }

  const brought = new Set();
  for (const value of named('value')) {
    const [id, domain, datatype, ...words] = value.split(':');
    if (!ID.test(id)) throw new Error(`${JSON.stringify(id)} is not an id: letters and digits, starting with a letter`);
    if (property(id) || isHere(id) || out.classes?.some((c) => c.id === id) || out.portraits?.some((p) => p.id === id)) throw new Error(`The world already has ${id}`);
    if (!out.classes?.some((c) => c.id === domain)) throw new Error(`${file.name} has no class ${domain}`);
    if (!DATATYPES.includes(datatype)) throw new Error(`${id} is ${DATATYPES.join(', ')}, and the address says ${JSON.stringify(datatype ?? '')}`);
    (out.properties ??= []).push({ id, label: words.join(':').trim() || id, kind: 'value', datatype, single: true, domain });
    (out.uses ??= {})[id] = true;
    brought.add(id);
  }
  for (const [id, formula] of about('formula')) {
    const p = property(id);
    if (!p) throw new Error(`${file.name} has no value ${id} to work out`);
    if (!p.formula && !brought.has(id)) throw new Error(`${id} is stated in ${file.name}, so no formula works it out`);
    p.formula = readFormula(id, formula, property);
  }
  for (const id of brought) if (!property(id).formula) throw new Error(`${id} is a value to work out, and the address says no formula for it`);

  for (const [key, value] of pairs) {
    if (['only', 'new', 'value'].includes(key) || /^(picture|name|formula)\./.test(key)) continue;
    if (key === 'called') { if (value.trim()) out.name = value.trim(); continue; }
    if (key === 'described') { if (value.trim()) out.description = value.trim(); continue; }
    const [subject, of, ...more] = key.split('.');
    if (!of || more.length) throw new Error(`${JSON.stringify(key)} is nothing an address can say of a world: write <individual>.<property>=<value>`);
    if (subject === 'world') {
      if (!(of in (out.settings ?? {}))) throw new Error(`${file.name} has no setting ${of}`);
      out.settings[of] = typeof out.settings[of] === 'boolean' ? value === 'true' : typeof out.settings[of] === 'number' ? Number(value) : value;
      continue;
    }
    if (!isHere(subject)) throw new Error(`${file.name} has nobody and nothing called ${subject}`);
    if (property(of)?.formula) throw new Error(`${of} is worked out by the world, so nobody can state it`);
    if (of !== 'isA' && !property(of) && !file.facts.some((f) => f[1] === of)) throw new Error(`${file.name} has no kind of fact ${of}`);
    if (!said.has(key)) said.set(key, { subject, of, values: [] });
    if (value !== '') said.get(key).values.push(typed(of, value));
  }
  for (const { subject, of, values } of said.values()) {
    const isTheirs = (f) => f[0] === subject && f[1] === of, at = out.facts.findIndex(isTheirs);
    const rest = out.facts.filter((f) => !isTheirs(f));
    rest.splice(at < 0 ? rest.length : at, 0, ...values.map((v) => [subject, of, v]));
    out.facts = rest;
  }
  return out;
}

// A formula as an address may say it, or a refusal that names the part it may not hold.
function readFormula(id, text, property) {
  const formula = `=${text.trim().replace(/^=\s*/, '')}`;
  if (formula === '=') throw new Error(`The address says no formula for ${id}`);
  if (formula.length > LONGEST_FORMULA) throw new Error(`The formula of ${id} is ${formula.length} characters long; an address can say ${LONGEST_FORMULA}`);
  const refuse = (part) => { throw new Error(`The formula of ${id} holds ${JSON.stringify(part)}, which a formula in an address cannot`); };
  FORMULA_PART.lastIndex = 1;
  for (let m; FORMULA_PART.lastIndex < formula.length && (m = FORMULA_PART.exec(formula));) {
    const part = m[1];
    if (part.startsWith('{{')) { for (const name of part.slice(2, -2).split('.')) if (!property(name)) throw new Error(`The formula of ${id} reads ${name}, which is no kind of fact of this world`); }
    else if (/^[A-Za-z_]/.test(part) ? !FUNCTIONS.includes(part) : !/^([\d"]|<=|>=|<>|[-+*/<>=(),]$)/.test(part) || part === '"') refuse(part);
  }
  return formula;
}
