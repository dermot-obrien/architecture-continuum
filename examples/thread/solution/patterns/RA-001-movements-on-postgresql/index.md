---
kind: pattern
id: RA-001
title: "RA-001 Movements on PostgreSQL"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
pattern_type: reference-architecture
pattern_scope: problem
implements: [AP-001]
composes: [SBB-001, SBB-002]
realises: [CAP-002]
---
# RA-001 Movements on PostgreSQL

How a count from movements is built at Harbour Books, with the products chosen.

| Building block | Role |
|---|---|
| [SBB-001 Stock ledger on PostgreSQL](../../sbbs/SBB-001-stock-ledger-postgresql/index.md) | An append-only table, and a small service in front of it |
| [SBB-002 Nightly sales import](../../sbbs/SBB-002-nightly-sales-import/index.md) | Reads each till's file |

Two things vary, and whoever applies it chooses them: how often sales arrive, and how long movements are kept. A gift-card balance could be built from it too.
