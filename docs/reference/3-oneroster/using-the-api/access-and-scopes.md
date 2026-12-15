---
sidebar_position: 1
---

# Access and Scopes

Every request to the Ed-Fi OneRoster® service carries an OAuth 2.0
bearer token. The token decides three things: which endpoints the
client can call, which records come back, and which Ed-Fi database
the request is served from.

This page describes access from the client application's side. For how
a host configures token validation, see [OAuth and
JWT](../configuration/oauth-and-jwt.md).

## Getting a token

The OneRoster service does not issue tokens. They are issued by the
Ed-Fi ODS / API (version 7.3.2 or later) that the host operates
alongside the service, using the OAuth 2.0 client credentials flow.

The host, typically a state agency, district, or hosting provider,
creates the client application, assigns it access, and gives you a key
and secret. A client application has no configuration of its own to
perform. To call the API:

1. Request a token from the token endpoint your host provides, using
   your key and secret and the OneRoster scope you need.
2. Send the token as `Authorization: Bearer <token>` on each request.
3. Request a new token when the current one expires.

```bash
curl -X POST <token-endpoint> \
  -u "<key>:<secret>" \
  -d "grant_type=client_credentials" \
  -d "scope=https://purl.imsglobal.org/spec/or/v1p2/scope/roster-core.readonly"
```

## Scopes: which endpoints you can call

| Scope | Allows |
| --- | --- |
| `https://purl.imsglobal.org/spec/or/v1p2/scope/roster-core.readonly` | Every endpoint except `/demographics` |
| `https://purl.imsglobal.org/spec/or/v1p2/scope/roster.readonly` | Every endpoint except `/demographics` |
| `https://purl.imsglobal.org/spec/or/v1p2/scope/roster-demographics.readonly` | `/demographics` |

The OneRoster v1.2 specification excludes demographics from
`roster.readonly`, so an application that needs both rostering and
demographic data must hold `roster-demographics.readonly` in addition to
one of the other two. A request to an endpoint the token's scopes do not
allow returns HTTP 403.

Request the narrowest scope your application needs.
`roster-core.readonly` is the right choice unless the application reads
`/demographics`.

## Education organizations: which records come back

The client application is assigned to one or more education
organizations (for example, a district or a set of schools) when the
host sets it up. The service returns only the records those
organizations can see, using the same relationships the Ed-Fi ODS / API
applies to its own resources. An application assigned to a district
sees that district's schools, classes, students, staff, and enrollments,
and nothing from other districts.

If an application is not assigned to any education organization,
collection requests return empty results.

### Serving more than one district

An application that serves several districts can be set up in either
of two ways:

- One client application per district, each with its own key and
  secret. The application requests a separate token for each district
  and keeps the data apart by key.
- One client application assigned to all of the districts it serves.
  A single token returns data across those districts. To tell them
  apart, the application follows each record's school reference and
  looks up that school's `parent` district in `/orgs`.

Which approach to use is decided by the host. Either way, the service
returns only what the assignment allows.

## Tenant and context: which database is read

Some hosts run separate Ed-Fi databases per tenant, per school year, or
both. In those deployments the tenant or context (such as `2026`) is part
of the URL, and the token lists the databases the application may use.
A request for a tenant or context the token does not grant returns
HTTP 401. See [Base URL](./readme.mdx#base-url) for URL shapes.
