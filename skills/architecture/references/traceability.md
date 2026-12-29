# Framework-level traceability checks

Run these after any flow writes or changes an artefact. The rules are in [the traceability standard](standards/standard-traceability.md); `node <skills>/architecture/bin/continuum.mjs check` and `/architecture check` test most of them.

1. Every artefact names its parent in front matter, by identifier: a platform its band (`band`), a capability its platform or its primary ABB, a bounded context, where one is used, its product or platform (`part_of`), an ABB its platform (`platform`) and its `layer`, one of its platform's `layers`, an SBB the ABBs it `realises`, and a service its SBB and the team that runs it (`operated_by`). An SBB, a service and a store name their context (`part_of`) where their product or platform uses contexts.
2. Links between artefacts are folder-relative paths, with no `/index.md` suffix.
3. A use case names the ABBs it needs through `steps[].needs`, each an `ABB-NNN`, and is realised by an architecture pattern whose scenarios walk its scenarios across those blocks.
4. A capability names its team (`team`), which owns its people, process and policy; an ABB realises its technology.
5. Dependencies between platforms, and between teams, are not stored. They are read from what ABBs require of ABBs on other platforms, and from the context map, each bounded context's `relationships`, where contexts are used, and a platform depends only on platforms in its own band or a lower one.
6. A derived field (`contains`, `realised_by_abbs`, `realises_capabilities` on a context) agrees with the stored side when a page lists it.
7. Every identifier a page cites is in its series in the schemes register, or is cited as `ns:ID` from a namespace the namespaces register lists.
