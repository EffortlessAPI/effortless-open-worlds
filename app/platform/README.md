# The Python the app and the build run

Everything the app and the build run through Python is here (each runner finds its neighbours from its own
place), with `"needs": ["python3"]` in `effortless-app.json`. The app, the build steps in `tools/` and the tests
use this folder and nothing outside the repository (`testing/app/standalone.test.mjs`):

- the concept form: `orchestration/ontology_form.py`, and the rulebook's file layout `scripts/rulebook_layout.py`;
- the ontology as OWL, in and out, and HermiT's reading of it: `orchestration/ontology_owl.py` and
  `orchestration/owl_reasoner.py` (the import and the reasoner's answer are read with rdflib; HermiT itself
  runs through ROBOT: in Docker where there is Docker, and on a published site, which has none, as a Java process
  on a private JRE and the pinned `robot.jar` that `take-test.py` fetches once into the temporary folder);
- the OWL engine and Compare: `orchestration/live_substrates.py`, `orchestration/shared.py`,
  `scripts/erb_project.py` and `execution-substrates/owl/take-test.py`;
- `orchestration/compare_values.py`: the value comparison of `orchestration/test-orchestrator.py` (lines
  from `_NULL_STRINGS` to the end of `compare_values`, unchanged), which cannot come whole because the harness needs Postgres at import.

They began as copies of the Effortless platform's scripts (effortless-rulebooks) and are this repository's own
now: change them here. `orchestration/rulebook-to-ontology/runtime/` is the catalog tool `rulebook-to-ontology`'s
own Python, as the tool hands it back with `-p runtime=true`: change the tool, never that folder. OWL also needs
the Python packages rdflib and pyoxigraph: where Python lacks them, the app installs them once into a temporary
folder (`ensurePythonPackages`).
