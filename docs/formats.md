# Formats and round trips

[Back to the front page](../README.md)

Round-tripping between formats is hard, because formats can say different things: OWL can say what a spreadsheet
cannot, and the reverse. So this page says, for each format, which tool does the work, what comes back unchanged,
what is only carried, and what is refused.

## The one stored form

What is saved is **one rulebook's rows**: `effortless-rulebook/effortless-rulebook.json`, the ontology form.
Everything else is computed from those rows:

- every version, and its hash;
- Undo;
- every file below;
- every engine's answer.

No format below is a second copy that is kept in step. Each one is written from the rows when it is asked for, and
read back into them.

## Each format both ways

| Format | Out | Back in | Unchanged | Only carried | Refused |
|---|---|---|---|---|---|
| **World file** (`.world.json`) | `worldFile` in `app/lib/worldfile.mjs` | `worldRows`, the same module, and the only reader | Everybody, every fact in the order it was said, which rules are on, the settings, the portraits, the world's views | A class or kind of fact the platform does not model: kept as rows, shown switched off, exported again | A stated value for a derived property; a fact whose subject or class is not there |
| **OWL 2 (Turtle) and SHACL** | `ontology_owl.to_owl`, the catalog's `rulebook-to-ontology` | `ontology_owl.from_owl`, laid over the rows as unsaved changes to review | Classes, properties and their axioms, individuals, the facts in effect, defined classes (`owl:equivalentClass`), links to outside vocabularies. A file this project wrote comes back as no change. | A derived value's formula, as `erb:valueFormula` (a reasoner computes no value) | The whole file, line by line, when it holds what the model cannot: a general class expression, a restriction, `owl:sameAs`, a chain of three links |
| **LinkML** (schema and data) | The catalog's `rulebook-to-linkml` | `linkml-to-rulebook`: the data is laid in place of the rows | Tables as classes, fields as attributes, links as ranges, the rows as LinkML data that LinkML's own validator accepts. The tool will not write a schema that does not give its rulebook back byte for byte. | Every lookup, aggregation and formula, as `erb:formula`. LinkML has no word for them, and a partial translation would be an engine nothing grades. | See [Editing the model](editing.md) |
| **Excel** | The catalog's `rulebook-to-xlsx`, from the world's tables: a sheet per table, every rule a live formula | `xlsx-to-rulebook`, then read as the ontology the tables state | A workbook unedited comes back as no change; one cell edited comes back as that one change; a rule's switch, a property's place in the ontology and a setting come back as the stored rulebook's | Nothing the stored rows hold is lost | See [Editing the model](editing.md) |
| **The concept form** (a table per class and per property) | `orchestration/ontology_form.py` | `inject` over the stored rows | Individuals, classes, properties and their columns, the Schema rows | | A calculated column, a table that is neither a class nor a property, a fact about a thing that is not there |

Each of these is held by a test that sends the file out and straight back:

- `testing/app/owl.test.mjs`, `linkml.test.mjs` and `world-files.test.mjs` hold one format each.
- `testing/tables/tables-form.test.mjs` holds the workbook.
- [`testing/app/lap.test.mjs`](../testing/app/lap.test.mjs) makes one change in every view, and after each change
  sends the OWL, the LinkML data and the workbook out and back with nothing changed.

## Where OWL and the rulebook part ways

- **Self links.** An OWL reasoner concludes that a symmetric and transitive property links a thing to itself. This
  rulebook never does, following the explainer it began from. Ask HermiT names each such link, states them on a copy
  of the rows and asks HermiT again, so a fact drawn from one is checked, never assumed. This is one of the known
  differences, all listed in [For ontologists](ontologists.md#where-it-differs-from-owl) with the tests that show them.
- **Closed-world classes.** A class defined by counting the facts in hand ("an empty building: nobody attends it")
  or by comparing two values ("too short to ride") is concluded by every engine. It is never written as OWL,
  because OWL cannot conclude absence and has no comparison across a link. A file read back keeps such a row as it
  was.
- **A number from a setting.** "A big school has at least N students" takes N from a setting of the world. In OWL
  it is written as the setting's value at that moment. Editing that number in the file changes the setting.

## Not formats

**Engines.** TypeScript, the Postgres views and the OWL and SHACL rules are all generated from the rulebook. They
compute the world; nothing is saved through them. Compare holds them to each other value by value.

**Views.** The Street, the Graph and the other pictures read and write the same rows.

**Docs.** Docs only reads.
