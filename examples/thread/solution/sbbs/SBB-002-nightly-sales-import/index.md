---
kind: sbb
id: SBB-002
title: "SBB-002 Nightly sales import"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
part_of: BC-001
realises: [ABB-002]
composed_by: [RA-001]
realised_by_services: [till-import]
technologies:
  - { name: "Python 3.13" }
product_mapping:
  - { abb_component: "Sale reader", technology: "Python 3.13" }
cloud_provider: none
deployment_model: self-hosted
ports:
  - { id: P01, direction: provided, protocol: "File over SFTP", contract: "till-sales" }
  - { id: P02, direction: required, protocol: "REST/HTTP", contract: "stock-movement" }
---
# SBB-002 Nightly sales import

Reads one file from each till every night. It meets ABB-002, and so would something that took each sale as it happened: [AST-002](../../../states/AST-002-counted-as-sold/index.md) replaces this block without changing the one it realises.
