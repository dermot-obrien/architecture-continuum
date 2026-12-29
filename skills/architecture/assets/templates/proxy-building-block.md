---
# Federated Proxy Building Block Template (ABB or SBB).
# Use this template whenever an authoritative building block lives in another
# catalogue (for example, an enterprise or platform catalogue cited as `ns:ID`),
# and that master catalogue does not yet declare formal Integration Points / Ports.
#
# Rules:
#   1. Do not duplicate the master's Features, Internals, Risks, or Controls —
#      the owning catalogue is the single source of truth.
#   2. Where a proxy includes a `components.drawio` diagram, it must be a
#      black-box boundary view showing ONLY the outer boundary, the master
#      CURIE notice (`ns:ID`), and the assumed integration points / ports —
#      NEVER any internal parts, internal connections, or risk/control overlays.
#   3. Do not hand-maintain a Consumers list here (consumers are derived from
#      referencing patterns/blocks and go stale quickly).
#   4. Preserve only:
#        - A CURIE reference to the master (`ns:ID` — never hardcode a foreign URL)
#        - A concise local Summary (how this catalogue consumes the block)
#        - The formal Integration Points (Ports) assumed by designs in this catalogue,
#          with inline Integration Point Alignment status and open questions for the
#          master owner.
#   5. Keep `redirect_on_publish: false` while this proxy holds assumed ports
#      referenced by local patterns or building blocks. Flip to `true` once the
#      master adopts formal ports or no local port bindings remain.
id: "<ABB-NNN | SBB-NNN>"
kind: "<abb | sbb>"
title: "<ABB-NNN | SBB-NNN> <Name>"
sidebar_label: "<ABB-NNN | SBB-NNN> <Name> (Proxy)"
sidebar_position: 0
status: draft
version: "0.1.0"
created: "<YYYY-MM-DD>"
last_modified: "<YYYY-MM-DD>"
owner: "<team or architect>"
provenance:
  origin: human-authored
  review_state: human-reviewed
building_block:
  type: "<ABB | SBB>"
  abstraction: "<logical | physical>"       # ABB: logical. SBB: physical
  short_name: "<abbreviation>"
  category: "<domain category>"
# ABB proxy only:
# category: "<domain category>"
# platform: "<PL-NNN>"
# layer: "<layer name>"                  # one of its platform's layers
# realises_capabilities: ["<CAP-NNN>"]
# domains: ["application", "technology"]
# ports:
#   - { id: "P01", name: "<port name>", direction: "provided", type: "request", contract: "<assumed contract>" }
# SBB proxy only (remove ABB fields above):
# realises: ["<ABB-NNN>"]
# ports:
#   - { id: "P01", name: "<port name>", direction: "provided", type: "request", protocol: "<protocol>", contract: "<assumed contract>" }
federation:
  role: proxy
  authoritative: "<ns:ID>"                  # W3C CURIE registered in registers/identifier-namespaces.csv
  authoritative_name: "<Exact name in the owning catalogue>"
  owning_domain: "<Owning domain in master catalogue>"
  owning_architect: "<Owning architect>"
  master_has_ports: false                   # true once the master catalogue publishes formal ports
  port_alignment: assumed                   # assumed | in-discussion | agreed | adopted-in-master
  redirect_on_publish: false                # false while local assumed ports are required; true to redirect on publish
---

# <ABB-NNN | SBB-NNN> <Name>

<!-- deck:cover subtitle="Federated Proxy for <ns:ID> — Summary & Assumed Integration Points" -->

> **Federated Proxy — Master Source of Truth:** The authoritative definition, lifecycle, internal architecture, and baseline controls for this building block live in **`<ns:ID>` (<Master Name>)**, owned by **<Owning Domain>** (Architect: **<Owning Architect>**). Do not duplicate internal design, features, or baseline controls here. This page records only the local summary and the **assumed integration points (ports)** that designs in this catalogue connect to while the master catalogue does not yet publish formal ports.

<!-- deck:slide label="Summary" -->

## Summary

<One paragraph (3–5 sentences): what the authoritative master `<ns:ID>` provides, how this catalogue consumes it, and why this local proxy exists (specifically, to hold the assumed integration points required by designs here until `<ns:ID>` declares formal ports).>

- **Master authority:** `<ns:ID>` (*<Master Name>*, <Owning Domain>, Architect: <Owning Architect>).
- **Scope of this proxy:** Summary and assumed integration points (`P01`–`PNN`) only; internal parts, features, risks, and controls remain exclusively in `<ns:ID>`.
- **Integration Point Alignment:** `<Assumed | In discussion | Agreed>` — tracked per integration point in the table below with <Owning Architect>.
- *(Optional, at most two further bullets)* <Key local constraint, open ADR/consideration, or phased transition note.>

<!-- deck:slide label="Integration points" -->

## Integration Points

<!-- Preserve Building Block Document Standard port conventions:
     - IDs are P01, P02, ... (offered/provided ports first, then needed/required ports).
     - Direction: `offered` (provided by the external block to consumers) or `needed` (called out by it).
     - Type: `request`, `query`, `event`, `stream`, or `callback`.
     - SBB proxies include the `Protocol` column; ABB proxies omit `Protocol` (keep protocol-neutral).
     - Omit `Delegates to` because internal parts live in the master catalogue, not here.
     - `Integration Point Alignment` collapses status + open question / variance + target closure
       inline per port:
         **Assumed | In discussion | Agreed | Adopted in master** *(Open/Gate/ADR)* — <contract question or variance vs master>.
-->

These integration points are **externalities assumed by this catalogue** so local building blocks, patterns, and model validation have stable, typed boundary contracts to connect to. The **Integration Point Alignment** column serves as the contract-alignment agenda with **<Owning Architect>** (*<Owning Domain>*), keeping internal design inside `<ns:ID>`.

| Integration point | Name | Direction | Type | Protocol *(SBB only)* | Assumed Contract | Integration Point Alignment |
|---|---|---|---|---|---|---|
| P01 | <offered port name> | offered | <request \| query \| event \| stream \| callback> | <protocol, or remove column for ABB> | <What designs in this catalogue assume this external block provides across this boundary, including auth, payload, SLA, or error semantics.> | **Assumed** *(Open · `<ADR/Gate>`)* — <Open contract question or variance vs `<ns:ID>` to agree with <Owning Architect>.> |
| P02 | <offered/needed port name> | <offered \| needed> | <request \| query \| event \| stream \| callback> | <protocol> | <Assumed boundary contract.> | **Assumed** *(Open · `<ADR/Gate>`)* — <Open contract question or variance vs `<ns:ID>`.> |

## Retirement & Redirect Criteria

This proxy remains active (`federation.redirect_on_publish: false`) while local patterns and building blocks depend on its assumed integration point declarations. Flip `federation.redirect_on_publish: true` and retire the local port table once **either**:

1. The authoritative master `<ns:ID>` publishes formal, stable integration points covering `P01`–`PNN` and local designs are re-bound directly to `<ns:ID>` port identifiers; **or**
2. No artefacts in this catalogue bind to local ports on this proxy.

## References

- **Authoritative Master:** `<ns:ID>` — *<Master Name>* (<Owning Domain>, Architect: <Owning Architect>)
- **Namespace Register:** `registers/identifier-namespaces.csv`
- **Proxy Register:** the proxy register for this kind (for example `registers/abb-proxies.csv`), as bound in `[suite.cross-reference]` `proxies`

## Revisions

| Version | Date | Description |
|---|---|---|
| 0.1.0 | <YYYY-MM-DD> | Initial federated proxy capturing local summary and assumed integration points against `<ns:ID>`. |
