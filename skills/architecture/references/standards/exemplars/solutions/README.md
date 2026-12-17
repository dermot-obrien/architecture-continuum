---
sidebar_label: "Solution exemplars"
status: Draft
version: "0.1"
last_modified: 2026-12-17
author: "Example Author"
provenance:
  origin: ai-generated
  review_state: ai-raw
---
# Solution exemplars

Three pictures of one solution, read from a business outcome down to the technology. They are illustrative. They are not the building-block and pattern pages in the folders beside this one, and they are not catalogue pages. Each named draw.io file is the master of its picture. The SVG beside it is the export. [exemplars.drawio](exemplars.drawio) opens the three pages together, in this order.

1. From a business outcome to the inference pattern. [outcome-to-inference.drawio](outcome-to-inference.drawio), shown in [outcome-to-inference.svg](outcome-to-inference.svg). A notional business outcome rests on a notional enabler outcome. The use case a service calls the foundation model supports the enabler, and requires a capability. L1 Applied AI and L2 Model use are notional. L3 Use a foundation model is proposed, and its technology is ABB-009. The bottom band is the inference pattern in short.
2. Call the foundation model. [inference-service-delivery.drawio](inference-service-delivery.drawio), shown in [inference-service-delivery.svg](inference-service-delivery.svg). ABB-009 Generic AI service is the one architecture building block: one container that uses a foundation model. The API endpoint and the MCP endpoint are provided ports, the service implementation is a component, and model inference is a required port. SBB-004 realises ABB-009 with Spring AI on Spring Boot, and the call leaves through Amazon Bedrock. Health and the Spring Boot template are layers under that block.
3. Place an order. [orders-solution-delivery.drawio](orders-solution-delivery.drawio), shown in [orders-solution-delivery.svg](orders-solution-delivery.svg). The same kind of stack for an orders solution. UC-101 sits on Orders. The OpenAPI call and the MCP call both land on the place order tool, then the orders facade, then an enterprise API outside the solution.

ABB-009 and SBB-004 are proposed. The foundation catalogue has neither page, and it has no bounded context and no L3 capability yet for a service that uses a foundation model. The identifiers on the orders picture are illustrative, and they are not the foundation catalogue's identifiers. On that catalogue SBB-001 is the identity lifecycle service.
