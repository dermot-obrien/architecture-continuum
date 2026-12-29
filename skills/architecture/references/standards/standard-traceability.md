---
document_type: standards
title: "Traceability & Hierarchy Standard"
classification: internal
version: 1.0
status: draft
created: 2024-10-01
last_modified: 2026-12-22
owner: "Architecture Team"
triggers:
  - "Linking between any architectural layers"
  - "Maintaining the unified hierarchy"
  - "Creating traceability matrices"
---

# Traceability & Hierarchy Standard

This standard defines how all architectural layers—from Strategic Outcomes to Runtime Services—reference each other to maintain a "Golden Thread" of traceability.


## 1. The Unified Hierarchy

All artefacts must be linked according to the following downward and upward traceability rules:

| Source Layer | Target Layer | Relationship |
| :--- | :--- | :--- |
| **Enterprise** | Band | Enterprise *holds* ordered Bands. |
| **Band** | Platform | Band *holds* Platforms, in order; a Platform depends only on Platforms in its own Band or a lower one. |
| **Organisation Unit** | Platform | Organisation Unit *groups* Platforms by membership; it adds no dependency. |
| **Outcome** | Platform | Outcome *is owned by* a Platform. |
| **Outcome** | Capability | Outcome *requires* Capability to be achieved. |
| **Use Case** | Outcome | Use Case *supports* the realisation of the Outcome. |
| **Use Case** | Pattern | Use Case *is realised by* an architecture Pattern, whose steps need ABBs. |
| **Platform** | ABB | Platform *holds* ABBs (ABB `platform`). |
| **Platform** or **Product** | Bounded Context | Platform or Product *may contain* Bounded Contexts (context `part_of`). |
| **Platform** | Capability | Platform *provides* Capabilities. |
| **Platform** | Layer | Platform *has* its own ordered Layers; an ABB names the one it sits in. |
| **Bounded Context**| SBB, Service, Store | Bounded Context, where one is used, *contains* the SBBs, Services and Stores that share its model (`part_of` on each). |
| **Bounded Context**| Bounded Context | Bounded Context *relates to* others on the context map (`relationships`); Platform and Team dependencies are derived from what ABBs require, and from it. |
| **Capability** | Team | Capability's people, process and policy *are owned by* a Team (`team`), defined by Delivery Planning. |
| **Capability** | Value stream stage | Capability *enables* a stage of a value stream (`enables_value_stream_stages`, optional). |
| **ABB** | Capability | ABB *realises* the Capability's technology (`realises_capabilities`). |
| **ABB** | SBB | SBB *is a concrete realisation* of the ABB. |
| **SBB** | Service | Service *is the runtime manifestation* of the SBB. |
| **Service** | Bounded Context | Service *is part of* at most one Bounded Context (`part_of`). |
| **Service** | Team | Service *is operated by* a Team (`operated_by`). |
| **Service** | Build artefact | Service *ships* Build artefacts (`artefacts`, artefact `ships`). |
| **Build artefact** | Build artefact | Build artefact *includes* the artefacts built into it (`includes`). |
| **Running resource** | Service, SBB, Build artefact, Deployment node | A running resource *carries* the catalogue's identifiers as tags, and a deployment record *names* the build it runs ([Deployment Traceability Standard](runtime/standard-deployment-traceability.md)). |
| **Consideration** | Capability / ABB / SBB / Pattern | Consideration *affects* the artefacts whose definition waits on its question. |
| **Consideration** | Decision Record | Consideration *is resolved by* one Decision Record. |
| **Pattern** | Capability | Pattern *realises* the Capabilities named in its `realises` front matter. |


## 2. Linking Conventions

### 2.1 File-Based Traceability (Markdown)
Use folder-relative paths for all links between artefacts. Do not link to `index.md` files explicitly.

**Example Link (Service to SBB):**
`[SBB-003 Policy Decision Service](../../building-blocks/solution-building-blocks/SBB-003/)`

### 2.2 Metadata Traceability (YAML)
Every artefact must include its parent or related IDs in its front matter or metadata tables to allow for automated matrix generation.


## 3. Maintenance Rules

1.  **Orphan Prevention**: No ABB, SBB, or Service should exist without a link to its parent layer. No Consideration should exist without at least one artefact it affects.
2.  **Linguistic Consistency**: If a term is defined in a Bounded Context, it must be used consistently in the child ABBs and Services.
3.  **Cross-Context Linking**: Links between Bounded Contexts must only happen at the ABB Interface level.


## AI Agent Self-Verification Checklist

1. [ ] **Golden Thread**: Can you trace the current artefact back to a Strategic Outcome?
2. [ ] **Folder-Relative**: Are all links relative to the file location?
3. [ ] **No index.md**: Did you verify that no link ends in `index.md`?
4. [ ] **Metadata Alignment**: Does the artefact's metadata table match the IDs in the linked files?
