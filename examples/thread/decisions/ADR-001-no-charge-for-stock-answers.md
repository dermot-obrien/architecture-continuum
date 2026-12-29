---
kind: decision-record
id: ADR-001
title: "ADR-001 No charge for stock answers"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
y_statement: "In the context of one stock answer for every channel, facing channels that keep their own counts to save money, we decided to charge nothing, to achieve one answer everywhere, accepting that online pays for branches"
decision_drivers: ["One answer to every customer"]
considered_options: ["Charge per request", "Charge nothing"]
decision_outcome: "Charge nothing. The whole service costs less each month than ten cancelled orders."
consequences:
  positive: ["No reason for a channel to keep its own count"]
  negative: ["The online margin carries the cost of branch use"]
change_type: principle
resolves: [CN-001]
affects_artefacts: [PRD-001]
---
# ADR-001 No charge for stock answers

The price of zero in [PRD-001](../demand/products/PRD-001-stock-availability/index.md) is this decision. A price nobody had thought about would look the same without the record.
