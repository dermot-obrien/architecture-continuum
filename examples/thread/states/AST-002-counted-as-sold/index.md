---
kind: architecture-state
id: AST-002
title: "AST-002 Counted as sold"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
position: target
scope: [PL-001]
follows: AST-001
changes:
  - { id: AST-002-C1, element: SBB-002, change: change, title: "Take each sale as it happens", capability: CAP-002, to_version: "2.0.0" }
  - { id: AST-002-C2, element: PRD-001, change: change, title: "Counts right to within a minute", capability: CAP-002, to_version: "2.0.0", after: [AST-002-C1] }
---
# AST-002 Counted as sold

Each till sends a sale as it is made. The state says what will differ, and in what order. It gives no date and names no work: a plan does that, by naming `AST-002-C1` and `AST-002-C2`.
