# How To: Load the Ed-Fi API with Sample XML Data Using Bulk Load Client Utility

:::info

This article uses the sample data released with Ed-Fi Data Standard 5.2, the
default for a local Ed-Fi API v8 deployment. For Data Standard 6.1, Steps 2
and 3 say what to change. If you have an extension that adds required
fields to core entities, the core sample data may fail to load.

:::

This article loads the Ed-Fi sample XML data (the Grand Bend ISD sample) into a
local Ed-Fi API with the [Bulk Load
Client](../platform-dev-guide/utilities/bulk-load-client-utility.md). Follow it
to see each step, or adapt it to load your own XML files.

If you only need the sample data, the startup script can load it for you: start
the services with `-LoadSeedData -SeedTemplate Populated` (see [Docker
Deployment](../getting-started/docker-deployment.md)).

## Before You Start

- A local Ed-Fi API v8 deployment started with [Getting Started - Docker
  Deployment](../getting-started/docker-deployment.md), with the default ports.
  The API is at `http://localhost:8080/api` and the Configuration Service at
  `http://localhost:8081`.
- The .NET 10 SDK or runtime, PowerShell 7.4 or later, and Git.

Run all of the commands in one PowerShell session. Later steps use variables
that earlier steps set.

## Step 1. Install the Bulk Load Client

Follow [Install the Bulk Load
Client](../platform-dev-guide/utilities/bulk-load-client-utility.md#install-the-bulk-load-client)
with version `7.3.20162`, the version the Ed-Fi API 8.1 scripts use. The
install commands set `$bulkLoad` to the tool's DLL.

## Step 2. Get the Sample Data

Clone the Ed-Fi-Data-Standard repository at the tag that matches your
deployment's Data Standard. This command clones `v5.2.0`, for Data Standard
5.2. For Data Standard 6.1, change `--branch v5.2.0` to `--branch v6.1.0`.

```powershell
$dataStandard = Join-Path $HOME "Ed-Fi-Data-Standard"
$working = Join-Path $HOME "bulkload"
$api = "http://localhost:8080/api"
git clone --depth 1 --branch v5.2.0 https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-Data-Standard.git $dataStandard
New-Item -ItemType Directory -Force -Path "$working/descriptors", "$working/sample" | Out-Null
```

The load uses three folders from the repository:

| Folder | Contents |
| --- | --- |
| `Descriptors` | The Ed-Fi descriptors |
| `Samples/Sample XML` | The sample data, plus a few descriptors that only the sample uses |
| `Schemas/Bulk` | The XSD files the Bulk Load Client validates the XML against |

The Bulk Load Client reads each file's root element to find its interchange,
so you don't need to rename or move any files.

## Step 3. Create Credentials for the Load

Use the built-in `SeedLoader` claim set. It can create and update every
resource in the sample data, including school years, but it can't read data.

The application also needs education organizations. Many resources, such as
student school associations and sections, are authorized by their relationship
to the application's education organizations, and the load fails with `403`
for records the application can't reach. Access to a local education agency
also covers its schools, but listing every education organization in the
sample data is the safe choice.

First, set the education organizations for your Data Standard. Run only one of
these blocks.

For Data Standard 5.2:

```powershell
$educationOrganizationIds = @(
  19, 255901, 255950, 2559011, 6000203, 19255901, 255901001, 255901044, 255901107
)
```

For Data Standard 6.1, which adds an educator-preparation data set
(`Candidate.xml`, `ProfessionalDevelopment.xml` and other files) with its own
education organizations:

```powershell
$educationOrganizationIds = @(
  1, 2, 3, 4, 5, 6, 7, 19, 50, 60, 70, 255901, 255950, 2559011, 6000203,
  19255901, 255901001, 255901044, 255901107
)
```

Then create the application, from the `eng/docker-compose` directory of the
Data-Management-Service repository:

```powershell
Import-Module ../smoke_test/modules/SmokeTest.psm1 -Force
$loader = Get-SmokeTestCredential -ConfigServiceUrl "http://localhost:8081" `
  -ApplicationName "Sample Data Loader" -ClaimSetName "SeedLoader" `
  -EducationOrganizationIds $educationOrganizationIds
```

`Get-SmokeTestCredential` creates the application under a vendor with the
`uri://ed-fi.org` and `uri://gbisd.edu` namespace prefixes, which the sample
data uses. It returns the secret only once, so keep `$loader` for the rest of
the session. If you lose it, for example because the session closed, run Step
3 again with a different `-ApplicationName`. Application names must be unique
for the vendor, so a second call with the same name fails. See [Getting
Started - Configure a Data Store](../getting-started/configure-data-store.md)
for how the helper works.
It's for local development only; elsewhere, create the vendor and application
through the Configuration Service (see [API Client and Data Store
Configuration](../platform-dev-guide/configuration/api-client-and-data-store-configuration.md)).

## Step 4. Load School Years

The interchange files can't create school years, so post them directly. The
loop marks the coming school year as current after June.

```powershell
$auth = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("$($loader.Key):$($loader.Secret)"))
$token = Invoke-RestMethod -Method Post -Uri "$api/oauth/token" `
  -Headers @{ Authorization = "Basic $auth" } `
  -ContentType "application/x-www-form-urlencoded" -Body @{ grant_type = "client_credentials" }
$headers = @{ Authorization = "Bearer $($token.access_token)" }
$today = Get-Date
$currentYear = if ($today.Month -gt 6) { $today.Year + 1 } else { $today.Year }
foreach ($year in 1991..2037) {
  $body = @{
    schoolYear            = $year
    schoolYearDescription = "$($year - 1)-$year"
    currentSchoolYear     = ($year -eq $currentYear)
  } | ConvertTo-Json
  Invoke-RestMethod -Method Post -Uri "$api/data/ed-fi/schoolYearTypes" `
    -Headers $headers -ContentType "application/json" -Body $body | Out-Null
}
```

## Step 5. Load the Descriptors

Load the descriptors first. The sample data references them.

```powershell
dotnet $bulkLoad -b $api -k $loader.Key "--secret=$($loader.Secret)" `
  -d "$dataStandard/Descriptors" -w "$working/descriptors" -x "$dataStandard/Schemas/Bulk" `
  -c 10 -l 10 -t 5 -r 2
if ($LASTEXITCODE -ne 0) { throw "Descriptor load failed with exit code $LASTEXITCODE" }
```

| Option | Why |
| --- | --- |
| `-b` | The API base URL. The tool reads the token, metadata and dependency URLs from it. |
| `--secret=` | The secret and the option in one argument. A generated secret can start with `-`, which the tool would otherwise read as another option. |
| `-w` | A working folder for the hash and metadata files. It must already exist. Use a separate folder for each data folder, so a rerun compares against the right hash file. |
| `-x` | The XSD folder from the same Data Standard tag as the data |
| `-c`, `-l`, `-t`, `-r` | Lower concurrency and a few retries. The tool's defaults send enough requests at once to hit the API's [rate limit](#429-too-many-requests) and circuit breaker. |

A zero exit code means the client reported no load errors; otherwise the last
line stops with an error. The client logs each failed resource with its HTTP
status and the API's response.

## Step 6. Load the Sample Data

```powershell
dotnet $bulkLoad -b $api -k $loader.Key "--secret=$($loader.Secret)" `
  -d "$dataStandard/Samples/Sample XML" -w "$working/sample" -x "$dataStandard/Schemas/Bulk" `
  -c 10 -l 10 -t 5 -r 2
if ($LASTEXITCODE -ne 0) { throw "Sample data load failed with exit code $LASTEXITCODE" }
```

The tool loads the resources in dependency order, starting with the
sample-only descriptors and education organizations.

## Step 7. Check the Result

The `SeedLoader` credentials can't read data, so use the credentials from
[Getting Started - Configure a Data
Store](../getting-started/configure-data-store.md#step-1-create-api-credentials).
The commands prompt for the key and secret, then request record counts:

```powershell
$readKey = Read-Host "Read client key"
$readSecret = Read-Host "Read client secret" -MaskInput
$readAuth = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("$($readKey):$readSecret"))
$readToken = Invoke-RestMethod -Method Post -Uri "$api/oauth/token" `
  -Headers @{ Authorization = "Basic $readAuth" } `
  -ContentType "application/x-www-form-urlencoded" -Body @{ grant_type = "client_credentials" }
$readHeaders = @{ Authorization = "Bearer $($readToken.access_token)" }
foreach ($resource in "schools", "students", "studentSchoolAssociations") {
  $response = Invoke-WebRequest -Uri "$api/data/ed-fi/$($resource)?totalCount=true&limit=0" -Headers $readHeaders
  "{0}: {1}" -f $resource, $response.Headers["Total-Count"][0]
}
```

Each resource should report a count above zero. The counts are only a spot
check, not proof that every resource loaded.

## Step 8. Run the Load Again

Run the Step 6 command again. This time the tool compares each record with the
hash file from the first run and skips the ones that haven't changed, so it
finishes much faster.

The hash files only know what the Bulk Load Client sent. If the data changes
any other way, delete the `.hash` files in the working folder before the next
run. See [Hash Files](../platform-dev-guide/utilities/bulk-load-client-utility.md#hash-files).

## Other Deployments

### Base URL

Pass the URL that a client uses for the data store, up to but not including
`/data`:

| Deployment | `-b` value |
| --- | --- |
| Single data store | `http://localhost:8080/api` |
| School-year routing | `http://localhost:8080/api/2025` |
| Multi-tenant | `http://localhost:8080/api/{tenant}` |
| Multi-tenant with school-year routing | `http://localhost:8080/api/{tenant}/2025` |

As written, Step 3 associates the application with the first data store only.
Add `-DataStoreIds` with the ID of every data store you load, and in a
multi-tenant deployment add `-Tenant` with the tenant name. See [Multiple data
stores](../getting-started/configure-data-store.md#step-1-create-api-credentials).

Each data store is a separate database, so load each one separately. For each
data store, set `$api` to its URL, set `$working` to a new folder and run the
`New-Item` line from Step 2, then run Steps 4 to 7. In Step 7, use read
credentials that are associated with that data store.

The tool gets the token URL from the API. If that URL isn't reachable from your
machine, add `-o` with the token URL, such as `$api/oauth/token`.

### Starting From a Template

If you started the services with `-LoadSeedData -SeedTemplate Minimal`, the
school years and descriptors are already loaded and you can skip Steps 4 and
5. With `-SeedTemplate Populated`, the sample data is already loaded.

Loading data that already exists doesn't create duplicates. The API updates the
existing records instead. The hash files don't include data loaded by a
template, so the first run sends every record.

## Troubleshooting

For failures that aren't listed here, see
[Debugging](../platform-dev-guide/utilities/bulk-load-client-utility.md#debugging).

### 401 Unauthorized or 403 Forbidden

- `401`: the key or secret is wrong, or the token expired. Run the step again
  to request a new token. If that fails, create new credentials (Step 3) with
  a different `-ApplicationName`.
- `403` on every request: the credentials aren't associated with the data
  store, or the claim set doesn't allow the resource. Use the `SeedLoader`
  claim set.
- `403` on some resources, such as sections or student school associations:
  the application is missing an education organization that the data uses.
  Run Step 3 again with the full list for your Data Standard and a different
  `-ApplicationName`, then rerun the load.

### 429 Too Many Requests

The API allows 20,000 requests every 10 seconds by default and rejects the
rest with `429`. Lower `-c` and `-l` and rerun. The hash files make the rerun
skip what already loaded.

To raise the limit for a large load, set `DMS_RATE_LIMIT_PERMIT_LIMIT` in
`eng/docker-compose/.env` and recreate the API container. Set it back after the
load. See [Configuration Details](../platform-dev-guide/configuration/configuration-details.mdx).

### 503 Service Unavailable

If many requests fail in a short time, the API's circuit breaker stops
accepting document requests for a while and returns `503`. Fix the cause of
the earlier failures, wait for the breaker to reset, and rerun with lower `-c`
and `-l`. The circuit breaker settings, such as `FAILURE_RATIO`, are in
[Configuration Details](../platform-dev-guide/configuration/configuration-details.mdx).

### 409 Conflict That Mentions a Missing Reference

A record refers to something that isn't loaded yet:

- A missing school year: run Step 4.
- A missing descriptor: run Step 5 before Step 6.
- A missing education organization or other record: check that the file that
  defines it loaded, or look for its earlier failure in the log.

### Wrong Data Standard Version

If the API rejects many records with `400`, the sample data may not match the
deployment's Data Standard. To fix it:

1. Delete the cloned folder and the working folders, then run Step 2 again
   with the tag that matches the deployment.
2. Run Step 3 again with the matching education organization list and a
   different `-ApplicationName`, so the application has every education
   organization in the sample data for the chosen Data Standard.
3. Run Steps 5 and 6.
