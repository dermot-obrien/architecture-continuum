---
kind: pattern
id: SA-001
title: "SA-001 Stock for the online shop"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
pattern_type: solution-architecture
pattern_scope: application
primary_ra: RA-001
realises_ras: [RA-001]
realises: [CAP-002]
---
# SA-001 Stock for the online shop

How RA-001 is built for one consumer, the online shop.

| Left open by RA-001 | Chosen here | Why |
|---|---|---|
| How often sales arrive | Once a night | The tills can already do it |
| How long movements are kept | Seven years | The accounts need them that long |

A second consumer with other needs would have its own solution architecture, and the same reference architecture.
