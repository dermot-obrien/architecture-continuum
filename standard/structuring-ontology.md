# The structuring ontology

The structuring ontology is the set of concepts that place every architecture element in a business: which part of the business it serves, which platform provides it, how it is built and run, who owns it, and how it differs from one state of the architecture to the next. It applies to any business. It assumes nothing about how a business is organised, so band names, layer names and the kinds of organisation unit are values a business chooses, not part of the schema.

This page leads the continuum. [The continuum](continuum.md) defines each level in depth, and the front matter schemas in [`standard/schemas/`](schemas/) record it; where either says something different from this page, this page says how they are to change.

## The picture

![The structuring ontology in three columns with a strip below. Technology: layer, ABB, SBB, deployable unit and deployment node. Model, product and data: the optional bounded context, product, and store. Business: enterprise, band, organisation unit, platform, capability with its three levels, and team. The strip holds the architecture state and the changes it lists. Each relationship is drawn with its cardinality](structuring-ontology.svg)

The source is [`structuring-ontology.drawio`](structuring-ontology.drawio), an uncompressed draw.io file. The SVG is generated from it by `node scripts/generate-structuring-ontology.mjs`, and CI fails when the two differ, so change the draw.io file and regenerate rather than editing the SVG.

## How to read it

The picture has three columns and a strip below them. Business, on the right, says what the business must be able to do and who owns it. Technology, on the left, says how it is built and where it runs. The seam between them is the link from a capability to the architecture building block that realises its technology. Between them sit the product a consumer uses, the optional bounded context and the store. The strip is change: the states the architecture passes through, and what differs from one to the next. A change can name any element above it.

Read each arrow from its source: an ABB belongs to exactly one platform, which holds zero or more ABBs. The cardinality nearest an element counts that element. A dashed line is derived from other links and never stored.

## What depends on what

The continuum depends on no other framework. It describes an architecture, and an architecture can be read, checked and assessed without knowing who will build it or when.

Planning and work depend on it, not the other way round. A roadmap says which changes happen in which period; a piece of work says what someone is doing now. Both act on something, and when the work is done, that thing has changed. Here the thing is an architecture, so a plan names the elements, states and changes on these pages, and nothing on these pages names a plan. Any planning or work tool can be used this way. [Planning and delivering an architecture](../guidance/how-to/planning-and-delivery.md) says what the continuum offers one.

The skills use a shared packaging format and installer, `bundle.json` and `skills.mjs`, which come from another repository. That is how they are shipped. It carries no concepts and the definitions here do not rely on it.

## The business side

### Enterprise, band and organisation unit

An enterprise is one business: in TOGAF's sense, any collection of organisations that has a common set of goals. It owns the identifier space and the bands. A repository holds as many enterprises as the business chooses, usually one.

A band is a stratum of the enterprise's platforms, ordered from 0 at the bottom. A platform depends only on platforms in its own band or a lower one, and only through their contracts. The band is where the platform-of-platforms shape lives: foundation and shared services low, data and domain platforms above them, products and experience at the top. The names are the business's own, and a business may adapt the [reference set of bands](platforms/platform-standard.md#17-bands-order-and-layers) that the continuum offers.

An organisation unit is how the business is managed, kept apart from how its platforms are layered. A unit is part of the enterprise, may be part of another unit, and groups platforms. It only lists membership, so a business can start with no units, or one unit holding everything, and later split into autonomous divisions by adding units and moving platforms between them, without renaming or moving any other element. Its kind (division, segment, team of teams) is a label, not a type.

Bands and organisation units are separate because they answer different questions. A band says what may depend on what; a unit says who manages and funds it. Mixing them, so that the platform layers follow the organisation chart, means every reorganisation rewrites the architecture.

### Platform

A platform is a team-owned, self-service unit that provides capabilities to its consumers and holds the building blocks that realise them. It sits in one band, with an order within the band, and has its own layers inside it. A platform's dependencies on other platforms are read from what its building blocks require of blocks on other platforms, and from the context map where bounded contexts are used, not written by hand, and checked against band order.

### Product

A product is what a consumer asks for and uses, offered by one platform and answered for by one team. It requires capabilities and runs deployable units. A bounded context may sit inside it. It is where the business side and the technology side meet for a consumer: the capabilities say what it needs to be able to do, and the units say what runs. [The continuum](continuum.md#product) defines it in depth.

### Capability

A capability is what the business must be able to do, in business terms. Capabilities have three levels: a capability area (L1), a capability group (L2) and a capability (L3), each linked to its parent. A platform provides it.

A capability has five facets: people, process, policy, information and technology. Its `components` record them (`people`, `processes`, `policy`, `information` and `technology`), with `organisation`, after TOGAF, naming who governs it. They split across the picture. Its technology goes left: an ABB realises it, usually at L3 and allowed at any level, as the capability's technology arm. Its people, process and policy go right, to the team that owns them. The team owns the process, so people and process sit within the team, and the capability's technology sits with its ABB.

### Team

A team owns the people, process and policy of the capabilities it serves, and operates the deployable units that realise them: it runs them and resources running them, with people, budget and on-call cover. The continuum records a team's identity and what it owns and operates. Its people's names, capacity and time belong to whatever plans its work. A team has a type, taken from Team Topologies: stream-aligned, platform, enabling or complicated-subsystem.

### Role

A role is a set of accountabilities in one of ten areas of a product, from strategy to account management, with the decisions it takes, the artefacts it owns and the capabilities it serves. A capability's technology is realised by an ABB and its people side is served by roles, so a capability reads down to its technology and across to its roles in the same way. A product's organisation is written as roles, and each role is assigned to a team: one team can hold many roles, and one team is accountable for a role at a time. An agent may be responsible for work in a role, governed by the accountable team, and is never accountable itself. A role outside the product carries a reliance class saying how the product depends on it. The [Product Operating Model Standard](platforms/standard-product-operating-model.md) defines the areas, the kinds and the classes, and the check that a product operates as an independent and coherent unit.

## Beside the line: bounded context and context map

A bounded context is a boundary of meaning and ownership, in Evans's sense: one model and one language hold inside it. It is optional, and it is not a step between a capability and its ABB. A product or platform uses contexts where several models meet inside it; each context is part of one product or platform, holds the SBBs, deployable units and stores that share its model, and relates to other contexts. Those relationships are the context map.

Dependencies between platforms, and between teams, are derived. Their source is what ABBs require of ABBs on other platforms, and the context map adds to it where contexts are used.

## The technology side

A layer is a stratum inside one platform, ordered within it, such as experience, application, domain, data and infrastructure. Layer names are the platform's own. An ABB sits in one layer of its platform and uses only lower ones.

An architecture building block (ABB) belongs to one platform, sits in one layer and realises one or more capabilities. A solution building block (SBB) realises ABBs and reads its layer from them.

A deployable unit is what is built, deployed and run: the continuum's service kind. It realises SBBs, is part of one bounded context where contexts are used, is deployed to deployment nodes and owns its stores. One team operates it. Its layers are read from the SBBs it runs, so one unit may span several.

A deployment node is where a unit runs: account, region, runtime and scaling. A store is data a unit owns, hosted on a node; any other writer goes through the owning unit's contract.

## Team dependencies follow technology dependencies

Teams depend on each other where the things they operate depend on each other. Team A depends on team B when a deployable unit that A operates realises a building block that requires one behind a unit B operates, or, where bounded contexts are used, sits in a context that depends upstream on a context whose units B operates. The team dependency is therefore derived, not stored, and it changes when the technology changes, not when someone edits a team record.

The direction is the reverse Conway manoeuvre. Conway observed in 1968 that a system's structure mirrors the communication structure of the organisation that builds it; LeRoy and Simons named the deliberate reverse use of it in 2010. Design the technology first, meaning the building blocks, what they require, the layers and any bounded contexts, and then shape teams so that each team's dependencies match it.

What is stored on a team dependency is its intended interaction mode, from Team Topologies: X-as-a-Service, collaboration or facilitating. The context-map relationship underneath suggests the mode. An open host service, published language, customer-supplier or conformist relationship reads as X-as-a-Service; a partnership or shared kernel reads as collaboration. Facilitating has no technology dependency under it, because an enabling team operates no units. That correspondence is this bundle's proposal, not something the sources state.

The model can be checked for alignment. A bounded context whose units are operated by more than one team is split ownership. A stored mode with no technology dependency under it, other than facilitating, is a team dependency the technology does not explain. A mode that does not match the relationship under it is a mismatch to resolve. A collaboration that stays in place suggests a context boundary in the wrong place.

## Change: states and what differs between them

An architecture state is one whole architecture at one point: the current one, a transitional one the business could stay at, or a target. Each later state names the one it follows and lists its changes: an element added, changed or removed. A change can name an element at any level, a product or a capability as much as a building block or a service, and can name the changes that must come before it.

States have an order and no dates. What is in a state is read, never listed: it is the state before it with the changes applied. When a state is reached it becomes the current one and keeps its list as the record of how the architecture got there. The [Architecture State Standard](states/standard-architecture-state.md) has the rules.

## Words

The business-wide strata are bands and the strata inside a platform are layers. Current usage keeps layer for a logical stratum and tier for a deployment one: Microsoft's N-tier style divides an application into logical layers and physical tiers. Tier is avoided here because it already has other meanings in these bundles. Gerben Wierda warns that enterprise layers are rarely independent, "a web, not a tree, nor a layer cake", which is why the rule on bands and layers is about the direction of dependency only.

The platform-of-platforms shape has no single originator. It joins platform architecture research (Gawer and Cusumano; Baldwin and Woodard; Yoo, Henfridsson and Lyytinen), layered platform strategy (Thoughtworks' three layers) and platform engineering (Bottcher's digital platform, Team Topologies' thinnest viable platform and its platforms within platforms, the CNCF platforms white paper).

## Each concept

| Concept | Links | Rule |
|---|---|---|
| Enterprise | has 1..* bands | The business context the other elements belong to |
| Band | part of 1 enterprise; holds 0..* platforms; `order` | A platform depends only on platforms in its own band or lower ones, through their contracts |
| Organisation unit (optional) | part of 1 enterprise; part of 0..1 unit; groups 0..* platforms | Membership only, so units can be redrawn without changing any other element; its kind is a label |
| Platform | in 1 band, with `order`; has 1..* layers; holds 0..* ABBs; contains 0..* bounded contexts; provides 0..* capabilities | Its dependencies are read from what its ABBs require, and from any context map |
| Product | offered by 1 platform; requires 0..* capabilities; runs 0..* deployable units; contains 0..* bounded contexts; answered for by 1 team | What a consumer uses |
| Layer | part of 1 platform, with `order`; holds 0..* ABBs | Inside a platform, a layer uses only lower layers |
| Bounded context (optional) | part of 1 product or platform; holds 0..* SBBs, deployable units and stores; relates to 0..* contexts | Its relationships are the context map |
| Capability | level area, group or capability; parent 0..1; provided by 0..1 platform; technology realised by an ABB; people, process and policy owned by 0..1 team, and served by 0..* roles | Its platform is read from its ABB |
| ABB | belongs to 1 platform; requires 0..* ABBs; sits in 1 layer; realises 1..* capabilities | The technology arm of a capability, usually at L3, allowed at any level |
| SBB | realises 1..* ABBs; part of 0..1 bounded context | Reads its layer from the ABBs it realises |
| Deployable unit | realises 1..* SBBs; part of 0..1 bounded context; deployed to 0..* nodes; owns 0..* stores; operated by 1 team | What is built, deployed and run |
| Deployment node | hosts 0..* units and 0..* stores | Where it runs |
| Store | owned by 1 deployable unit; hosted on 0..1 node | Data has one owner; any other writer goes through its contract |
| Team | type; owns people, process and policy of 0..* capabilities; operates 0..* deployable units | Its capacity and time are not recorded here |
| Team dependency (derived) | from 1 team to 1 team; intended interaction mode | Read from what blocks require, any context map and the operates link; only the mode is stored |
| Role | `RL-NNN`; serves 1 product; in 1 of ten areas; kind product, platform, specialist, enabling or enterprise; owns 0..* artefacts; serves 0..* capabilities, each with a responsibility; a reliance class when outside the product | How a product's organisation is written ([Product Operating Model Standard](platforms/standard-product-operating-model.md)). A capability reads its roles back in `served_by_roles`, as it reads its ABBs in `realised_by_abbs` |
| Role assignment | 1 role to 1 team, accountable or responsible, or to 1 agent, responsible only; from a date | Exactly one team is accountable for a role at a time |
| Architecture state | `AST-NNN`; baseline, transitional or target; follows 0..1 state; lists 0..* changes | An order and no dates; its contents are read, never listed |
| Change | `AST-NNN-C<n>`; in 1 state; adds, changes or removes 1 element; after 0..* changes | Names an element at any level, never a piece of work |

## Where the bundle stands

The ontology module, `standard/ontology/architecture.schema.json`, stands on its own. It holds the team, the derived team dependency, the role, and the architecture state and its changes, and names the base ontology's concepts by reference.

The front matter schemas in `standard/schemas/v1.1.0/` carry the kinds `enterprise` (`EN-NNN`), `band` (`BD-NNN`) and `organisation-unit` (`OU-NNN`) and `architecture-state` (`AST-NNN`); a platform's `band`, `order` and `layers`; an ABB's `platform` and `layer`; a capability's `team` and its `policy` component; and a deployable unit's `operated_by`. The landscape kind, a platform's `landscape` and `layer`, and `LY-n` are deprecated and still read, so existing repositories stay valid. The stage and dependencies flows rank platforms by their band's `order` and read platform dependencies from ABB `requires` and any context map, falling back to a deprecated `layer` for a platform that names no band. The [platform standard](platforms/platform-standard.md) offers the reference bands a business adapts. Team dependencies are defined as derived, from what blocks require, any context map and each unit's `operated_by`; no command prints them yet.

## Sources

- Conway, M. E. (1968). How do committees invent? Datamation. Credited in [Martin Fowler, Conway's Law (2022)](https://www.martinfowler.com/bliki/ConwaysLaw.html), which also credits LeRoy and Simons's December 2010 Cutter IT Journal article for the inverse manoeuvre.
- [Thoughtworks Technology Radar, inverse Conway maneuver (Trial, 2015)](https://www.thoughtworks.com/en-us/radar/techniques/inverse-conway-maneuver).
- Skelton, M. and Pais, M. (2019). Team Topologies. IT Revolution. Team types and interaction modes, summarised in [Martin Fowler, Team Topologies (2023)](https://martinfowler.com/bliki/TeamTopologies.html); [thinnest viable platform](https://teamtopologies.com/key-concepts-content/what-is-a-thinnest-viable-platform-tvp) and [platform groupings](https://teamtopologies.com/key-concepts-content/groupings).
- Evans, E. (2003). Domain-Driven Design. Addison-Wesley. Bounded context and context map.
- The Open Group (2022). The TOGAF Standard, 10th Edition. Enterprise and organisation unit.
- [Microsoft, N-tier architecture style](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/n-tier): logical layers and physical tiers.
- [Gerben Wierda, Layering: is it really a useful approach in enterprise architecture? (2022)](https://ea.rna.nl/2022/08/20/layering-is-it-really-a-useful-approach-in-business-it-enterprise-architecture/).
- [Evan Bottcher, What I talk about when I talk about platforms (2018)](https://www.martinfowler.com/articles/talk-about-platforms.html).
- [Thoughtworks, Three layers of platform tech strategy (2017)](https://www.thoughtworks.com/insights/blog/platform-tech-strategy-three-layers).
- [Gawer, A. and Cusumano, M. A., Industry platforms and ecosystem innovation (2013)](https://dspace.mit.edu/handle/1721.1/98590).
- [Baldwin, C. Y. and Woodard, C. J., The architecture of platforms: a unified view (2008)](https://www.researchgate.net/publication/228207063_The_Architecture_of_Platforms_A_Unified_View).
- [Yoo, Y., Henfridsson, O. and Lyytinen, K., The new organizing logic of digital innovation (2010)](https://ideas.repec.org/a/inm/orisre/v21y2010i4p724-735.html).
- [CNCF, White paper on platforms for cloud native computing (2023)](https://www.cncf.io/blog/2023/04/11/announcing-a-white-paper-on-platforms-for-cloud-native-computing/).
