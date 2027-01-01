#!/usr/bin/env python3
"""Writes this ontology's namespace document: what answers at the IRI every term of it starts with.

The ontology's own terms are written in `__meta__` model_namespace,
https://effortlessapi.github.io/effortless-open-worlds/ns/towns# . This repository's docs/ns/ holds what answers at that
address, one folder per world type (docs/ns/towns/ holds the two files below):

    towns.ttl   the ontology as OWL 2 in Turtle: the platform's export of the rulebook (orchestration/ontology_owl.py),
                    byte for byte the file the build writes into ontology/
    index.html      the same terms for a person: each class, property and individual under its own anchor, so that
                    .../ns/towns#isAncestorOf lands on "is ancestor of"

Run it after a build that changed a thing, a property, an axiom, a link to another vocabulary or a stated fact:

    python3 tools/publish-namespace.py            write the files (this ontology's and each other world type's namespace)
    python3 tools/publish-namespace.py --check    say whether they are current; exit 1 when they are not

The page is live once the commit that holds it is pushed. testing/app/owl.test.mjs fails when towns.ttl is not
the export of the committed rulebook.
"""
import html
import sys
from pathlib import Path

PROJECT = Path(__file__).resolve().parent.parent
import platform_path  # noqa: F401  (this repository's own Python, app/platform/)
import ontology_form as of  # noqa: E402
import ontology_owl  # noqa: E402

RULEBOOK = PROJECT / "effortless-rulebook" / "effortless-rulebook.json"


def page(onto, turtle_name: str) -> str:
    e = html.escape
    meta = onto.meta
    own = lambda iri: iri.startswith(onto.namespace)
    local = lambda iri: iri[len(onto.namespace):]
    curie = {}
    for prefix, namespace in sorted(onto.prefixes, key=lambda p: -len(p[1])):
        curie.setdefault(namespace, prefix)

    def short(iri: str) -> str:
        for namespace, prefix in curie.items():
            if iri.startswith(namespace):
                return f"{prefix}:{iri[len(namespace):]}"
        return iri

    def term(iri: str) -> str:
        return f'<a href="#{e(local(iri))}">{e(short(iri))}</a>' if own(iri) else f'<a href="{e(iri)}">{e(short(iri))}</a>'

    def links(pairs) -> str:
        return "".join(f"<li><code>{e(relation)}</code> {term(iri)}</li>" for relation, iri in pairs)

    def entry(iri: str, label: str, kind: str, lines: str) -> str:
        anchor = f' id="{e(local(iri))}"' if own(iri) else ""
        return (f"<section{anchor}><h3>{e(label)} <code>{e(short(iri))}</code></h3>"
                f"<p class=\"iri\">{e(kind)} · <code>{e(iri)}</code></p>" + (f"<ul>{lines}</ul>" if lines else "") + "</section>")

    axioms = {}
    for a in onto.axioms:
        axioms.setdefault(a["Property"], []).append(a)
    classes, properties, individuals = [], [], []
    for t in onto.things:
        iri = onto.thing_iri[t["ThingId"]]
        if t["Kind"] == "class":
            classes.append(entry(iri, t["Label"], "Class", links(onto.thing_links.get(t["ThingId"], []))))
        else:
            page_link = onto.portrait_page.get(t.get("Portrait"))
            lines = f'<li>See also <a href="{e(page_link)}">{e(page_link)}</a></li>' if page_link else ""
            individuals.append(entry(iri, t["Label"], "Individual", lines))
    for p in onto.properties:
        pid = p["PropertyId"]
        if pid == onto.type_pid:
            continue
        iri = onto.property_iri[pid]
        kind = "Object property" if p["PropertyKind"] == "object" else "Datatype property"
        lines = []
        if p.get("IsSymmetric"):
            lines.append("<li>Symmetric (<code>owl:SymmetricProperty</code>)</li>")
        if p.get("IsTransitive"):
            lines.append("<li>Transitive (<code>owl:TransitiveProperty</code>)</li>")
        if not of._blank(p.get("DomainClass")):
            lines.append(f"<li><code>rdfs:domain</code> {term(onto.thing_iri[p['DomainClass']])}</li>")
        if not of._blank(p.get("RangeClass")):
            lines.append(f"<li><code>rdfs:range</code> {term(onto.thing_iri[p['RangeClass']])}</li>")
        if p["PropertyKind"] == "datatype":
            lines.append(f"<li><code>rdfs:range</code> <code>{e(str(p.get('Datatype')))}</code></li>")
        for a in axioms.get(pid, []):
            first = term(onto.property_iri[a["First"]])
            if a["Kind"] == "inverse":
                lines.append(f"<li><code>owl:inverseOf</code> {first}</li>")
            elif a["Kind"] == "subproperty":
                lines.append(f"<li><code>rdfs:subPropertyOf</code> {first}</li>")
            elif a["Kind"] == "chain":
                # (a chain may begin from a class, go through one, and be of one link: the class's own property of being itself, owl:hasSelf, is its link there)
                self = lambda c: f"<code>{e(c)}</code> itself"  # noqa: E731
                parts = ([self(a['From'])] if a.get('From') else []) + [first] + ([self(a['Through'])] if a.get('Through') else []) \
                    + ([term(onto.property_iri[a['Second']])] if a.get('Second') else [])
                lines.append(f"<li><code>owl:propertyChainAxiom</code> ( {' '.join(parts)} )</li>")
            elif a["Kind"] == "disjoint":
                lines.append(f"<li><code>owl:propertyDisjointWith</code> {first}</li>")
        lines.append(links(onto.property_links.get(pid, [])))
        properties.append(entry(iri, p["Label"], kind, "".join(lines)))

    title = meta.get("title") or "world ontology"
    source = meta.get("source_article")
    author = meta.get("source_author")
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}: the ontology</title>
<link rel="alternate" type="text/turtle" href="{e(turtle_name)}">
<style>
  body {{ font: 16px/1.5 system-ui, sans-serif; max-width: 56rem; margin: 2rem auto; padding: 0 1rem; color: #1b2733; background: #fbfcfd; }}
  h1 {{ font-size: 1.6rem; line-height: 1.2; }} h2 {{ margin-top: 2.2rem; border-bottom: 1px solid #d5dde5; padding-bottom: .2rem; }}
  h3 {{ margin: 1.4rem 0 .1rem; font-size: 1.05rem; }} h3 code {{ font-weight: 400; color: #51606f; }}
  code {{ font: 0.9em ui-monospace, SFMono-Regular, Menlo, monospace; overflow-wrap: anywhere; }}
  .iri {{ margin: 0; color: #51606f; font-size: .9rem; }} ul {{ margin: .3rem 0 0; }} section:target {{ background: #fff6d6; outline: 6px solid #fff6d6; }}
  @media (prefers-color-scheme: dark) {{ body {{ color: #e8eef4; background: #0f1823; }} h2 {{ border-color: #34465a; }} h3 code, .iri {{ color: #9fb0c2; }}
    a {{ color: #7bbcf2; }} section:target {{ background: #33300f; outline-color: #33300f; }} }}
</style>
</head>
<body>
<h1>{e(title)}: the ontology</h1>
<p>This is the namespace document of <code>{e(onto.namespace)}</code>. The ontology is held as rows of one rulebook and written
as OWL 2 by a tool; the whole of it, with the facts stated about each individual, is <a href="{e(turtle_name)}">{e(turtle_name)}</a>
(Turtle), ready for Protégé or a reasoner.</p>
<p>{f'It began as a rebuild of the explainer that goes with <a href="{e(source)}">this article</a>' + (f' by {e(author)}' if author else '') + ', and is not the author’s own file. ' if source else ''}Every
term is in this namespace (<code>{e(onto.prefix)}:</code>) and linked, where one fits, to schema.org, FOAF or RELATIONSHIP. The project, its rulebook and its tests are at
<a href="https://github.com/EffortlessAPI/effortless-open-worlds">github.com/EffortlessAPI/effortless-open-worlds</a>.</p>
<h2>Classes</h2>
{''.join(classes)}
<h2>Properties</h2>
{''.join(properties)}
<h2>Individuals</h2>
{''.join(individuals)}
</body>
</html>
"""


# A world of another type (Administration, Process, Garages, Pizza, Railways) is a world file laid over this build; its terms are in the namespace of its type
# (__meta__ type-namespaces): each type's page is published from its built-in world. Its Turtle is what the running app exports for it, on the TypeScript engine (the one place that
# knows which facts hold in a world past the step-by-step size), made here the way testing/app/namespaces.test.mjs makes it. Its page is drawn from the
# same rows the Turtle is written from: the world's, less the platform's kinds it does not hold (app/lib/world-kinds.mjs withoutHidden; until 2026-12-27
# the pizza page listed the Town's School, isSpouseOf and the rest under pizza:, as the export did).
WORLDS = {"Administration": "worlds/administration.world.json", "Process": "worlds/brake-job.world.json", "Garages": "worlds/anns-brakes.world.json", "Pizza": "worlds/roccos-rope-crust.world.json",
          "Railways": "worlds/railroad-open-world.world.json", "World": "worlds/from-scratch.world.json"}
EXPORT = """
import fs from 'node:fs';
import { startApp } from './testing/her-app/lib.mjs';
import { worldRows } from './app/lib/worldfile.mjs';
import { layWorld } from './app/lib/layworld.mjs';
import { Workspace } from './app/lib/workspace.mjs';
import { hiddenFromOwl, withoutHidden } from './app/lib/world-kinds.mjs';
const [file, hub, port, out, held] = process.argv.slice(1);
const rows = worldRows(fs.readFileSync(file, 'utf8'), hub);
layWorld({ hubPath: hub, world: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
fs.writeFileSync(held, JSON.stringify(withoutHidden(JSON.parse(fs.readFileSync(hub, 'utf8')), hiddenFromOwl(new Workspace(hub))).doc));
const app = await startApp({ port: Number(port), engine: 'typescript', env: { RULEBOOK_PATH: hub } });
try {
  const r = await fetch(`http://127.0.0.1:${port}/api/owl/ontology.ttl`);
  if (!r.ok) throw new Error(`GET /api/owl/ontology.ttl: ${(await r.json()).error}`);
  fs.writeFileSync(out, await r.text());
} finally { app.stop(); }
"""


def world(kind: str):
    """(the rulebook of the world laid over this build, less the platform's kinds it does not hold; its Turtle)"""
    import shutil
    import subprocess
    import tempfile
    folder = Path(tempfile.mkdtemp(prefix="worlds-world-"))
    try:
        hub, ttl, held = folder / RULEBOOK.name, folder / "world.ttl", folder / "held.json"
        shutil.copyfile(RULEBOOK, hub)
        subprocess.run(["node", "--input-type=module", "-e", EXPORT, "--", str(PROJECT / WORLDS[kind]), str(hub), "43975", str(ttl), str(held)],
                       cwd=PROJECT, check=True)
        doc = of.read_rulebook(held)
        # The page draws classes, properties and individuals and no fact, so the laid file needs no engine's IsInEffect for it
        # (the Turtle above is the engine's own); the facts a world states are the ones in effect as far as the page goes.
        for statement in doc["Statements"]["data"]:
            statement.setdefault("IsInEffect", statement.get("IsStated") is True)
        return doc, ttl.read_text(encoding="utf-8")
    finally:
        shutil.rmtree(folder, ignore_errors=True)


def main(argv) -> int:
    served = "https://effortlessapi.github.io/effortless-open-worlds/"
    made = [(of.read_rulebook(RULEBOOK), None)] + [world(kind) for kind in WORLDS]
    wanted = {}
    for rulebook, turtle in made:
        onto = ontology_owl._Ontology(rulebook, RULEBOOK.name)
        name = f"{onto.prefix or 'ontology'}.ttl"
        if not onto.namespace.startswith(served):
            raise SystemExit(f"model_namespace is {onto.namespace}, which is not under {served}")
        folder = PROJECT / "docs" / onto.namespace[len(served):].rstrip("#/")
        wanted[folder / name] = ontology_owl.to_owl(rulebook) if turtle is None else turtle
        wanted[folder / "index.html"] = page(onto, name)
    stale = [path for path, text in wanted.items() if not path.is_file() or path.read_text(encoding="utf-8") != text]
    if "--check" in argv:
        for path in stale:
            print(f"not current: {path.relative_to(PROJECT)} (python3 tools/publish-namespace.py)")
        return 1 if stale else 0
    for path in stale:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(wanted[path], encoding="utf-8")
        print(f"written: {path.relative_to(PROJECT)}")
    if not stale:
        print("current: " + ", ".join(sorted({str(p.parent.relative_to(PROJECT)) + "/" for p in wanted})))
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main(sys.argv[1:]))
    except of.OntologyFormError as error:
        raise SystemExit(str(error))
