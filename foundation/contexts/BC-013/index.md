---
id: BC-013
kind: bounded-context
version: "0.1.0"
status: draft
created: "2026-12-17"
last_modified: "2026-12-17"
owner: "dermot.obrien@patternode.com"
title: "BC-013 AI Services Bounded Context"
governance_zone: foundation
part_of: PL-010
subdomain_kind: generic
contains:
  - ABB-009
realises_capabilities:
  - CAP-045
ubiquitous_language:
  - term: Foundation model
    definition: A model hosted outside this context that produces an answer from a prompt.
  - term: Prompt
    definition: The request a caller sends when it asks the service to use a foundation model.
  - term: Answer
    definition: The text or structured result the service returns for a prompt.
  - term: Model context protocol
    definition: The offered protocol a caller uses, as an alternative to the API, to send a prompt and receive an answer.
---

# BC-013 AI Services Bounded Context

| Property | Value |
| :--- | :--- |
| Context ID | `BC-013` |
| Context Name | AI services |
| Platform | [PL-010 Integration](../../platforms/PL-010/) |
| Subdomain Type | Generic |

## Purpose

This context is where a caller asks a service to use a foundation model. The model host, including Amazon Bedrock, sits outside the context. The service offers an API and the model context protocol, and it needs a model inference integration point to reach that host.
