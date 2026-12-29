# /architecture report

Turns an assessment record into what the people who decide read: a full report, and from AT3 a short slide readout for the meeting where the outcome is confirmed. At AT1 and AT2 it writes a one-page summary instead. The record stays the source of truth, and the report never departs from it.

It never changes the record, the triage or the design.

Use it after `/architecture assess`, or again when the audience changes. It is separate from the assess flow so that someone other than the assessor can report on a record.

## Before you start

It needs no bindings. `catalogueUrl` and `criteriaUrl` in `[suite.architecture]`, when declared or given, turn identifiers into links. It reads the assessment record, the triage record it cites, the design specification for the plain names of things, and the lenses at the versions the record names.

## Run it

In your agent, ask to write up an assessment, or type `/architecture report` and name the record.

## What it writes

| File | When | Holds |
|---|---|---|
| `AS-NNN-<slug>.summary.md` | AT1 and AT2 | The outcome, the blockers and the majors, each with what to do, and who confirms |
| `AS-NNN-<slug>.report.md` | From AT3 | The summary, the triage, how the review was done, the results by lens, the findings, risk themes and hand-overs, conditions, limits, and a reference table that maps each finding to its criterion |
| `AS-NNN-<slug>.readout.md` | From AT3 | The same conclusions as a short slide deck, slides separated by a line holding only `---` |

## How it writes

For people who do not know the method: everyday words, things named by what they are rather than by ids, each finding as what is wrong, why it matters, what to do and who does it. Ids and specification paths go in the closing reference table, or in a readout's speaker notes. Anything that changed after the assessment is reported as a later update, never folded into the results.

## Rules

- It never says more than the record and never softens it.
- The readout never says more than the report.

The flow's definition, which the agent follows, is [references/flows/report.md](../../../skills/architecture/references/flows/report.md).
