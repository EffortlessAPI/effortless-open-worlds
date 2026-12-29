// A world as an address asks for it: a built-in world with some of its facts said differently, in the words of the ontology itself.
//
//   /new-world/family-fair?Max.heightCm=104&CometBoard.minHeight=120
//
// Another site (ontologies.effortlessapi.com) lets a visitor change a small world on its own page and hands over exactly what they made. What an address
// can say, and all of it:
//   <Individual>.<property>=<value>    ALL that is stated of that individual in that property: one value, a link's far end, or (the name said again) several.
//                                      `Nora.isParentOf=` with nothing after it states none. A value worked out by a formula cannot be stated.
//   new=<Id>:<label>                   somebody or something the world does not have yet; its facts, its class (`<Id>.isA=Turn`) among them, are said as above
//   world.<Setting>=<value>            a setting of the world file (its clock)
//   called=<name>                      what the new world is called (the file's own name when it says none)
// Anything else is refused by name: a visitor's change is never dropped without a word. Pure: a world file in, a world file out; the one that came in is not touched.
const ID = /^[A-Za-z][A-Za-z0-9]*$/;
const MOST = 200;                        // more than any page hands over, far less than would hold a request up

export function askedWorld(file, asked) {
  const out = structuredClone(file), said = new Map();
  const pairs = [...new URLSearchParams(asked)];
  if (pairs.length > MOST) throw new Error(`The address says ${pairs.length} things of the world; it can say ${MOST}`);
  const property = (id) => out.properties?.find((p) => p.id === id);
  const typed = (id, text) => {
    const p = property(id);
    if (p?.kind !== 'value') return text;
    if (p.datatype === 'integer' || p.datatype === 'number') {
      const n = Number(text);
      if (!Number.isFinite(n) || (p.datatype === 'integer' && !Number.isInteger(n))) throw new Error(`${id} is ${p.datatype === 'integer' ? 'a whole number' : 'a number'}, and the address says ${JSON.stringify(text)}`);
      return n;
    }
    if (p.datatype === 'boolean') { if (text !== 'true' && text !== 'false') throw new Error(`${id} is true or false, and the address says ${JSON.stringify(text)}`); return text === 'true'; }
    return text;
  };
  for (const [key, value] of pairs) {
    if (key !== 'new') continue;
    const at = value.indexOf(':'), id = at < 0 ? value : value.slice(0, at), label = (at < 0 ? '' : value.slice(at + 1).trim()) || id;
    if (!ID.test(id)) throw new Error(`${JSON.stringify(id)} is not an id: letters and digits, starting with a letter`);
    if (out.individuals.some((i) => i.id === id)) throw new Error(`The world already has ${id}`);
    out.individuals.push({ id, label, name: label });
  }
  for (const [key, value] of pairs) {
    if (key === 'new') continue;
    if (key === 'called') { if (value.trim()) out.name = value.trim(); continue; }
    const [subject, of, ...more] = key.split('.');
    if (!of || more.length) throw new Error(`${JSON.stringify(key)} is nothing an address can say of a world: write <individual>.<property>=<value>`);
    if (subject === 'world') {
      if (!(of in (out.settings ?? {}))) throw new Error(`${file.name} has no setting ${of}`);
      out.settings[of] = typeof out.settings[of] === 'boolean' ? value === 'true' : typeof out.settings[of] === 'number' ? Number(value) : value;
      continue;
    }
    if (!out.individuals.some((i) => i.id === subject)) throw new Error(`${file.name} has nobody and nothing called ${subject}`);
    if (property(of)?.formula) throw new Error(`${of} is worked out by the world, so nobody can state it`);
    if (of !== 'isA' && !property(of) && !out.facts.some((f) => f[1] === of)) throw new Error(`${file.name} has no kind of fact ${of}`);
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
