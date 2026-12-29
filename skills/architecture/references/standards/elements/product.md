---
title: "Product"
---
# Product

## Definition

A product is a digital product as defined by the IT4IT Standard 3.0.1. It gives a consumer an agreed, specific outcome, needs software to do so, and is actively managed by its provider throughout its life. It is used through a human or machine interface, and has at least one formal offering that states the outcome, the terms and an explicit price. A price of zero is a deliberate, recorded choice.

We add three rules. A consumer can install or subscribe to it, use it and stop it on its own. One boundary holds its architecture, deployment, data, cost and ownership. Everything it needs from outside, including other products, is a declared dependency on a published, versioned contract, with no cycles.

It answers: what is someone offered, and who answers for it running.

![Product at the centre, with every element it relates to directly, the field that records each link, and how those elements relate to each other](product.svg)

## Example

[PRD-001 Stock Availability](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-001-stock-availability/index.md) tells anyone at Harbour Books how many copies of a book there are, and where. A consumer can take it, use it and stop, without asking anyone else.

![Stock Availability with its three ports on its boundary and its parts inside, between the products and people that use it and the product it needs. A filled square is a port that provides a contract, an open one a port that requires it.](product-example.svg)

| Part of the definition | Here |
|---|---|
| What is offered | Counts by branch, right to within five minutes, at no charge |
| What it runs | [SV-001 Stock API](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-001-stock-api/index.md) and [SV-002 Till import](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/runtime/services/SV-002-till-import/index.md) |
| Its boundary | Three ports: the counts, the screen staff correct a count on, and the book details it needs |
| What it depends on | [PRD-002 Book Catalogue](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-002-book-catalogue/index.md), by the version of its contract |

The correction screen is a part and not a product: nobody would take it on its own. In turn, [PRD-003 Online Shop](https://github.com/dermot-obrien/architecture-continuum/blob/main/examples/thread/demand/products/PRD-003-online-shop/index.md) depends on Stock Availability.

## Source

The Open Group, IT4IT Standard 3.0.1, [digital product](https://pubs.opengroup.org/it4it/3.0/standard/Digital_Product.html). A product here matches that definition and its criteria. This is a statement about the definition only, not a claim of certified conformance to IT4IT.

## Where we differ

The three rules in the definition are ours. So is the link to a platform, which offers the product, and to the capabilities it requires. IT4IT's data object for a digital product also holds portfolio and financial fields. They are here too, all optional, because an architecture page is often not where they are kept.

## Nearest in ArchiMate

Product.

## Notes

Three things that are not products: a vendor's offering that realises a building block is a technology; what a piece of work produces is a deliverable; and a platform is the unit of ownership that offers products.

A product's boundary is written as ports. A provided port offers an [interface](interface.md) the product publishes. A required port is one it depends on, and never names a supplier. `depends_on` then names the product chosen to supply each required port and the version it is pinned to, so a supplier can change without the boundary changing. One product may depend on any other, on any platform, provided the contract is published and the dependencies do not go round in a circle.

Inside the boundary, `parts` says what the product is made of and `connectors` how the parts join each other and the ports. A part is deployed, funded and owned with the product. Something a consumer can take, use and stop on its own, with its own cost and ownership, is a product and not a part.

The architecture check holds a product to this: ports, parts and connectors agree with each other (`PROD-001`), dependencies have no cycles (`PROD-002`), each dependency fills a required port with a contract the supplier provides at the same major version (`PROD-003`), and a product in service states an offering (`PROD-004`).

<!-- generated: written by scripts/generate-schema-diagram.mjs from the schemas -->

## Fields

Kind `product`, checked by [`product.schema.json`](../schemas/v1.1.0/product.schema.json). Every element also carries [the common front matter](https://github.com/dermot-obrien/architecture-continuum/blob/main/standard/standard-frontmatter.md).

| Field | Required | Holds | Meaning |
|---|---|---|---|
| `platform` | Yes | an identifier, `PL-NNN` | The platform that offers the product. |
| `team` |  | text | The team that answers for the product running. |
| `product_state` |  | one of `backlog`, `available`, `retired` | backlog: offered but not yet available. available: in service. retired: withdrawn. |
| `requires` |  | a list: an identifier, `CAP-NNN` | The capabilities the product requires. |
| `requires_flows` |  | a list: text | Flows of the required capabilities, as CAP-NNN/flow, when the product needs only some. |
| `runs` |  | a list: an identifier | The services the product runs, by slug or SV-NNN. The inverse of run_by on the service. |
| `features` |  | a list: an identifier, `FE-NNN` | The product's features, where they are listed in the document rather than only in the register. The inverse of part_of on the feature. |
| `consumers` |  | a list: text | Who consumes the product, in their own words. |
| `outcome` |  | text | The specific outcome a consumer gets from the product, in the consumer's terms. |
| `offerings` |  | a list: `name`, `outcome`, `terms`, `price` | The formal offerings of the product. At least one is needed for it to be a product on offer (check PROD-004). |
| `ports` |  | a list: `id`, `direction`, `contract`, `version`, `used_by` (optional), `interface` (optional), `description` (optional) | The product's boundary: every contract it provides and every contract it requires from outside. A required port names the contract and never the supplier, which depends_on names. |
| `depends_on` |  | a list: `product`, `version`, `port` | The products chosen to supply this product's required ports, each pinned to a version. Allowed between any two products, with no cycles (check PROD-002). |
| `parts` |  | a list: `name`, `role`, `elements` (optional) | What the product is made of, inside its one boundary. A part is deployed, funded and owned with the product; something with its own of those is a product of its own. |
| `connectors` |  | a list: `from`, `to`, `carries` (optional) | How the parts are joined to each other and to the ports. |
| `product_manager` |  | text | The person or role that manages the product through its life. |
| `product_portfolio` |  | an identifier, `PF-NNN` | The portfolio the product is funded and prioritised in. |
| `investment_status` |  | one of `proposed`, `invest`, `sustain`, `harvest`, `retire` | What the portfolio has decided to do with the product: consider it, grow it, keep it going, run it down, or withdraw it. |
| `business_criticality` |  | one of `low`, `medium`, `high`, `critical` | How much the business suffers if the product stops. |
| `security_risk` |  | one of `low`, `medium`, `high`, `critical` | The product's overall security risk, as last assessed. |
| `budget` |  | `amount`, `currency`, `period` (optional) | The money set aside for the product. |
| `total_cost_of_ownership` |  | `amount`, `currency`, `period` (optional) | What the product costs in all, build and operation together. |
| `profit_loss` |  | `amount`, `currency`, `period` (optional) | Revenue less cost. Below zero is a loss. |
| `policies` |  | a list: text | The policies the product is held to, by name or identifier. |
| `value_streams` |  | a list: an identifier, `VS-NNN` | The value streams the product serves, as VS-NNN. No value stream page is required. |
| `portfolio_backlog_items` |  | a list: text | Items in the portfolio's backlog that concern the product, by the identifiers of the tool that holds them. |
| `blueprints` |  | a list: text | The product's blueprints: how it is put together and delivered, by link or identifier. |
| `scope_agreements` |  | a list: text | The agreements that set what a version of the product will cover, by link or identifier. |
| `designs` |  | a list: an identifier | The product's designs, such as its solution architectures. |

## Relationships

| From | Relationship | To | Recorded in |
|---|---|---|---|
| [Product](product.md) | may contain | [Bounded context](bounded-context.md) | `bounded-context.part_of`, `platform.contains_bounded_contexts` |
| [Product](product.md) | has | [Feature](feature.md) | `product.features`, `feature.part_of` |
| [Product](product.md) | runs | [Service](service.md) | `product.runs`, `service.run_by` |
| [Product](product.md) | offered by | [Platform](platform.md) | `product.platform` |
| [Product](product.md) | requires | [Capability](capability.md) | `product.requires` |
| [Product](product.md) | answered for by | [Team](team.md) | `product.team` |
| [Product](product.md) | funded and prioritised in | [Product portfolio](product-portfolio.md) | `product.product_portfolio` |
| [Product](product.md) | depends on, by contract | [Product](product.md) | `product.depends_on.product` |
| [Product](product.md) | provides, requires | [Interface](interface.md) | `product.ports.contract` |

<!-- end generated -->
