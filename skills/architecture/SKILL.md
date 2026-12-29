---
name: architecture
description: "Author, check and assess an architecture on the architecture continuum, one flow per level, from platforms, outcomes, use cases and capabilities through bounded contexts and building blocks to services and runtime agents, with the states it passes through, each to its standard. Use when asked to create one of those artefacts (/architecture platform, strategy, capability, context, abb, sbb, service, runtime-agent, state), a capability's stage (/architecture stage), a solution's dependencies (/architecture dependencies), whether an architecture is compliant (/architecture check), a design's assessment (/architecture specify, triage, assess, report), a builder brief (/architecture brief) or a release's evidence record (/architecture evidence). Also answers to its former names: aaa-create-platform, aaa-create-strategy, aaa-create-capability, aaa-create-context, aaa-create-abb, aaa-create-sbb, aaa-create-service, aaa-create-runtime-agent, aaa-rung, aaa-continuum."
license: CC-BY-4.0 AND Apache-2.0
compatibility: Node.js 18 or newer for the binding check and the continuum check (which also needs ajv, ajv-formats and js-yaml, from npm install here or the workspace); Python 3.11 or newer for the stage, dependencies and brief flows. PNG export needs draw.io desktop. Carries its own copy of the standards in references/standards/. Artefact locations come from [suite.architecture] of the repository's .agents/skill-bindings.toml; the skill ships no layout of its own.
metadata:
  author: dermot-obrien
  version: "0.45.0"
  last_modified: "2026-12-29"
---

# Architecture

An architecture on the continuum, authored and checked one level at a time: the demand (platforms, outcomes, use cases, capabilities), the solution (bounded contexts, architecture and solution building blocks) and the runtime (services, runtime agents), each held as a page with front matter in the repository's own layout, with every link back to its parent kept.

This skill has eighteen flows, listed below, each in its own reference. Ten of them were formerly skills of their own, `aaa-create-platform` to `aaa-create-runtime-agent`, `aaa-rung` and `aaa-continuum`; they shared one method, one set of standards and one bindings file, so they became flows of one skill. A user who types an old name gets the flow it named.

## The flows

| The user | Flow | Read |
|---|---|---|
| `/architecture platform`, "create a business platform", `PL-NNN` | A platform with its executive owner, mission, outcomes and capabilities, its band and its layers | [references/flows/platform.md](references/flows/platform.md) |
| `/architecture strategy`, "a business outcome", "a use case", `OC-NNN`, `UC-NNN` | An outcome with its measure, and the use case that supports it | [references/flows/strategy.md](references/flows/strategy.md) |
| `/architecture capability`, "define a capability", `CAP-NNN` | A capability in the capability model, with its level, maturity and team | [references/flows/capability.md](references/flows/capability.md) |
| `/architecture context`, "a bounded context", `BC-NNN` | An optional bounded context, inside one product or platform, with its ubiquitous language and its relationships on the context map | [references/flows/context.md](references/flows/context.md) |
| `/architecture abb`, "an architecture building block", `ABB-NNN` | A logical building block at container grain, in a layer of its platform, with its diagrams | [references/flows/abb.md](references/flows/abb.md) |
| `/architecture sbb`, "a solution building block", `SBB-NNN` | A building block mapped to technologies, simple or composite | [references/flows/sbb.md](references/flows/sbb.md) |
| `/architecture service`, "a deployable service" | A runtime service that implements an SBB, with the team that operates it | [references/flows/service.md](references/flows/service.md) |
| `/architecture runtime-agent`, "a runtime agent", "an agent profile" | An autonomous agent with tiered guardrails, scope and provenance | [references/flows/runtime-agent.md](references/flows/runtime-agent.md) |
| `/architecture state`, "the target architecture", "what changes between now and the target", `AST-NNN` | A current, transitional or target state, with the elements added, changed or removed since the one before | [references/flows/state.md](references/flows/state.md) |
| `/architecture stage [CAP-NNN]` (or `rung`, its former name), "what stage is this capability at" | Read-only. Each capability's stage, per flow, and what blocks the next | [references/flows/stage.md](references/flows/stage.md) |
| `/architecture dependencies [SA-NNN]`, "what does this solution depend on", "the solution with what it depends on" | Read-only. A solution architecture's own blocks, the blocks below it that it depends on with the platform and band of each, and what is outside the catalogue | [references/flows/dependencies.md](references/flows/dependencies.md) |
| `/architecture brief SBB-NNN`, "a builder brief", "what does the builder need to implement this block" | Read-only. A scoped packet for implementing one solution building block: the block, the architecture building blocks it realises, and the patterns that govern it | [references/flows/brief.md](references/flows/brief.md) |
| `/architecture check`, "is this compliant", `/architecture scaffold` | Read-only. Every page and register against the continuum's standards; or the layout of a new root | [references/flows/check.md](references/flows/check.md) |
| `/architecture specify`, "turn this design into a specification", "write the design as data" | Writes only the specification. A design document turned into a design specification valid against the schema, with a list of what the document does not say. A solution design written from the pattern skill's template is translated table by table | [references/flows/specify.md](references/flows/specify.md) |
| `/architecture triage`, "what assessment does this need", "which tier is this agent" | Read-only except for the triage record. The assessment type and risk tier, AT1 to AT4, and the plan they set | [references/flows/triage.md](references/flows/triage.md) |
| `/architecture assess`, "assess this design", "review this agent", "is it ready for production" | Read-only except for the record. A design specification against the lenses, at the depth its triage set, with findings, dispositions and a proposed outcome. The check depth runs as `bin/assess.mjs check`, and `bin/assess.mjs changed` lists what a change must re-check. The criteria are the shipped lenses, or an organisation's own set named by the `assessment` binding ([references/organisation-criteria.md](references/organisation-criteria.md)): `bin/assess.mjs criteria` lists them and `bin/assess.mjs pages` publishes them | [references/flows/assess.md](references/flows/assess.md) |
| `/architecture report`, "write up this assessment", "make the readout" | Read-only except for the report and readout. An assessment record turned into a plain-language report and a slide readout for the people who decide | [references/flows/report.md](references/flows/report.md) |
| `/architecture evidence`, "the release evidence record", "write the evidence for this release" | Reads the pages, writes only the record. A release's evidence record: each catalogued control of the pages it releases, with the evidence a pipeline found, the page's Evidence cell or `none yet` | [references/flows/evidence.md](references/flows/evidence.md) |

Read the flow's reference before acting, and the references it names when it names them. With no flow named, ask which artefact the user means; never guess a level.

## Step 0 in every flow

Resolve the bindings first and use only the paths printed. The skill carries the method; where the artefacts live is the repository's to declare:

```bash
node <skills>/architecture/bin/check.mjs --json --flow <flow>
```

`<skills>` is the directory the skill is installed in. Run it from the workspace root. It prints each binding as an absolute path, or `null` when it is not declared, and exits non-zero when a binding the flow needs is missing or a declared path does not exist. Do not proceed on an error and do not guess a path. The stage, brief and check flows resolve their own bindings too, as their references say.

All bindings sit in one table, `[suite.architecture]` of `.agents/skill-bindings.toml`, and paths resolve against that file's directory. The contract, with the flows that need each binding, is [inputs.toml](inputs.toml):

```toml
[suite.architecture]
root          = "../docs/architecture"            # check, scaffold
platformDir   = "../docs/architecture"
outcomeDir    = "../docs/architecture/demand/outcomes"
useCaseDir    = "../docs/architecture/demand/use-cases"
capabilityDir = "../docs/architecture/demand/capabilities"
contextDir    = "../docs/architecture/solution/contexts"
abbDir        = "../docs/architecture/solution/abbs"
sbbDir        = "../docs/architecture/solution/sbbs"
serviceDir    = "../docs/architecture/runtime/services"
stateDir      = "../docs/architecture/states"
```

A repository that still has the old tables, `[suite.aaa-create-abb]` and the rest, keeps working for this release: a key missing from `[suite.architecture]` is read from them, with a warning naming the table to move it from.

## Rules that hold in every flow

1. Never invent a parent. Where a flow needs a parent that does not exist, propose it with a plausible name and create it only when the user agrees.
2. Load the standards the flow's discovery reference names before writing anything. A copy the workspace holds wins over the skill's copy in `references/standards/`.
3. Every artefact links back to its parent in its front matter, and the parent's inverse list is updated in the same change.
4. The stage, dependencies, brief, check, specify, triage, assess, report and evidence flows never edit a page or a design document. They report, with the file and what to change, and write only their own output: a specification, a triage record, an assessment record, a report and readout, a builder brief, or a release evidence record.
5. A change that adds or alters source code follows [references/engineering-principles.md](references/engineering-principles.md) in the same change. Rule 4 still holds: those flows do not edit a page.

## Standards

The skill's copies, written from the continuum's `standard/` and checked against it in CI, are in [references/standards/](references/standards/). Each create flow's own list, with the order a workspace copy is preferred in, is in `references/discovery/<flow>.md`. The workflow is [references/playbook.md](references/playbook.md), with the [architect](references/playbook-architect.md) and [builder](references/playbook-builder.md) procedures. Each element is defined, with its fields and relationships, on its own page in [references/standards/elements/](references/standards/elements/README.md), and the continuum as a whole is described in [references/continuum.md](references/continuum.md), the code rules in [references/engineering-principles.md](references/engineering-principles.md), and the framework-level traceability checks in [references/traceability.md](references/traceability.md).

An ABB and an SBB are written in one form, the [Building Block Document Standard](references/standards/building-blocks/standard-building-block-document.md): unnumbered sections, the same port identifiers, and a `## Summary` that a decision pack prints in place of the document. The template both flows start from is [assets/templates/building-block.md](assets/templates/building-block.md); a block whose authoritative definition lives in another catalogue starts from [assets/templates/proxy-building-block.md](assets/templates/proxy-building-block.md) instead and declares `federation` (`role: proxy`, the master's `ns:ID`), which lets it omit what the master holds, while `role: extends` keeps the full specification. [references/standards/exemplars/](references/standards/exemplars/README.md) holds finished pages to compare against: ABB-952 and SBB-951 for blocks, AP-951 and RA-951 for patterns, each with its diagram, risks and controls views and scenario walkthrough. The same folder's [solutions](references/standards/exemplars/solutions/README.md) pictures show a layered solution, from a business outcome down to the technology. Those pictures are illustrative and are not that page form. Diagrams are drawn in palette roles, never an organisation's colours: [references/standards/exemplars/palette.toml](references/standards/exemplars/palette.toml) is the neutral palette, and a workspace names its own palette file in its binding's `[palette] file` (the model skill's house style). An optional Composition after Ports uses the model skill to keep simple-box parts and boundary ports in sync with draw.io, and the markdown-deck skill builds slides from the tagged document. A catalogue-level box in a pattern is a building block; a part is internal to one building block. A built SBB may name each part's code, kind and tests (section 7), with references resolved by the [Code Profiles Standard](references/standards/building-blocks/standard-code-profiles.md) for Python or Java.
