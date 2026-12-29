---
kind: product
id: PRD-001
title: "PRD-001 Stock Availability"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
platform: PL-001
team: "Shop Systems"
product_manager: "Online Product Lead"
product_portfolio: PF-001
investment_status: invest
business_criticality: high
product_state: available
consumers: ["The website", "Branch staff"]
outcome: "The consumer knows whether a book can be sent today, and from where"
offerings:
  - name: "Standard"
    outcome: "The number of copies of any book, by branch, right to within five minutes"
    terms: "Answers 99.5% of requests in opening hours; three months' notice of a breaking change"
    price: { amount: 0, reason: "ADR-001: every channel should use one answer, so nobody is charged for it" }
ports:
  - { id: P01, direction: offered, contract: "stock-availability", version: "1.2.0", interface: machine, description: "Copies of a book, by branch" }
  - { id: P02, direction: offered, contract: "stock-screen", version: "1.0.0", interface: human, description: "The screen branch staff correct a count on" }
  - { id: P03, direction: needed, contract: "book-details", version: "2.0.0", description: "The title and edition a stock number belongs to" }
depends_on:
  - { product: PRD-002, version: "2.3.0", port: P03 }
parts:
  - { name: ledger, role: "Holds every movement of stock and answers how many are left", elements: [SBB-001, stock-api] }
  - { name: intake, role: "Turns what the tills sold into movements", elements: [SBB-002, till-import] }
  - { name: screen, role: "Lets a branch correct a count" }
connectors:
  - { from: ledger, to: P01, carries: "Counts by branch" }
  - { from: screen, to: P02, carries: "The correction form" }
  - { from: screen, to: ledger, carries: "Corrections" }
  - { from: intake, to: ledger, carries: "Sales, as movements" }
  - { from: P03, to: screen, carries: "Title and edition" }
requires: [CAP-002]
runs: [stock-api, till-import]
features: [FE-001]
---
# PRD-001 Stock Availability

A consumer can start using it with a key, use it, and stop, without asking anyone else. It has its own deployment, data, cost and team, so it is a product.

Its boundary is its three ports. `P03` says it needs book details and does not say from whom. `depends_on` says who supplies them today. The screen is a part and not a product: nobody would take it on its own, and it is deployed and paid for with the ledger.
