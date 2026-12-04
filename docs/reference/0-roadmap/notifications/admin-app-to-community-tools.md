# Admin App Transitioning to Ed-Fi Community Tools in 2026

First published: 12 Dec 2023 \
Updated: 4 December 2026

## What is Happening

Admin App version 3.3 was the last supported release of the legacy Admin App.
It was in [maintenance mode](./readme.mdx) until June 30, 2026, receiving patch
releases only for critical bugs and security updates. On that date, formal
support ended. Admin App 3.x has moved to Ed-Fi Community Tools, and its source
repository has been archived.

Because no replacement was ready yet, the Alliance decided in June 2025 to
extend the support date by one year, from June 2025 to June 2026. The
[v3.3.4](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-ODS-AdminApp-Legacy/releases/tag/v3.3.4)
release was the last release.

:::note

Admin App 3.x supports ODS/API 5.x and ODS/API 6.x. It does not support ODS/API
7.x or beyond.

:::

## Why?

Admin App's original design premise was to support single Local Education
Agencies (LEA) who were deploying the Ed-Fi ODS/API for their own use. The Ed-Fi
Alliance has moved away from encouraging this deployment model, finding that we
can drive change more quickly, and the community has more success, when LEA's
are supported through a large-scale deployment that is managing many instances.
Admin App is not an effective tool for these scenarios.

The replacement, the new [Ed-Fi Admin App](../../5-admin-app/readme.md)
(version 4.0), was released in December 2025. It is tuned for these large-scale
deployments and is useful for those lone LEA's who still wish to be
self-sufficient.

## Next Steps for Users

* See [Ed-Fi Technology Suite Supported
  Versions](../supported-versions.md#ed-fi-admin-app) for the currently
  supported Admin App versions and the ODS/API versions they support.
* Anyone wishing to continue using Admin App 3.x is welcome to create a fork of
  the archived [source code
  repository](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-ODS-AdminApp-Legacy).
