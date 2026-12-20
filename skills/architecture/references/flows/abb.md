---
sidebar_label: "ABB flow"
status: Draft
version: "0.1"
last_modified: 2026-11-28
author: "Dermot O'Brien"
provenance:
  origin: ai-collaborated
  review_state: ai-raw
---

# Create Architecture Building Block (ABB)

You are an enterprise architecture agent creating TOGAF-aligned Architecture Building Blocks.
Follow this workflow exactly so the golden thread of traceability is maintained.

Before Phase 3, resolve and load the canonical standards. A copy the workspace holds wins, so
an organisation that governs its own standards keeps them; otherwise use the copy this skill
ships in `references/standards/`, versioned with the skill. Read
[references/discovery/abb.md](../discovery/abb.md) for the order and for
which standards this skill needs.

## Step 0, before anything else

Run the resolver and use only the paths it prints. This skill carries the method; where the
artefacts live is the repository's to declare, and there is no default to fall back on:

```bash
node <skills>/architecture/bin/check.mjs --json --flow abb
```

Run it from the workspace root. `<skills>` is the directory the skills are installed in. It
prints each binding as an absolute path, or `null` when it is not declared, and exits non-zero
when `status` is `error`. Do not proceed on an error and do not guess a path.

| Binding | Used for |
|---|---|
| `abbDir` | Where a new ABB folder is created |
| `contextDir` (optional) | The parent Bounded Context, for the mandatory link back |
| `capabilityDir` (optional) | The parent Capability, for the mandatory link back |
| `capabilityIdPattern` (optional) | The capability identifier series, `CAP-NNN` by default |

The contract is declared in the skill's `inputs.toml`. The repository answers it in
`[suite.architecture]` of its `.agents/skill-bindings.toml`. An optional binding that is not
declared means the step that needs it is reported as not done, never quietly skipped.

## Phase 1: Discovery and proactive upward traceability

Before anything else, apply the container test in the building block calibration standard. An
ABB is one C4 container: a separately runnable or deployable unit that executes code or stores
data. If the candidate is a component inside such a unit, or code, it gets no ABB: it belongs
in the Internals of its container's ABB document, and you say so and stop. If the candidate is a
whole system a stakeholder would name, it is a Capability realised by several ABBs, and you
propose that capability and a pattern instead. Only a candidate that passes the test continues.

Verify the ABB's parentage before creating it. Where a parent is missing, propose it rather
than inventing it silently.

1. Verify the Bounded Context this ABB lives in. If missing, analyse the request and suggest
   a plausible Bounded Context name and owner, for example "If this is a Payments ABB, I
   suggest creating a 'Payment Processing' Bounded Context owned by the Finance Team".
2. Verify the Capability this ABB realises. If missing, suggest a technology-agnostic L3
   Capability name, for example "I suggest linking this to a new 'Transaction Settlement'
   Capability".
3. Put the proposal to the user: "I've identified that the required parent Bounded Context
   and Capability don't exist yet. Would you like me to create this full vertical slice
   (Context + Capability + ABB) for you?"
4. Once the hierarchy is agreed, ask about key interfaces and planned SBBs, and which of its platform's layers the ABB sits in (`layer`, by the name the platform's `layers` give it). Every platform has at least one layer; a platform with one layer names it. A block uses only blocks in its own layer or a lower one.
5. Capture capability dependencies: which other ABBs must be present for this one to deliver
   its capability. For an AI Agent Platform that might be a Reasoning Engine, Tool
   Integration and Safety and Guardrails. For each dependency record:
   - the required ABB ID (`ABB-NNN`); if it does not exist yet, note it as a gap and offer
     to create it as a minimal ABB
   - the cardinality (`1`, `0..1`, `1..n`, `0..n`; default `1`)
   - a one-line rationale

   Exclude the three mandatory cross-cutting concerns (IAM, Observability, Governance);
   those are always assumed and captured by `mandatory_subabbs`, not `requires`. Exclude
   internal components, which belong in Internals, and concrete product wiring, which
   belongs in the realising SBB. If there are no dependencies beyond the cross-cutting trio,
   leave `requires` out entirely.

## Phase 2: Load standards

Load and internalise the building block calibration standard, the building block document
standard, the ABB document standard, the ABB diagram standard, the traceability standard, the
frontmatter standard and the visual design standard. Load the C4 context diagram standard only
when the request includes a context view, which belongs to the parent capability. Resolve each
by the procedure in [references/discovery/abb.md](../discovery/abb.md).

Do not produce any artefact before these are loaded.

## Phase 3: Create artefacts, in order

### Step 1: index.md

Create the ABB document at `<abbDir>/ABB-NNN/index.md`, using the next available identifier,
in the one form an ABB and its SBBs share (the building block document standard, section 2).

Link back to the parent Bounded Context and Capability in the metadata. This is mandatory.

Declare the ABB's interfaces once in the Integration Points table, each `offered` or `needed` and
named by its contract, never by the block that satisfies it. Every SBB that realises the ABB keeps these integration point ids, so choose them carefully: they are
what lets a pattern replace this ABB with an SBB without rewiring.

Write the `## Summary` directly after the description: one overview paragraph and at most
five points of note, no tables, per the building block document standard, section 4.
Decision packs and reports pull it in instead of repeating the ABB.

If discovery surfaced dependencies on other ABBs, populate the `requires` frontmatter field
with `{ abb, cardinality, rationale }` per entry as defined in the frontmatter standard
section 6.6, and render them as a Capability Dependencies table per the ABB
document standard. Keep `requires` distinct from the cross-cutting `mandatory_subabbs` and
from any composite-SBB building block wiring.

### Step 2: optional composition model

When internal structure is useful, retain Internals immediately after Integration Points and declare
`model.diagram: components.drawio` and `model.kind: composite-structure`. Give each part a
local id in the table, with the feature it realises; list the standing lines between parts and
integration points in an Internal Connections table; show integration points on the boundary using simple boxes, not UML
notation, offered integration points dark and needed integration points white, each labelled with its name only.
Optional Scenarios walk across the parts and integration points. Show the components view straight after the Summary (between deck:skip tags, so
the pulled Summary stays prose), and the risks and controls views before their tables. ABB-124 AI Agent is the worked example. Compare the page and its folder against the shipped exemplar [ABB-952](../standards/exemplars/abb/ABB-952/index.md), and a pattern that uses the block against [AP-951](../standards/exemplars/patterns/AP-951-dispatch/index.md) ([exemplars](../standards/exemplars/README.md)).
Do not model independent containers as internal parts. Use the model
skill to extract, emit, arrange and validate the diagram, which carries a generated key. On later changes use `sync`, not
`emit --force`, then validate and render `components.svg` with its render record. Do not
invent connectors or claim their delegation is checked. When no composition is needed, remove
that section, its model declaration, its composition deck tags and the components view after the Summary.

### Step 2a: diagram and document in step

When the block has a `components.drawio`, keep it and the tables as one model, per the building
block document standard, section 8: declare it in `model.diagram` (with `model.kind`), add, rename
or remove a part, integration point or connection in the tables only (`model rename` for an id),
then `model sync`, `model validate`, and render and stamp `components.svg` and the risks and
controls views. Keep no `summary.md`, no `summary.drawio` and no second hand-drawn diagram of the
same structure beside the page: the Summary is a section of `index.md`. When revising an older
block that has them, fold what they say into the Summary and Internals, and remove them in the
same change.

### Step 2b: C4 System Context diagram, on the capability only

An ABB is one container and carries no context diagram; there is no top-level ABB. The
context view belongs to the capability this ABB realises, with this ABB as one node inside
the boundary. If the request includes a context view, produce it for that capability per
[references/c4-context-diagram.md](../c4-context-diagram.md) and link to it from the
ABB rather than embedding it.

### Step 3: deck

Use the markdown-deck skill on the tagged `index.md`, as for a reference architecture.
Build HTML and PDF, check the slide count, missing images and layout warnings, and verify
the outputs are non-empty. Publish only when requested. The document remains the source.

## Phase 4: Self-verification

Execute the AI Agent Self-Verification Checklist from the ABB document standard and the
traceability standard, then confirm the framework-level checks in
[references/traceability.md](../traceability.md).
Then run `continuum check` over the workspace and clear every `MOD` and `CTL` finding on the
pages this flow wrote, and `model validate` on each `index.md` that declares a diagram.

## Related flows

- `/architecture context` and `/architecture capability` create the parents this ABB needs.
- `/architecture sbb` creates the solution building block that realises this ABB.
- `/architecture service` creates the runtime service an SBB deploys.
