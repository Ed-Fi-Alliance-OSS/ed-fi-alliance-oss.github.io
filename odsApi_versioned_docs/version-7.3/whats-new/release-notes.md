---
description: Release notes for ODS/API v7.3
---

# Release Notes

This section provides a comprehensive list of the improvements, updates, fixes,
and changes in the Ed-Fi ODS / API for Suite 3 v7.3 release.

:::tip

The lists below include ticket numbers from Jira. The Jira project can only be
seen by the development team. However, anyone can look for that ticket number in
the Git commit history to find the changes for that specific update.

:::

## Ed-Fi ODS / API v7.3.3 - Release Notes

:::warning Data Standard v6.1 databases

Do not install v7.3.3 on an ODS that is on Data Standard v6.1 without a backup
and without upgrading its tables to v6.2 first. The v7.3.3 deployment stops on
a v6.1 ODS, but it upgrades the Admin and Security databases before it stops.
Refer to [Upgrading an Existing ODS from Data Standard 6.1 to
6.2](../technical-articles/upgrading-an-ods-from-data-standard-61-to-62.md).

:::

### Important Epics

* [ODS-6870](https://edfi.atlassian.net/browse/ODS-6870) - Improvements to authentication, authorization and request handling
* [ODS-6905](https://edfi.atlassian.net/browse/ODS-6905) - Align ODS / API to v6.2 Data Standard

### General Improvements & Enhancements

* [ODS-6796](https://edfi.atlassian.net/browse/ODS-6796) - Testing JWT flow: new `initdev -AccessTokenType` parameter to run the API with JWT access tokens locally
* [ODS-6842](https://edfi.atlassian.net/browse/ODS-6842) - OneRosterVersionUrl should support relative links
* [ODS-6843](https://edfi.atlassian.net/browse/ODS-6843) - EdFi.SmokeTest.Console uses the data management URL advertised by the API as the SDK base address
* [ODS-6844](https://edfi.atlassian.net/browse/ODS-6844) - Constrain EdFi.LoadTools.SmokeTest's default random numeric range to within common decimal validation caps
* [ODS-6867](https://edfi.atlassian.net/browse/ODS-6867) - Update GitHub Actions pins to latest approved versions
* [ODS-6868](https://edfi.atlassian.net/browse/ODS-6868) - Migrate Ed-Fi-ODS off the direct Polly dependency (v7 to v8)
* [ODS-6869](https://edfi.atlassian.net/browse/ODS-6869) - New `ApiSettings:DefaultPageSize` setting for requests without `limit` or `pageSize`
* [ODS-6906](https://edfi.atlassian.net/browse/ODS-6906) - Add Data Standard v6.2 to build matrix
* [ODS-6907](https://edfi.atlassian.net/browse/ODS-6907) - Bring DS 6.2 changes (1)
* [ODS-6912](https://edfi.atlassian.net/browse/ODS-6912) - Add ApiClients.InheritsApplicationEducationOrganizations to the EdFi_Admin database
* [ODS-6919](https://edfi.atlassian.net/browse/ODS-6919) - Bring DS 6.2 changes (2)
* [ODS-6920](https://edfi.atlassian.net/browse/ODS-6920) - Bring the DS 6.2 Individualized Graduation Plan
* [ODS-6934](https://edfi.atlassian.net/browse/ODS-6934) - Update GitHub Action versions and NOTICES files
* [ODS-6941](https://edfi.atlassian.net/browse/ODS-6941) - Update InformationalVersion to 7.3.3

### Bug Fixes

* [ODS-6841](https://edfi.atlassian.net/browse/ODS-6841) - 7.3.2 Docker images krb5 error when token requested
* [ODS-6845](https://edfi.atlassian.net/browse/ODS-6845) - Swagger.json returns a HTTP 500 when Azure App config has orphaned Tenant entries
* [ODS-6846](https://edfi.atlassian.net/browse/ODS-6846) - OdsInstanceSelector not found exception
* [ODS-6862](https://edfi.atlassian.net/browse/ODS-6862) - Many NHibernate timeouts in the 7.3 API
* [ODS-6863](https://edfi.atlassian.net/browse/ODS-6863) - API 7.3.2 source code build failing
* [ODS-6864](https://edfi.atlassian.net/browse/ODS-6864) - Update the Microsoft.OpenApi package
* [ODS-6866](https://edfi.atlassian.net/browse/ODS-6866) - RelationshipsWithStudentsOnlyIncludingDeletes fails to exclude Contact identifier, generating redundant join on StudentContactAssociation/StudentParentAssociation deletes
* [ODS-6871](https://edfi.atlassian.net/browse/ODS-6871) - API client details cache entries are now tenant-specific when the external cache is enabled
* [ODS-6872](https://edfi.atlassian.net/browse/ODS-6872) - Identities endpoints apply the client's education organization authorization
* [ODS-6873](https://edfi.atlassian.net/browse/ODS-6873) - Identities endpoints return a generic error message when the identity service fails
* [ODS-6874](https://edfi.atlassian.net/browse/ODS-6874) - New `ApiSettings:CorsAllowedOrigins` setting to restrict the origins allowed to make cross-origin requests
* [ODS-6875](https://edfi.atlassian.net/browse/ODS-6875) - New opt-in rate limit on POST /oauth/token (`ApiSettings:TokenRateLimit`)
* [ODS-6876](https://edfi.atlassian.net/browse/ODS-6876) - Failed token requests take a consistent time
* [ODS-6877](https://edfi.atlassian.net/browse/ODS-6877) - Constant-time comparison of client secrets that are not hashed
* [ODS-6878](https://edfi.atlassian.net/browse/ODS-6878) - Reverse proxy headers are handled by the ASP.NET Core forwarded headers middleware; new `ApiSettings:KnownProxies` and `ApiSettings:KnownNetworks` settings
* [ODS-6879](https://edfi.atlassian.net/browse/ODS-6879) - Build scripts and initdev no longer print keys, secrets and passwords
* [ODS-6880](https://edfi.atlassian.net/browse/ODS-6880) - CompositeResourceController no longer shares mutable state across requests
* [ODS-6881](https://edfi.atlassian.net/browse/ODS-6881) - Invalid boolean query-string values return 400 instead of 500
* [ODS-6882](https://edfi.atlassian.net/browse/ODS-6882) - A changed client secret is now effective on the next token request (previously the old secret could still obtain tokens for up to 15 minutes because of caching)
* [ODS-6883](https://edfi.atlassian.net/browse/ODS-6883) - The API adds the `X-Content-Type-Options` and `X-Frame-Options` headers itself; new opt-in `ApiSettings:EnableHttpsRedirection` and `ApiSettings:EnableHsts` settings
* [ODS-6884](https://edfi.atlassian.net/browse/ODS-6884) - OAuth token endpoint conformance improvements (RFC 6749 and RFC 7662)
* [ODS-6885](https://edfi.atlassian.net/browse/ODS-6885) - With JWT access tokens, a token requested with an education organization `scope` now lists only that education organization in its `educationOrganizationId` claim
* [ODS-6885](https://edfi.atlassian.net/browse/ODS-6885) - The OneRoster `.createput` scope is now granted only when the claim set allows both Create and Update
* [ODS-6886](https://edfi.atlassian.net/browse/ODS-6886) - The undocumented `useJoinAuth` query parameter is ignored on GET all and partitions requests
* [ODS-6887](https://edfi.atlassian.net/browse/ODS-6887) - The dependencies endpoint builds each response once and caches it
* [ODS-6889](https://edfi.atlassian.net/browse/ODS-6889) - Client-supplied correlation ids are validated (at most 64 characters, no control characters)
* [ODS-6890](https://edfi.atlassian.net/browse/ODS-6890) - The `q` query parameter is matched with a timeout
* [ODS-6891](https://edfi.atlassian.net/browse/ODS-6891) - Composite requests and ODS instance selection no longer block request threads while they wait for asynchronous work
* [ODS-6892](https://edfi.atlassian.net/browse/ODS-6892) - The unused MustBeMultipartContent action filter was removed
* [ODS-6893](https://edfi.atlassian.net/browse/ODS-6893) - Request and response content logging writes to the ODS database that handled the request, and the API logs a warning while it is on
* [ODS-6894](https://edfi.atlassian.net/browse/ODS-6894) - Change Queries authorization applies relationship-based strategies consistently
* [ODS-6895](https://edfi.atlassian.net/browse/ODS-6895) - Composites apply the authorization filters of flattened references and of the collections under them
* [ODS-6895](https://edfi.atlassian.net/browse/ODS-6895) - Composites no longer return a 500 error for API clients with more than one namespace prefix
* [ODS-6896](https://edfi.atlassian.net/browse/ODS-6896) - Consistent ordering of authorization and existence checks
* [ODS-6897](https://edfi.atlassian.net/browse/ODS-6897) - New `Security:Jwt:ClockSkewSeconds` setting (default 30 seconds)
* [ODS-6899](https://edfi.atlassian.net/browse/ODS-6899) - Assessment POST failures in API 7.3 with SecurityConfigurationException
* [ODS-6900](https://edfi.atlassian.net/browse/ODS-6900) - API response invalid hrefs
* [ODS-6901](https://edfi.atlassian.net/browse/ODS-6901) - Update the System.Security.Cryptography.Pkcs package
* [ODS-6902](https://edfi.atlassian.net/browse/ODS-6902) - Update ASP.NET Core Docker base images to 10.0.13
* [ODS-6903](https://edfi.atlassian.net/browse/ODS-6903) - Ed-Fi API Publisher - Reader claim set cannot read the survey resources
* [ODS-6904](https://edfi.atlassian.net/browse/ODS-6904) - Aggregate data reference corruption
* [ODS-6911](https://edfi.atlassian.net/browse/ODS-6911) - Generated SDK nuspec declares stale dependencies (RestSharp/Newtonsoft) instead of the generichost ones
* [ODS-6916](https://edfi.atlassian.net/browse/ODS-6916) - Fix PostgreSQL template package workflows failing on a removed postgresql-client version
* [ODS-6917](https://edfi.atlassian.net/browse/ODS-6917) - JWT token response scope has a trailing space when an EdOrg scope is requested
* [ODS-6918](https://edfi.atlassian.net/browse/ODS-6918) - JWT mode returns different 401 error messages than GUID mode
* [ODS-6927](https://edfi.atlassian.net/browse/ODS-6927) - Unit tests fail on GitHub runners with .NET SDK 11 (double-to-decimal constant conversion)
* [ODS-6931](https://edfi.atlassian.net/browse/ODS-6931) - SdkGen fails InitDev CI runs when Maven Central returns 429 for openapi-generator-cli
* [ODS-6936](https://edfi.atlassian.net/browse/ODS-6936) - Upgrade Microsoft.AspNetCore.Mvc.NewtonsoftJson to 10.0.16
* [ODS-6938](https://edfi.atlassian.net/browse/ODS-6938) - Docker Test fails on main since the hadolint-action 3.5.0 bump (DL3066)
* [ODS-6939](https://edfi.atlassian.net/browse/ODS-6939) - Installer packages built December 7 do not load because the AppCommon folder is missing
* [ODS-6940](https://edfi.atlassian.net/browse/ODS-6940) - WebApi installer and Docker bootstrap still default to Data Standard 6.1, which 7.3.3 does not ship
* [ODS-6942](https://edfi.atlassian.net/browse/ODS-6942) - Write retried after a deadlock is not saved: the API returns 409, 500 or a false success
* [ODS-6945](https://edfi.atlassian.net/browse/ODS-6945) - Upgrade log4net to 3.6.0
* [ODS-6946](https://edfi.atlassian.net/browse/ODS-6946) - After an upgrade from Data Standard 6.1 to 6.2, changes to existing records return 500 when Serialized Data is on (to confirm)

### Known Issues

* [ODS-6943](https://edfi.atlassian.net/browse/ODS-6943) - The sample in [How To: Add API Composites to the Ed-Fi ODS / API Solution](../how-to-guides/how-to-add-api-composites-to-the-ed-fi-ods-api-solution.md) uses the same route as the built-in enrollment composite; with the sample project added, `enrollment/sections/{id}/students` returns 500 for both composites. Workaround: remove the sample project.
* [ODS-6944](https://edfi.atlassian.net/browse/ODS-6944) - When a Profile is assigned to an application while the API is running, a client that gets a new token can receive 500 on the profiled resource until the profiles cache expires (1800 seconds in the shipped settings). Workaround: with Redis cache notifications enabled, send `expire-cache` for `profile-metadata`.

### Behavior Changes

The fixes above change the following behaviors. Unless noted, API responses are
unchanged.

* **Client secrets and tokens (ODS-6882, ODS-6871, ODS-6876, ODS-6877).** A
  changed secret takes effect on the next token request, and the previous secret
  can no longer be used to obtain tokens. Deleted tokens and changes to a
  client's claim set or education organizations take effect within
  `ApiSettings:Caching:ApiClientDetails:AbsoluteExpirationSeconds` (default
  900). With the external cache, cache keys now hold a hash of the token;
  entries written by earlier versions are no longer read and expire on their
  own, and nodes that share one Redis should be upgraded together. Each ODS /
  API deployment needs its own Redis server or database; tenants of one
  multi-tenant deployment can share it. Failed token requests now take a
  consistent time (one PBKDF2 hash, about 120 ms with the default settings),
  so enabling `ApiSettings:TokenRateLimit` is recommended. Secrets that are not
  hashed are compared in constant time, and the warning logged when a secret
  fails verification now names `ConstantTimeUnhashedSecretVerifier` instead of
  `SecureHashAwareSecretVerifier`.
* **Token endpoint (ODS-6875, ODS-6884, ODS-6917, ODS-6918).** An opt-in rate
  limit, `ApiSettings:TokenRateLimit`, returns 429 Too Many Requests with a
  `Retry-After` header when a client IP address or a `client_id` is over its
  limit. With JWT access tokens, the token response `scope` no longer ends with
  a space, and 401 responses carry the same messages as with GUID tokens:
  "Unknown Authorization header scheme.", "Missing Authorization header bearer
  token value." and "Invalid token". Token validation details (IDX messages)
  are no longer returned.
* **JWT access tokens (ODS-6885, ODS-6897).** A token requested with an
  education organization `scope` lists only that education organization in its
  `educationOrganizationId` claim. The OneRoster `.createput` scope is granted
  only when the claim set allows both Create and Update; the claim sets that
  ship with the ODS / API grant only Read on these resources. An expired token
  is rejected 30 seconds after it expires (`Security:Jwt:ClockSkewSeconds`)
  instead of 5 minutes, and a token that is not valid yet is logged as a
  warning that points to the servers' clocks.
* **Reverse proxies and headers (ODS-6878, ODS-6874, ODS-6883).** Forwarded
  headers are handled by the ASP.NET Core forwarded headers middleware. When
  `ApiSettings:UseReverseProxyHeaders` is true, the client IP is taken from
  `X-Forwarded-For`, the original headers are moved to `X-Original-*`, and a
  proxy that sends `X-Forwarded-Host` without `X-Forwarded-Port` now yields
  URLs on port 443 or 80 by scheme. `ApiSettings:KnownProxies` and
  `ApiSettings:KnownNetworks` restrict which proxies are trusted.
  `ApiSettings:CorsAllowedOrigins` restricts cross-origin requests; the CORS
  policy was renamed from `_development_` to `EdFiOdsApiCorsPolicy`. The API
  adds `X-Content-Type-Options: nosniff` and `X-Frame-Options: SAMEORIGIN`
  itself, and the EdFi.Ods.WebApi web.config no longer adds `X-Frame-Options`
  or `X-XSS-Protection`.
* **Query parameters (ODS-6881, ODS-6886, ODS-6889, ODS-6890).**
  `allowSmallPartitions` on the partitions endpoints accepts `true` and `false`
  in any casing; any other value returns 400 instead of 500. The undocumented
  `useJoinAuth` query parameter is ignored on GET all and partitions requests;
  no setting replaces it. A client-supplied correlation id is kept only if it
  has at most 64 characters and no control or line separator characters;
  otherwise the API uses a new GUID. The `q` query parameter is matched with a
  1-second timeout, and a value that takes longer returns 400.
* **Composites (ODS-6895, ODS-6891).** Flattened references are authorized for
  each row. When the client is not authorized to read the referenced row, the
  flattened reference returns only its key fields, its other fields (including
  `id`) are left out or returned as null, and the collections under it are
  returned as empty arrays. For a person reference the UniqueId is a key field,
  so it is still returned. Rows, paging and counts are unchanged, and clients
  without filters on the referenced resources get the same responses as before.
  If a UniqueId-to-USI lookup fails during a composite request, the error
  response reflects the original exception instead of a generic wrapped one.
* **Other endpoints (ODS-6873, ODS-6887).** When the identity service fails,
  the Identities endpoints still return 502, now with a generic message in the
  usual error response; the exception goes to the API log. The dependencies
  endpoint builds each response once and keeps it until the API restarts; it
  stays anonymous.
* **Writes retried after a deadlock (ODS-6942).** When the database cancels a
  POST or PUT because of a deadlock, the API repeats the whole request with a
  new database session, up to 5 times; if every attempt hits a deadlock, the
  API returns 500. In v7.3.2 the retry could fail with 409 or 500, and on SQL
  Server it could return 201 or 204 without saving the data, so a
  `Retry #N: Successfully created` or `Retry #N: Successfully updated` message
  in a v7.3.2 log does not prove that the data was saved; operators who find
  these messages should check those records. The log text changed:
  `Retrying create of` and `Retrying update of` are now
  `Retrying persistence of`, and `Successfully created` and
  `Successfully updated` are now `Successfully persisted`. Update any log
  search or alert that matches the old text.
* **Request and response content logging (ODS-6893).** With more than one ODS
  database, logged bodies could be written to another ODS database or dropped
  with a buffered appender. The API logs a warning while
  `ApiSettings:LogRequestResponseContentForMinutes` is on. Operators who used
  this setting with several ODS databases should check and purge the content
  table in each one.
* **EdFi_Admin database (ODS-6912).** `dbo.ApiClients` has a new column,
  `InheritsApplicationEducationOrganizations` (BIT / BOOLEAN, NOT NULL, default
  true), used by ODS Admin API 3 to tell whether a client inherits its
  Application's education organizations or is narrowed to its own. The ODS /
  API does not read it. Existing clients get the default.
* **Build scripts (ODS-6796, ODS-6879, ODS-6931).** `initdev` accepts
  `-AccessTokenType guid|jwt`. `initdev`, the build scripts, the test harness
  and the database deployment scripts print `***` instead of passwords, keys,
  secrets and tokens. SdkGen retries the openapi-generator-cli download when
  Maven Central returns 429 or a server error, accepts `--cli-download-url` to
  download it from another server, and `initdev` stops with SdkGen's own error
  when it fails.

### Custom Code and SDK Consumers

* **Generated SDK (ODS-6868, ODS-6911).** The SDK packages
  (`EdFi.Suite3.OdsApi.Sdk.Standard.*` and
  `EdFi.Suite3.OdsApi.TestSdk.Standard.*`) no longer depend on RestSharp,
  Newtonsoft.Json, JsonSubTypes or Polly, and now declare
  Microsoft.Extensions.Http, Microsoft.Extensions.Hosting and
  Microsoft.Net.Http.Headers. Consumers that used RestSharp, Newtonsoft.Json or
  JsonSubTypes through the SDK package must reference them directly. The
  generated SDK no longer includes the Polly-based `AddRetryPolicy`,
  `AddTimeoutPolicy` and `AddCircuitBreakerPolicy` extension methods on
  `IHttpClientBuilder`. If your client used these helpers, reference
  Microsoft.Extensions.Http.Resilience and call `AddStandardResilienceHandler()`
  in the builder passed to `AddApiHttpClients`, or reference the Polly packages
  directly. The API itself has not changed: SDKs built for 7.3.2 continue to
  work with 7.3.3.
* **Custom ODS forks (ODS-6868, ODS-6942).** `DeadlockPolicyHelper.RetryPolicy`
  is now a `ResiliencePipeline` (Microsoft.Extensions.Resilience), and
  `EdFi.Ods.Common` no longer references Polly. `CreateEntity` and
  `UpdateEntity` no longer retry by themselves; only writes that go through the
  put pipeline are retried after a deadlock.
* **Composite types (ODS-6891).** Custom code that implements, calls or
  overrides the composite types must be updated; composite definitions (XML)
  need no changes. `ICompositeItemBuilder.ApplyRootResource` is now
  `ApplyRootResourceAsync`; `ICompositeDefinitionProcessor.Process` is now
  `ProcessAsync`, returns a `Task`, and its result type is no longer covariant;
  `ICompositeResourceResponseProvider.Get` is now `GetAsync`; and
  `CompositeResourceController.Get()` now returns `Task<IActionResult>`, so an
  override must change its return type.
* **Removed filter (ODS-6892).** The `MustBeMultipartContent` action filter
  (`EdFi.Ods.Api.Filters`) was removed. Custom code that referenced it must
  remove the reference.
* **CORS policy name (ODS-6874).** Custom code or plugins that referenced the
  `_development_` CORS policy must use `EdFiOdsApiCorsPolicy`.

## Ed-Fi ODS / API v7.3.2 - Release Notes

### Important Epics

* ODS-6781 - Update to .net version 10
* ODS-6816 - Align ODS /API to v6.1 Data Standard
* ODS-6832 - Ed-Fi OneRoster API Integration

### General Improvements & Enhancements

* ODS-6789 - Add Central Package Management
* ODS-6833 - Update dependencies

### Bug Fixes

* ODS-6824 - Improve response codes and token matching in the token_info controller
* ODS-6808 - UniqueID validation not working

## Ed-Fi ODS / API v7.3.1 - Release Notes

### Important Epics

* ODS-6652 - Align ODS /API to v6.0 Data Standard

### General Improvements & Enhancements

* ODS-4459 - Use .NET Feature Management library for API features
* ODS-5622 - Make the ODSStartup configurable
* ODS-5623 - Make the SwaggerStartup configurable
* ODS-6605 - Update Secret Hash Algorithm
* ODS-6610 - Update all workflow action dependencies to latest
* ODS-6623 - Replace use of nuget.exe with dotnet cli
* ODS-6639 - Sandbox Admin for Support Assigning Multiple EdOrgs and Namespaces to Vendor Applications
* ODS-6661 - Publish Multi-platform docker images (ARM Architecture Support)
* ODS-6662 - Add a configuration option to exclude Domains from the OpenAPI spec
* ODS-6696 - Add Application Name to Discovery API
* ODS-6699 - Add Domain Information Display to Swagger UI tag description
* ODS-6717 - Update dependencies

### Bug Fixes

* ODS-6612 - Initialization of Redis cache fails with more than 512k USI/UniqueID entries
* ODS-6723 - Error Response for Student Delete is reporting an abstract base entity
* ODS-6725 - Link field is not updated after reference update
* ODS-6741 - ASP.NET Core Runtime Upgrade for Security Patch (CVE-2025-55315)

## Ed-Fi ODS / API v7.3-patch3 - Release Notes

### Bug Fixes

* ODS-6725 - Link field is not updated after reference update.

* ODS-6741 - .NET Security Feature Bypass Vulnerability (CVE-2025-55315).

* ODS-6747 - Program Association child item references return default uuid (only 0s) links.

## Ed-Fi ODS / API v7.3-patch2 - Release Notes

### Bug Fixes

* ODS-6663 - Fixed API rejection of EdOrgId values with leading zeros.

* ODS-6675 - Ensured cascading key changes update LastModifiedDate in dependent tables.

* ODS-6681 - Corrected stale data detection after key changes on resources.

* ODS-6682 - Resolved unresolvable links caused by key unification in resource child item references.

* ODS-6684 - Fixed ProblemDetails response construction failure in edge-case extension scenarios.

* ODS-6685 - Improved error messaging in GetPackedHash when input is not Base64 encoded.

* ODS-6697 - Added fallback option for whitespace validation in required string fields.

* ODS-6700 - Prevented exception logging when token authentication fails due to expiration.

## Ed-Fi ODS / API v7.3-patch1 - Release Notes

### General Improvements & Enhancements

* ODS-6632 - Handle deserialization failures gracefully for the Serialized Data feature

### Bug Fixes

* ODS-6602 - API only allows tenant1's profiles when different profiles are set up for different tenants

* ODS-6613 - Deserialization fails when a model extension introduces an entity extension after the resource has been created

## Ed-Fi ODS / API v7.3 - Release Notes

### Important Epics

* ODS-5815 - Extensible Authorization Filtering

* ODS-6412 - Align ODS /API to v5.2 Data Standard

* ODS-6513 - Improve data out performance

* ODS-6585 - Serialized Data Storage for Optimized API Request Processing

### General Improvements & Enhancements

* ODS-5665 - Add ability to query organizations by an identification code

* ODS-4799 - Introduce resource POST/Retry order in dependency endpoint

* ODS-4936 - Installer support and Integrated Security

* ODS-5419 - Add Discriminator to edfi.Descriptor

* ODS-6120 - External connection configuration via plugin

* ODS-6299 - Make PostgreSQL 16 the minimum supported version

* ODS-6326 - Cascaded keyChanges should bump the change version of references

* ODS-6362 - ODS/API Feature: Permissions API

* ODS-6418 - Enforce token limits on API clients

* ODS-6448 - I would like to disable a key/secret without deleting it.

* ODS-6482 - Eliminate unnecessary database roundtrip for ChangeVersion after
  all upserts

* ODS-6492 - Update RestSharp package

* ODS-6502 - Update security metadata for StudentContactAssociation \(and
  StudentParentAssociation\) to eliminate unnecessary join

* ODS-6508 - Add support for applying criteria using inherited properties on
  derived resources

* ODS-6512 - Modify batched page queries in NHibernate to use AggregateId
  instead of Id for page-level inclusion criteria

* ODS-6517 - Update Ownership-based dynamic NHibernate mapping to correctly
  suppress column usage in updates

* ODS-6543 - Update security metadata for StudentContactAssociation \(and
  StudentParentAssociation\) to eliminate unnecessary join - ReadChanges

* ODS-6546 - Perform joins to authorization views on base tables rather than
  derived tables to take advantage of indexes

* ODS-6547 - Fix the XML-based security metadata export scripts for PostgreSQL

* ODS-6548 - Remove clustered indexes from authorization views for SQL Server

* ODS-6552 - Change database PowerShell Installer to pack dbDeploy .nupkg
  instead of executable

* ODS-6465 - Allow non-default POSTGRES_USER in pgsql images

### Bug Fixes

* ODS-6380 - POST to a Descriptor is allowing empty spaces in the required
  fields

* ODS-6410 - Swagger UI is not updating Token URL

* ODS-6420 - Edge case: strange error result trying to delete an
  EducationOrganizationCategoryDescriptor

* ODS-6440 - Sandbox Admin's "Change Secret" button fails after EFCore upgrade

* ODS-6454 - Timeout connecting to EdFi\_Security Database after EFCore upgrade

* ODS-6463 - Discriminator values in the populated template

* ODS-6480- Schrödinger’s studentContactAssociation

* ODS-6498 - X-Forwarded headers don't work in SwaggerUI

* ODS-6518 - 0002-ResourceClaimMetadata.xml is using the old Identity API
  ClaimName

* ODS-6540 - Fix \`TreatErrorsAsWarning\` typo

### Ed-Fi ODS / API v7.x - Breaking Changes

Apart from the breaking changes introduced by the data standard, there are some
breaking changes in the API behavior introduced at the API tech stack

#### Change Query Snapshots

Endpoint `ChangeQueries/v1/snapshots`: the snapshots Endpoint was removed. API
now allows single snapshot configuration and clients can indicate the intent to
use the snapshot with the HTTP header 'Use-Snapshot' instead of previously used
'Snapshot-Identifier' HTTP Header. See [Using the Changed Record
Queries](../client-developers-guide/using-the-changed-record-queries.md) for
details.

#### Validation

Throughout the API surface:

* Required fields whose default values have domain meaning should be now be
  explicitly supplied. Earlier versions of the API assigned default values to
  non nullable required fields when not supplied by the API client.
* API now applies min/max validations when specified in the model.
* ODS / API 7.x Fixed enforcement of required embedded objects in resources.
* ODS / API 7.x now results in error response (instead of ignoring) when primary
  key value changes are submitted for resource that doesn't allow key updates.

#### Routes

Throughout the API surface: ODS / API 7.x allows simplified uniform routes.
Depending on the configuration of the deployed ODS, SchoolYear segment may not
be present or in case when additional segments are present, they appear at the
beginning of all routes allowing easy configuration for API clients. See [API
Routes](../client-developers-guide/api-routes.md) for details.

#### Error Responses

Throughout the API surface: Starting with version 7.3, ODS/API updated its error
responses to implement [Problem Details RFC
9457](https://www.rfc-editor.org/rfc/rfc9457.html), providing both
machine-readable and user-friendly responses. This change may require
modifications to API Client applications. See [Error Response Knowledge
Base](../client-developers-guide/error-response-knowledge-base.md) for details.
