---
kind: platform
id: PL-001
title: "PL-001 Bookselling"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
strategic_owner: "Head of Retail"
band: BD-003
order: 0
layers:
  - { name: "Domain", order: 0 }
owns_outcomes: [OC-001]
provides_capabilities: [CAP-001, CAP-002]
contains_bounded_contexts: [BC-001, BC-002]
---
# PL-001 Bookselling

The books, the stock and the orders, for every channel that sells them. It offers two products: [Stock Availability](../../../demand/products/PRD-001-stock-availability/index.md) and [Book Catalogue](../../../demand/products/PRD-002-book-catalogue/index.md).
