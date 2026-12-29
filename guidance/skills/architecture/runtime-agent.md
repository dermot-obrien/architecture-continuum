# /architecture runtime-agent

Specifies an autonomous runtime agent, one that acts in the live system, as a catalogued
artefact: its agent profile, contracts, tiered guardrails, capability scope and output
provenance. The aim is an agent that cannot change its own limits.

Use it when you want to create, define or catalogue a runtime agent, an agent profile or A2A
agent card, or to specify agent guardrails and capability scope.

It sits outside the linear golden thread: it operates a capability rather than realising one
level of it. On the continuum it is still a deployable unit, operated by one team
(`operated_by`), and part of one bounded context (`part_of`) where its product or platform uses
them.

## Before you start

| Binding | Required | Used for |
|---|---|---|
| `agentProfileSchema` | no | The JSON Schema the agent profile is validated against |

It is optional. Unbound, the skill uses the copy it carries, `references/standards/schemas/v1.1.0/agent-profile.schema.json`. See [Configuration](../../getting-started/configuration.md#skill-bindings).

Standards it loads: the agent-native standards (`agent-types.md`, `operating-model.md`,
`provenance.md`, `agent-specification.md`), the service standard, and the risk and control
standard.

## What it asks you

1. The capability it operates. If missing, it suggests
   [/architecture capability](capability.md).
2. The service that runs it, or whether it is a service of its own.
3. The contracts it consumes and produces.
4. Every action it can take in the world: write, send, order, spend. The skill is exhaustive
   here, because an action not listed has no guardrail.
5. Which actions are autonomous and which need human approval because they are irreversible or
   high-stakes.

## What it writes

| Artefact | Holds |
|---|---|
| Service page | The agent as a deployable unit: the building block it realises, and through it the capability it operates, and the team that operates it |
| `agent-profile.yaml`, beside that page | Identity, model, instructions, tools, skills, memory, allowed and forbidden capabilities, guardrails, workload identity, evaluation and provenance |
| Guardrails, in the profile | One per run-time limit, each with its tier (T0 to T3) and change path, and the control that holds it (`C-NNN`) where the catalogue registers controls |
| Contracts | One row per contract it consumes or produces, named by a port |

`/architecture check` validates the page and the profile beside it.

Each artefact carries a `provenance` envelope with `review_state: ai-raw`. The profile requires
provenance on every action the agent takes, and T0 and T1 guardrails enforced outside the
agent's editable code.

## Try it

```text
/architecture runtime-agent Specify a delivery-exception agent that reads carrier events,
reschedules deliveries and emails customers. Rescheduling is autonomous; refunds need approval.
```

## Related

- [/architecture service](service.md) is the skill for a conventional service.
- `standard/agent-native/` holds the principles and operating model the skill applies.
