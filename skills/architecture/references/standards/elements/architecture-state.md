---
title: "Architecture state and change"
---
# Architecture state and change

## Definition

An architecture state is one whole architecture at one point on the way: the current state (baseline), a stable state between it and a target (transitional), or the target. A change is one element added, changed or removed between a state and the one it follows, at any level, products and capabilities included.

It answers: where are we, where are we going, and what has to differ.

![Architecture state and change at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](architecture-state.svg)

## Example

Harbour Books describes two states of its stock counts.

![Two states. In the baseline the tills send their sales once a night. In the target, which follows it, the import is changed to take each sale as it is made, and the count is right to within a minute](architecture-state-example.svg)

| State | Position | What is true |
|---|---|---|
| [AST-001 Counted overnight](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/states/AST-001-counted-overnight/index.md) | Baseline | Branches send their sales once a night |
| [AST-002 Counted as sold](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/states/AST-002-counted-as-sold/index.md) | Target | Each till sends a sale as it is made |

The second lists two changes from the first: `AST-002-C1` changes [SBB-002 Nightly sales import](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/solution/sbbs/SBB-002-nightly-sales-import/index.md) to take each sale as it happens, and `AST-002-C2`, which comes after it, makes [PRD-001 Stock Availability](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-001-stock-availability/index.md) right to within a minute. Neither says when, or who will do it. A plan does.

## Source

ArchiMate 3.2, plateau and gap, and TOGAF's Baseline, Transition and Target Architectures.

## Where we differ

States have an order and no dates. TOGAF also makes the Architecture Roadmap an architecture deliverable. This standard does not, because a roadmap says when, and with what work.

## Nearest in ArchiMate

Plateau, and gap for a change.

## Notes

This is ArchiMate's plateau and gap, and TOGAF's Baseline, Transition and Target Architectures. States have an order and no dates. TOGAF also makes the Architecture Roadmap an architecture deliverable; this bundle does not, because a roadmap says when, and with what work, and that belongs to the tool that plans the work.

In the bundle a state is `AST-NNN`, kind `architecture-state`, with its `position`, the state it `follows` and its `changes`, each `AST-NNN-C<n>` so a plan can name it. The rules are in the [architecture state standard](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/states/standard-architecture-state.md).

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `architecture-state`, checked by [`architecture-state.schema.json`](../schemas/v1.1.0/architecture-state.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `position` | Yes | one of `baseline`, `transitional`, `target` | baseline: the current state. transitional: a stable state between the current one and a target. target: where the architecture is going. |
| `follows` |  | an identifier, `AST-NNN` | The state this one comes after, which its changes start from. Absent only on a baseline nothing came before. |
| `scope` |  | a list: an identifier | Optional. The enterprise, platforms, products or capabilities the state covers. Absent, it covers the whole catalogue. |
| `changes` |  | a list: `id`, `element`, `change`, `title` (optional), `capability` (optional), `to_version` (optional), `after` (optional), `replaced_by` (optional), `decided_by` (optional) | What turns the state it follows into this one, one entry per element. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Architecture state](architecture-state.md) | follows | [Architecture state](architecture-state.md) | `architecture-state.follows` |
| [Architecture state](architecture-state.md) | adds, changes or removes | Any element | `architecture-state.changes.element` |
| [Architecture state](architecture-state.md) | has changes that serve | [Capability](capability.md) | `architecture-state.changes.capability` |
| [Architecture state](architecture-state.md) | has changes decided by | [Decision record](decision-record.md) | `architecture-state.changes.decided_by` |

<!-- end generated -->
