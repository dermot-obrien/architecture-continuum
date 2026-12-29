---
kind: architecture-state
id: AST-951
title: "AST-951 One lock table"
sidebar_label: "AST-951 One lock table"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Example Author"
position: baseline
scope: [PL-951]
---
# AST-951 One lock table

What the task dispatcher runs today: every worker takes a row lock in one table (SBB-950) before it starts an activity, and holds it until the activity ends.
