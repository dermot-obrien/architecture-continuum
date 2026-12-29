---
kind: architecture-state
id: AST-952
title: "AST-952 Leases beside the lock table"
sidebar_label: "AST-952 Leases beside the lock table"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Example Author"
position: transitional
scope: [PL-951]
follows: AST-951
changes:
  - { id: AST-952-C1, element: ABB-952, change: add, title: "Activity lease", capability: CAP-951 }
  - { id: AST-952-C2, element: SBB-951, change: add, title: "Branch activity lease", capability: CAP-951, after: [AST-952-C1] }
---
# AST-952 Leases beside the lock table

New activities take a lease; those already running keep their row lock. The dispatcher could stay here: both ways of claiming an activity are supported, at the cost of running two.
