---
description: Detailed description of new features in Ed-Fi API v8.1.1.
sidebar_position: 1
---

# What's New In This Release

This section provides an overview of the changes in Ed-Fi API v8.1.1, a patch
release of v8.1. [What's New in Previous v8.x
Releases](./whats-new-in-prev-v8x-releases.md) describes the features of v8.1.0
and v8.0. A comprehensive list of all changes, including the breaking changes to
review before upgrading from v8.1.0 or moving from the Ed-Fi ODS/API, is
available in the [Release Notes](./release-notes.md) section.

## Improvements & Enhancements

This section highlights the changes in Ed-Fi API v8.1.1 and provides links to
additional documentation.

### Property Names in Any Letter Case

On resource and descriptor `POST` and `PUT`, letter case alone no longer stops
an otherwise valid property name from being accepted. This includes nested
objects and extensions. A `GET` returns every property under its schema
spelling. Some writes that v8.1.0 accepted are now refused, such as one name
sent twice in different cases. Ed-Fi API v8.0 and v8.1.0 match property names
case-sensitively. See [Case-Sensitive Property
Names](./release-notes.md#case-sensitive-property-names).

### Offline Upgrade from v8.1.0

Existing v8.1.0 databases of the supported schema sets can be upgraded offline
and in place, with rehearsal, backup, verification and rollback steps. See
[Upgrading from v8.1.0](./release-notes.md#upgrading-from-v810).

### SQL Server Write Path

- Parameters are typed from their columns, which reduces the plan variants that
  repeated writes compiled.
- The existing-document lookup of a `POST` uses an index seek, so it no longer
  reads more rows as the table grows.
- Date-time values before 1753 are accepted.

### Both Engines

- A write normally allocates one `ContentVersion` per document per transaction,
  instead of one per statement.
- Nested-collection indexes lead with the root document locator, so
  single-document reads can use them. Existing databases need an operator step
  to benefit.

### Profiles

Profiles behave more like the ODS/API:

- Invalid `ExcludeOnly` profiles are rejected at load.
- `IncludeOnly` collection rules include item keys.
- A profiled update may omit a required scalar that the profile hides.
- `DELETE` and tracked-change requests check profile assignments.

Audit profiles before upgrading, as the [Release
Notes](./release-notes.md#breaking-changes-from-v810) describe.

### Query Parameters

Warnings and filter errors keep the spelling of repeated names. The new
education organization projection rejects repeated recognized parameters
(`dataStoreId`, `limit`, `cursor`, `contractVersion`) and ignores other names.

### Seed Data and Extensions

- School year seed data covers 1991–2050.
- An extension project can extend both a resource and a common object inlined
  in it.

### Guidance for Platform Hosts

The release notes describe the PostgreSQL performance work from v8.0 and v8.1,
and what SQL Server hosts should compare between v8.1.0 and v8.1.1:

- [PostgreSQL Performance Work in v8.0 and
  v8.1](./release-notes.md#postgresql-performance-work-in-v80-and-v81)
- [SQL Server Hosts: What v8.1.1 Changes and What to
  Compare](./release-notes.md#sql-server-hosts-what-v811-changes-and-what-to-compare)
