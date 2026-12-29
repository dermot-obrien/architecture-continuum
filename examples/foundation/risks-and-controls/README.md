# Foundation Risks and Controls

This folder is the foundation's register of catalogued risks and controls, the `R-NNN` and `C-NNN` of the [Risk and Control Identifiers](../../../standard/standard-risk-control.md). It is a register, not a set of pages: each row points at the building block that states it.

## What is in it

| File | Holds |
|---|---|
| `controls.csv` | One row per control: `id`, the `statement` word for word from its block, the `block`, the `section` it is stated in, the risks it `mitigates`, its `nist_800_53` ids and whether that `mapping` is `proposed` or `confirmed` |
| `risks.csv` | One row per risk: `id`, the `statement` word for word, the `block`, where it `arises_at` and the controls it is `mitigated_by` |

The controls are harvested from what the foundation already says. `C-001` to `C-054` are the Identity & Access Management, Observability and Governance & Policy Enforcement statements of ABB-001 and ABB-004 to ABB-008, sections 2.5 to 2.7. `C-055` is the control in ABB-009's Controls and Guardrails table. Nothing is added that a block does not state.

`R-001` is the one risk a foundation block states, in ABB-009's Risks table. The other controls mitigate no catalogued risk yet, because their blocks state no Risks table. When a block states its risks, they are catalogued here and the controls name them.

## The NIST SP 800-53 mapping

Each control carries one or more NIST SP 800-53 Rev. 5 control ids, separated by `;`, as the framework prints them. Every mapping is `proposed`: it is a reading of the statement, made when the register was harvested. An assessor who checks a row changes it to `confirmed`. The register maps onto no other framework.

## How a page uses it

A risk stated only on one page keeps its local id `LR-NN`, and its Source cell cites the catalogued `R-NNN` once the risk is here. A control on a page uses its `C-NNN`. ABB-009 and SBB-004 do both. A release evidence record cites these control ids, as the [Release Evidence Standard](../../../standard/standard-release-evidence.md) says.

## The check

```
node scripts/check-risk-control-register.mjs
```

It fails when an id is malformed or repeated, when a row names a block that is not in the foundation, when a statement is not on its block's page word for word, when a NIST id is malformed, when a risk and its control do not name each other, or when a foundation page cites a `C-NNN` or `R-NNN` the register does not hold. CI runs it.
