---
description: Detailed description of new features in ODS/API v7.3.
sidebar_position: 1
---

# What's New In This Release

This section provides an overview of the new features in Ed-Fi ODS / API v7.3.3.
A comprehensive list of all changes is available in the [Release
Notes](./release-notes.md) section.

Details about each change are outlined below.

## Improvements & Enhancements

This section highlights the new features and improvements introduced in Ed-Fi
ODS / API Platform v7.3.3 and provides links to additional documentation.

### Data Model Changes

Ed-Fi ODS / API v7.3.3 adds [Ed-Fi Data Standard
v6.2](/reference/data-exchange/data-standard/) implementation, including the
Individualized Graduation Plan domain. For more information, refer to [What's
New in Data Standard v6](/reference/data-exchange/data-standard/whats-new/).
Additionally, Ed-Fi ODS / API v7.3.3 continues to support implementations of
Ed-Fi Data Standard v5.2 and v4.0. Data Standard v6.1 is not included in this
release; it was shipped with v7.3.2. Hosts that run v7.3.2 with Data Standard
v6.1 must upgrade their ODS databases to v6.2; refer to [Upgrading an Existing
ODS from Data Standard 6.1 to
6.2](./../technical-articles/upgrading-an-ods-from-data-standard-61-to-62.md).

The `initdev` script, the WebApi installer and the Docker images default to
Data Standard v6.2. Extension projects must provide their artifacts under a
`Standard/6.2.0` folder, or be built with `initdev -StandardVersion 5.2.0` for
Data Standard v5.2. Refer to [How To: Extend the Ed-Fi ODS / API - Alternative
Education Program
Example](./../how-to-guides/how-to-extend-the-ed-fi-ods-api-alternative-education-program-example.md)
for details.

### MetaEd IDE

MetaEd IDE v4.9.1 does not include the `ed-fi-model-6.2` data model project.
Until a MetaEd IDE release includes it, add the Data Standard v6.2 model from the
[Ed-Fi-Model](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-Model) repository to
your MetaEd workspace, as described in the extension how-to guides.

### Authentication and Authorization Improvements

Ed-Fi ODS / API v7.3.3 includes a set of improvements to authentication, OAuth,
authorization and request handling. Most of them change no behavior for API
clients. The ones that do are listed under _Behavior Changes_ in the [Release
Notes](./release-notes.md), together with the changes that affect custom code
and SDK consumers. Highlights:

* A changed client secret takes effect on the next token request. Deleted
  tokens and changes to a client's claim set or education organizations take
  effect within 15 minutes by default.
* The API adds the `X-Content-Type-Options: nosniff` and `X-Frame-Options:
  SAMEORIGIN` headers itself, so Docker and other non-IIS deployments also get
  them.
* Reverse proxy headers are handled by the ASP.NET Core forwarded headers
  middleware, and the proxies trusted to send them can be restricted.
* Composites apply the authorization filters of flattened references and of the
  collections under them.

### Configuration Updates

The following settings are new in this release. Each one is optional and keeps
the previous behavior when it is left at its default. New entries are marked
with the 🆕 icon in the [Configuration
Details](/reference/ed-fi-api/platform-dev-guide/configuration/configuration-details)
page, which lists the default and the behavior when each setting is off.

| Setting | Summary |
| --- | --- |
| `ApiSettings:DefaultPageSize` | Page size for requests without `limit` or `pageSize`. When 0 (default), `DefaultPageSizeLimit` is used. |
| `ApiSettings:KnownProxies`, `ApiSettings:KnownNetworks` | Proxy addresses and networks trusted to send `X-Forwarded-*` headers. Empty (default) accepts them from any address. |
| `ApiSettings:CorsAllowedOrigins` | Origins allowed to make cross-origin requests. Empty (default) allows any origin and logs a warning at startup. |
| `ApiSettings:TokenRateLimit` | Opt-in rate limit on `/oauth/token` per client IP address and per `client_id`. Off by default. |
| `ApiSettings:EnableSecurityHeaders` | Adds `X-Content-Type-Options` and `X-Frame-Options` to every response. On by default. |
| `ApiSettings:EnableHttpsRedirection` | Redirects HTTP requests to HTTPS. Off by default. |
| `ApiSettings:EnableHsts` | Adds the `Strict-Transport-Security` header to HTTPS responses. Off by default. |
| `Security:Jwt:ClockSkewSeconds` | Seconds a JWT is still accepted after it expires. Default 30 (previously the 5-minute library default). |

The default of `ApiSettings:Caching:ApiClientDetails:AbsoluteExpirationSeconds`
is 900 seconds, and `ApiSettings:Caching:ApiClientDetails:UseExternalCache`
defaults to false; the Configuration Details page previously listed other
values.

### Polly Migration

The ODS / API uses Microsoft.Extensions.Resilience instead of a direct Polly
dependency. `DeadlockPolicyHelper.RetryPolicy` is now a `ResiliencePipeline`,
and `EdFi.Ods.Common` no longer depends on Polly. Custom forks that referenced
Polly through `EdFi.Ods.Common` must reference it directly.

The generated SDK no longer includes the Polly-based `AddRetryPolicy`,
`AddTimeoutPolicy` and `AddCircuitBreakerPolicy` extension methods on
`IHttpClientBuilder`, and the SDK packages no longer depend on Polly, RestSharp,
Newtonsoft.Json or JsonSubTypes. Clients that used the retry helpers can
reference Microsoft.Extensions.Http.Resilience and call
`AddStandardResilienceHandler()` in the builder passed to `AddApiHttpClients`.
The API itself has not changed: SDKs built for v7.3.2 continue to work with
v7.3.3.

### Operations Notes

* **Writes retried after a deadlock.** When the database cancels a POST or PUT
  because of a deadlock, the API repeats the whole request with a new database
  session, up to 5 times. The retry log messages changed to
  `Retrying persistence of` and `Successfully persisted`; update log searches
  or alerts that match the previous text. Refer to _Behavior Changes_ in the
  [Release Notes](./release-notes.md) for the details, including a check
  recommended for v7.3.2 logs.
* **IIS behind a reverse proxy.** The shipped web.config runs the API out of
  process, so the API receives every request from IIS over loopback. In that
  setup, `ApiSettings:KnownProxies`, `ApiSettings:KnownNetworks` and the per-IP
  limit of `ApiSettings:TokenRateLimit` work only with
  `hostingModel="InProcess"` in web.config (one application per application
  pool). Do not add `127.0.0.1` or `::1` to `KnownProxies` instead.
* **64-bit process only.** The API must run as a 64-bit process. A `win-x86`
  publish, or an IIS application pool with 32-bit applications enabled, is not
  supported: data requests fail with 401. The installer creates 64-bit
  application pools.
* **IIS upgrades that keep a customized web.config.** Responses will carry two
  `X-Frame-Options` headers (`SAMEORIGIN` from the API, `DENY` from web.config).
  Browsers block all framing as before, but security scanners may report it.
  Remove the `X-Frame-Options` and `X-XSS-Protection` lines from web.config, or
  set `ApiSettings:EnableSecurityHeaders` to false.
* **Shared Redis.** Each ODS / API deployment needs its own Redis server or its
  own Redis database (for example `defaultDatabase=1` in the connection string).
  Tenants of one multi-tenant deployment can share it.
* **Request and response content logging.** Use it only for debugging and for a
  short time. The logged bodies can include student data, are stored in the ODS
  database that handled the request, and are not purged. With more than one ODS
  database, create the log table in every ODS database.

## Improvements & Enhancements - Previous v7.x

Refer to [What's New in Previous v7.x
Releases](./whats-new-in-prev-v7x-releases.md) for details on the features added
in previous v7.x releases. Refer to [Downloads](./../downloads) for the previous
v7.3.x release tags and binaries.
