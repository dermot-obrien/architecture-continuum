---
kind: architecture-state
id: AST-953
title: "AST-953 Leases only"
sidebar_label: "AST-953 Leases only"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Example Author"
position: target
scope: [PL-951]
follows: AST-952
changes:
  - { id: AST-953-C1, element: SBB-950, change: remove, title: "Lock table", capability: CAP-951, replaced_by: SBB-951 }
  - { id: AST-953-C2, element: PRD-951, change: change, title: "The dispatcher recovers from a lost worker on its own", to_version: "2.0.0", after: [AST-953-C1] }
---
# AST-953 Leases only

The lock table is gone and every activity is leased, so a worker that disappears no longer blocks the activity it held. The product consumers use changes with it: it now recovers by itself.
