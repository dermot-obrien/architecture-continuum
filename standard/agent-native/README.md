<!--
SPDX-FileCopyrightText: 2026 Dermot O'Brien
SPDX-License-Identifier: CC-BY-4.0
-->
# Agent-Native Architecture

This standards area defines how the framework operates when **the majority of engineers
and architects are AI agents** rather than humans. It does not replace any existing layer
(strategy, platforms, capabilities, contexts, building-blocks, runtime) — it
**builds on them**, changing how they are *enforced and consumed* so that agents can author,
verify, and operate the architecture safely.

It is deliberately **domain-agnostic**: nothing here is specific to any industry or
workspace. Domain workspaces (e.g. a trading platform) apply these standards and supply
their own worked examples.

## Why a separate area

The rest of the framework is justified by *human* limits — cognitive load, coordination
cost, team boundaries, a portal someone browses, a review board someone sits on. When the
workforce is agents, the binding constraints change: **context window, cost of
verification, blast radius, and drift rate**. The same boundaries survive (they matter
more), but a human-optimised *implementation* degrades — trace links rot uncaught, prose
contracts get guessed at, review becomes a rubber stamp, and agent-speed generation
outruns manual upkeep.

| Dimension | Human-optimised | Agent-optimised |
|---|---|---|
| Binding limit | team cognitive load | context window + cost of verification |
| Boundary rationale | "small enough for a team to hold" | "small enough to load and independently verify" |
| Trust | trust the author, spot-check | zero-trust, adversarially verify |
| Source of truth | code; docs lag | the catalogued artefact / contract; code is derived |
| Governance | review forums | automated gates + adversarial agent review; humans escalate |
| Safety | trust + post-hoc audit | blast-radius containment as the primary axis |
| Docs | prose for onboarding | retrievable structured units, machine-checked |

## What it adds (and what it does NOT)

Most of what an agent-native architecture needs **already exists** in the framework. This
area only adds the parts that don't:

| Need | Already provided by | This area adds |
|---|---|---|
| A queryable model of the architecture | the **front matter catalogue** (`standard/schemas/v1.1.0/`) and the architecture check | nothing — reuse it; it *is* the graph |
| Traceability / golden thread | **Traceability Standard** + envelope relations | nothing — reuse it |
| Guardrails | **controls** (`C-NNN`) in the [register of risks and controls](../standard-risk-control.md) | reversibility **tiers** + capability scoping (in [operating-model](operating-model.md)) |
| Decisions / change seam | Decision Records, and architecture states for a planned change | nothing — reuse it |
| **AI-authorship provenance** | — | the **[provenance](provenance.md)** envelope extension |
| **Agent execution model** | — | the **[operating model](operating-model.md)** (author → verify → reconcile) |
| **Contracts bound to running code** | `api` / `service` kinds, and ports that name a contract | the **[executable-contracts](executable-contracts.md)** discipline |
| **Runtime drift control** | the static architecture check | **[continuous reconciliation](reconciliation.md)** |

## Two kinds of agent

An agent-native workspace has **two segmentations of agent**, and both do work:

- **Builder agents** do architecture + engineering — they author artefacts, contracts, and
  code *up to and including a deployable*. Governed at **build-time** (CI gates).
- **Runtime agents** are *deployed services* that do functional domain work in the live
  system and take actions in the world. Governed at **run-time** (action gates +
  reconciliation).

**Builders build runtime agents.** Same principles, two enforcement planes. See
[`agent-types.md`](agent-types.md) — read it early; it frames everything else.

## Where it sits on the continuum

Agent-native adds no model of its own. A runtime agent is a [service](../elements/service.md), with its [agent profile](agent-specification.md) as `agent-profile.yaml` beside the service's page. Its guardrails are in the profile, each naming the control that holds it where the catalogue registers controls. The [provenance envelope](provenance.md) is in the front matter of every page and in the profile. `/architecture check` validates the page and the profile.

## Contents

| Standard | Purpose |
|---|---|
| [`agent-types.md`](agent-types.md) | **Builders vs runtime agents** — the two planes, their symmetry, lifecycle, and catalogue representation. |
| [`agent-specification.md`](agent-specification.md) | **The agent component set** — model, instructions, tools, skills, memory, capabilities, guardrails, identity/auth, eval — mapped to MCP / A2A / OASF / SKILL.md / OWASP. Schema: [`agent-profile.schema.json`](../schemas/v1.1.0/agent-profile.schema.json). |
| [`principles.md`](principles.md) | The nine commitments an agent-native workspace upholds (apply on both planes). |
| [`operating-model.md`](operating-model.md) | The author → verify → reconcile loop, capability-scoped agents, and human-escalation by reversibility. |
| [`provenance.md`](provenance.md) | The AI-authorship envelope extension (origin / authored-by / review-state / verified-by). |
| [`executable-contracts.md`](executable-contracts.md) | Refining contracts into runnable contracts + invariants + consumer-driven tests bound to code. |
| [`reconciliation.md`](reconciliation.md) | Standing loops that prove the catalog == reality and open work on drift. |

## The one rule that ties it together

> **The catalogued artefact (and its contract) is the source of truth; code is a verified
> projection of it. Agents author against the model, verify adversarially, and a human is
> touched only when reversibility runs out.**
