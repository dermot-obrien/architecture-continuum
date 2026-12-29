---
kind: abb
id: ABB-001
title: "ABB-001 Stock ledger"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
category: "Data"
platform: PL-001
layer: "Domain"
realises_capabilities: [CAP-002]
realised_by: [SBB-001]
composed_by: [AP-001]
domains: [data, application]
mandatory_subabbs: [iam, observability, governance]
ports:
  - { id: P01, name: availability, direction: provided, type: request, contract: "stock-availability", description: "How many copies are where" }
  - { id: P02, name: movements, direction: provided, type: request, contract: "stock-movement", description: "Record a sale, a delivery or a correction" }
---
# ABB-001 Stock ledger

What must exist, with no technology named: something that records every movement of stock and works out from them how many copies are left. The count is derived, so a wrong count can always be explained.
