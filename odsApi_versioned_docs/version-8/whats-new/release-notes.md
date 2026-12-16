---
description: Release notes for Ed-Fi API v8.x.
sidebar_position: 3
---

# Release Notes

This section provides a comprehensive list of the improvements, updates, and
changes in the Ed-Fi API v8.x releases.

:::tip

The lists below include ticket numbers from Jira. The Jira project can only be
seen by the development team. However, anyone can look for that ticket number in
the Git commit history in
[Ed-Fi-Alliance-OSS/Data-Management-Service](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service)
GitHub repository to find the changes for that specific update.
:::

## Ed-Fi API v8.1.1 - Release Notes

<!--
DRAFT (DMS-1739 step 4.3). Merge this pull request only after the v8.1.1
release's Verify Release job succeeds. Before merging:
- AC 4 (DMS-1774): replace the "Pending (DMS-1774)" bullet under "Breaking
  Changes from v8.1.0" with the verified wording. If the release lead and the
  product owner approve the release with AC 4 open, delete that bullet and do
  not add unverified guidance.
- Upgrade package: the two "Pending qualification" statements on the SQL Server
  document cache follow the qualified package. Update them to match the
  qualification record that the GitHub Release links.
- DMS-1738: if the v8.1.1 performance report is published, link it under
  "Performance Results".
-->

Ed-Fi API v8.1.1 is a patch release of v8.1. The [GitHub Release
v8.1.1](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service/releases/tag/v8.1.1)
lists the Docker images and identifies the upgrade package: its name, its
SHA-256 and its qualification record. The [8.1.1
changelog](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service/blob/v8.1.1/docs/changelog/8.1.1.md)
describes each change below in full.

### Upgrading from v8.1.0

Ed-Fi API v8.1.1 is upgraded from v8.1.0 offline and in place, for existing
v8.1.0 databases of the supported schema sets. Follow the [upgrade
procedure](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service/blob/v8.1.1/docs/UPGRADE-8.1.1.md),
with the upgrade package named in the GitHub Release:

1. Rehearse the whole procedure on test copies, including a restore.
2. Stop every writer.
3. Back up the Configuration Service database and every Ed-Fi API primary
   database as one consistent set, and check that it restores.
4. Run the preflight `dry-run`, and the extension-table check on every selected
   primary database.
5. Run `apply`.
6. Run a final `dry-run`, and require `[Target]` for every database.
7. With everything still stopped, run the offline catalog checks on every
   selected primary database, and require no difference.
8. Before restarting any service, decide whether to continue or to restore. To
   roll back, restore the whole backup set.

For deployments the package does not cover, see [Deployments this package does
not
cover](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service/blob/v8.1.1/docs/UPGRADE-8.1.1.md#deployments-this-package-does-not-cover).

On SQL Server, the native document cache baseline requires SQL Server 2025 or
later. In the pilot, the upgrade utility converts an eligible v8.1.0 cache in
place. **Pending qualification:** the final package's behavior.

### Breaking Changes from v8.1.0

Read the [breaking
changes](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service/blob/v8.1.1/docs/changelog/8.1.1.md#breaking-changes)
in the changelog before upgrading. In summary:

* DMS-1732 - Resource and descriptor `POST` and `PUT` accept schema property
  names in any letter case. Clients that relied on case-sensitive names see
  different results, and some writes that v8.1.0 accepted are now refused. See
  [Case-Sensitive Property Names](#case-sensitive-property-names).
* DMS-1703, DMS-1747 - Profile changes. Invalid `ExcludeOnly` profiles are
  rejected at load. A `Resource` element applies only to the resource of its
  own project. `IncludeOnly` collection rules include each item's key members,
  and a `GET` leaves out a collection item without a value for the member an
  `IncludeOnly` item filter tests. Resource `DELETE` and tracked-change requests
  check the client's profile assignments. Audit profiles before upgrading, as
  the changelog describes.
* DMS-1726 - Some databases with custom extensions need reprovisioning before
  the upgrade. Check them with the upgrade procedure's [extension-table
  check](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service/blob/v8.1.1/docs/UPGRADE-8.1.1.md#extension-table-check).
* **Pending (DMS-1774):** effective schema hash changes for extensions
  regenerated with MetaEd 4.10, and the upgrade options.

### General Improvements & Enhancements

* DMS-1729 - Offline, in-place upgrade from v8.1.0, with rehearsal, backup,
  verification and rollback steps
* DMS-1721 - On SQL Server, write parameters are declared from their columns,
  which reduces the plan variants that repeated writes compiled
* DMS-1724 - On SQL Server, the existing-document check of a `POST` uses one
  index seek on every key column, so it no longer reads more rows as the table
  grows
* DMS-1723 - A write normally allocates one `ContentVersion` per document per
  transaction, instead of one per statement, on both engines
* DMS-1722 - Nested collection indexes lead with the root document locator, on
  both engines, so single-document reads can use them
* DMS-1694 - PostgreSQL `GET`-many requests carry page ids without a temporary
  table
* DMS-1747 - Profiles behave more like the ODS/API: a profiled update may omit a
  required scalar that the profile hides, and profile OpenAPI documents describe
  the writes of write-only resources and keep identity members
* DMS-1733 - Query warnings and filter errors keep the spelling of repeated
  parameter names
* DMS-1440 - Education organization projection endpoint, which rejects repeated
  recognized parameters (`dataStoreId`, `limit`, `cursor`, `contractVersion`)
  and ignores other names
* DMS-1633 - School year seed data covers 1991–2050

### Bug Fixes

* DMS-1721 - On SQL Server, `POST` and `PUT` failed with `500` for date-time
  values before 1753
* DMS-1726 - Provisioning failed when an extension project extended both a
  resource and a common object inlined in it

### PostgreSQL Performance Work in v8.0 and v8.1

Ed-Fi API v8.0 and v8.1.0 shipped PostgreSQL performance work that their
documents did not describe in a form an operator could use. This section lists
that work and the PostgreSQL settings that apply. Most of the work changed SQL
Server as well, and each entry names the engines it affects. This section gives
no throughput figures. See [PostgreSQL performance work in 8.0 and
8.1](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service/blob/v8.1.1/docs/changelog/8.1.1.md#postgresql-performance-work-in-80-and-81)
in the changelog for the links to each change.

#### Changes to the SQL That the Ed-Fi API Runs

* **In-process caching on the request path (v8.0).** On both engines, the
  Ed-Fi API caches token validation and claim sets in process, caches encoded
  JSON property names, and reuses a request's parsed body within that request.
  Hydrating a single document uses a fast path, on PostgreSQL since v8.0 and on
  SQL Server since v8.1 (DMS-1399). Two settings bound the token-validation
  cache:
  * `JwtAuthentication:ValidatedTokenCacheMaxEntries`, default `1024`: the most
    successful validations each Ed-Fi API process caches. `0` disables the
    cache. Environment override:
    `JwtAuthentication__ValidatedTokenCacheMaxEntries`.
  * `JwtAuthentication:ValidatedTokenCacheEntryMaxLifetimeSeconds`, default
    `300`.

  See DMS-1265.
* **`GET`-many hydration groups reference lookups by source table (v8.1).**
  When the Ed-Fi API hydrates a page of documents, the generated SQL groups the
  reference lookups by their source table, with `CROSS JOIN LATERAL (VALUES …)`
  on PostgreSQL and `CROSS APPLY (VALUES …)` on SQL Server. How many times each
  table is scanned is up to the query planner. No setting was added. See
  DMS-1269.
* **Authorization views no longer use `DISTINCT` (v8.1).** The generated
  authorization views changed on both engines. No setting was added. See
  DMS-1329.
* **Relationship-based authorization pages on root-row columns (v8.1).** The
  paging subqueries of relationship-based authorization are anchored on columns
  of the resource's root row, on both engines. No setting was added. See
  DMS-1331.
* **Writes take fewer round trips (v8.1).** The Ed-Fi API batches write-path
  statements that it used to send separately, on both engines. `COMMIT` still
  takes its own round trip on both. No setting was added. See DMS-1332.
* **Index changes on `dms.Document` and `dms.Descriptor` (v8.1).** A database
  provisioned with the v8.1.0 DDL, on either engine, has the descriptor paging
  index `IX_Descriptor_ResourceKeyId_DocumentId`. It does not have
  `IX_Document_ResourceKeyId_DocumentId` or `IX_Descriptor_Uri_Discriminator`.
  Only a newly provisioned database gets these changes. See DMS-1251.

Three other v8.1 changes are already documented in the Ed-Fi API repository:

* Change-query paging uses `ContentVersion` ordering for bounded and max-only
  change-version windows, with the rollback switch
  `AppSettings:UseLegacyDocumentIdOrderingForChangeQueries`, default `false`
  (DMS-1298).
* The default rate limit is `RateLimit:PermitLimit` `20000` per `Window` of `10`
  seconds, with `QueueLimit` `0` (DMS-1299).
* The foreign keys from root tables and `dms.Descriptor` to `dms.Document` no
  longer cascade (DMS-1268).

#### PostgreSQL Settings

| Setting | Value | Who controls it |
| --- | --- | --- |
| `NoResetOnClose` | `true` | The Ed-Fi API sets it in code on every PostgreSQL data source and overwrites any value in the connection string. |
| `AutoPrepareMinUsages`, `MaxAutoPrepare` | `3`, `256` | The Ed-Fi API sets them in code on every PostgreSQL data source. |
| `ApplicationName` | `EdFi.DMS` | The Ed-Fi API applies it when the connection string sets none. The operator can set another value in the connection string. |
| `Max Pool Size` of each Ed-Fi API pool | The Npgsql default, `100` | The operator, in each connection string. The Ed-Fi API does not set it. |
| `Max Pool Size` of the Configuration Service's main pool | The Npgsql default, `100` | The operator, in its connection string |
| Configuration Service application-lock pool | At most `20` connections, in a separate pool | Fixed in code |
| `max_connections` | Typically `100`, the PostgreSQL default. The shipped Docker Compose files do not set it. | The operator, on the server, at server start |
| `max_locks_per_transaction` | `256` in the shipped Docker Compose PostgreSQL service. The PostgreSQL default is `64`. | The operator, on the server, at server start |
| `shared_buffers`, `work_mem`, `effective_cache_size`, autovacuum | Not set by the shipped Docker Compose files | The operator, on the server. This release gives no recommended values. |

**Connection capacity.** Each Ed-Fi API process keeps one connection pool for
each distinct connection string it uses. The primary and the derivatives both
count: a snapshot or read replica adds a pool when its connection string is
distinct from the strings already in use by that API process. Each
Configuration Service process keeps its main pool and an application-lock pool
of up to 20 connections. When these services share a PostgreSQL server, its
`max_connections` must cover the pools of every Ed-Fi API and Configuration
Service process, together with the server's other clients. Raise
`max_connections`, or lower `Max Pool Size` in the connection strings. See
[Read Replicas](../platform-dev-guide/features/read-replicas.md) and the API
Publisher pages [Considerations for API
Hosts](/reference/api-publisher/Considerations-for-API-Hosts/) and [Publish an
ODS/API to Ed-Fi API
v8](/reference/api-publisher/cookbook/publish-ods-api-to-ed-fi-api-v8/).

**Lock budget for provisioning.** `ddl provision` runs the generated statements
in one transaction. With the PostgreSQL default `max_locks_per_transaction` of
`64`, that transaction can exhaust the lock table and fail with error `53200`
(out of shared memory). The shipped Docker Compose PostgreSQL service starts
with `max_locks_per_transaction=256` for this reason.

#### PostgreSQL Changes in v8.1.1

* **Nested collection indexes lead with the root document locator** (DMS-1722).
  Existing databases need an operator step to benefit: see [Root-leading FK
  support
  indexes](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service/blob/v8.1.1/docs/RELATIONAL-BACKEND.md#root-leading-fk-support-indexes-811).
* **A write normally allocates one `ContentVersion` per document per
  transaction** (DMS-1723). The changelog lists the cases that allocate more
  than one. An existing database keeps its old triggers until it is
  reprovisioned or the generated trigger DDL is run again.
* **PostgreSQL `GET`-many hydration carries page ids without a temporary
  table** (DMS-1694). The Ed-Fi API binds the page's document ids as one array
  parameter, or carries them in a transaction-local setting. A regression test
  serves a resource `GET`-many with `totalCount=true` from a read-only
  PostgreSQL replica. SQL Server still uses a temporary table for the page ids.
  No setting was added.

### SQL Server Hosts: What v8.1.1 Changes and What to Compare

This section is for hosts that run the Ed-Fi API on SQL Server. It lists the
v8.1.1 changes by the workload they affect, and what to compare between v8.1.0
and v8.1.1 on your own host. It gives no figures. See [SQL Server hosts: what
8.1.1 changes and what to
compare](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service/blob/v8.1.1/docs/changelog/8.1.1.md#sql-server-hosts-what-811-changes-and-what-to-compare)
in the changelog.

**Verify the physical layout before you compare.** Some v8.1.1 changes live in
generated DDL and reach an existing database only when that DDL is installed:
the stamp triggers (DMS-1723), the root-leading collection indexes (DMS-1722),
and the native document cache. Before comparing results, confirm on each
database which triggers, indexes and cache layout it has. The upgrade
procedure's [catalog
checks](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service/blob/v8.1.1/docs/UPGRADE-8.1.1.md#catalog-checks)
compare the triggers and indexes with a fresh v8.1.1 database. A native cache
has the marker row `(1, 'v2')` in `dms.MssqlPhysicalSchema`, and its
`DocumentJson` column has the type `json`. A database that still has its v8.1.0
triggers or indexes measures v8.1.0 behavior for those changes.

**Native document cache.** The SQL Server native cache baseline stores
`dms.DocumentCache.DocumentJson` as built-in `json`, and requires SQL Server
2025 (engine major version 17) or later. For the v8.1.0 to v8.1.1 pilot, the
offline upgrade utility converts an eligible v8.1.0 `nvarchar(max)` cache in
place on SQL Server 2025 or later. **Pending qualification:** the final
package's behavior. In the rehearsal, compare how long the conversion takes and
the change in data-file size.

**Runtime changes.** Compare these under the same workload and data on both
versions. Use measurements that SQL Server provides on both, such as Query Store
or the plan cache.

| Workload | v8.1.1 change on SQL Server | What to compare |
| --- | --- | --- |
| `POST`, `PUT` and `DELETE` | Each parameter is declared from its column's type and size, not from the value sent. This reduces the plan variants that differences in parameter size or precision used to cause (DMS-1721) | Compilations and the number of plan variants for Ed-Fi API write statements, and their logical reads. One behavior also changes: a string that fits `maxLength` but is too long for its column in UTF-16 code units now always fails with `500` |
| `POST` to a resource whose natural key holds a reference or a descriptor, such as `studentSchoolAttendanceEvent` | The existing-document check resolves those values first, then seeks the index on every key column (DMS-1724) | Logical reads of the existing-document lookup at the same table size. In v8.1.1 they rise only when an index gains a level. A full `POST` also does authorization, reference resolution and writes, so its total reads are not the measure |
| Writes that change collection or extension tables | One `ContentVersion` per document per transaction, normally, instead of one per statement. Requires the v8.1.1 triggers (DMS-1723) | Durations and logical reads of the same writes. For the version count, run in a rehearsal one write at a time, with no other writers, to a single document and without changing its identity, and compare how far `dms.ChangeVersionSequence` advances per write. Even without other clients, a write that changes a key can stamp several documents through a cascade |
| Single-document reads with nested collections | Nested collection support indexes lead with the root document locator. Requires the new indexes, which an existing database gets only through an operator step (DMS-1722) | Logical reads of the same single-document `GET` requests, and whether they use the new indexes |

**New v8.1.1 diagnostics.** [Canonical write
telemetry](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service/blob/v8.1.1/docs/CANONICAL-WRITE-TELEMETRY.md)
is new in v8.1.1. Its meter is `EdFi.DataManagementService.CanonicalWrite`. It
reports write transaction durations by resource and operation, and the stamp
updates and tracked-history inserts of each committed write. v8.1.0 has no such
meter, so use it to diagnose v8.1.1 writes, not to compare releases. On SQL
Server, the row counts need the v8.1.1 triggers, and a runtime principal that
can read their definitions. The overhead of enabled row observation has not yet
been measured by a benchmark.

### Performance Results

These release notes give no performance figures. The v8.1.1 performance report
is pending (DMS-1738). Before applying a published result to your deployment,
compare its workload with yours as described in [Judging whether published
performance results apply to your
deployment](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service/blob/v8.1.1/docs/changelog/8.1.1.md#judging-whether-published-performance-results-apply-to-your-deployment).

## Ed-Fi API v8.1 - Release Notes

### Prerequisites

* **PostgreSQL 18 or later, with a UTF-8 database encoding,** for the Ed-Fi API
  databases. The Configuration Service database requires PostgreSQL 15 or
  later. If both use the same database server, it must meet the PostgreSQL 18
  requirement.
* **SQL Server 2025 or later** for SQL Server deployments.
* **Ed-Fi Data Standard v5.2 or v6.1.**
* **MetaEd IDE v4.9 or later** for building extensions.

### Important Epics

* DMS-1348 - Partitioned cursor paging
* DMS-1202 - Change queries: snapshot isolation and read replicas
* DMS-1201 - Authorization: ownership-based and custom view-based
  authorization
* DMS-1308 - DocumentCache: serialized copy of resources
* DMS-1309 - Event streaming with Kafka and Debezium change data capture
* DMS-1504 - Plugin infrastructure
* DMS-1345 - Validation plugin contract (used for unique ID validation)
* DMS-1414 - Unique ID validation
* DMS-1412 - Identities API
* DMS-1084 - Security hardening and token management
* DMS-1353 - Expired access token cleanup
* DMS-1125 - SQL Server implementation and parity
* DMS-848 - Performance testing and tuning
* DMS-1350 - SQL Server performance testing and tuning
* DMS-1072 - Configuration Service alignment with ODS Admin API v2.3

### General Improvements & Enhancements

* DMS-853 - Manage the actions on resource claims through the Configuration
  Service
* DMS-1270 - Option to use a separate database for the Configuration Service
* DMS-1335 - Export logs to an OpenTelemetry (OTLP) endpoint
* DMS-1459 - Limit on active access tokens per API client (15 by default, as in
  the ODS/API)
* DMS-1589 - Ignore unknown query string parameters and report them in an
  `X-EdFi-Warning` header
* DMS-1626 - Vendor namespace prefixes can be up to 255 characters, matching
  the ODS Admin API

### Bug Fixes

* DMS-1267 - `availableChangeVersions` endpoint missing from Swagger UI
* DMS-1278 - `GET /management/current-claims` response couldn't be posted to
  `POST /management/upload-claims`
* DMS-1281 - Unsupported HTTP methods, such as `PATCH`, didn't return an Ed-Fi
  problem-details response
* DMS-1282 - Invalid pagination parameters didn't return a
  parameter-validation-failed response
* DMS-1295 - Profiles and other features failed when the Configuration Service
  used a custom base path
* DMS-1298 - Change query paging was slow on large resources when the change
  version window was wide
* DMS-1299 - Default rate limit caused `429` errors during bulk and seed loads
* DMS-1336 - Configuration Service `PUT` endpoints didn't consistently validate
  the route and body ids
* DMS-1339 - Connection strings could be encrypted twice when saved back
* DMS-1342 - Default or too-short encryption keys were accepted at startup
* DMS-1365 - Keycloak client creation reported success when role assignment
  failed
* DMS-1407 - Docker Compose shipped with `Debug` logging and unlimited
  container logs
* DMS-1409 - Namespace securable elements applied below the resource root
* DMS-1430 - Expired token cleanup depended on the PostgreSQL session time zone
* DMS-1457 - Client-supplied correlation IDs weren't sanitized or limited in
  length
* DMS-1530 - Vendor and profile names were unique across all tenants instead
  of within each tenant
* DMS-1556 - Configuration Service profile requests returned `500` under
  concurrent load
* DMS-1557 - Profile enforcement was skipped after the Configuration Service
  returned an error
* DMS-1573 - Application and profile requests failed under a Configuration
  Service base path
* DMS-1576 - `If-None-Match` on writes behaved differently from the ODS/API
* DMS-1579 - The Ed-Fi API's own Configuration Service client was subject to
  the token limit
* DMS-1588 - OpenAPI published a `pageSize` default that requests rejected
* DMS-1594 - Duplicate-property errors reported the wrong array index
* DMS-1596 - A write that referenced a missing record returned `500` during
  namespace authorization instead of `403` or `409`
* DMS-1604 - Client credentials couldn't be posted in the form body

## Ed-Fi API v8.0 - Release Notes

### Important Epics

* DMS-928 - Relational storage model (foundation)
* DMS-935 - DDL emission for PostgreSQL and SQL Server (schema tooling)
* DMS-948 - Provisioning workflow (deployment tooling: `api-schema-tools ddl
  provision`)
* DMS-1027 - Runtime plan compilation and caching (runtime engine)
* DMS-980 - Relational write path (core API: POST/PUT)
* DMS-988 - Relational read path (core API: GET + query)
* DMS-1029 - Authorization (security: relationship-based, namespace-based)
* DMS-343 - Claims and claim set management (security config)
* DMS-1001 - Update tracking (`_etag`, `_lastModifiedDate`) and change queries
  (tracking features)
* DMS-329 - Profiles (data access features)
* DMS-861 - Multi-tenancy support (data segmentation)
* DMS-321 - Extension support (extensibility)

## Ed-Fi API v8.x - Breaking Changes from Previous Releases {#ed-fi-api-v80---breaking-changes-from-previous-releases}

This section summarizes the changes that may require updates to existing client
applications, platform configurations, or integration workflows when moving from
the Ed-Fi ODS/API and ODS Admin API to Ed-Fi API v8.

### Client Application Changes

#### Case-Sensitive Property Names

How the Ed-Fi API matches property names in `POST` and `PUT` request bodies
depends on the version:

| Version | Property names in `POST` and `PUT` request bodies |
| --- | --- |
| Ed-Fi API v8.0 and v8.1.0 | Matched case-sensitively. A wrongly cased name is dropped, as the next table shows |
| Ed-Fi API v8.1.1 | Accepted in any letter case on resource and descriptor writes, on every deployment |

In every version, a `GET` returns each property under its schema spelling. Ed-Fi
resource properties use `camelCase`.

**In v8.0 and v8.1.0, this is the most impactful change for existing client
applications.** Property names must match the exact casing defined in the
resource's OpenAPI specification. The ODS/API did not enforce property-name
casing. How a wrongly cased property is handled depends on whether it is
required or optional:

| Property type | Wrong casing behavior in v8.0 and v8.1.0 |
| --- | --- |
| Required | Property is dropped, request fails with **HTTP 400** (missing required property) |
| Optional | Property is dropped **silently** — no error, but the value is not stored |

:::warning

In v8.0 and v8.1.0, a wrongly cased optional property does not return an error.
The value is silently discarded and will not appear in subsequent GET responses.

:::

**Example:** sending `GRADELEVELS` instead of `gradeLevels` on a school POST.
In v8.0 and v8.1.0, the value is dropped, and since `gradeLevels` is required,
the request fails with HTTP 400. In v8.1.1, the request succeeds, and a GET
returns the grade levels under `gradeLevels`.

**In v8.1.1,** names are matched in any letter case for required and optional
properties, including members of collection items and extensions. Only the
names change: each value keeps its own validation rules. Some writes that v8.1.0
accepted are now refused:

* A name repeated in another letter case in the same JSON object, such as
  `"schoolId"` followed by `"SchoolId"`, returns HTTP 400, even when the
  property is unknown. v8.1.0 dropped each case variant as an unknown property.
* A `PUT` body whose `Id` is not omitted, `null` or a valid GUID string, such as
  `"Id": "bad"`, returns HTTP 400 at `$.id`. v8.1.0 ignored it and applied the
  write. The URL still decides which record a `PUT` updates.

See [property names on
writes](https://github.com/Ed-Fi-Alliance-OSS/Data-Management-Service/blob/v8.1.1/docs/DATA-STRICTNESS.md#property-names-on-resource-and-descriptor-writes)
for examples on each version.

**Send property names as defined in the specification.** Clients that target
more than one Ed-Fi API implementation, or Ed-Fi API v8.0 or v8.1.0, should send
property names exactly as spelled in the resource's OpenAPI specification.

**How to audit:** retrieve the OpenAPI specification from the API's metadata
endpoint and compare property names in your request bodies against the spec. The
correct property names for every resource are published in the resources OpenAPI
specification at `/metadata/specifications/resources-spec.json` (the available
specification sections are listed at `/metadata/specifications`).

#### URL Path Changes

The ODS/API included a `v3/` segment in all resource URLs. Ed-Fi API v8 removes
this segment.

| | URL pattern |
| --- | --- |
| ODS/API | `/data/v3/ed-fi/schools` |
| Ed-Fi API v8 | `/{pathBase}/data/ed-fi/schools` |

The `pathBase` prefix is controlled by the `PATH_BASE` environment variable
(default: `api`), giving a default path of `/api/data/ed-fi/schools`. URL path
matching for resource names and query parameter names remains case-insensitive.
In v8.0 and v8.1.0, only request-body property names are case-sensitive.

#### Token Endpoint Location

In the ODS/API, the OAuth token endpoint was hosted by the ODS/API itself. In
Ed-Fi API v8, the token endpoint is hosted by the **Configuration Service**.

| | Token endpoint |
| --- | --- |
| ODS/API | `https://{host}/oauth/token` |
| Ed-Fi API v8 | `https://{config-service-host}/connect/token` |

To ease migration, the Ed-Fi API continues to expose an `/oauth/token`
compatibility proxy that forwards token requests to the Configuration Service,
so existing clients that construct the token URL from the API host are **not
required** to change it. New and updated clients are, however, encouraged to
call the Configuration Service `/connect/token` endpoint directly.

#### Rate Limiting

The ODS/API has no built-in rate limiting; throttling is left to a gateway or
proxy. Ed-Fi API v8.1 limits requests by default to 20,000 requests per 10
seconds for each `Host` header value. Over the limit, it returns `429 Too Many
Requests` with a `Retry-After` header. All clients that reach the API through
the same host name share one limit.

Clients, especially bulk loaders, should handle `429` responses and wait for
the time given in `Retry-After` before retrying. Platform operators can raise
the limit with `RateLimit:PermitLimit` (`DMS_RATE_LIMIT_PERMIT_LIMIT` in Docker
Compose).

#### Client-Supplied Correlation IDs

The ODS/API reads a client-supplied correlation ID from the `correlation-id`
header, or the `correlationId` query string parameter, by default. Ed-Fi API v8
ignores client-supplied correlation IDs unless the platform operator sets a
header name in `AppSettings:CorrelationIdHeader` (`CORRELATION_ID_HEADER` in
Docker Compose), and it doesn't read one from the query string. When enabled,
the value is cleaned and truncated to `AppSettings:CorrelationIdMaxLength`
characters (default `255`). The sample Docker Compose environment files set the
header name to `correlationid`, which differs from the ODS/API's
`correlation-id`.

To keep the ODS/API behavior, set the header name to `correlation-id`. Clients
that send the correlation ID in the query string should send it in the header
instead. See [Correlation
IDs](../platform-dev-guide/configuration/logging-configuration.md#correlation-ids).

### Platform Operator Changes

#### ODS Admin API Replaced by Configuration Service

The Ed-Fi ODS Admin API (system-to-system management interface) is replaced by
the **Configuration Service**, which implements the [Ed-Fi Management API
specification V3](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-API-Specifications/tree/main/api-specifications/management).

The Configuration Service manages:

* Vendors and applications
* API client credentials (key and secret)
* Claim sets
* Data stores (database connection strings, encrypted at rest)
* Route contexts for multi-tenant and school-year routing

Existing scripts or tooling that call the ODS Admin API REST interface will need
to be updated to the Configuration Service API routes. ODS Admin API 2.3
implements version 2 of the Management API, and version 3 has breaking changes:
paths move from `/v2` to `/v3`, `POST` only creates and rejects a resource that
already exists (use `PUT` to update), ODS instances are renamed to data stores
(`odsInstanceIds` becomes `dataStoreIds`), the API client `key` becomes
`clientId`, the claim set `name` becomes `claimSetName`, and `PUT` and `DELETE`
return `204 No Content` instead of `200 OK`. See the [Summary of Changes for
Management API
3.0.0](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-API-Specifications/blob/main/api-specifications/management/SUMMARY-MANAGEMENT-API-3.0.0.md)
for the full list.

#### Configuration Service Differences from the ODS Admin API

Besides the Management API v3 changes, the Configuration Service applies some
rules differently from ODS Admin API 2.3. Review them before moving existing
data or provisioning scripts:

* **Claim set names are unique across all tenants.** In the ODS/API, each
  tenant has its own `EdFi_Security` database, so tenants could reuse a claim
  set name. In Ed-Fi API v8, a claim set name already used by another tenant is
  rejected with `400 Bad Request`. Rename custom claim sets that share a name
  across tenants, for example by adding a tenant prefix.
* **Importing a claim set with an existing name replaces it.** ODS Admin API
  2.3 rejected the import. The Configuration Service replaces the existing claim
  set's permissions and returns `201 Created`. This applies only to a claim set
  in the same tenant that isn't system-reserved. An import whose name belongs to
  another tenant's claim set, or to a system-reserved claim set such as
  `SISVendor`, is rejected with `400 Bad Request`.
* **Existing duplicate names can't be migrated.** ODS Admin API 2.3 allowed
  duplicate vendor company names, and duplicate API client names within an
  application. The Configuration Service rejects them, so rename or merge such
  vendors and API clients before migrating.

#### Deployment Model

The ODS/API supported Windows binary installation, Windows Service hosting, and
IIS deployment. Ed-Fi API v8 is distributed as Docker images only. There is no
binary installer or Windows Service.

| | ODS/API | Ed-Fi API v8 |
| --- | --- | --- |
| Deployment | Binary installer, Windows Service, IIS, Docker | Docker Compose |
| Database setup | PowerShell scripts, Visual Studio | `api-schema-tools` CLI (Ed-Fi API resource database); `DeployDatabaseOnStartup` setting (Configuration Service database only) |
| Admin interface | Admin App (UI) or ODS Admin API | Configuration Service API |

#### No In-Place Database Migration

There is no automated migration path from an ODS/API database to an Ed-Fi API v8
database. The schema structures are fundamentally different: ODS/API uses a
deeply normalized, inheritance-based relational schema, while Ed-Fi API v8 uses
a flat tables-per-resource model. Data must be re-loaded via the Ed-Fi API.

#### Direct Database Access Patterns

If your reporting, analytics, or ETL processes query the ODS database directly,
the table structure has changed. Ed-Fi API v8 uses dedicated tables per
resource, schema-qualified per project (e.g., `edfi.School`, `edfi.Student`);
however, there are structural changes. Existing SQL queries against ODS tables
will need to be updated. See
[Relational Data Model](../technical-articles/relational-data-model.mdx) for the
new schema structure.

### Feature Availability

Some ODS/API features are not yet available in Ed-Fi API v8. The following
table shows the current status.

| Feature | ODS/API | Ed-Fi API v8.0 | Ed-Fi API v8.1 |
| --- | --- | --- | --- |
| Resources and Descriptors API | Yes | Yes | Yes |
| Discovery API | Yes | Yes | Yes |
| Profiles (readable and writable) | Yes | Yes | Yes |
| Authorization | Yes | Yes, except ownership-based and custom view-based authorization | Yes |
| Multi-tenancy | Yes | Yes | Yes |
| School-year / district routing | Yes | Yes | Yes |
| Changed record queries | Yes | Yes, without snapshot isolation or custom view-based authorization | Yes |
| Cursor paging | Yes | No | Yes |
| Read replicas | Yes | No | Yes |
| Serialized data (DocumentCache in v8) | Yes | No | Yes |
| Event streaming with Kafka | No | No | Yes |
| Identities API | Yes | No | Yes (the host supplies the identity integration as a plugin) |
| Unique ID validation | Yes | No | Yes, built as a plugin (see [Unique ID System Integration](../technical-articles/unique-id-system-integration.md)) |
| External configuration of connection strings | Yes | No | Partly: values within data store connection strings can come from a secret store, and configuration-source plugins can supply the Configuration Service's own database connection string, and both services' keys and client secrets (see [Secrets in Connection Strings](../platform-dev-guide/configuration/secrets-in-connection-strings.mdx)) |
| MetaEd extensions | Yes | Yes (different workflow — see [Extending API DataModel](../platform-dev-guide/extensibility-customization/extending-api-datamodel.md)) | Yes |
| OneRoster | Yes | No | No (planned for v8.2) |
| Bulk Load Client utility | Yes | Yes (same tool, updated for v8 URLs) | Yes |
| Sandbox Administration Portal | Yes | No | No |
| Admin App (UI) | Yes | No | No |
