---
kind: product
id: PRD-003
title: "PRD-003 Online Shop"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Digital"
platform: PL-004
team: "Digital"
product_manager: "Online Product Lead"
product_portfolio: PF-001
investment_status: invest
product_state: available
consumers: ["Online customers"]
outcome: "The customer finds a book, orders it and knows when it will come"
offerings:
  - name: "Standard"
    outcome: "Any book on sale, ordered in a few minutes"
    terms: "Open at all hours; an order can be cancelled until it is sent"
    price: { amount: 0, reason: "The customer pays for the book, not for the shop" }
ports:
  - { id: P01, direction: offered, contract: "online-shop", version: "4.0.0", interface: human, description: "The website" }
  - { id: P02, direction: needed, contract: "stock-availability", version: "1.0.0", description: "Whether a book can be sent today" }
depends_on:
  - { product: PRD-001, version: "1.2.0", port: P02 }
requires: [CAP-003]
---
# PRD-003 Online Shop

The website, as its customers know it. It is here to show a product in a higher band depending on one in a lower band, so nothing inside its boundary is described.
