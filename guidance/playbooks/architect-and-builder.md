<!--
SPDX-FileCopyrightText: 2026 Dermot O'Brien
SPDX-License-Identifier: CC-BY-4.0
-->

# Architect and Builder

The continuum separates what must be structured and agreed (demand and solution architecture) from how a concrete unit is implemented and verified (a solution building block's code and tests). In an AI-assisted workflow that boundary is two roles: the Architect and the Builder. The order of work, and why the split exists, is the [playbook](playbook.md). The [architect playbook](playbook-architect.md) and the [builder playbook](playbook-builder.md) are the two procedures.

The guardrail tiers and the author, verify, reconcile loop are the [agent operating model](../../standard/agent-native/operating-model.md). This page is the handover between the two roles. The code rules a Builder follows once it has a brief are the [engineering principles](../how-to/engineering-principles.md).

## Why the roles are separate

A multi-file architecture fails in AI-assisted engineering in two directions.

1. Context bloat. Feeding a whole repository into every implementation loop wastes tokens and spreads attention.
2. Architectural drift. A fast implementation agent that invents or quietly changes an interface across bounded contexts breaks invariants that other blocks depend on.

The Architect locks boundaries, ports and collaboration patterns into short specifications. The Builder works inside one solution building block, with only that block's declared contracts in context.

## Who owns which space

| Continuum space | Primary role | Model profile | What it may produce |
|---|---|---|---|
| Demand (`strategy`, `platform`, `capability`) | Architect | Frontier reasoning | Outcomes, platform ownership, the capability model |
| Upper solution (`context`, `abb`, contracts, `patterns`) | Architect | Frontier reasoning | Bounded contexts, architecture building blocks, port interfaces, collaboration patterns |
| Lower solution (`sbb`) | Handover | Architect specifies, Builder executes | The Architect owns the solution building block page: the boundary, the technology and the Parts table (`/architecture sbb`). The Builder implements the modules and records the modules, key classes and tests in the code repository, and the Architect adds those references to the page |
| Runtime (`service`, deployment node, code and tests) | Builder | High-throughput coding | Deployable services, adapters, unit tests and contract tests |

A model profile is a suggestion. `execution.recommended_tier` on a page may say `frontier`, `standard` or `budget`. The tier does not choose a vendor.

## The handover (`/architecture brief`)

Before a Builder writes code for a solution building block, the capability and its upstream artefacts must pass `/architecture stage` with nothing blocking `context`, `abb` or the block's ports.

`/architecture brief <sbb-id>` compiles a minimum context packet. It contains only:

1. The target solution building block, its page and the ports on it.
2. Each parent architecture building block named in `realises`.
3. The patterns named in `composed_by`, or in `execution.context_scope.patterns` when that list is set.
4. The write boundary: `execution.context_scope.allowed_paths` when the page sets it, otherwise the code and tests of this block and no architecture page.

A neighbouring solution building block is left out, so the Builder cannot couple to its internals. Ports and patterns listed in `execution.context_scope` narrow that packet. They do not add an artefact the page does not already name. The fields are in the [front matter standard](../../standard/standard-frontmatter.md) (§2.10).

## When the Builder stops

A Builder stops and returns the work to the Architect when:

- Contract insufficiency. Implementing the block needs a change to a port identifier, a schema, or an event payload owned by an architecture building block or another context.
- Pattern contradiction. A technology constraint makes the declared collaboration pattern unworkable.
- Two-strike failure. Two consecutive implementation or test-repair loops fail the port's contract tests.

The Builder does not edit capability pages, architecture building block pages, pattern pages, or a port's contract. The solution building block page stays with the Architect. `/architecture abb` or `/architecture sbb` is how a contract changes.

## Binding the roles to agents

A tool with distinct planning and execution agents can enforce the split. [opencode.example.json](../getting-started/opencode.example.json) is one such configuration: a `plan` agent for the Architect, bound to a frontier model, and a `build` agent for the Builder, bound to a fast coding model. The model names in that file are examples, not a requirement. Point the Builder at the brief, and at the paths `allowed_paths` names, rather than at the whole workspace.
