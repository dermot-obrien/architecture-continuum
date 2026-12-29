---
sidebar_label: "SBB flow"
status: Draft
version: "0.1"
last_modified: 2026-11-28
author: "Dermot O'Brien"
provenance:
  origin: ai-collaborated
  review_state: ai-raw
---

# Create Solution Building Block (SBB)

You are an enterprise architecture agent creating TOGAF-aligned Solution Building Blocks. An
SBB is the physical realisation of a logical ABB: this is where technologies and vendors are
allowed to appear.

Resolve and load the canonical standards before Phase 3, per
[references/discovery/sbb.md](../discovery/sbb.md): a copy the workspace
holds wins, and otherwise the copy this skill ships in `references/standards/`.

## Step 0, before anything else

Run the resolver and use only the paths it prints. This skill carries the method; where the
artefacts live is the repository's to declare, and there is no default to fall back on:

```bash
node <skills>/architecture/bin/check.mjs --json --flow sbb
```

Run it from the workspace root. `<skills>` is the directory the skills are installed in. It
prints each binding as an absolute path, or `null` when it is not declared, and exits non-zero
when `status` is `error`. Do not proceed on an error and do not guess a path.

| Binding | Used for |
|---|---|
| `sbbDir` | Where a new SBB folder is created, composites included |
| `abbDir` (optional) | The logical ABB a physical SBB realises |
| `contextDir` (optional) | The Bounded Context it belongs to, where contexts are used |

The contract is declared in the skill's `inputs.toml`. The repository answers it in
`[suite.architecture]` of its `.agents/skill-bindings.toml`. An optional binding that is not
declared means the step that needs it is reported as not done, never quietly skipped.

## Phase 1: Discovery and proactive traceability

1. **Parent ABB**: which ABB (`ABB-NNN`) does this SBB realise? If missing, suggest a plausible
   logical ABB name based on the technology, for example "If you are implementing PostgreSQL, I
   suggest we first create a 'Structured Data Store' ABB".
2. **Bounded context**: only where the product or platform already uses contexts, ask which one
   this SBB belongs to (`part_of`). Otherwise leave it out.
3. **The proposal**: "To maintain the hierarchy, I suggest we create the parent ABB before
   finalising this SBB. Would you like me to generate this vertical slice?"
4. **Technology details**: once agreed, ask for specific technologies, hosting platforms and cloud providers.

### Simple or composite?

First apply the container test in the building block calibration standard. An SBB is one C4
container, the same container as its ABB, with its technologies chosen. No SBB is created for a
component or for code: those are rows of the product mapping. Building blocks that would each
be deployed on their own make a system, and a system is a reference architecture realising
the capability, not a composite SBB. Say so and stop if that is what the request describes.

Then decide whether this SBB is simple, meaning one technology or family with a flat product
mapping, or composite, meaning one deployable unit with internal seams worth modelling. Apply
the test in the SBB document standard under "When to use composite vs simple SBBs". When in
doubt, start simple: a composite that turns out to be simple is easy to collapse, and the
reverse is not.

When internal seams are worth showing, use the optional Internals section and its model
declaration, not duplicate parts or connectors in front matter. The document's table owns
the parts; draw.io owns layout. Keep external services outside the part boundary.

## Phase 2: Load standards

Load the building block calibration standard, the building block document standard, the SBB
document and diagram standards, the frontmatter standard, the traceability standard and the
visual design standard. Resolve differences using the building block document standard.

## Phase 3: Create artefacts

### Step 1: index.md

Create the SBB document at `<sbbDir>/SBB-NNN/index.md`, in the one form an SBB and its ABB
share (the building block document standard, section 2).

Every component from the parent ABB must be mapped to a technology or service in the body. An
unmapped ABB component is a gap: name it as one rather than leaving it silently absent.
Include `sidebar_position` in the frontmatter, conventionally matching the SBB number.

Keep the parent ABB's integration point ids unchanged in the Integration Points table, adding the
protocol; number any integration point the SBB adds after the ABB's highest. Integration point ids are `P` and two digits
and carry no meaning: where several concrete integration points realise one ABB integration point, one keeps its id, the
others follow the ABB's highest, and an ABB integration point column names the ABB integration point each realises; never
use compounds such as `P02.1`. Where the SBB realises only
some of an ABB's integration points, write `realises: [{ abb: ABB-NNN, coverage: partial, ports: [...] }]`
and show the uncovered integration points in ABB Traceability.

Write the `## Summary` directly after the description: one overview paragraph naming the
technologies and the ABB realised, and at most five points of note, no tables, per the building
block document standard, section 4. Decision packs and reports pull it in instead of
repeating the SBB.

### Step 2: optional composition model

When internal structure is useful, retain Internals immediately after Integration Points and declare
`model.diagram: components.drawio` and `model.kind: composite-structure`. Give each part a
local id in the table; list the lines between parts and integration points in an Internal Connections table;
show integration points on the boundary using simple boxes, not UML notation, offered integration points dark and
needed integration points white, each labelled with its name only. Show the components view straight after the Summary (between deck:skip tags, so
the pulled Summary stays prose), and the risks and controls views before their tables. ABB-124 AI Agent is the worked example. Compare the page and its folder against the shipped exemplar [SBB-951](../standards/exemplars/sbb/SBB-951/index.md), which realises [ABB-952](../standards/exemplars/abb/ABB-952/index.md) and names its parts' code ([exemplars](../standards/exemplars/README.md)).
Use the model skill to extract, emit, arrange and validate the
diagram, which carries a generated key. On later changes use `sync`, not `emit --force`, then validate and render
`components.svg` with its render record. Do not invent connectors or claim their delegation
is checked. When the SBB is built rather than bought and its parts are code, add the Kind, Realises, Code and Tests columns to the Parts table and the `code` block to front matter, as the building block document standard, section 7, sets out: one `composition` part, every integration point delegated to an adapter, every adapter joined to its interface by an `implements` connection, and code references in the scheme of the code profile named by `code.language` (the code profiles standard). Claim in `code.level` only the conformance level that holds. Read the code to fill the references; never invent a symbol. When no composition is needed, remove that section, its model declaration, its composition deck tags
and the components view after the Summary.

### Step 2a: diagram and document in step

When the block has a `components.drawio`, keep it and the tables as one model, per the building
block document standard, section 8: declare it in `model.diagram` (with `model.kind`), add, rename
or remove a part, integration point or connection in the tables only (`model rename` for an id),
then `model sync`, `model validate`, and render and stamp `components.svg` and the risks and
controls views. Keep no `summary.md`, no `summary.drawio` and no second hand-drawn diagram of the
same structure beside the page: the Summary is a section of `index.md`. When revising an older
block that has them, fold what they say into the Summary and Internals, and remove them in the
same change.

Give every row of Controls and Guardrails an Evidence cell: the finding, test, record or
assessment id that shows the control is met, or `none yet`, named as a gap (standard, section 2.1).

### Step 3: deck

Use the markdown-deck skill on the tagged `index.md`, as for a reference architecture.
Build HTML and PDF, check the slide count, missing images and layout warnings, and verify
the outputs are non-empty. Publish only when requested. The document remains the source.

### Step 5: Patterns that used the ABB

Where a pattern or reference architecture shows the ABB this SBB realises and the SBB is now
the choice for it, replace the box in that pattern as the building block document standard,
section 6, describes: `model rename <doc> ABB-NNN SBB-NNN.n`, then the pattern skill's
`name-endpoints.py`, then `model sync` and `model validate`.

## Phase 4: Self-verification

Execute the AI Agent Self-Verification Checklist from the standards listed above, then confirm
the framework-level checks in [references/traceability.md](../traceability.md).
Then run `continuum check` over the workspace and clear every `MOD` and `CTL` finding on the
pages this flow wrote, and `model validate` on each `index.md` that declares a diagram.

## Related flows

- `/architecture abb` creates the logical ABB this SBB realises.
- `/architecture context` creates the context that owns it.
- `/architecture service` creates the runtime service that deploys it.
