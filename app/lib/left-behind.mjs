// Somebody a world was made without (lib/asked-world.mjs, `only`): their picture waits among the spare portraits, and says whose it is and of which built-in
// world (Portraits.Page `world:<world>/<Id>`; a picture that is only a picture says `world:<world>`). When one of them joins, they come as who they are there
// (owner, 2026-12-29: "it should just be a seamless interaction - where a ferris wheel could be added to the world, as could theo"): with what that world states
// of them, as far as this world has the other end of it. Pure: a world file and who is here in, what comes with them out. It names no class and no kind of fact.
const LEFT = /^world:([a-z0-9-]+)\/([A-Za-z][A-Za-z0-9]*)$/;
export const leftPage = (worldId, id) => `world:${worldId}/${id}`;
export const leftBehind = (page) => { const m = LEFT.exec(String(page ?? '')); return m ? { world: m[1], id: m[2] } : null; };

// file: the built-in world. id: who joins. isHere(id): whether somebody of that world is in this one (whoever joins is).
// facts: [subject, property, object] of the file that name them and nobody who is not here. parts: who comes with them, a ride's height sign: somebody
// only they name, who names nobody.
export function comesWith(file, id, isHere) {
  const everybody = new Set(file.individuals.map((i) => i.id));
  const links = file.facts.filter(([s, , o]) => everybody.has(s) && everybody.has(o));
  const here = (x) => x === id || isHere(x);
  return { label: file.individuals.find((i) => i.id === id)?.label ?? null,
    facts: file.facts.filter(([s, , o]) => (s === id && (!everybody.has(o) || here(o))) || (o === id && here(s))),
    parts: [...new Set(links.filter(([s]) => s === id).map(([, , o]) => o))].filter((o) => !here(o) && !links.some(([s, , x]) => s === o || (x === o && s !== id))) };
}
