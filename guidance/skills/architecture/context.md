# /architecture context

Creates a bounded context: the boundary inside which one domain model and its language hold,
with its ubiquitous language, owning team, and the SBBs, services and data stores inside it.

Contexts are optional. Use one where several models meet inside one product or platform. The
flow says so, and stops, when a context would only repeat a capability group or cover the whole
of a product or platform.

Use it when you want to create or define a bounded context, a domain boundary, a ubiquitous
language for a domain, or a `BC-NNN` artefact.

## Before you start

| Binding | Required | Used for |
|---|---|---|
| `contextDir` | yes | Where `BC-NNN/` folders are created |
| `platformDir` | yes | Searched for the platform the context is inside, when it is not inside a product |
| `capabilityDir` | no | For reading the capabilities the context serves |

Standards it loads: bounded context (`standard-bounded-context.md`), traceability and front
matter.

## What it asks you

1. The product (`PRD-NNN`) or platform (`PL-NNN`) it is inside, and which models meet there. If
   there is no platform, it offers [/architecture platform](platform.md) first.
2. The context name, such as "Shipment Tracking".
3. The owning team, for both the model and the implementation.
4. The five to ten most important terms in the domain, and what each means here.
5. The contexts it works with, each with the pattern and its role. These relationships are the
   context map, which adds to the platform and team dependencies read from the building blocks.

It pushes on the language. A term that means something different in a neighbouring context
marks the boundary, and is worth recording.

## What it writes

| File | Contents |
|---|---|
| `<contextDir>/BC-NNN/index.md` | The context, its Ubiquitous Language section, and links to the SBBs, services and data stores inside it |

## Try it

```text
/architecture context Create the Shipment Tracking context on the Fulfilment platform, owned by
the tracking team. Key terms: shipment, consignment, carrier event, delivery promise.
```

## Related

- [/architecture capability](capability.md) creates the capability it realises.
- [/architecture abb](abb.md) creates the building blocks inside it.
