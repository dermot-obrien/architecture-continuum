---
kind: bounded-context
id: BC-001
title: "BC-001 Stock"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
part_of: PL-001
subdomain_kind: core
contains: [SBB-001, SBB-002]
realises_capabilities: [CAP-002]
ubiquitous_language:
  - { term: "Book", definition: "A stock number with some copies of it somewhere" }
  - { term: "Movement", definition: "A sale, a delivery or a correction that changes how many copies a branch has" }
  - { term: "Count", definition: "What the movements add up to, never typed in" }
relationships:
  - { with: BC-002, pattern: customer-supplier, role: customer, notes: "Takes the title and edition for a stock number" }
---
# BC-001 Stock

Here a book is something you can run out of. Two copies of one title are two things, and nobody cares who wrote it.
