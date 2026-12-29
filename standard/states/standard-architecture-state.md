---
title: "Architecture state standard"
sidebar_label: "Architecture states"
status: Draft
version: "0.1"
last_modified: 2026-12-29
owner: "Architecture Team"
triggers:
  - "Describing a target architecture and how it differs from today's"
  - "Recording the steps between the current and the target architecture"
  - "Listing what a roadmap has to close"
---
# Architecture State Standard

An architecture state is one whole architecture at one point on the way: what is there now, a state worth stopping at, or where it is going. A change is one element added, changed or removed between a state and the one it follows. The kind is `architecture-state`, `AST-NNN`.

States have an order and no dates. When each state is reached, and the work that reaches it, is a roadmap, and a roadmap belongs to the tool that plans the work.

## 1. What is here and what is not

| Architecture Continuum | A planning tool, such as Delivery Planning |
|---|---|
| The current, transitional and target states, in order | The roadmap: which changes happen in which period |
| The changes between states, at any level, products and capabilities included | Capability increments, each naming the changes it closes |
| Which changes must come before others | Epics, capacity, budget and progress |

The planning tool points at the states and changes here. Nothing here points back, so a plan can move without the architecture changing.

This departs from TOGAF, which makes the Architecture Roadmap an architecture deliverable. TOGAF's roadmap lists work packages on a timeline, and its Transition Architectures sit in a separate deliverable, the Architecture Definition Document. The continuum keeps the second and leaves the first to planning, for two reasons: the roadmap changes whenever capacity or priority does, and the architecture should not; and an architecture that names no work can be read, checked and reused without any planning tool.

ArchiMate already draws the line in the same place. Its plateau and gap describe states and the differences between them, and its work package and deliverable describe the work.

## 2. The states

| `position` | Meaning | TOGAF | ArchiMate |
|---|---|---|---|
| `baseline` | The current state | Baseline Architecture | Plateau |
| `transitional` | A stable state between the current one and a target | Transition Architecture | Plateau |
| `target` | Where the architecture is going | Target Architecture | Plateau |

1. A transitional state must be one the business could stay at. A half-finished migration is not a state; it is work in progress.
2. `follows` names the state a state is reached from. Two states may follow the same one: they are alternatives until a decision record picks one.
3. `scope` narrows a state to an enterprise, platforms, products or capabilities. Without it the state covers the whole catalogue. One scope has one current baseline.
4. What a state contains is read, never listed. The baseline is every element whose `lifecycle_state` is `baseline`, within the scope. Any later state is the one it follows with its changes applied.

## 3. The changes

| Field | Required | Meaning |
|---|---|---|
| `id` | yes | `AST-NNN-C<n>`: the state's identifier, then a number unique in it |
| `element` | yes | The identifier of what changes, at any level: a product, a capability, a building block, a service |
| `change` | yes | `add`, `change` or `remove` |
| `title` | no | What the change is, in a few words |
| `capability` | no | The capability the change serves, where the element is not one |
| `to_version` | no | The element's version in this state |
| `after` | no | The changes that must come first, in this state or an earlier one |
| `replaced_by` | no | On a removal, the element that takes its place |
| `decided_by` | no | The decision record behind the change |

1. One entry per element. An element that changes twice changes in two states.
2. `after` records a dependency in the architecture, such as a building block that another one needs. It is not a schedule. A preference about order belongs to the plan.
3. A change names an element, never a piece of work. "Migrate the data" is work; "ST-004 removed, replaced by ST-009" is a change.
4. An added element may have no page yet. Give it its identifier here, and a `title`, so the page and the plan can both use it.

## 4. When a state is reached

The state's `position` becomes `baseline`, and it keeps its `follows` and `changes` as the record of how the architecture got there, so a plan that named them still resolves. The state it follows becomes `superseded`, with `superseded_by` naming the new baseline. Each element's own `lifecycle_state` is updated in the same change: what was added becomes `baseline`, and what was removed becomes `retired`.

## 5. Example

```yaml
kind: architecture-state
id: AST-952
title: "AST-952 Leases beside the lock table"
position: transitional
follows: AST-951
scope: [PL-951]
changes:
  - { id: AST-952-C1, element: ABB-952, change: add, title: "Activity lease", capability: CAP-951 }
  - { id: AST-952-C2, element: SBB-951, change: add, title: "Branch activity lease", capability: CAP-951, after: [AST-952-C1] }
```

The [worked example](../../examples/elements/states/README.md) takes one platform from its current state, through this one, to its target.

## 6. What the check reports

`/architecture check` reads every state:

| Code | Finding |
|---|---|
| `STA-001` | A state follows one that has no page, or the order of states goes round in a circle |
| `STA-002` | A baseline follows a state that is still in force, or two states in force are both the baseline of one scope |
| `STA-003` | A change's identifier does not start with its state's, or is used twice |
| `STA-004` | `after` names a change that does not exist, is in a state that is not earlier, or goes round in a circle |
| `STA-005` | A change or removal names an element that has no page, no register row and is not added by an earlier state, or that an earlier state removed |
| `STA-006` | A change names a capability, a replacement or a decision record that does not exist |

## Sources

- The Open Group (2022). The TOGAF Standard, 10th Edition, Architecture Content: [Architecture Deliverables](https://pubs.opengroup.org/togaf-standard/architecture-content/chap04.html). Architecture Definition Document, Architecture Roadmap, Transition Architecture, and Implementation and Migration Plan.
- The Open Group (2022). [ArchiMate 3.2 Specification](https://pubs.opengroup.org/architecture/archimate32-doc.singlepage/), Implementation and Migration layer. Plateau, gap, work package and deliverable.
