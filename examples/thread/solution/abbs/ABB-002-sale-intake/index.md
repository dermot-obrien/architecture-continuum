---
kind: abb
id: ABB-002
title: "ABB-002 Sale intake"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
category: "Integration"
platform: PL-001
layer: "Domain"
realises_capabilities: [CAP-002]
realised_by: [SBB-002]
composed_by: [AP-001, CL-001]
requires:
  - { abb: ABB-001 }
domains: [application]
mandatory_subabbs: [iam, observability, governance]
ports:
  - { id: P01, name: sales, direction: provided, type: event, contract: "till-sales", description: "What each till has sold" }
  - { id: P02, name: movements, direction: required, type: request, contract: "stock-movement", description: "Record each sale as a movement" }
---
# ABB-002 Sale intake

Something that takes what the tills have sold and records each sale as a movement, once and only once. It says nothing about how often: that is a choice for whoever builds it.
