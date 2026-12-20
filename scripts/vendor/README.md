# Vendored from AI-Assisted Work and Delivery Planning

`bundle.schema.json` and `../validate-bundle.mjs` are copies of `schemas/bundle.schema.json` and `scripts/validate-bundle.mjs` in [AI-Assisted Work](https://github.com/dermot-obrien/ai-assisted-work), taken at commit 793aca9: the bundle format every bundle shares.

`delivery.schema.json` is a copy of the delivery ontology module of [Delivery Planning](https://github.com/dermot-obrien/delivery-planning) (`ontology/delivery.schema.json`, delivery-ontology 1.7.1), which this bundle's own ontology module extends. `work.schema.json` is a copy of AAW's work ontology module (`schemas/work.schema.json`, work-ontology 1.5.1, from AAW pull request 103), which the delivery module extends; this bundle reaches it only through the delivery module.

They are copied rather than fetched so CI needs no network and no other repository. Do not edit them here: change them in their own repository, then copy them again and update the versions above.
