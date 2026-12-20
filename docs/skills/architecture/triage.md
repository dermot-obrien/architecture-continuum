# /architecture triage

Decides what kind of assessment a subject gets and how much: it answers a short set of questions about the subject, gives each risk driver a tier, takes the highest (AT1 Light to AT4 Critical) and writes the plan that tier requires. The method is the [Assessment Triage Standard](../../../standards/assessment/standard-assessment-triage.md).

It never assesses and never edits the subject. It writes one triage record and reports.

Use it before any assessment, on a component new to the landscape, a platform, an architecture design, a solution, an AI solution, an agent, a change, or an entry to production.

## Before you start

It needs no bindings. `catalogueUrl` and `criteriaUrl` in `[suite.architecture]`, when declared, turn catalogue and criterion identifiers in its report into links. It reads the subject's design specification when there is one, otherwise what you say about the subject. The architect responsible for each building block's target architecture is asked for its target-state position.

## Run it

In your agent, ask what assessment a design needs, or type `/architecture triage` and name the specification.

## What it does

1. Names the subject and its type, and notes whether its specification is confirmed by its author.
2. Answers each triage question with its source: a path in the specification or your own words. An answer it cannot source is a question for you.
3. Records the target-state position of every solution building block, technology and deployment node, as the responsible architect attests it.
4. Derives the drivers from the specification where it can, tiers each one and takes the highest. A derived driver higher than a declared one wins.
5. Checks the prerequisites, such as an onboarding assessment for a component new to the landscape, and records each missing one as a condition.
6. Writes the plan for the tier and records `TR-NNN-<slug>.triage.yaml` beside the specification, valid against `triage.schema.json`.

## Rules

- The derived tier wins over the declared one, and the highest driver wins over the rest. A tier can be raised with a reason, never lowered.
- A prohibited practice stops triage.
- Triage does not judge whether the design is good. That is the assessment's job.

The flow's definition, which the agent follows, is [references/flows/triage.md](../../../skills/architecture/references/flows/triage.md).
