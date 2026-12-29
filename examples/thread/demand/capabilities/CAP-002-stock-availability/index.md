---
kind: capability
id: CAP-002
title: "CAP-002 Stock availability"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
level: L2
parent: CAP-001
team: "Shop Systems"
components:
  organisation: "Retail management"
  people: ["Branch staff", "Stock controller"]
  processes: ["Count stock", "Correct a count"]
  policy: ["A count is corrected the day an error is found"]
  technology: "A record of what is where, realised by ABB-001 and ABB-002"
maturity: { current: 1, target: 3 }
provided_by_platform: PL-001
required_by_outcomes: [OC-001]
realised_by_abbs: [ABB-001, ABB-002]
---
# CAP-002 Stock availability

The business can say, at any time, how many copies of a book it has and where. People, process and policy deliver this as much as the technology does: a branch that never corrects its counts does not have the capability, whatever it runs.
