# /architecture state

Records one state of an architecture, current, transitional or target, with the elements added,
changed or removed since the state before it.

Use it when you want to describe a target architecture and how it differs from today's, record the
steps on the way, or give a roadmap its list of what has to change. States have an order and no
dates: when each is reached is the plan's to say.

## Before you start

| Binding | Required | Used for |
|---|---|---|
| `stateDir` | yes | Where `AST-NNN` folders are created, and the states already recorded |

Standards it loads: [architecture state](../../../standard/states/standard-architecture-state.md),
traceability and front matter.

## What it asks you

1. Whether this is the current state, a step on the way or the target. With no current state
   recorded, it writes that first.
2. What it covers: the whole catalogue, or named platforms, products or capabilities.
3. Which state it follows.
4. What is added, changed or removed, level by level, from products to stores, and for each change
   the capability it serves, what must come before it and the decision behind it.

It pushes back on two things: a change that names work instead of an element, and a date.

## What it writes

| File | Contents |
|---|---|
| `<stateDir>/AST-NNN-<slug>/index.md` | The state, its position, the state it follows and its numbered changes |

## Try it

```text
/architecture state Our target is one managed identity provider in place of the two we run now.
Record today's state and the target, with a step where both run side by side.
```

The [worked example](../../../examples/elements/states/README.md) takes one platform through three
states.

## Related

- [/architecture check](check.md) finds a change with no element, a circle in the order and a
  missing state.
- [Planning and delivering an architecture](../../how-to/planning-and-delivery.md) says how a plan
  uses the changes.
