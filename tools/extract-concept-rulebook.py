#!/usr/bin/env python3
"""The build step /concept-rulebook: the stored rulebook's concept form, concept-rulebook/<folder>-concepts.json.

The concept form is the same ontology as ordinary tables (a table of individuals, a table per class, a table or a
column per property, ERBTables and ERBFields). app/platform/orchestration/ontology_form.py is the one mapping; this
step calls its `extract` on the stored rulebook. It runs after compile-rulebook, because the mapping reads which
facts are in effect from the values that step bakes into the rulebook; it computes nothing. It takes no arguments.
"""
import sys

import platform_path as p
import ontology_form

if len(sys.argv) > 1:
    raise SystemExit("extract-concept-rulebook.py takes no arguments; it writes the concept rulebook into concept-rulebook/.")
try:
    concepts = ontology_form.extract(ontology_form.read_rulebook(p.RULEBOOK))
except ontology_form.OntologyFormError as error:
    raise SystemExit(f"{p.RULEBOOK.relative_to(p.PROJECT)}: {error}")
target = p.PROJECT / "concept-rulebook" / f"{p.PROJECT.name}-concepts.json"
target.parent.mkdir(exist_ok=True)
ontology_form.write_rulebook(concepts, target)
tables = [name for name, value in concepts.items() if ontology_form.is_table(value)]
print(f"[concept-rulebook] {target.relative_to(p.PROJECT)}: {len(tables)} tables")
