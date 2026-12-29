---
sidebar_label: "Architecture states"
---
# Architecture states

Three states of the invented task dispatcher on the other pages here: today, a state it could stop at, and its target. Each lists what changes from the one before, at any level: a building block, the technology that realises it, and the product consumers use.

| State | Position | What changes |
|---|---|---|
| [AST-951 One lock table](AST-951/index.md) | baseline | Nothing: it is where the dispatcher is now |
| [AST-952 Leases beside the lock table](AST-952/index.md) | transitional | ABB-952 and SBB-951 are added |
| [AST-953 Leases only](AST-953/index.md) | target | SBB-950 is removed, replaced by SBB-951, and the product PRD-951 moves to version 2.0.0 |

No state has a date. A plan that schedules this names the changes it closes, such as `AST-952-C1`, and keeps the period to itself. The form is the [Architecture State Standard](../../../standard/states/standard-architecture-state.md).
