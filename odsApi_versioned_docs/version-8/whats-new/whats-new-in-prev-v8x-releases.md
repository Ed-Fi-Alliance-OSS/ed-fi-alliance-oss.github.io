---
description: Summary of what changed in prior releases of Ed-Fi API v8.x.
sidebar_position: 2
---

# What's New in Previous v8.x Releases

This documentation provides a summary overview of the major improvements,
updates, fixes, and changes made in previous releases of Ed-Fi API v8.x and
provides links to additional documentation.

Detail about each change follows.

## Improvements & Enhancements - Version v8.1.0

This section highlights the new features and improvements introduced in Ed-Fi
API v8.1.0 and provides links to additional documentation. Many of them restore
capabilities that platform hosts relied on in the Ed-Fi ODS/API and that were
not available in Ed-Fi API v8.0.

### Data Standard Support

Ed-Fi API v8.1 supports [Ed-Fi Data Standard v5.2 and
v6.1](/reference/data-exchange/data-standard/) on both PostgreSQL and SQL
Server. Minimal and populated database templates are now published for SQL
Server as well as PostgreSQL. See [Package
Releases](../getting-started/package-releases.md) for the available packages.

### Performance and Scale

#### Partitioned Cursor Paging

Clients can now page through large resource collections with an opaque page
token instead of `offset` and `limit`. Each response returns a
`Next-Page-Token` header that the client sends back as the `pageToken`
parameter, and performance doesn't degrade as the client pages deeper into the
collection. To read a collection in parallel, a client can first ask the
`partitions` endpoint to split it into ranges and then page through each range
independently. See [Improve Paging Performance with Cursor
Paging](../client-developers-guide/improve-paging-performance-cursor-paging.md)
for details.

#### Read Replicas

Platform hosts can register a read-only replica of a data store, kept current
by their database platform's own replication, to take read traffic off the
primary database. The Ed-Fi API routes eligible read requests to the replica
automatically. API clients don't need to change anything. See [Read
Replicas](../platform-dev-guide/features/read-replicas.md) for details.

#### DocumentCache

Platform hosts can turn on the DocumentCache, which stores a serialized copy of
each resource so the Ed-Fi API can serve reads without reassembling them from
the relational tables. If a cached copy is missing or out of date, the Ed-Fi
API falls back to the relational tables, so responses are unchanged. The
DocumentCache is off by default, is enabled per data store, and includes a
command-line tool for administration. See
[DocumentCache](../platform-dev-guide/features/document-cache.md).

### Data Integration

#### Changed Record Queries with Snapshot Isolation

Platform hosts can now register a point-in-time snapshot of a data store, and
API clients can read from it by sending the `Use-Snapshot: true` header. A
snapshot gives a client a stable view of the data for a whole synchronization
run, unaffected by writes made while it runs. If the host hasn't configured a
snapshot, the request fails with a `404` response rather than silently reading
live data. Hosts create and refresh snapshots themselves. See [Changed Record
Queries](../platform-dev-guide/features/changed-record-queries.md) for details.

#### Event Streaming with Kafka

Ed-Fi API v8.1 can stream resource data to Apache Kafka, so downstream systems
can react to changes without polling the API. Changes are captured from the
database with Debezium, on both PostgreSQL and SQL Server. Each data store gets
one topic that holds the latest state of each resource, as plain JSON, rather
than a log of every change. A deleted resource appears as a tombstone.
Streaming is off by default and requires the DocumentCache. See [Event
Streaming with Kafka](../platform-dev-guide/features/event-streaming-kafka-cdc.md).

### Security and Access Control

#### Ownership-Based Authorization

Ownership-based authorization lets platform hosts limit a client's access to
the records it created. The Ed-Fi API now stores, with each record, the
ownership token of the client that created it. Hosts create ownership tokens,
assign them to API clients, and select the `OwnershipBased` authorization
strategy on the claim sets where it should apply. A client can hold more than
one token, so records can move to a replacement vendor without changing the
data. Unlike the Ed-Fi ODS/API, there is no feature flag to turn on. See
[Ownership-Based
Authorization](../platform-dev-guide/security/ownership-based-authorization.md)
for details.

#### Custom View-Based Authorization

Platform hosts can define their own authorization rules, such as "only students
enrolled in CTE courses," by creating a database view and naming it as an
authorization strategy on a claim set. When more than one custom rule applies
to a request, all of them must pass. Custom rules also apply to the `/deletes`
and `/keyChanges` change query endpoints. See [How To: Use Custom View-Based
Authorization](../how-to-guides/how-to-use-custom-view-based-authorization.mdx)
for details.

#### Access Token Management

The self-contained identity provider now limits each API client to 15 active
access tokens by default, so clients should reuse a token until it expires.
Expired tokens are cleaned up automatically. See [Identity Provider
Configuration](../platform-dev-guide/configuration/identity-provider.md#access-token-management)
for details.

### Extensibility

#### Plugins

Ed-Fi API v8.1 introduces a supported plugin model for adding host-specific code
without changing the platform's source code. A plugin is a .NET assembly built
against a published contract package and loaded at startup. Plugins are off by
default: a host must place the assembly in the plugins directory and allow it
by name. The contract packages are `EdFi.Api.Plugins`,
`EdFi.Api.CustomValidation`, `EdFi.Api.Identity`, and `EdFi.Api.Secrets`. See
[Plugins](../platform-dev-guide/extensibility-customization/plugins.md) for
details.

#### Unique ID Validation

Platform hosts that use an external unique ID system can check that a supplied
unique ID exists when a student, staff, or contact record is created or
updated. The plugin can reject a unique ID that isn't found with a `400`
response in the same
format as the platform's built-in validation errors. Ed-Fi API v8.1 doesn't ship
this check as a built-in feature; instead, the documentation shows how to build
it as a plugin against `EdFi.Api.CustomValidation`, with a sample to start
from. See [Unique ID
System Integration](../technical-articles/unique-id-system-integration.md) for
details.

#### Identities API

The Identities API lets clients create, look up, and search for person
identities through `/identity/v2/identities`. It is off by default. The Ed-Fi
API provides the endpoints, and the host supplies the identity system
integration as a plugin. See [Identities API](../technical-articles/identities-api.md)
for details.

#### Secrets in Connection Strings

Values in a data store connection string, such as the password, user name, or
host, can now refer to secrets in an external secret manager, for example
`Password=${secret:prod/dms/ds-2026}`. The connection string itself is still
stored in the Configuration Service, which resolves each reference through a
secrets plugin supplied by the host. In the Configuration Service, the same
plugin can also add the secret store as a configuration source, so the
Configuration Service's own database connection string and keys can come from
it as well. The Ed-Fi API's own keys and client secret need a separate plugin
that only adds a configuration source. Unlike the Ed-Fi ODS/API,
the whole data store connection string can't be supplied from an external
configuration source. See [Secrets in Connection
Strings](../platform-dev-guide/configuration/secrets-in-connection-strings.mdx)
for details.

### MetaEd IDE v4.9

Implementing extensions in Ed-Fi API v8.1 requires implementers to update to
[MetaEd IDE v4.9](/reference/metaed) or higher. Refer to [MetaEd 4.9 What's
New](/reference/metaed/releases/4.9.1) for details on latest updates and
improvements.

## Improvements & Enhancements - Version v8.0.0

Ed-Fi API v8.0 is targeted for deployment beginning with the 2027–2028 school
year.

Ed-Fi API v8.0 is a new platform, not an incremental update to the ODS/API. It
replaces the Ed-Fi ODS/API and Ed-Fi Admin API with two new services:

- **Ed-Fi API** — implements the Ed-Fi Resources, Descriptors, and Discovery API
  specifications
- **Configuration Service** — implements the Ed-Fi Management API specification
  v3, replacing the Admin API

Ed-Fi API v8.0 is **API-compatible with the ODS/API** in terms of the data model
and resource API design. However, client migration is required. Breaking changes
include **resource URL path changes** (the `v3` version segment is removed),
**case-sensitive property names**, and a **relocated token endpoint** (now on
the Configuration Service; the Ed-Fi API retains an `/oauth/token` compatibility
proxy).

### Relational Storage Model

Ed-Fi API v8.0 introduces a new relational tables-per-resource storage model.
Each Ed-Fi resource is stored in its own set of dedicated relational tables,
organized into a schema per project (for example, the `ed-fi` project maps to
the `edfi` schema, giving tables such as `edfi.School` and `edfi.Student`) in
PostgreSQL or SQL Server. Unlike the ODS/API's deeply normalized,
inheritance-based schema, v8 uses a flat tables-per-resource model with a
different schema structure.

The new storage model enables direct SQL access to resource data with
predictable, normalized table structures. Existing SQL-based reporting and
analytics queries written against ODS/API database tables will require rewriting
to accommodate the new schema structure. See [Relational Data
Model](../technical-articles/relational-data-model.mdx) for the new schema.

The `api-schema-tools` CLI tool manages database provisioning — creating tables,
indexes, triggers, and authorization structures for a given API schema version.
See [Database
Provisioning](../platform-dev-guide/utilities/database-provisioning.md) for
details.

### Multi-Tenancy

The Configuration Service manages data stores (tenant database connections,
encrypted at rest), and tenant context is extracted directly from the URL route.
Multiple tenants can share a single deployment, with complete data isolation
enforced at the database level.

Context-based routing — by school year, district ID, or any combination of route
qualifier segments — is also built in and configured through the Configuration
Service. See
[Multi-Tenancy](../platform-dev-guide/configuration/single-and-multi-tenant-configuration.md)
for configuration details.

### Profile

Profiles (both readable and writable) are supported in Ed-Fi API v8.0. Profiles
allow implementers to define data policies that restrict the resources and
properties visible to a specific API client application. Profiles are authored
in the Configuration Service and assigned directly to applications. See [API
Profiles](../platform-dev-guide/security/api-profiles.md) for details.

### Changed Record Query

The changed record query endpoints (`/availableChangeVersions`, `/deletes`,
`/keyChanges`) are supported in Ed-Fi API v8.0. These endpoints allow API
clients to efficiently retrieve only records that have changed since their last
synchronization. See [Changed Record Queries](../platform-dev-guide/features/changed-record-queries.md)
for details.

### Configuration Service Replaces Admin API

The Ed-Fi Admin API is replaced by the **Configuration Service**, which
implements the [Ed-Fi Management API specification
v3](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-API-Specifications/blob/main/api-specifications/management/management-api-3.0.0.yaml).
All platform administration tasks, including managing vendors, applications, API
client credentials, claim sets, and data stores, are performed through the
Configuration Service API.

The Configuration Service uses the same database engine (PostgreSQL or SQL
Server) as the Ed-Fi API and runs as a separate containerized service.

### Self-Contained Identity Provider

Ed-Fi API v8.0 includes a built-in [OpenIddict](https://openiddict.com/)-based
identity provider hosted inside the Configuration Service. No external identity
server is required for a standard deployment. The token endpoint is served at
`/connect/token` on the Configuration Service.

For environments that require enterprise identity management or single sign-on,
Keycloak remains supported as an alternative identity provider. See [Identity
Provider
Configuration](../platform-dev-guide/configuration/identity-provider.md) for
details.

### Docker-Based Deployment

Ed-Fi API v8.0 is distributed as Docker images and deployed using Docker
Compose. The Ed-Fi API repository includes startup scripts and a reference
`docker-compose.yml` that bring up the Ed-Fi API, Configuration Service, and a
PostgreSQL database with a single command.

There is no binary installer or Windows Service at this time. See [Getting
Started](../getting-started/readme.md) for deployment instructions.

### MetaEd IDE v4.8

Implementing extensions in Ed-Fi API v8.0 requires implementers to update to
MetaEd IDE v4.8 or higher.
