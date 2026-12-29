# /architecture assess

Assesses one version of one design specification against the lenses in force, at the depth its triage set, and writes an assessment record with findings, dispositions and a proposed outcome. The method is the [Architecture Assessment Standard](../../../standard/assessment/standard-architecture-assessment.md).

It never edits the design, its evidence or its triage. It proposes the outcome; a person confirms it.

Use it once a design has a specification and a triage record, at a design review or at entry to production.

## Before you start

It needs no bindings. With `assessment` bound in `[suite.architecture]`, the criteria are the organisation's own set in that folder, which may extend or replace the shipped lenses; see [An organisation's own assessment criteria](../../how-to/organisation-criteria.md). `bin/assess.mjs criteria` names the set in force and validates it. It needs Node.js 18 or later for the check.

## Run it

In your agent, ask to assess a design, or type `/architecture assess` and name the specification. The check depth runs from a shell:

```bash
node <skills>/architecture/bin/assess.mjs check SD-001-example.design.yaml --triage TR-001-example.triage.yaml
node <skills>/architecture/bin/assess.mjs changed SD-001-v1.design.yaml SD-001-v2.design.yaml
```

`check` validates the specification and applies every criterion a tool decides. `changed` lists the criteria a change must re-check.

## What it does

1. Reads the triage plan, and stops if the tier derived from the specification is higher than the record's.
2. Fixes the subject by its id, version and digest, and records the assessors and what is out of scope.
3. Selects the lenses: those that always apply, those a profile brings in and those the trigger brings in.
4. Runs the check, then answers the reviewer criteria the tier asks a person for, each result citing the specification or evidence it rests on.
5. Gives every incomplete or missing result a type, a severity, a recommendation and a disposition, and groups related risks into themes.
6. Proposes the outcome by the standard's rules and writes `AS-NNN-<slug>.assessment.yaml` beside the design, valid against `assessment.schema.json`.

## Rules

- Every finding cites what it rests on. A finding with no citation is left out.
- A tool criterion's rule is applied as written.
- An agent may assess. It does not approve, and it does not accept risk.

[`/architecture report`](report.md) turns the record into what people read. The flow's definition, which the agent follows, is [references/flows/assess.md](../../../skills/architecture/references/flows/assess.md).
