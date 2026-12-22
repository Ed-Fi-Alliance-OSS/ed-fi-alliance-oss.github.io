# Environment Variables

The OneRoster® Node service reads configuration from environment
variables, typically supplied via a `.env` file at the application
root. The sample `.env.example` in the service repository lists every
variable. The tables below group them by concern and note defaults and
required-or-optional status.

The service connects to the ODS API's `EdFi_Admin` database — not to
an ODS database directly. At request time, it looks up which ODS
instance to query from claims on the inbound JWT and resolves the ODS
connection string from `EdFi_Admin.OdsInstances`. See [OAuth and
JWT](./oauth-and-jwt.md) for the claim shapes the service expects.

## Minimum viable configuration

A minimum `.env` for a native PostgreSQL deployment against a
single-tenant `EdFi_Admin`:

```env
DB_TYPE=postgres
CONNECTION_CONFIG={"adminConnection":"host=localhost;port=5432;database=EdFi_Admin;username=<your-username>;password=<your-password>"}
ODS_CONNECTION_STRING_ENCRYPTION_KEY=<base64 key matching the ODS API's ApiSettings:OdsConnectionStringEncryptionKey>
PG_BOSS_CONNECTION_CONFIG={"adminConnection":"host=localhost;port=5432;database=EdFi_Admin;username=<your-username>;password=<your-password>"}
PGBOSS_CRON=*/15 * * * *

OAUTH2_ISSUERBASEURL=https://your-issuer/
OAUTH2_AUDIENCE=http://localhost:3000
OAUTH2_TOKENSIGNINGALG=RS256
OAUTH2_PUBLIC_KEY_PEM=-----BEGIN PUBLIC KEY-----\nMIIBIjAN...\n-----END PUBLIC KEY-----
```

The server fails to start if any required variable is missing or invalid. Required
variables validated at startup are `DB_TYPE`, `OAUTH2_ISSUERBASEURL`, `OAUTH2_AUDIENCE`,
`OAUTH2_TOKENSIGNINGALG`, `OAUTH2_PUBLIC_KEY_PEM`, `CONNECTION_CONFIG` (or
`TENANTS_CONNECTION_CONFIG` in multi-tenant mode), and `PG_BOSS_CONNECTION_CONFIG`
(PostgreSQL only). The process also exits immediately if `ENABLE_HTTPS=true` but
`TLS_KEY_PATH` or `TLS_CERT_PATH` is missing, or if an optional variable is set to a
value it doesn't accept (for example, `LOG_LEVEL=verbose` or `ENABLE_SWAGGER_UI=yes`).

`ODS_CONNECTION_STRING_ENCRYPTION_KEY` is not checked at startup. Without it, the
service starts but fails each request that needs an encrypted connection string. See
[Admin database](#admin-database-single-tenant-default).

## Application

| Variable | Default | Notes |
| --- | --- | --- |
| `PORT` | `3000` | TCP port the Node service listens on. Must be between 1 and 65535. |
| `API_BASE_PATH` | _(empty)_ | Set when the service is hosted under a virtual directory (for example, `/oneroster` behind IIS). Used to generate deterministic discovery URLs. |
| `NODE_ENV` | _(none)_ | No service behavior depends on it. `.env.example` sets `dev`. Use `LOG_LEVEL` to control logging. |
| `LOG_LEVEL` | `info` | Log verbosity: `fatal`, `error`, `warn`, `info`, `debug`, `trace`, or `silent`. Logs are JSON lines on standard output. |
| `MAX_PAGE_SIZE` | `500` | Maximum number of records a single collection request may return. Requests with a larger `limit` are clamped to this value rather than rejected. Must be a positive integer. There is no upper bound, but values above 10000 log a warning at startup: large pages use more memory and may exceed `DB_REQUEST_TIMEOUT`. The default page size, used when a request has no `limit`, is 100 and is not configurable. |
| `DB_REQUEST_TIMEOUT` | `30000` | Per-query database timeout in milliseconds, on both engines (`requestTimeout` on SQL Server, `statement_timeout` on PostgreSQL). A query that runs longer fails and the request returns HTTP 500. Raise it for large datasets or slower infrastructure; `0` disables the timeout. The schema deployment scripts don't use it. |
| `ENABLE_OPEN_API_METADATA` | `true` | Serves the OpenAPI document at `/swagger.json`. Set to `false` to return HTTP 404 instead. |
| `ENABLE_SWAGGER_UI` | follows `ENABLE_OPEN_API_METADATA` | Serves the Swagger UI console at `/docs`. The console loads `/swagger.json`, so it can't be enabled when `ENABLE_OPEN_API_METADATA=false`; the service refuses to start with that combination. |

`ENABLE_OPEN_API_METADATA` and `ENABLE_SWAGGER_UI` accept only `true` or `false`
(case-insensitive). When one is off, the discovery document at `/` leaves out
its `openApiMetadata` or `swaggerUI` link.

## Correlation IDs

Each request gets a correlation ID, as in the Ed-Fi ODS / API. The service
takes it from the request header named by `CORRELATION_ID_HEADER_NAME` or,
only when that header is absent, from the `correlationId` query parameter.
Otherwise, it generates a UUID. A supplied value must be printable ASCII, up to
64 characters. Every log entry written while handling the request includes it
as `correlationId`, and the response returns it in the same header.

| Variable | Default | Notes |
| --- | --- | --- |
| `CORRELATION_ID_ENABLED` | `true` | Set to `false` to turn correlation IDs off. |
| `CORRELATION_ID_HEADER_NAME` | `correlation-id` | Header to read the ID from and return it in. Must be a valid HTTP header name. |
| `CORRELATION_ID_RESPONSE_HEADER` | `true` | Set to `false` to stop returning the ID in the response. When returned, the header is also exposed to browsers through CORS. |

The two `true`/`false` settings accept only those values (case-insensitive).
Any other value, or an invalid header name, stops the service at startup.

## Connection and tenancy

The service takes its database engine from `DB_TYPE` and one or two
admin-database connection blobs in JSON form. ODS connection strings
themselves are _not_ supplied here — they live encrypted inside
`EdFi_Admin.OdsInstances`, and the service decrypts them at request
time using `ODS_CONNECTION_STRING_ENCRYPTION_KEY`.

### Engine

| Variable | Default | Notes |
| --- | --- | --- |
| `DB_TYPE` | _(none)_ | Required: `postgres` or `mssql`. Applies to both the admin-database connection and the ODS connections resolved through it. |

### Admin database (single-tenant, default)

| Variable | Default | Notes |
| --- | --- | --- |
| `CONNECTION_CONFIG` | _(none)_ | Required in single-tenant mode. JSON with an `adminConnection` key whose value is an `EdFi_Admin` connection string for the configured `DB_TYPE`. Ignored when `MULTITENANCY_ENABLED=true`. |
| `ODS_CONNECTION_STRING_ENCRYPTION_KEY` | _(none)_ | Base64-encoded 32-byte AES key used to decrypt the ODS connection strings stored in `EdFi_Admin.OdsInstances`. **Must match** the ODS API's `ApiSettings:OdsConnectionStringEncryptionKey`. Required whenever a connection string is encrypted, which is the normal case. Not needed when every ODS connection string comes from `ODS_INSTANCES` (or tenant `OdsInstances`) in plain text. |
| `ODS_INSTANCES` | _(empty)_ | Optional. JSON object mapping ODS instance IDs to `{"ConnectionString": "..."}` entries. When set, the service reads ODS connection strings from here instead of `EdFi_Admin.OdsInstances`, for example to inject them from a cloud secret store. Each string can be plain text or encrypted (detected automatically). Add `"ContextValueByKey": {"<parameterName>": "<value>"}` to an entry when using [ODS context routing](#ods-context-routing-optional). Ignored when `MULTITENANCY_ENABLED=true`; use tenant `OdsInstances` instead. |
| `APP_SECRETS_MODULE` | _(empty)_ | Optional. Path to a JavaScript module that supplies `ODS_CONNECTION_STRING_ENCRYPTION_KEY`, `OAUTH2_PUBLIC_KEY_PEM` and, optionally, `PG_BOSS_CONNECTION_CONFIG` at startup, for example from a key vault. See [app-secrets-plugin.md](https://github.com/Ed-Fi-Alliance-OSS/edfi-oneroster/blob/main/docs/app-secrets-plugin.md) in the service repository. |

PostgreSQL example:

```env
CONNECTION_CONFIG={"adminConnection":"host=localhost;port=5432;database=EdFi_Admin;username=<your-username>;password=<your-password>"}
```

Microsoft SQL Server example (encrypted, with certificate validation; see
[Microsoft SQL Server SSL](#microsoft-sql-server-ssl)):

```env
CONNECTION_CONFIG={"adminConnection":"server=sql.example.com;database=EdFi_Admin;user id=<your-username>;password=<your-password>"}
```

`ODS_INSTANCES` example with two school-year databases:

```env
ODS_INSTANCES={"3":{"ConnectionString":"host=localhost;port=5432;database=EdFi_Ods_2026;username=<your-username>;password=<your-password>","ContextValueByKey":{"schoolYearFromRoute":"2026"}},"4":{"ConnectionString":"host=localhost;port=5432;database=EdFi_Ods_2027;username=<your-username>;password=<your-password>","ContextValueByKey":{"schoolYearFromRoute":"2027"}}}
```

### Multi-tenant mode

| Variable | Default | Notes |
| --- | --- | --- |
| `MULTITENANCY_ENABLED` | `false` | Set to `true` to enable multi-tenant routing. Must match the ODS API's multi-tenancy setting. |
| `TENANTS_CONNECTION_CONFIG` | _(none)_ | Required when `MULTITENANCY_ENABLED=true`, unless `TENANTS_CONFIG_MODULE` is set. JSON object mapping tenant identifier to an `{adminConnection: "..."}` entry. A tenant entry can also have an `OdsInstances` object, with the same shape as `ODS_INSTANCES`, to supply that tenant's ODS connection strings directly. Tenant identifiers are matched case-insensitively against the `:tenantId` route segment and the JWT's `tenantId` claim. |
| `TENANTS_CONFIG_MODULE` | _(empty)_ | Optional. Path to a JavaScript module that returns the tenant list instead of `TENANTS_CONNECTION_CONFIG`. On Linux, `kill -USR2 <pid>` reloads the list without a restart. See [tenants-config-plugin.md](https://github.com/Ed-Fi-Alliance-OSS/edfi-oneroster/blob/main/docs/tenants-config-plugin.md) in the service repository. |

PostgreSQL example:

```env
MULTITENANCY_ENABLED=true
TENANTS_CONNECTION_CONFIG={"Tenant1":{"adminConnection":"host=localhost;port=5432;database=EdFi_Admin_Tenant1;username=<your-username>;password=<your-password>"},"Tenant2":{"adminConnection":"host=localhost;port=5432;database=EdFi_Admin_Tenant2;username=<your-username>;password=<your-password>"}}
```

When multi-tenancy is enabled, every OneRoster route is prefixed with
the tenant identifier (for example,
`/Tenant1/ims/oneroster/rostering/v1p2/orgs`), and the route's tenant
must match the JWT's `tenantId` claim. A mismatch returns HTTP 401;
an unknown tenant returns HTTP 404.

### ODS context routing (optional)

| Variable | Default | Notes |
| --- | --- | --- |
| `ODS_CONTEXT_ROUTE_TEMPLATE` | _(empty)_ | When set, adds a named route segment (for example, school year) that the service uses to pick between multiple ODS instances authorized on the same JWT. |

Template grammar: `{parameterName:constraintType(args)}`. Supported
constraint types are `range(min,max)`, `int`, `regex(pattern)`, and
`values(a,b,c)`.

```env
ODS_CONTEXT_ROUTE_TEMPLATE={schoolYearFromRoute:range(2026,2027)}
```

With the template above, routes become
`/{schoolYearFromRoute}/ims/oneroster/rostering/v1p2/...` (or
`/{tenantId}/{schoolYearFromRoute}/...` under multi-tenancy), and the
service selects the `OdsInstances[*]` entry from the JWT whose
`OdsInstanceContext.ContextKey` equals `schoolYearFromRoute` and whose
`ContextValue` matches the route segment. Leave empty to disable.

See [OAuth and JWT](./oauth-and-jwt.md#jwt-claims-used-for-ods-resolution)
for the exact JWT claim shapes.

## PostgreSQL

These settings apply when `DB_TYPE=postgres`.

| Variable | Default | Notes |
| --- | --- | --- |
| `PG_BOSS_CONNECTION_CONFIG` | _(none)_ | Required when `DB_TYPE=postgres`. PostgreSQL connection used by [pg-boss](https://timgit.github.io/pg-boss/) as its job-metadata store. Same JSON shape as `CONNECTION_CONFIG`. Point at one tenant's admin DB (multi-tenant), the same DB as `CONNECTION_CONFIG` (single-tenant), or a dedicated database reserved for pg-boss. |
| `PGBOSS_CRON` | _(none)_ | Cron expression for the pg-boss job that refreshes the materialized views, in standard 5-field cron syntax. `.env.example` and the Docker Compose stack set `*/15 * * * *` (every 15 minutes). **When unset, no refresh is scheduled**: the views are refreshed only when the service first connects to an ODS instance. |

### PostgreSQL SSL

SSL for the admin database connection is configured through parameters embedded directly in the `adminConnection` connection string (inside `CONNECTION_CONFIG`, `TENANTS_CONNECTION_CONFIG`, or `PG_BOSS_CONNECTION_CONFIG`).

| Parameter | Description |
| --- | --- |
| `sslmode` | `disable` turns SSL off. `require`, `verify-ca`, and `verify-full` enable SSL with certificate validation (`rejectUnauthorized: true`). Omitting `sslmode` leaves SSL inactive unless a certificate file parameter is also set. |
| `sslrootcert` | File-system path to a CA certificate (PEM). Used to verify the server certificate. |
| `sslcert` | File-system path to a client certificate (PEM). Required for mutual TLS. |
| `sslkey` | File-system path to a client private key (PEM). Required for mutual TLS. |

Example with CA verification:

```env
CONNECTION_CONFIG={"adminConnection":"host=localhost;port=5432;database=EdFi_Admin;username=<user>;password=<pass>;sslmode=verify-ca;sslrootcert=/etc/ssl/certs/ca.pem"}
```

## Microsoft SQL Server

The SQL Server variant does not use pg-boss. Scheduling is driven by
the SQL Server Agent job `OneRoster 1.2 Daily Refresh` installed by the
deployment script, which runs once a day at 02:00 (SQL Server local
time). No additional runtime variables are needed beyond the `mssql`
connection string embedded in `CONNECTION_CONFIG` (or
`TENANTS_CONNECTION_CONFIG`). See [Deploy on Microsoft SQL
Server](../getting-started/deploy-mssql.md#refresh-behavior) to refresh
on demand or change the schedule.

### Microsoft SQL Server SSL

TLS is configured through parameters in each connection string: the
`adminConnection` and the ODS connection strings. Connections are
encrypted, and the server certificate is validated, unless a connection
string turns this off:

| Parameter | Default | Description |
| --- | --- | --- |
| `Encrypt` | `true` | Set to `false` to connect without encryption. Intended for local development only. |
| `TrustServerCertificate` | `false` | Set to `true` to accept any server certificate without validating it. Traffic stays encrypted, but the connection is not protected against man-in-the-middle attacks. Intended for local development only. |

Both parameters accept `true`, `yes`, `1`, `mandatory`, or `strict` for
true, and `false`, `no`, `0`, or `optional` for false (case-insensitive).
An unrecognized value is ignored with a warning, and the secure default
applies. The service logs a warning at connection time when either
protection is turned off.

The server certificate is validated against Node.js's bundled root
certificates. When SQL Server uses a certificate from an internal or
enterprise CA, set `NODE_EXTRA_CA_CERTS` to the path of that CA's
certificate (PEM) in the service's environment.

:::warning

Before v1.1, SQL Server connections were unencrypted unless the
connection string set `encrypt=true`. When upgrading, check the
connection strings in `CONNECTION_CONFIG`, `TENANTS_CONNECTION_CONFIG`,
and `EdFi_Admin.OdsInstances`: a SQL Server without a trusted
certificate now needs `NODE_EXTRA_CA_CERTS` or, for local development,
`TrustServerCertificate=true`.

:::

Local development example against a self-signed certificate:

```env
CONNECTION_CONFIG={"adminConnection":"server=localhost;database=EdFi_Admin;user id=<user>;password=<pass>;TrustServerCertificate=true"}
```

## OAuth 2.0 and JWT

See [OAuth and JWT](./oauth-and-jwt.md) for the detailed behavior,
including the JWT claims used to pick the authorized ODS instance.

| Variable | Default | Notes |
| --- | --- | --- |
| `OAUTH2_ISSUERBASEURL` | _(none)_ | Required. Base URL of the OAuth 2.0 issuer (typically your Ed-Fi ODS / API's root URL). The `iss` claim on inbound JWTs must match this value. |
| `OAUTH2_AUDIENCE` | _(none)_ | Required. Expected `aud` claim on inbound JWTs. |
| `OAUTH2_TOKENSIGNINGALG` | _(none)_ | Required. Must be `RS256`, the only supported algorithm. |
| `OAUTH2_PUBLIC_KEY_PEM` | _(none)_ | Required (unless supplied by `APP_SECRETS_MODULE`). PEM-encoded RSA public key used to verify JWT signatures. Provide on a single line using `\n` for line breaks. Must match the ODS API's `Security:Jwt:SigningKey:PublicKey`. |

## CORS, rate limiting, and proxy

See [CORS, rate limiting, and proxy](./cors-rate-limit-proxy.md) for
the behavior details.

| Variable | Default | Notes |
| --- | --- | --- |
| `CORS_ORIGINS` | _(empty — allow all)_ | Comma-separated allowed origins. When unset or empty, all origins are allowed. Restrict to specific origins in production. |
| `RATE_LIMIT_WINDOW_MS` | `60000` | Rate-limit window in milliseconds (`express-rate-limit`). Applies to the OneRoster API routes. |
| `RATE_LIMIT_MAX_REQUESTS` | `100` | Maximum requests per window per client IP. |
| `TRUST_PROXY` | `false` | When `true`, the service trusts `X-Forwarded-*` headers, including the client IP used for rate limiting. Required when running behind IIS, NGINX, or ARR. |

## HTTPS / TLS

By default the service listens over plain HTTP. Set `ENABLE_HTTPS=true` to
switch to HTTPS.

| Variable | Default | Notes |
| --- | --- | --- |
| `ENABLE_HTTPS` | `false` | When `true`, the service starts an HTTPS server instead of HTTP. `TLS_KEY_PATH` and `TLS_CERT_PATH` become required. Minimum TLS version enforced: TLSv1.2. |
| `TLS_KEY_PATH` | _(empty)_ | Required when `ENABLE_HTTPS=true`. File-system path to the PEM-encoded TLS private key. |
| `TLS_CERT_PATH` | _(empty)_ | Required when `ENABLE_HTTPS=true`. File-system path to the PEM-encoded TLS certificate. |
| `TLS_CA_PATH` | _(empty)_ | Optional. Path to a CA bundle for client certificate chain validation. Only used when `ENABLE_HTTPS=true`. |
| `ONEROSTER_API_HEALTHCHECK_TEST` | `["CMD","curl","-f","http://localhost:3000/health-check"]` | Docker Compose health-check command array. When `ENABLE_HTTPS=true`, change the scheme to `https://` and add `"--insecure"` (e.g., `["CMD","curl","-f","https://localhost:3000/health-check","--insecure"]`). |

## Deployment-script variables

The schema-deployment scripts under `standard/` (`deploy-pgsql.js`,
`deploy-mssql.js`) read a separate file, `standard/.env.deploy`, that
contains direct ODS connection credentials used only to install the
`oneroster12` schema into an ODS database. These are not read by the
running service. See [Deploy on PostgreSQL](../getting-started/deploy-postgres.md)
or [Deploy on Microsoft SQL Server](../getting-started/deploy-mssql.md)
for the exact variables.

## Docker Compose specific

The Docker Compose stack under `stack/` introduces additional
variables used by the sample end-to-end environment. These are
present in the `.env.{dataStandardVersion}.example` files under
`stack/pgsql/` and `stack/mssql/`, and documented in the [stack
README](https://github.com/Ed-Fi-Alliance-OSS/edfi-oneroster/blob/main/stack/README.md).
Common ones:

| Variable | Purpose |
| --- | --- |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_PORT` (PostgreSQL); `SQLSERVER_USER`, `SQLSERVER_PASSWORD` (SQL Server) | Credentials shared between the ODS, admin, and OneRoster containers. |
| `ODS_DB_IMAGE_7X`, `ODS_DB_TAG_7X`, `ODS_API_TAG_7X`, `SWAGGER_TAG_7X`, `ADMIN_DB_TAG_7X` (PostgreSQL); `MSSQL_*_VERSION`, `SWAGGER_TAG_7X` (SQL Server) | Pin Ed-Fi image versions. |
| `ONEROSTER_IMAGE` | OneRoster image to run when the stack isn't started with `-Rebuild`. |
| `BASE_URL`, `ODS_API_VIRTUAL_NAME`, `ONEROSTER_API_VIRTUAL_NAME`, `DOCS_VIRTUAL_NAME` | Hostnames used by NGINX routing and TLS. |
| `SECURITY__JWT__PRIVATEKEY`, `SECURITY__JWT__PUBLICKEY` | JWT signing keys used by the Ed-Fi v7 API. Required before start, or generated via `-GenerateSigningKeys`. |
| `NODE_EXTRA_CA_CERTS` | PostgreSQL templates: path to the self-signed CA bundled under `stack/ssl`. |
| `LOGS_FOLDER` | Bind-mounted into the v7 API container. |

These variables govern the Compose stack only. A production OneRoster
deployment reads an externally-operated `EdFi_Admin` and OAuth
issuer and does not need them.

## Quick sanity check

After populating `.env`, confirm the service can start:

```bash
node server.js
# The process exits immediately with an error if any required variable is
# missing or invalid (DB_TYPE, OAUTH2_AUDIENCE, OAUTH2_ISSUERBASEURL,
# OAUTH2_TOKENSIGNINGALG, OAUTH2_PUBLIC_KEY_PEM, CONNECTION_CONFIG /
# TENANTS_CONNECTION_CONFIG, PG_BOSS_CONNECTION_CONFIG on PostgreSQL,
# or TLS_KEY_PATH / TLS_CERT_PATH when ENABLE_HTTPS=true), or if an
# optional variable has a value it doesn't accept.

curl -i http://localhost:3000/health-check   # HTTP (default)
# curl -ik https://localhost:3000/health-check  # HTTPS (when ENABLE_HTTPS=true)
```
