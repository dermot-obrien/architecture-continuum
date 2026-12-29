---
kind: decision-record
id: ADR-002
title: "ADR-002 Import sales nightly for now"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
y_statement: "In the context of tills that can already write a file, facing a year's work to replace them, we decided to import sales nightly, to achieve one stock answer this season, accepting counts that are hours old by the afternoon"
decision_drivers: ["An answer before the busy season"]
considered_options: ["Import nightly", "Replace the tills first"]
decision_outcome: "Import nightly, and put it right once the tills can send each sale."
consequences:
  positive: ["One stock answer this season"]
  negative: ["Counts are wrong on busy days"]
  technical_debt: [TD-001]
change_type: introduce
affects_artefacts: [SBB-002]
---
# ADR-002 Import sales nightly for now

The shortfall it accepts is recorded as [TD-001](TD-001-counts-hours-old/index.md), so it is not forgotten.
