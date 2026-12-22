# Docker Compose (Demo)

:::warning

**The bundled Docker Compose stack is for demo and evaluation only.** It
runs a small, self-contained environment for development, testing against
a known data set, or trying OneRoster® end-to-end with a bundled Ed-Fi
ODS / API and OAuth token issuer. Do not use it for production.

For production-supported deployments, use one of the native paths:
[PostgreSQL](./deploy-postgres.md), [Microsoft SQL
Server](./deploy-mssql.md), or [IIS](./deploy-iis.md).

:::

The stack lives in the service repository under `stack/` and brings
up:

- The Ed-Fi ODS / API v7 (used as both the OAuth issuer and the Ed-Fi
  resource API) plus its `EdFi_Admin` database
- An NGINX TLS reverse proxy fronting the APIs
- The OneRoster Node service, from the published
  `edfialliance/one-roster-api` image (`ONEROSTER_IMAGE`), or built from
  your clone with `-Rebuild`
- Swagger UI for inspection, plus pgAdmin on the PostgreSQL stack

There are stacks for PostgreSQL (`stack/pgsql/`) and SQL Server
(`stack/mssql/`), each with env file templates for Data Standard 4.0.0,
5.2.0 and 6.1.0.

## Prerequisites

- Docker Desktop or Docker Engine with Compose v2
- PowerShell 7 or later (`pwsh`). The helper scripts are PowerShell and
  run on macOS, Linux, and Windows.
- Git
- OpenSSL and a Bash shell, to generate the NGINX certificates (Git Bash
  on Windows includes both)

:::note

**ARM64 hosts (Windows on ARM, Apple Silicon).** Only the PostgreSQL
6.1.0 stack runs natively; the others use images without an arm64 build,
which run slowly under emulation or fail. Use the PostgreSQL 6.1.0 stack
with `-Rebuild`, because the published OneRoster `:pre` image is
amd64-only.

:::

## Quick start

From a clone of `Ed-Fi-Alliance-OSS/edfi-oneroster`:

1. Generate the NGINX TLS certificates (from a Bash shell):

   ```bash
   cd stack/ssl
   ./generate-certificate.sh
   ```

2. Copy the env file template for your engine and Data Standard, then
   edit the copy:

   ```bash
   cd ..
   cp pgsql/.env.5.2.0.example pgsql/.env.5.2.0
   # or pgsql/.env.4.0.0, pgsql/.env.6.1.0, mssql/.env.<version>
   ```

   Set the database passwords, the bootstrap API client keys and secrets
   (`LEA_*`, `SCHOOL_*`), and `ODS_CONNECTION_STRING_ENCRYPTION_KEY`
   (for example, `openssl rand -base64 32`). The templates' JWT keys are
   placeholders: use `-GenerateSigningKeys` below, or paste a real key
   pair. The [stack README's "Before you
   start"](https://github.com/Ed-Fi-Alliance-OSS/edfi-oneroster/blob/main/stack/README.md#before-you-start)
   lists every value.

3. Start the stack:

   ```bash
   pwsh ./start-services.ps1 -EnvFile pgsql/.env.5.2.0 -Rebuild -GenerateSigningKeys -InitializeAdminClients -InitializeOneRosterViews -DbType Postgres
   ```

   For SQL Server, use an `mssql/` env file with `-DbType Mssql`.

`-GenerateSigningKeys` creates an RSA key pair for the session; a new
pair is generated on every run, so tokens issued before a restart stop
working. `-InitializeAdminClients` seeds test vendors and API clients,
and `-InitializeOneRosterViews` deploys the OneRoster SQL artifacts into
the ODS. The first start takes several minutes while the ODS database
restores its templates. The initialize flags are needed only on the
first start, or after `stop-services.ps1 -Purge`. For the full set of
helper-script flags and teardown, see
[stack/README.md](https://github.com/Ed-Fi-Alliance-OSS/edfi-oneroster/blob/main/stack/README.md).

## Accessing the stack

Once containers are healthy:

| Service | URL |
| --- | --- |
| Ed-Fi API | `https://localhost/<ODS_API_VIRTUAL_NAME>` |
| OneRoster API | `https://localhost/<ONEROSTER_API_VIRTUAL_NAME>` |
| Swagger UI | `https://localhost/<DOCS_VIRTUAL_NAME>` |
| pgAdmin (PostgreSQL stack) | `http://localhost:5050` |

Virtual-name values come from the env file. See [Environment
variables](../configuration/environment-variables.md) for the configuration
keys the OneRoster service itself uses.
