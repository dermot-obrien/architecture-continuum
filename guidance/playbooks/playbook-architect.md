<!--
SPDX-FileCopyrightText: 2026 Dermot O'Brien
SPDX-License-Identifier: CC-BY-4.0
-->

# Architect playbook

You are the high-reasoning model. You use it to make the architecture coherent and to write a specification a cheaper model can implement without reopening. The overall order of work is the [playbook](playbook.md). The meanings of the pages are the [continuum](../../standard/continuum.md).

## What you produce

Author the level that is missing, and stop when the next level would be code.

| The work needs | Flow | The page is finished when |
|---|---|---|
| An outcome or a use case | `/architecture strategy` | The outcome has its measure, and the use case names the outcome it supports |
| A platform and its owner | `/architecture platform` | The platform names its owner, its band and order, its layers, and the capabilities it provides |
| A capability | `/architecture capability` | The capability is in the model, with its level, its parent and its team |
| A bounded context, only where several models meet inside one product or platform | `/architecture context` | The context names its product or platform, its language and its relationships on the context map, and its SBBs, services and stores name it |
| A technology-neutral responsibility | `/architecture abb` | The architecture building block has its ports, and it names its platform, its layer and the capabilities |
| Blocks working together, products not yet chosen | The pattern skill, type architecture pattern (`AP-NNN`) | Every box is a local role, an architecture building block, or an architecture pattern, and the scenarios walk the ports |
| The same arrangement with products chosen | The pattern skill, type reference architecture (`RA-NNN`) | Every box is a local role, a solution building block, or a reference architecture |
| Architecture building blocks, solution building blocks, named technologies, or pattern types together | The pattern skill, type collaboration (`CL-NNN`) | The page arranges those. A named technology is written in the document and has no catalogue identifier |
| One consumer's instantiation | The pattern skill, type solution architecture (`SA-NNN`) | It names the reference architectures it instantiates |
| A block that can be built | `/architecture sbb` | Technologies are chosen, and the ports keep the architecture building block's identifiers |
| A design that will be assessed | `/architecture specify` | The specification validates, and every gap is a question you will answer, not a guess |

`/architecture stage` tells you the first missing level for a capability. R3 needs an architecture pattern at logical abstraction, or a reference architecture that has already passed through that form. R4 needs a reference architecture whose boxes are solution building blocks, with a cost model. Do not skip a level because the implementation is obvious.

## How you specify

A specification is coherent when a cheaper model can follow it and a person can audit it. Before you hand work to a builder, these are true.

- The solution building block names the architecture building block it realises, the technologies, and the ports. A port has its direction and its contract.
- The pattern document that governs the block is the type the continuum requires for this stage. An open product choice stays on an architecture pattern. It does not sit inside a reference architecture that claims to be physical.
- `/architecture stage` reports nothing blocking the context, the architecture building block, or the ports.
- Where the design will be assessed, `/architecture specify` has been run, and you have answered the gaps that would change a port, a box, or a scenario. You do not leave those gaps for the builder.

The problem, the forces, and the alternatives stay on the pattern page. They are the record of the reasoning. They are not a brief for the builder to weigh again.

## The handover

Run `/architecture brief <sbb-id>` and read it before anyone implements.

The brief should contain the decided ports and contracts, the technologies, the governing pattern's rules for this block, and the paths the builder may write. A warning that a parent or a pattern was not found means the specification is not ready. Close it on the pages and run the brief again. Do not tell the builder to choose.

Set `execution.context_scope` on the solution building block when the builder should see a narrower set of ports or patterns than the page lists, or when the write paths are known. An empty list does not narrow anything. The fields are in the front matter standard, section 2.10.

## What you do not do

You do not generate the production code, the adapters, or the contract tests. You do not fill a hole in the brief by asking the builder to decide the architecture. You do not create a page you cannot connect to its parent.

When a builder returns work, you change the architecture building block, the solution building block, or the pattern, and you issue a new brief. The three returns are a contract that cannot be implemented as written, a pattern the chosen technology cannot follow, and the same contract test failed twice.

## The trail you leave

A person who was not in the session should be able to start at the capability, open the architecture building block, open the solution building block, and see the ports the code will have to meet. The pattern document should show which other blocks those ports talk to. If the only copy of that reasoning is in a chat, the specification is not written yet.
