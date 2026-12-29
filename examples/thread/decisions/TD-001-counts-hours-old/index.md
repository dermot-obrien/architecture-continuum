---
kind: technical-debt
id: TD-001
title: "TD-001 Counts are hours old by the afternoon"
version: 1.0.0
status: active
created: 2026-12-29
last_modified: 2026-12-29
owner: "Shop Systems"
debt_status: open
quadrant: deliberate-prudent
consequence_of: ADR-002
affects: [SBB-002]
interest: "About three orders cancelled each week, and a member of staff to apologise"
principal: "Tills that send each sale, and a service to take them"
repayment: "Replace the nightly import, as AST-002 describes"
---
# TD-001 Counts are hours old by the afternoon

Taken on knowingly in [ADR-002](../ADR-002-import-sales-nightly.md). The interest is paid every week and the principal once.
