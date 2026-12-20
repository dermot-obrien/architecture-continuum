# /architecture platform

Creates a business platform: the team-owned, executive-sponsored area of the business that owns
strategic outcomes and the capabilities beneath them.

Use it when you want to create or define a business platform, a platform domain, an
executive-owned area of the business, or a `PL-NNN` artefact.

## Before you start

| Binding | Required | Used for |
|---|---|---|
| `platformDir` | yes | Where `PL-NNN/` folders are created |
| `outcomeDir` | no | Where the outcomes it owns live, so links are written as paths |

Standards it loads: platform (`platform-standard.md`), traceability and front matter.

## What it asks you

1. The platform name, a business area such as "Fulfilment".
2. The strategic owner: the executive accountable.
3. The owner team that runs it day to day.
4. Its purpose: the business mission.
5. The outcomes (`OC-NNN`) it owns.
6. Its band (`BD-NNN`) and its `order` in the band. It may depend only on platforms in its own
   band or a lower one.
7. The capabilities (`CAP-NNN`) it provides, at least one.
8. The bounded contexts (`BC-NNN`) it contains, at least one. A missing context is proposed and
   created only if you agree.
9. Its own layers, bottom first, always at least one. A platform with one layer names it.

It does not ask for dependencies on other platforms: those are read from the context map. If no
band exists yet, it offers to create the enterprise and its bands from the platform standard's
reference bands.

A platform named after a technology or system is a mislabelled building block, and the skill
says so.

## What it writes

| File | Contents |
|---|---|
| `<platformDir>/PL-NNN/index.md` | The platform, linked to its outcomes by folder-relative paths |

## Try it

```text
/architecture platform Create a Fulfilment platform, owned by the operations director and run by
the fulfilment platform team, owning the outcome we just created.
```

## Related

- [/architecture strategy](strategy.md) creates the outcomes it owns.
- [/architecture capability](capability.md) creates the capabilities it provides.
- [Architectural Framework](../../architectural-framework.md#22-platforms-the-who-owns-and-provides-it)
  explains why the platform is the unit of ownership.
