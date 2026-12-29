---
kind: sbb
id: SBB-001
title: "SBB-001 Stock ledger on PostgreSQL"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
part_of: BC-001
realises: [ABB-001]
composed_by: [RA-001, CL-001]
realised_by_services: [stock-api]
technologies:
  - { name: "PostgreSQL 17" }
  - { name: "Python 3.13" }
product_mapping:
  - { abb_component: "Movement log", technology: "PostgreSQL 17" }
cloud_provider: none
deployment_model: self-hosted
ports:
  - { id: P01, direction: provided, protocol: "REST/HTTP", contract: "stock-availability" }
  - { id: P02, direction: provided, protocol: "REST/HTTP", contract: "stock-movement" }
---
# SBB-001 Stock ledger on PostgreSQL

What we chose to build it with: an append-only table of movements, and a small service in front of it. The ports keep the ids they have on ABB-001.
