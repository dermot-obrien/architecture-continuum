---
document_type: standards
title: "Bounded Context Standard"
classification: internal
version: 1.0
status: draft
created: 2026-03-07
last_modified: 2026-03-07
owner: "Architecture Team"
triggers:
  - "Defining a new technical boundary"
  - "Assigning ownership to a product team"
  - "Organising ABBs into solution domains"
---
# Bounded Context Standard

This standard defines the rules for establishing **Bounded Contexts** (Solution Space). A Bounded Context is the boundary within which one domain model and one ubiquitous language hold (Eric Evans, *Domain-Driven Design*, 2003).

### Where it fits

A Bounded Context is optional. It sits beside the line from Capability to ABB to SBB to Service, not on it: it is a boundary drawn inside one Product or Platform, around the SBBs, services and data stores that share one model and language. It answers two questions: which code shares this model, and who alone may write this data.

Use contexts when two or more models meet inside one product or platform, so that a word means different things in different parts of it or one part must not write another's data. Do not write one that repeats a capability group, or that covers the whole of a product or platform with a single model: it says nothing the product, platform or capability does not. A product of one codebase cut into packages, each with its own model and an enforced boundary, is the usual case for several.

That a context belongs to one product or platform is this framework's rule, not Evans's.

## 1. File Structure
Each Bounded Context is a folder named by its identifier, containing an `index.md` file:
```
contexts/
  BC-001/
    index.md            # The context definition
```

## 2. Context Metadata
| Property | Value | Notes |
| :--- | :--- | :--- |
| **Context ID** | `BC-NNN` | Unique identifier (e.g., `BC-001`). |
| **Context Name** | Name | e.g., "Identity & Access", "Inventory". |
| **Product or Platform** | `PRD-NNN` or `PL-NNN` | What the context is inside (`part_of`), exactly one. |
| **Owner Team** | Team Name | The specific team responsible for the model. |
| **Subdomain Type**| Core / Supporting / Generic | Strategic importance of the context. |
| **Relationships** | `relationships` | Its place on the context map: each related context, the pattern and this context's role (section 7). |


## 3. Linguistic Boundary (Ubiquitous Language)
Every Bounded Context must define its **Ubiquitous Language**:
- **Terms**: List key entities and their specific meaning within *this* context.
- **Ambiguity Prevention**: Explicitly state how terms in this context differ from other contexts (e.g., "Principal" in Identity vs. "Principal" in Finance).


## 4. Structural Rules
- **Containment**: An **SBB**, service or data store belongs to at most one Bounded Context, and names it in `part_of`. Where a product or platform uses contexts, each of its SBBs, services and stores names one. An **ABB** names its platform, not a context; an ABB whose `part_of` names a context is the earlier form and is still read.
- **Independence**: A bounded context is a boundary of meaning and ownership, not a deployment, and it is not independently deployable. Its deployable units (services) are what is built, deployed and tested independently of others.
- **Interfaces**: Interactions between contexts MUST occur via standardised interfaces (APIs, Events) declared as ports on the building blocks.


## 5. Relationship to Product and Platform

A Bounded Context belongs to exactly one **Product (`PRD-NNN`)** or **Platform (`PL-NNN`)**. The Product or Platform provides the strategic ownership, capability grouping, and consumption model. The Bounded Context provides the linguistic and structural boundary where a specific domain model is valid.

Most need no bounded context recorded, because their own boundary is the boundary of their one model. Contexts are recorded when distinct models with different ubiquitous languages coexist inside one.


## 6. Relationship to Capabilities
A Bounded Context is not a step between a Capability and the ABB that realises its technology: the ABB names the capability directly. The capabilities a context serves can be read from the ABBs its SBBs realise (`realises_capabilities`, derived). A context may cross several capabilities, and a capability may cross several contexts.


## 7. The Context Map

Each context records its relationships with the contexts it works with in `relationships`: the context (`with`), the pattern (anti-corruption layer, open host service, published language, conformist, customer and supplier, partnership, shared kernel or separate ways) and its own `role`. Together they are the context map. A context whose `role` is `downstream` or `customer` depends on the context it names in `with`; `upstream` or `supplier` is the reverse; `peer` records no dependency. Platform dependencies are read first from what ABBs require of ABBs on other platforms; the context map adds to them where the contexts sit on platforms. Team dependencies are read the same way, through the teams that operate each context's deployable units ([the structuring ontology](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/structuring-ontology.md)). A platform may depend only on platforms in its own band or a lower one, so a relationship that makes a context depend on one in a higher band is a finding.

## AI Agent Self-Verification Checklist

1. [ ] **Ownership**: Is there a single, clear team assigned to this context?
2. [ ] **Needed at all**: Do two or more models meet inside this product or platform, and does the context link back to it (`PRD-NNN` or `PL-NNN`)?
3. [ ] **Linguistic Check**: Are the 5-10 most important domain terms defined?
4. [ ] **Membership**: Does every SBB, service and data store inside the boundary name this context in `part_of`?
5. [ ] **Context Map**: Does `relationships` name every context this one depends on or serves, with the pattern and its role?
