# /architecture specify

Turns a design document into a design specification: the same design written as data, valid against `design.schema.json`, so that a person, a tool or an agent can triage it and assess it criterion by criterion. The document stays the design people read, and `design.source` in the specification links back to it. The method is section 2 of the [Architecture Assessment Standard](../../../standard/assessment/standard-architecture-assessment.md).

It never changes the document and never judges the design. It writes one specification and a list of what the document does not say.

Use it before triage and assessment, when a design exists only as prose, diagrams or a solution design written from the pattern skill's template. [Preparing a design for assessment](../../how-to/design-author-guide.md) is the guide for the design's author.

## Before you start

It needs no bindings. It reads `design.schema.json` and the shipped examples for the shape a finished specification takes. From you it needs the design document (Markdown, Word, PDF, a wiki page, diagrams) and the catalogue identifiers of what the design realises and runs on, where the document does not give them.

## Run it

In your agent, ask to turn a design into a specification, or type `/architecture specify` and name the document.

## What it does

1. Reads the document whole, with its diagrams, and notes whether it is an architecture pattern, a reference architecture or a solution design. A solution design written from the pattern skill's template is translated table by table.
2. Writes the header, places the design on the continuum by catalogue identifier, and writes the drivers: goals, non-goals, stakeholders, constraints, assumptions and obligations.
3. Writes the structure (trust zones, data sets, every box as an element typed by its continuum kind), every interaction as a connector, and what the design promises: scenarios, fitness functions and, for a model-backed element, its evals.
4. Writes the decisions, considerations, risks, operations and the evidence the document cites.
5. Validates the specification against the schema and writes `<ID>-<slug>.design.yaml` beside the document, with a list of gaps as questions for the author.

## Rules

- It never invents a fact. A field the document does not answer is left out and listed as a gap.
- It never records a target-state position. The responsible architect attests that at triage.
- It keeps the document's own words in prose fields and cites where each element, connector and scenario comes from.
- When the document changes, specify again from the new version.

The flow's definition, which the agent follows, is [references/flows/specify.md](../../../skills/architecture/references/flows/specify.md).
