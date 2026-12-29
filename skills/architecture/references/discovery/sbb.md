# Resolving the canonical standards

This skill ships its own copy of the standards it reads, in
[references/standards/](../standards/), so it works installed on its own, with no framework
clone beside it. That copy is the default. A workspace that governs its own standards
overrides it: a standard the workspace holds always wins over the skill's copy. The copy is
written from the framework's `standard/` and checked against it in CI, so it does not drift
from the release the skill shipped in. It holds the standards in the table below and the
images they embed; a link in it to a framework file it does not hold goes to that file on
GitHub.

## Resolution order

For each standard below, take the first hit:

1. A path the user gives explicitly.
2. A workspace search for the file by name, for example `standard-sbb-document.md`. A workspace that has
   relocated the standards, such as into `governance/standards/`, is found this way. Leave
   installed skills out of the search (`.agents/skills/`, `.claude/skills/` and any other
   skills directory): the `references/standards/` folders there are skill copies, not
   workspace standards.
3. This skill's own copy, at the path the table gives under
   [references/standards/](../standards/). It keeps the layout of the framework's `standard/`,
   so links between the copied standards resolve.

If a standard cannot be found by any of these, stop and tell the user which one is missing.
Do not proceed on an assumed contract.

## Standards this skill needs

| Standard | File name to search for | Copy in `references/standards/` | When |
|----------|-------------------------|-------------------------------|------|
| Building block calibration | `standard-building-block-calibration.md` | `building-blocks/standard-building-block-calibration.md` | Always, before an identifier is assigned |
| Building block document | `standard-building-block-document.md` | `building-blocks/standard-building-block-document.md` | Always: the form, integration points and Summary an SBB shares with its ABB |
| SBB document | `standard-sbb-document.md` | `building-blocks/solution-building-blocks/standard-sbb-document.md` | Always |
| SBB diagram | `standard-sbb-diagram.md` | `building-blocks/solution-building-blocks/standard-sbb-diagram.md` | Always |
| C4 context diagram | `standard-c4-context-diagram.md` | `building-blocks/standard-c4-context-diagram.md` | Composite SBBs, for the zoom-out companion |
| Frontmatter | `standard-frontmatter.md` | `standard-frontmatter.md` | Always. Sections 6.7 and 6.7.1 for composite fields |
| Traceability | `standard-traceability.md` | `standard-traceability.md` | Always |
| Visual design | `visual-design-standard.md` | `visual-design/visual-design-standard.md` | Always |

The worked composite pair the SBB document standard points to is copied too, at
`building-blocks/solution-building-blocks/example-composite/`.

For an agent-native workspace, meaning AI-majority engineering, also load `agent-types.md`,
`principles.md`, `operating-model.md` and `provenance.md` from the agent-native
standards, in `references/standards/agent-native/`.

## Scope routing across the family

Which standard governs which artefact, for when a request turns out to need another flow:

| Artefact | Standard | Skill |
|----------|----------|-------|
| Business outcomes and use cases | `standard-strategy.md` | `/architecture strategy` |
| Business platforms | `platform-standard.md` | `/architecture platform` |
| Capability documents | `standard-capability-document.md` | `/architecture capability` |
| Capability maps and traceability matrices | `standard-capability-diagram.md` | `/architecture capability` |
| Bounded context definitions | `standard-bounded-context.md` | `/architecture context` |
| ABB narrative and content | `standard-abb-document.md` | `/architecture abb` |
| SBB narrative and content | `standard-sbb-document.md` | `/architecture sbb` |
| Runtime services | `standard-service.md` | `/architecture service` |
| Runtime agents | `agent-specification.md` | `/architecture runtime-agent` |
| Architecture states and the changes between them | `standard-architecture-state.md` | `/architecture state` |
| Links between all layers | `standard-traceability.md` | every skill |
| YAML frontmatter on every catalog artefact | `standard-frontmatter.md` | every skill |
