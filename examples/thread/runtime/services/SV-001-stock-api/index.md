---
kind: service
id: stock-api
title: "SV-001 Stock API"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
numeric_id: SV-001
realises: [SBB-001]
part_of: BC-001
module_path: "stock/api"
packages: ["stock.ledger"]
runtime_type: container
deployed_to: [DN-001]
artefacts: [BA-001]
run_by: [PRD-001]
stores: [ST-001]
operated_by: "Shop Systems"
---
# SV-001 Stock API

The thing that runs. It is the only writer of the stock movements.
