---
kind: product
id: PRD-002
title: "PRD-002 Book Catalogue"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Catalogue"
platform: PL-001
team: "Catalogue"
product_manager: "Catalogue Editor"
product_portfolio: PF-001
investment_status: sustain
product_state: available
outcome: "The consumer gets correct, current details of any book on sale"
offerings:
  - name: "Standard"
    outcome: "The details of any book by its ISBN"
    terms: "Corrections published within a day"
    price: { amount: 40, currency: GBP, per: "consuming product, each month" }
ports:
  - { id: P01, direction: offered, contract: "book-details", version: "2.1.0", interface: machine }
---
# PRD-002 Book Catalogue

The product that supplies Stock Availability with book details. It is here to show one product depending on another, so nothing inside its boundary is described. Its contract is at 2.1.0, which satisfies a need for 2.0.0. At 3.0.0 it would not, and the check would say so.
