# From an outcome to a running service

One thread through a whole architecture, small enough to read in ten minutes, and the business around it. Harbour Books is an invented bookshop that cancels one online order in twelve because the book was not in stock. The catalogue follows that problem down to the service that answers it. Every page is complete and passes the architecture check, so it is also a shape to copy.

![The thread from an outcome, through a use case, a capability, a product and building blocks, to a service on a node](thread.svg)

## Follow the thread

| Step | Element | Here | Linked by |
|---|---|---|---|
| 1 | Outcome | [OC-001 Fewer orders cancelled for lack of stock](demand/outcomes/OC-001-orders-we-can-send/index.md) | the reason for everything below |
| 2 | Use case | [UC-001 See whether a book can be sent today](demand/use-cases/UC-001-see-if-a-book-can-be-sent/index.md) | `supports_outcome` |
| 3 | Capability | [CAP-002 Stock availability](demand/capabilities/CAP-002-stock-availability/index.md) | `requires_capabilities` on the use case and the outcome |
| 4 | Product | [PRD-001 Stock Availability](demand/products/PRD-001-stock-availability/index.md) | `requires` |
| 5 | Architecture building block | [ABB-001 Stock ledger](solution/abbs/ABB-001-stock-ledger/index.md) | `realises_capabilities` |
| 6 | Solution building block | [SBB-001 Stock ledger on PostgreSQL](solution/sbbs/SBB-001-stock-ledger-postgresql/index.md) | `realises` |
| 7 | Service | [SV-001 Stock API](runtime/services/SV-001-stock-api/index.md) | `realises`, and `run_by` the product |
| 8 | Deployment node | [DN-001 Shop server](runtime/nodes.csv) | `deployed_to` |

Read down, it says how the outcome is met. Read up from the service, it says why the service exists.

## What else is here

| Look at | To see |
|---|---|
| [PRD-001 Stock Availability](demand/products/PRD-001-stock-availability/index.md) | A product with an offering, ports, parts and connectors, and a price of zero with its reason |
| [PRD-002 Book Catalogue](demand/products/PRD-002-book-catalogue/index.md) | One product supplying another through a published, versioned contract |
| [PF-001 Selling online](demand/portfolios/PF-001-selling-online/index.md) | The portfolio both are funded in |
| [CN-001](decisions/CN-001-charge-for-stock-answers/index.md) and [ADR-001](decisions/ADR-001-no-charge-for-stock-answers.md) | An open question, and the decision that settled it |
| [AST-001](states/AST-001-counted-overnight/index.md) and [AST-002](states/AST-002-counted-as-sold/index.md) | Where the architecture is, where it is going, and the changes between them |
| [features.csv](demand/features.csv), [stores.csv](runtime/stores.csv) and [artefacts.csv](runtime/artefacts.csv) | Elements small enough to be rows of a register rather than pages |

## The rest of the business

Every element of the standard has at least one instance here, and [each element's page](../../standard/elements/README.md) takes its example from them.

| Look at | To see |
|---|---|
| [The enterprise](enterprise/README.md) | Four bands, two organisation units and four platforms, and which may depend on which |
| [BC-001 Stock](solution/contexts/BC-001-stock/index.md) and [BC-002 Catalogue](solution/contexts/BC-002-catalogue/index.md) | One word, book, with two meanings |
| [AP-001](solution/patterns/AP-001-count-from-movements/index.md), [RA-001](solution/patterns/RA-001-movements-on-postgresql/index.md), [SA-001](solution/patterns/SA-001-stock-for-the-online-shop/index.md) and [CL-001](solution/patterns/CL-001-a-sale-reaches-the-book-page/index.md) | One of each type of pattern, in brief. [The other examples](../README.md) show finished ones, with diagrams |
| [ADR-002](decisions/ADR-002-import-sales-nightly.md) and [TD-001](decisions/TD-001-counts-hours-old/index.md) | A shortfall taken on knowingly, and what it costs to carry |

## Check it

From the root of a clone of this repository, after `npm ci`:

```bash
node skills/architecture/bin/continuum.mjs check --root examples/thread --strict
```
