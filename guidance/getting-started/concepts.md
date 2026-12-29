# Concepts

The ideas you need to use Architecture Continuum, in the order you meet them. For the
definition of each kind of artefact, from the enterprise to a deployable unit, read
[The continuum](../../standard/continuum.md); for the reasoning behind the hierarchy, with sources, read
[Architectural Framework](../background/architectural-framework.md).

## Skills, not prompts

Each workflow is an [Agent Skill](https://agentskills.io/specification): a folder holding a
`SKILL.md` with a name and a description, plus the references and code it needs. Any agent
that reads Agent Skills can use them, and the description lets the agent pick a skill when a
request matches, not only when you type `/architecture abb`.

The `architecture` skill has eighteen flows. Nine author one kind of artefact each. Four are read-only: stage reports how far each capability has been defined, dependencies reads what a solution architecture depends on, brief compiles a packet for implementing one solution building block, and check tests a whole repository against the continuum. Specify, triage, assess and report take a design through its assessment, writing only their own records, and evidence writes a release's evidence record. A second skill, `workspace`, sets a repository up. See
[Skills](../skills/README.md).

The skill carries the method. The standards it follows and the folders it writes to belong to
your workspace. The next three sections explain how it finds them.

## The workspace

The workspace is the folder your agent opens, normally a git repository. The installer, AI-Assisted Work's `skills.mjs`, puts the skills in `.agents/skills/` there, and links `.claude/skills/` at them when `.claude` exists. Everything a skill writes goes somewhere inside the workspace that you choose.

Each skill is complete on its own. It carries the standards it reads in its `references/standards/`, the `.aaa-config.yaml` template, and its own binding resolver, so a workspace needs no clone of this repository and no other skill. A clone is needed only for the optional tools: seeding the foundation catalogue and the maintainer scripts.

## Bindings: where artefacts are written

No skill has a default location. A default would be whichever repository the skill was written
in, wrong everywhere else while looking like a feature. So each skill declares a contract in
its own `inputs.toml`, naming the folders it needs, and the workspace answers in
`[suite.<skill-name>]` of `.agents/skill-bindings.toml`:

```toml
[suite.architecture]
abbDir        = "../building-blocks/architecture-building-blocks"
contextDir    = "../contexts"
capabilityDir = "../capabilities"
```

Paths resolve against the folder holding the bindings file, never the working directory. That
is why they start with `../` when the file is in `.agents/`.

Before doing anything, every create flow runs the skill's resolver from the workspace root, `node <skills>/architecture/bin/check.mjs --json --flow <flow>`, and uses only the paths it prints. A binding the flow needs that is missing stops it with a message naming the key. An optional binding that is missing means the step that needs it is reported as not done, never quietly skipped. The stage has its own resolver, `stage.py --doctor`, and the brief has `brief.py --doctor`. Both follow the same rules.

Every key is listed in [Configuration](configuration.md#skill-bindings).

## Standards: how artefacts are written

The standards are Markdown documents that fix the structure, front matter, diagram layout and
colours of each artefact kind. A skill loads the ones it needs before it writes anything, and
stops if one cannot be found. It looks in this order:

1. A path you give explicitly.
2. A search of the workspace by file name, such as `standard-abb-document.md`. An organisation
   that keeps its standards in its own tree, say `governance/standards/`, is found this way.
3. The skill's own copy in its `references/standards/`, written from this repository's `standard/` and versioned with the skill, so a skill installed on its own needs nothing else.

The one standard you are expected to override is the visual design standard: copy
`standards/visual-design/visual-design-standard.md` anywhere in your workspace and change the
hex values, keeping the token numbering the diagram standards refer to. Each create flow's
`references/discovery/<flow>.md` lists what it loads.

[standard/standards-index.md](../../standard/standards-index.md) lists every standard and the
precedence rules. Apart from visual design, the standards are part of the method and are not
meant to be overridden: traceability, strategy, platform, capability, bounded context, ABB,
SBB, building block calibration, C4 context diagram, service, front matter and the definition
ladder.

## The golden thread

Every artefact links to the one above it, so any building block can be traced to the business
outcome that justifies it.

```text
Enterprise (EN) -> Band (BD) -> Platform (PL)
Outcome (OC) -> Use Case (UC) -> Platform (PL) -> Capability (CAP)
    -> Architecture Building Block (ABB) -> Solution Building Block (SBB) -> Service
```

| Artefact | Question it answers | Skill |
|---|---|---|
| Enterprise, `EN-NNN`, and its bands, `BD-NNN` | Which platforms may depend on which? | `/architecture platform` offers them |
| Organisation unit, `OU-NNN` | Who manages and funds which platforms? | Written by hand for now |
| Outcome, `OC-NNN` | Why? A measurable business result | `/architecture strategy` |
| Use Case, `UC-NNN` | How is it used? A scenario with a named actor | `/architecture strategy` |
| Platform, `PL-NNN`, with its band and layers | Who owns and provides it, and where does it sit? | `/architecture platform` |
| Capability, `CAP-NNN` | What must the organisation be able to do? | `/architecture capability` |
| Bounded Context, `BC-NNN` | Where does one domain model and its language hold? | `/architecture context` |
| ABB, `ABB-NNN` | How is it structured, independent of technology? | `/architecture abb` |
| SBB, `SBB-NNN` | Which technologies realise it? | `/architecture sbb` |
| Service | How does it run? | `/architecture service` |

You can start anywhere. A skill that finds a parent missing proposes it and asks before
creating it, so asking for an SBB first will get you an offer to create its ABB and context.
The rules are in `standard/standard-traceability.md`, and the kinds and their fields in
`standard/standard-frontmatter.md`, which the draft `standard/standard-metamodel.md` will supersede when it is accepted.

Two more kinds sit beside the thread. A runtime agent (`/architecture runtime-agent`) is an
autonomous agent catalogued with its guardrails and capability scope. A consideration
(`CN-NNN`) is an open question with more than one credible answer, settled by a decision
record (`DR-NNN`).

## Front matter is the model

Each artefact is a folder with an `index.md` whose YAML front matter carries its identity and
links: `id`, `kind`, `status`, and per-kind fields such as `realised_by_abbs` on a capability
or `requires` on an ABB. The prose explains; the front matter is what tools read.
`standard/standard-frontmatter.md` defines every field, and `standard/schemas/v1.1.0/` holds
the JSON Schemas that `scripts/validate-frontmatter.mjs` checks against.

## The definition ladder

How far has a capability been defined? The ladder answers with a stage that can be checked from
the artefacts, not asserted.

| Stage | Name | Holds when |
|---|---|---|
| R0 | Unrecognised | Not in the capability model |
| R1 | Named | A capability document with a level, a parent where needed, a purpose and a demand |
| R2 | Bounded | Its ABBs are named and each declares `requires`; open questions are listed as considerations, or it declares `open_questions: none` |
| R3 | Decided | Every consideration is resolved by an accepted decision record; a logical pattern realises it |
| R4 | Buildable | Every ABB has an accepted SBB; a physical pattern with a cost model realises it |
| R5 | Proven | The physical pattern links evidence |
| R6 | In service | The capability is `active` and a runbook is linked |

A capability holds the highest stage with every stage below it evidenced. A capability with
distinct jobs declares `flows[]`, and each flow climbs separately from R3 up; the capability sits
at its lowest flow. A stage recorded in `flows[].stage` that the evidence does not back is a
claim, and `stage.py --check` fails on it. Architecture's reach ends at R4: R5 and R6 are
received from implementation. The full rules are in
`standard/capabilities/standard-definition-ladder.md`.

Patterns, which R3 and above need, are authored with the
[architecture-pattern](https://github.com/dermot-obrien/architecture-pattern) skill. `/architecture stage`
reads their `realises`, `flows` and `references` front matter.

## The foundation seed

This repository ships a starter model under `examples/foundation/`: 12 platforms, 45 capabilities, 13 bounded contexts, 11 ABBs, 4 SBBs, 13 outcomes and 5 use cases. No skill needs it. `node scripts/seed-foundation.mjs --workspace <dir>`, run from a clone, copies a profile of it into your workspace, and from then on the workspace copy is yours to change.

| Profile | Seeds |
|---|---|
| `core` (the default) | The capability model files, CAP-001 to CAP-007, ABB-001 to ABB-003 and ABB-010 |
| `integration` | `core` plus CAP-008, CAP-010, CAP-011, ABB-004 and ABB-005 |
| `infrastructure` | `core` plus CAP-009, CAP-012, CAP-013, ABB-006 and ABB-007 |
| `all` or `foundation` | All three profiles |

Each profile's list is in `examples/foundation/profiles/<name>/profile.yaml`. The seed copies
capabilities and ABBs only, and no profile lists an SBB yet. Platforms, contexts, outcomes, use
cases, the SBBs and the remaining capabilities stay in `examples/foundation/` as reference.

## The ontology

Separately from the Markdown artefacts, the framework defines a modernisation ontology: a JSON
Schema for platform, capability, component, change and risk data kept as YAML or JSON, with
scripts to validate, consolidate and de-duplicate it. It is optional. See [Ontology](../background/ontology.md).
The architecture ontology, `standard/ontology/architecture.schema.json`, holds the elements as data types that a planning or work tool can refer to; see [standard/ontology/architecture-ontology.md](../../standard/ontology/architecture-ontology.md).

## Where the architecture lives

| Style | When |
|---|---|
| A repository of its own | A platform with several implementation repositories, or one whose architecture outlives any implementation. The design is settled there first, and each implementation links back to it |
| Under `docs/` of the component's own repository | A standalone component released as one unit, so its architecture versions with its code |

The style changes where the files are, not what they are. In either, the same elements, registers and identifiers are used, the skill finds them through `.agents/skill-bindings.toml`, and `/architecture check` reads them.

## Where planning and delivery fit

The continuum covers architecture only and depends on no planning or work tool. A plan or a piece of work names the elements, states and changes here; nothing here names a plan. What the continuum offers a plan, and what finished work leaves behind, is in [Planning and delivering an architecture](../how-to/planning-and-delivery.md).

The skills are installed with `skills.mjs` from [AI-Assisted Work](https://github.com/dermot-obrien/ai-assisted-work) (AAW). That is how they are shipped, and the standard does not rely on it.
