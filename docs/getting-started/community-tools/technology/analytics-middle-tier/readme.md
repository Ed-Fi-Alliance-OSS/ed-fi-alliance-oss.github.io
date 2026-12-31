# Analytics Middle Tier

:::warning

The Ed-Fi Alliance no longer supports the Analytics Middle Tier (AMT). Version
4.1 was the last supported release, and support ended in June 2025. Do not
build new solutions on it. See the [AMT
notice](/reference/roadmap/notifications/amt) for details.

:::

## What was the Analytics Middle Tier?

The Analytics Middle Tier was a set of denormalized SQL views that ran directly
against the database behind an Ed-Fi ODS/API deployment. It gave report and
application builders a simpler shape of Ed-Fi data than the ODS tables.

## Why is it no longer supported?

The Ed-Fi Alliance no longer encourages reporting directly against an ODS
database:

- The views were a _de facto_ alternate data model and a database API. The
  Ed-Fi Alliance promotes a single Data Standard, exchanged through the
  web-based Ed-Fi API.
- Reporting directly against the database competes for resources with the
  transactional system.
- Where another organization hosts the Ed-Fi API for a local education agency,
  few organizations have the network access or permissions that direct database
  reporting needs.

To move Ed-Fi data into a warehouse or analytics platform, read it through the
Ed-Fi API instead. [The Ed-Fi Data Standard in the Age of
AI](/getting-started/provider-playbook/implementation/ed-fi-data-standard-in-the-age-of-ai)
describes current approaches.

## Where is the documentation?

The AMT source code and its documentation are in the community repository
[Ed-Fi-Exchange-OSS/Ed-Fi-Analytics-Middle-Tier](https://github.com/Ed-Fi-Exchange-OSS/Ed-Fi-Analytics-Middle-Tier).
Anyone who still runs AMT, or wants to maintain it, can use or fork that
repository. Community-contributed views are in
[Ed-Fi-Exchange-OSS/Analytics-Middle-Tier-Contrib](https://github.com/Ed-Fi-Exchange-OSS/Analytics-Middle-Tier-Contrib).
