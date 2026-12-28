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

### Important Epics

* [ODS-6870](https://edfi.atlassian.net/browse/ODS-6870) - Security review remediation (authentication, OAuth, authorization and hardening)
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
* [ODS-6864](https://edfi.atlassian.net/browse/ODS-6864) - Microsoft.OpenApi advisory blocks restore for pull requests to main
* [ODS-6866](https://edfi.atlassian.net/browse/ODS-6866) - RelationshipsWithStudentsOnlyIncludingDeletes fails to exclude Contact identifier, generating redundant join on StudentContactAssociation/StudentParentAssociation deletes
* [ODS-6871](https://edfi.atlassian.net/browse/ODS-6871) - [Security] With multi-tenancy and the external API client details cache enabled, a token issued by one tenant was accepted by another tenant
* [ODS-6872](https://edfi.atlassian.net/browse/ODS-6872) - [Security] Identity endpoints may be missing relationship/EdOrg-based authorization
* [ODS-6873](https://edfi.atlassian.net/browse/ODS-6873) - [Security] Raw exception objects serialized to API clients in IdentitiesControllerBase
* [ODS-6874](https://edfi.atlassian.net/browse/ODS-6874) - [Security] CORS policy allows any origin/method/header and is applied unconditionally
* [ODS-6875](https://edfi.atlassian.net/browse/ODS-6875) - [Security] No rate limiting or lockout on POST /oauth/token
* [ODS-6876](https://edfi.atlassian.net/browse/ODS-6876) - [Security] Client-ID enumeration via timing side-channel on ApiClientAuthenticator
* [ODS-6877](https://edfi.atlassian.net/browse/ODS-6877) - [Security] Non-constant-time comparison on the plaintext-secret verification path
* [ODS-6878](https://edfi.atlassian.net/browse/ODS-6878) - Forwarded-headers bitwise-AND bug plus hand-rolled X-Forwarded-\* trust (host-header risk)
* [ODS-6879](https://edfi.atlassian.net/browse/ODS-6879) - [Security] Build scripts and initdev no longer print keys, secrets and passwords
* [ODS-6880](https://edfi.atlassian.net/browse/ODS-6880) - \[Bug\]\[Security\] Static mutable HashSet written from a per-request instance constructor in CompositeResourceController
* [ODS-6881](https://edfi.atlassian.net/browse/ODS-6881) - [Bug] Convert.ToBoolean on raw query-string values throws 500 instead of returning 400
* [ODS-6882](https://edfi.atlassian.net/browse/ODS-6882) - A changed client secret is now effective on the next token request (previously the old secret could still obtain tokens for up to 15 minutes because of caching)
* [ODS-6883](https://edfi.atlassian.net/browse/ODS-6883) - [Security] No HTTPS enforcement, HSTS, or security headers in the Kestrel pipeline
* [ODS-6884](https://edfi.atlassian.net/browse/ODS-6884) - \[Bug\]\[Security\] OAuth token endpoint has multiple RFC 6749 / RFC 7662 conformance gaps
* [ODS-6885](https://edfi.atlassian.net/browse/ODS-6885) - With JWT access tokens, a token requested with an education organization `scope` now lists only that education organization in its `educationOrganizationId` claim
* [ODS-6885](https://edfi.atlassian.net/browse/ODS-6885) - The OneRoster `.createput` scope is now granted only when the claim set allows both Create and Update
* [ODS-6886](https://edfi.atlassian.net/browse/ODS-6886) - [Security] useJoinAuth query parameter lets callers select the authorization SQL strategy; possible unfiltered /partitions path
* [ODS-6887](https://edfi.atlassian.net/browse/ODS-6887) - [Security] Anonymous, computationally expensive AggregateDependencyController endpoint
* [ODS-6889](https://edfi.atlassian.net/browse/ODS-6889) - [Security] Unauthenticated log injection via correlation ID header/query value
* [ODS-6890](https://edfi.atlassian.net/browse/ODS-6890) - \[Bug\]\[Security\] Regex constructed per-request with no timeout on user-supplied 'q' query parameter
* [ODS-6891](https://edfi.atlassian.net/browse/ODS-6891) - Composite requests and ODS instance selection no longer block request threads while they wait for asynchronous work
* [ODS-6892](https://edfi.atlassian.net/browse/ODS-6892) - [Bug] MustBeMultipartContent action filter does not actually gate anything
* [ODS-6893](https://edfi.atlassian.net/browse/ODS-6893) - \[Security\]\[Compliance\] Full request/response bodies (student PII) can be logged to a database table
* [ODS-6894](https://edfi.atlassian.net/browse/ODS-6894) - \[Bug\]\[Security\] Change Queries authorization uses incorrect boolean grouping across relationship strategies
* [ODS-6895](https://edfi.atlassian.net/browse/ODS-6895) - Composites apply the authorization filters of flattened references and of the collections under them
* [ODS-6895](https://edfi.atlassian.net/browse/ODS-6895) - Composites no longer return a 500 error for API clients with more than one namespace prefix
* [ODS-6896](https://edfi.atlassian.net/browse/ODS-6896) - [Security] 403-before-404 ordering creates a resource-existence oracle
* [ODS-6897](https://edfi.atlassian.net/browse/ODS-6897) - JWT validation does not set an explicit ClockSkew, leaving the 5-minute default
* [ODS-6899](https://edfi.atlassian.net/browse/ODS-6899) - Assessment POST failures in API 7.3 with SecurityConfigurationException
* [ODS-6900](https://edfi.atlassian.net/browse/ODS-6900) - API response invalid hrefs
* [ODS-6901](https://edfi.atlassian.net/browse/ODS-6901) - Build fails on main: vulnerable System.Security.Cryptography.Pkcs 9.0.4 (NU1902/NU1903)
* [ODS-6902](https://edfi.atlassian.net/browse/ODS-6902) - Update ASP.NET Core Docker base images to 10.0.13 (CVE-2026-88092, CVE-2026-70188)
* [ODS-6903](https://edfi.atlassian.net/browse/ODS-6903) - Ed-Fi API Publisher - Reader claim set cannot read the survey resources
* [ODS-6904](https://edfi.atlassian.net/browse/ODS-6904) - Aggregate data reference corruption
* [ODS-6911](https://edfi.atlassian.net/browse/ODS-6911) - Generated SDK nuspec declares stale dependencies (RestSharp/Newtonsoft) instead of the generichost ones
* [ODS-6916](https://edfi.atlassian.net/browse/ODS-6916) - Fix PostgreSQL template package workflows failing on a removed postgresql-client version
* [ODS-6917](https://edfi.atlassian.net/browse/ODS-6917) - JWT token response scope has a trailing space when an EdOrg scope is requested
* [ODS-6918](https://edfi.atlassian.net/browse/ODS-6918) - JWT mode returns different 401 error messages than GUID mode
* [ODS-6927](https://edfi.atlassian.net/browse/ODS-6927) - Unit tests fail on GitHub runners with .NET SDK 11 (double-to-decimal constant conversion)
* [ODS-6931](https://edfi.atlassian.net/browse/ODS-6931) - SdkGen fails InitDev CI runs when Maven Central returns 429 for openapi-generator-cli
* [ODS-6936](https://edfi.atlassian.net/browse/ODS-6936) - [Security] Upgrade Microsoft.AspNetCore.Mvc.NewtonsoftJson to 10.0.16 (GHSA-ffhp-5cmr-mj35)
* [ODS-6938](https://edfi.atlassian.net/browse/ODS-6938) - Docker Test fails on main since the hadolint-action 3.5.0 bump (DL3066)
* [ODS-6939](https://edfi.atlassian.net/browse/ODS-6939) - Installer packages built December 7 do not load because the AppCommon folder is missing
* [ODS-6940](https://edfi.atlassian.net/browse/ODS-6940) - WebApi installer and Docker bootstrap still default to Data Standard 6.1, which 7.3.3 does not ship
* [ODS-6942](https://edfi.atlassian.net/browse/ODS-6942) - Write retried after a deadlock is not saved: the API returns 409, 500 or a false success (to confirm)
* [ODS-6945](https://edfi.atlassian.net/browse/ODS-6945) - Upgrade log4net to 3.6.0; Ed-Fi-ODS builds fail on NU1902
* [ODS-6946](https://edfi.atlassian.net/browse/ODS-6946) - After an upgrade from Data Standard 6.1 to 6.2, changes to existing records return 500 when Serialized Data is on (to confirm)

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
  multi-tenant deployment can share it. A token request for an unknown
  `client_id`, or for a client whose secret is not hashed yet, now takes about
  as long as one with a wrong secret (one PBKDF2 hash). Secrets that are not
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
* **Custom ODS forks (ODS-6868).** `DeadlockPolicyHelper.RetryPolicy` is now a
  `ResiliencePipeline` (Microsoft.Extensions.Resilience), and `EdFi.Ods.Common`
  no longer references Polly.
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
