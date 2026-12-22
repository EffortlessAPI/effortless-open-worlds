# Plan

What is open, and only that. What was done and why is in `notes/` and in the git history; how things are is `CLAUDE.md`.
A line leaves this file when it is committed, pushed and green in `testing/test-record.json`.

## Needs the owner's yes (production)

- **Publish the copy's image with the site.** Since 2026-12-22 the site and a copy speak `X-World-Token`, `WORLD_*` settings and
  `RUN_AS=world`, and pages have no `/v2/`. An image built before does not work with the new site: `world-copy/publish-image.sh <tag>`,
  then the tag in `effortless-app.json`, in the same release.
- **The first publish that carries `migrations/0005-towns-are-worlds`.** It carries a stage's `towns` and each version's `town` into
  the renamed table and column. Written without seeing how a stage treats a renamed table: read the stage's schema first.
- **Names that still say something older**, each outside the repository: the Loops branch `effortless-loops-talismans-towns`, the
  Control Plane GVC, the copy's image name and its service account, the sign-in tenant, the stage's Secret `TOWN_COPY_CPLN_TOKEN`
  (Production does not have that Secret yet).
- **The parent repository** (`effortless-rulebooks`) records a commit of this one from before 2026-12-22 and has tests that read this
  folder: move its pointer and run them.

## Open, no yes needed

- **A film of Four Generations** (54 individuals): ancestor and grandparent brought in on camera, 477 conclusions from 123 facts.
- **The rulebook editors for an admin's world in the site itself** do not run: the front answers `/editor/...` before it knows who asks.
- **Sign-in on a stage**: the Sign in button's link (`login_url`) once the site has its address, and a check against open sign-up.
- **The chat's key inside a copy**, as a Secret.
- **`front.test.mjs` is flaky under load** (about one run in five, at different steps): give its browser test settled waits.
- **The Workflow's "ready"** is worked out in the page; it can be a rule.

## Asked of the owner, not answered

- For a small world, what should "the default on Postgres" mean beyond what is there: today every picture reads the tables' answer on
  the engine picked, and the row-by-row form is what the Ontology view and the stored rulebook's explainer open.
- The page this began as (the first explainer page) is deleted. Say so if it should come back as a view.

## Not decided

- Billing: nobody has asked for it, nothing is built for it.
