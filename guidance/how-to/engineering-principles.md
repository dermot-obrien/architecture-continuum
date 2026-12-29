---
title: "Continuum Engineering Principles"
sidebar_label: "Engineering principles"
status: Draft
version: "0.1"
last_modified: "2026-12-15"
author: "Dermot O'Brien"
provenance:
  origin: ai-generated
  review_state: ai-raw
---

# Continuum Engineering Principles

These principles keep conceptual architecture (ABBs and patterns), concrete design (SBBs and ports), and source code aligned in both directions, whether you are adding behaviour or recording code that already exists. The workflow they sit inside is the [playbook](../playbooks/playbook.md). The Architect authors the pages. The Builder implements one solution building block and records the trace from the code back to that page.

`AGENTS.md` sends every agent here before they change code. Sections 1 to 3 are the chain. Section 4 is what you do.

## 1. The continuum ladder

Every production behaviour is owned by one solution building block. The traceable chain is:

```text
Architecture pattern (local roles, ABBs, architecture patterns)
  └─► ABB (responsibility + technology-neutral ports)
        └─► SBB (concrete technology realisation + ports)
              └─► Code interface (Protocol / ABC / interface per SBB port)
                    └─► Key implementing class(es)
                          └─► Module / package & deployable Service
                                └─► Exposed endpoint / wire contract (when remote)
                                      └─► Contract & integration tests
```

The SBB page records the boundary of that chain: its ports, the modules and deployable that run it, and its key classes. A helper inside a key class is not a separate link in the chain. Code references go on the SBB page. An ABB does not carry them.

- An architecture pattern arranges local roles, architecture building blocks, and architecture patterns. A reference architecture arranges local roles, solution building blocks, and reference architectures. A solution architecture is one consumer's instance of reference architectures. A collaboration is an arrangement of architecture building blocks, solution building blocks, named technologies, or any pattern type. Say what each contained element is doing: which solution building block realises an architecture building block, which ports connect, and which architecture building block choice is still open.
- Every SBB names its implementing module or modules and the deployable service, or externally managed product, that runs it. One deployable service may realise more than one SBB.

## 2. Ports, interfaces, and exposed services

- Use a port where an SBB meets a caller or an external system. Name what the SBB offers and what it requires.
- A port you add or change maps to a code interface. In Python that interface is a `Protocol` or an `ABC`. In Java or TypeScript it is an `interface`. An existing port with no interface is a gap: record the gap on the SBB page, and leave the code without an interface it does not have.
- An exposed endpoint you add or change traces to a catalogued SBB port. Name the wire contract, the handler class or binding, and the contract test.
- A helper used only inside a key class gets no interface of its own. Use ordinary constructor injection where a dependency is swapped or tested.

## 3. Classes

- Put domain logic, orchestration, ports, and adapters in classes.
- Where a language or framework requires a module-level entry point (a CLI command, an HTTP handler factory, a React component, a migration), keep that entry point as a thin shim that calls an owning class.
- The SBB page names the boundary ports, the module and deployable, and the key classes: orchestrators, port implementations, and adapters. A supporting class stays inside its owning key class, with no catalogue row and no diagram box.

## 4. What an agent does

A Builder implements one solution building block from the packet `/architecture brief` compiles. It stops when the work needs a change to an architecture building block, a port contract, or a pattern, and that change belongs to the Architect. [Architect and Builder](../playbooks/architect-and-builder.md) is the split.

These six rules are the procedure.

<!-- engineering-rules -->
1. Production behaviour is owned by one solution building block (SBB). Name the code on that SBB's page under `docs/architecture/solution/sbbs/`. Do not put a code reference on an architecture building block (ABB).
2. When no SBB owns the behaviour, the Architect adds the SBB page, and the ABB page when no ABB states that responsibility. The Builder stops and returns that gap. Add an ADR when the new block is a decision. Leave a bounded context, a capability, or a cross-cutting sub-block off the page unless the person asked for that page.
3. Update the SBB page in the same change when you add or change a port, an exposed endpoint, a module or deployable mapping, or a key class. A port is an Integration Points row backed by a `Protocol` or `ABC` in code. An exposed endpoint names its port, its wire contract, its handler, and its contract test. A key class is an orchestrator, a port implementation, or an adapter: an Internals part with a `py:package.module:Object` reference and the test that holds it. When the boundary is new, write the port and the key class on the SBB page before the implementation. Where an Architect and a Builder split the work, the Architect owns the SBB page and makes this update from the references the Builder returns.
4. A helper used only inside a key class the page already names gets no catalogue row and no code interface. A bug fix or refactor inside that class leaves the page unchanged when the port, the endpoint, the module mapping, and the class's responsibility are unchanged. Run the tests.
5. Do not invent a reference, a port, or an interface the code does not have. Record a gap as a gap.
6. Run `python scripts/catalog.py --check` before you commit a change that touches a catalogue page or a code reference. Every `py:` reference must resolve. The check does not notice code the page never names, so rule 3 is what puts a new key class on the page.
