---
kind: pattern
id: AP-001
title: "AP-001 Count from movements"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
pattern_type: architecture-pattern
pattern_scope: problem
composes: [ABB-001, ABB-002]
composed_by: [CL-001]
implemented_by: [RA-001]
realises: [CAP-002]
serves: [UC-001]
---
# AP-001 Count from movements

Never store a count. Record every movement and add them up when asked. One block takes movements in and one keeps them, and the answer comes only from the second.

| Building block | Role |
|---|---|
| [ABB-001 Stock ledger](../../abbs/ABB-001-stock-ledger/index.md) | Keeps every movement and answers how many copies are left |
| [ABB-002 Sale intake](../../abbs/ABB-002-sale-intake/index.md) | Turns each sale into a movement |

It names no technology, so it would do as well for a wine merchant with a different database.
