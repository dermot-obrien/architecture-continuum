<!--
SPDX-FileCopyrightText: 2026 Dermot O'Brien
SPDX-License-Identifier: CC-BY-4.0
-->

# Playbook

This is the entry point. It says which agent does the work, in what order, and what that is for. The [continuum](continuum.md) defines each kind of page. The [schema](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/schema.md) and the [standards](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standards-index.md) say how a page is written. Those are the specification. This page is the workflow that uses them.

The workflow has two aims that have to be met together. It keeps the expensive reasoning on a small number of decisions, and it leaves a trail a person can walk from a class in the code to the building block that owns it, and from that block to the capability it serves.

## Why the work is split

A high-reasoning model is costly, and it is the model that can hold a design together. It does the architecture, and it writes the specification so that the decisions agree with each other. A much cheaper model then generates the code for one solution building block from that specification. The cheap model is not asked to invent a boundary, weigh a trade-off, or read the rest of the repository. The expensive model is not asked to type the implementation.

Reuse follows from the same split. A behaviour is owned by one solution building block. That block realises an architecture building block. A pattern document shows how blocks work together, so the next piece of work starts from pages that already exist instead of from a fresh design. The [definition ladder](standards/capabilities/standard-definition-ladder.md) is how you can tell that a capability is decided, and then that it is buildable, without asking the agent that wrote the pages.

Rigor is the part a person can check without an agent. At any moment a key class is named on a solution building block page, that page names the ports and the tests, `realises` names the architecture building block, and the pattern document names how this block meets the others. If that walk breaks, the work is not finished, whatever the tests do.

## The two roles

| Role | Model | Playbook | Does |
|---|---|---|---|
| Architect | High-reasoning, used sparingly | [Architect playbook](playbook-architect.md) | Authors the pages and writes a specification that is already decided |
| Builder | Lower-cost, used for implementation | [Builder playbook](playbook-builder.md) | Generates the code and the tests for one solution building block, and records the trace |

The roles, the handover, and the three reasons a builder stops are summarised in [Architect and Builder](architect-and-builder.md). The code rules for a port, a class, and a catalogue reference are the [engineering principles](engineering-principles.md).

## The loop

1. The architect authors the smallest set of pages that makes the behaviour reusable. A new capability, its bounded context, and its architecture building block when they do not exist. The pattern document that shows the blocks working together. The solution building block, with technologies chosen and the architecture building block's ports kept.
2. The architect checks that the specification is coherent. `/architecture stage` reports nothing blocking the context, the architecture building block, or the ports. Where a design will be assessed, `/architecture specify` writes that design as data, and the gaps it lists are closed by the architect before a builder starts.
3. `/architecture brief <sbb-id>` compiles the stipulations for one solution building block: the ports and their contracts, the technologies already chosen, the governing pattern, and the paths the builder may write. The architect reads the brief. An open choice or a missing parent is closed on the pages, and the brief is run again.
4. The builder generates the code and the contract tests inside those paths, records the module, the key classes and the tests in the code repository, and returns those references with the work. The solution building block page stays with the architect, who adds them to the page's Parts table.
5. The builder stops when a contract is missing, a port or a pattern would have to change, or the same contract test has failed twice. The architect changes the specification and issues a new brief. The builder does not make that change.

A neighbouring solution building block stays out of the brief, so the builder cannot couple to its internals. The next block is a separate brief, after its own page is specified.

## What to read, and when

| When | Read |
|---|---|
| You are deciding which agent should do a piece of work | This page, then the role playbook |
| You are authoring or changing architecture pages | [Architect playbook](playbook-architect.md), then the flow for that level |
| You are generating or changing code | [Builder playbook](playbook-builder.md), then the [engineering principles](engineering-principles.md) |
| You need the meaning of a word, an identifier, or a relationship | [The continuum](continuum.md). It wins when a playbook and a definition disagree |
| You are checking that a page is valid | The [schema](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/schema.md) and the standard for that kind |

## What this page does not decide

It does not add a kind of artefact, and it does not choose between an architecture pattern, a reference architecture, a collaboration, and a solution architecture. Those four are pattern documents with different rules, defined on the continuum. The architect picks the type. The builder receives the result as stipulations.
