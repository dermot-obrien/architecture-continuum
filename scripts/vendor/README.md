# Vendored: the bundle format

`bundle.schema.json` and `../validate-bundle.mjs` are copies of `schemas/bundle.schema.json` and `scripts/validate-bundle.mjs` in [AI-Assisted Work](https://github.com/dermot-obrien/ai-assisted-work), taken at commit 793aca9. They are the packaging format the skills ship in, and hold no architecture concept and none of any other framework.

They are copied rather than fetched so CI needs no network and no other repository. Do not edit them here: change them in their own repository, then copy them again and update the commit above.
