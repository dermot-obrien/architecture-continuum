---
document_type: standards
title: "Product Operating Model Standard"
classification: internal
version: 1.0
status: draft
created: 2026-12-23
last_modified: 2026-12-23
owner: "Architecture Team"
provenance:
  origin: ai-generated
  review_state: ai-raw
triggers:
  - "Describing who is involved in a product, from strategy to account management"
  - "Assigning a product's roles to teams"
  - "Checking that a product can operate as an independent and coherent unit"
  - "Recording how a product relies on platforms and enterprise functions outside it"
  - "Mapping a product's roles to the capabilities they serve, and capabilities back to roles"
---

# Product Operating Model Standard

This standard describes the people side of a product: every role the product needs, from strategy to account management, which team holds each one, which capabilities each role serves, and how the product relies on what sits outside it. It joins four things the continuum already has or now gains: the product, the team, the capability, and the role between them. Its aim is that each product operates as an independent and coherent unit. Independent means it can be funded, staffed, priced, changed, run, measured and switched off on its own. Coherent means everything it needs to deliver its outcomes is either inside its boundary or reached through a contract, and one accountable lead answers for all of it.

The [Platform Standard](./platform-standard.md) makes the platform the unit of ownership and says a platform offers products (`PRD-NNN`), each with its own team. This standard is how that product's own organisation is written down. A team is an element of its own (see the [structuring ontology](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/structuring-ontology.md)); this standard adds roles and the assignment of roles to teams.

## 1. Terms

| Term | Meaning |
| :--- | :--- |
| Product | As [defined for the continuum](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/elements/product.md) (`PRD-NNN`) |
| Product boundary | What the product owns: its deployable units and their stores, its runtime boundary (a cloud account, subscription, project or cell), its cost and revenue labels, its public contract and documentation, its customers' data, its legal terms and its backlog |
| Role | A set of accountabilities in one area, with the decisions it may take, the things it owns and the capabilities it serves. A role is defined once per product and identified `RL-NNN`, unique in the workspace |
| Role assignment | A role given to a team for a period. Exactly one team is accountable for a role at a time; others, and agents, may be responsible for work in it |
| Area | One of the ten areas in section 3. Every product covers all ten |
| Reliance class | How the product relies on something outside its boundary (section 5) |
| Responsibility | How a role serves a capability: `accountable`, `realises`, `operates` or `provides` (section 7) |

## 2. Roles, not teams

A product's organisation is written as roles, and each role is assigned to a team. One team can hold many roles. A role has one accountable team at a time. This keeps the description true whether the product is run by one person or by several teams, and lets a role move between teams without rewriting the product's description: the assignment changes, the role does not.

Each role records:

| Field | Meaning |
| :--- | :--- |
| `id` | `RL-NNN` |
| `name` | The role's name, unique within the product |
| `area` | One of the ten areas |
| `kind` | `product`, `platform`, `specialist`, `enabling` or `enterprise` (section 4) |
| `accountable_for` | The outcomes the role answers for, in one or two lines |
| `decides` | The decisions it may take alone |
| `owns` | The artefacts and resources it owns, by identifier (`SV-NNN`, `SBB-NNN`, `DN-NNN` and so on) |
| `capabilities` | The capabilities it serves, each with its responsibility (section 7) |
| `works_with` | The other roles it works with, and what passes between them |
| `reliance` | For a role outside the product, its reliance class |
| `finops_persona` | The FinOps Foundation persona it plays, if any (section 6) |

Each assignment records the role, the team, whether the team is `accountable` or `responsible`, and the date it took effect.

### One accountable lead

One product role, the product lead, is single-threaded: its whole job is this product, and it is accountable across all ten areas. Every other product role answers to it on priorities, and it alone decides trade-offs between areas. The lead also owns the product's margin: its cost and its revenue read together.

### Agents

An agent may be responsible for work in a role. Only a team of people is accountable. Each agent that works in a role is governed by the role's accountable team, which answers for its decisions, its audit trail and what it changes. The product boundary is also the agent's context boundary, which keeps its context narrow and long-lived. The builder-side rules for agents are the [Agent Operating Model](../agent-native/operating-model.md).

## 3. The ten areas

| Area | Covers |
| :--- | :--- |
| Strategy | Why the product exists and for whom, its outcomes and measures, its offerings and prices, and the decision to fund, change or stop it |
| Architecture | Its patterns, building blocks and decisions, its reliances on what is outside it, and keeping its boundary whole |
| Design | Its public contract, developer or user experience, documentation and use of the brand |
| Build | Its code, tests and build artefacts |
| Deploy | Releasing and deploying it, its infrastructure as code, versions and flags |
| Operate | Running it: alarms, incidents, status, and the security of what runs |
| Cost maintenance | Engineering's side of cost: unit cost, idle cost, quotas, concurrency, cost guardrails, and the tags that let cost be read |
| FinOps | Finance's side of cost: budgets, the response to an anomaly, allocation of shared costs, showback, unit economics and forecasts |
| Revenue collection | Getting paid: prices, checkout, credits or invoices, refunds, failed payments, tax and payouts |
| Account management | Customers: onboarding, keys and access, plan changes, support, terms acceptance and notices |

A product description covers the areas in this order, so a gap shows as an empty row rather than a missing page.

## 4. Kinds of role

The kinds follow Team Topologies' team types and interaction modes.

| Kind | Team Topologies type | How the product works with it | Inside the product boundary? |
| :--- | :--- | :--- | :--- |
| `product` | Stream-aligned | It is the product | Yes |
| `platform` | Platform grouping | X-as-a-Service, through a contract the product pins | No |
| `specialist` | Complicated subsystem | X-as-a-Service, or collaboration for a limited time | No |
| `enabling` | Enabling | Facilitation: standards, practices and coaching | No |
| `enterprise` | None | Governance: funding, legal entity, finance, procurement, brand | No |

The product roles are the product's own. A product that needs a capability a platform already offers consumes it, as the platform standard says; it does not build its own copy.

## 5. Reliance classes

Every role outside the product carries one reliance class. The class says how the product depends on it, and what the product writes down so that the dependency stays visible and deliberate.

| Class | Means | The product records |
| :--- | :--- | :--- |
| `owned` | Inside the product boundary. Used for every product role | Where it lives, by identifier |
| `contracted` | Provided through a published, versioned contract the product pins, under the platform standard's consumption model. Another provider of the same contract could stand in | The contract and the version pinned |
| `shared-service` | Provided by a platform or the enterprise without a contract shaped for the product, such as the organisation's sign-in, a shared domain or shared delivery tooling | What it couples, and how it would be made a contract or taken inside the boundary |
| `licensed` | Intellectual property or a pinned artefact the product uses on the enterprise's terms, such as a core library | What is used, and how it is pinned |
| `governed` | An enterprise function that governs the product and is not on its running path, such as funding, finance or legal counsel | Why it is not on the running path |

A product is coherent when nothing on its running path is `governed`, every `shared-service` on the running path has a note on how it would become a contract, and every `contracted` reliance names its contract.

## 6. FinOps personas on the product's roles

The FinOps Foundation's personas are groups of stakeholders, not job titles, and in a small organisation one person plays several. Here they are played by roles: the product lead plays the product persona and owns the budget; the product's engineering roles play engineering; the FinOps practitioner is usually an enabling role; finance, procurement and leadership are enterprise roles. The product is a FinOps scope in the 2026 framework's sense, read through its runtime boundary and the tags of the [Deployment Traceability Standard](../runtime/standard-deployment-traceability.md).

## 7. Roles and capabilities

A capability has a technology side and a people side. Its technology is realised by an ABB: the ABB's `realises_capabilities` is the stored direction, and the capability's `realised_by_abbs` reads it back. Its people side is served by roles in the same way: the role's `capabilities` is the stored direction, and the capability's `served_by_roles` reads it back. So a capability can be read down to its technology through its ABBs, and across to the people who answer for it through its roles, and each role can be read to the capabilities it serves.

| Responsibility | The role |
| :--- | :--- |
| `accountable` | Answers for the capability working as the product needs it. Every capability a product relies on has one accountable role in that product |
| `realises` | Builds the technology that realises it, the SBBs of its ABB |
| `operates` | Runs what realises it, or runs the process the capability needs, such as billing or onboarding |
| `provides` | Provides the capability to the product from outside its boundary, as a platform or specialist role |

A capability can be served by roles in several products, and by one platform role that provides it to all of them. The capability's `team` stays the team that owns its people, process and policy for the enterprise, usually the providing platform's team; the roles show how each product takes it up. Where a product realises a capability inside its own boundary, rather than consuming it from the providing platform, its own roles carry `realises` and `operates`, and that choice is a note in the product's reliances.

The two directions agree: a role that names a capability is named back in the capability's `served_by_roles`, and the reverse.

## 8. The independence and coherence check

The [Platform Standard](./platform-standard.md) asks that a platform be run as a product. This check asks the same of a product's organisation. A product passes when:

1. It has its own runtime boundary (a cloud account, subscription, project or cell), and nothing inside it depends on an enterprise-level identifier.
2. Its cost is readable on its own, from that boundary and its tags.
3. Its revenue is readable on its own, from a payment account or ledger of its own.
4. Its customers' data lives only in its own stores.
5. Its public contract, documentation and host names are its own, or reach it through a contract.
6. Its code and infrastructure are in separable paths, and each build names every input it pulls from elsewhere.
7. Every role has an accountable team, and the roles customers notice first (operation, revenue collection, account management) have a named backup.
8. Every role outside the product has a reliance class, and every `shared-service` on the running path has a note on how it would become a contract.

A product description records the check's result, check by check. A failed check is an improvement for the product's backlog.

## 9. Writing a product's operating model

Each product has a folder of its own, holding its product page. Its operating model is three pages in that folder, or in a folder inside it for one of the product's services:

| Page | Holds |
| :--- | :--- |
| Organisation view | Everything below |
| Roles and responsibilities | Each role's responsibilities, the decisions it takes alone, and the roles it works with, with what passes between them; and the mode in which the product's roles work with each role outside it |
| Roles and capabilities | The roles' capabilities with their responsibility, in both directions: role to capabilities, and capability to roles |

The organisation view holds, in order:

1. The product boundary, by identifier.
2. A diagram: the product's roles by area inside its boundary, the roles it relies on outside it with their reliance class, and the enterprise roles that govern it.
3. One section per area, each a table of the roles acting in it: role, kind, accountable for, owns or relies on, reliance class.
4. The reliances outside the boundary: provider role, what is used, contract or handle, class, and the note the class asks for.
5. The role assignments: today, and as proposed where it differs.
6. A RACI for the decisions that cross roles only, such as setting a price, changing the public contract, applying infrastructure, raising a budget, refunding a customer and stopping the product. Every other decision is in a role's `decides`.
7. The independence and coherence check's result.
8. The decisions left to the product's owner.

The capability pages name their roles in `served_by_roles` and in a section beside the one that names their ABBs. The ontology carries roles and assignments as `Role` and `RoleAssignment` (`standard/ontology/architecture.schema.json`), for a workspace that keeps them as data as well as on the page.

## 10. Sources

Checked on 23 December 2026.

| Source | What this standard takes from it |
| :--- | :--- |
| Skelton and Pais, Team Topologies, second edition (2025): [the authors' note on the edition](https://teamtopologies.com/news-blogs-newsletters/2025/8/27/beyond-the-machine-team-topologies-second-edition-and-the-future-of-humane-high-performing-organizations) and [key concepts](https://teamtopologies.com/learn) | The four team types and three interaction modes behind the role kinds; a platform as a grouping of teams; cognitive load as a design principle |
| [Team Topologies for the AI age](https://teamtopologies.com/news-blogs-newsletters/team-topologies-for-the-ai-age-stewardship-of-value-flow) (2026) | Each agent governed by a long-lived team accountable for its decisions; narrow, long-lived boundaries for agents |
| [Navigating the autonomy spectrum](https://teamtopologies.com/news-blogs-newsletters/navigating-the-autonomy-spectrum-tailoring-product-ownership-with-team-topologies) (Team Topologies) | Stream-aligned teams have a dedicated product owner and sit closest to the margin; platforms reach products by showback or chargeback |
| [How we scaled Alexa: one problem, one leader](https://blog.kindel.com/2025/04/14/how-we-scaled-alexa-one-problem-one-leader/) (2025) and AWS's [two-pizza teams](https://aws.amazon.com/executive-insights/content/amazon-two-pizza-team/) | One single-threaded leader per product; part-time ownership fails; team boundaries follow the architecture |
| AWS DevOps Guidance, [OA.STD.6, ownership of the entire value stream](https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/oa.std.6-provide-teams-ownership-of-the-entire-value-stream-for-their-product.html) | Build, deploy and operate inside the product; central functions enable rather than oversee |
| Cagan, Transformed (2024), and the [SVPG FAQ](https://svpg.com/transformed-faq) | Products given outcomes rather than features; roles laid over today's people without a reorganisation |
| FinOps Foundation, [personas](https://www.finops.org/framework/personas) (2025) and the [2026 framework](https://www.finops.org/insights/2026-finops-framework/) | Personas as stakeholder groups played by roles; a product as a FinOps scope |
