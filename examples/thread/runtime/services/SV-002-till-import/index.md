---
kind: service
id: till-import
title: "SV-002 Till import"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
numeric_id: SV-002
realises: [SBB-002]
part_of: BC-001
module_path: "stock/imports"
packages: ["stock.imports", "stock.ledger"]
runtime_type: container
deployed_to: [DN-001]
artefacts: [BA-001]
run_by: [PRD-001]
operated_by: "Shop Systems"
---
# SV-002 Till import

Runs once a night and stops. It is built into the same image as the Stock API and started with a different command, and it sends movements to that service rather than writing them itself.
