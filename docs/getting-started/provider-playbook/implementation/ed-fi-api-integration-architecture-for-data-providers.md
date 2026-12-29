---
description: The recommended architecture for a data provider's Ed-Fi API integration - ingestion from a read-replica, a separate sync service, and a sync database that drives POST, PUT, and DELETE requests, including natural key changes, incremental runs, and differences between ODS/API 7.x and Ed-Fi API v8.
---

# Ed-Fi API Integration Architecture for Data Providers

:::tip

This article uses "Ed-Fi API" to refer to any supported version of the legacy Ed-Fi ODS/API v7.x or the Ed-Fi API v8.x application. All links to more detailed technical guidance for building client integrations will point to the 8.x documentation, and they apply equally to the legacy system.

:::

## Recommended Integration Pattern

A data provider, such as a student information system (SIS) or an assessment platform, integrates by pushing data from its application to an education agency's Ed-Fi API as that data changes. This article recommends an integration with three parts:

- **Ingestion:** read source data from a read-replica of the application database, optionally using change data capture (CDC), so the integration does not slow down the production system.
- **Sync service:** a process that runs separately from the main application, often on a workflow orchestrator. It turns source records into Ed-Fi API payloads and validates them before sending.
- **Sync database:** stores, for each record, the source record ID, the Ed-Fi API `id`, and hashes of the record's natural keys and full payload. Each run compares against it and reacts to what changed: send a POST request for new records, PUT request for changed records, or DELETE request for deleted records. [The Reconciliation Process](#the-reconciliation-process) gives the steps, including natural key changes and incremental runs.

The same pattern works with ODS/API 7.x and with Ed-Fi API v8. A few client details differ; see [ODS/API 7.x and Ed-Fi API v8](#odsapi-7x-and-ed-fi-api-v8).

This article assumes a basic understanding of the Ed-Fi Data Standard and Ed-Fi technology. If you're new to them, start with the [Ed-Fi Technology Suite Overview](/reference/technology-suite), [Unifying Data Model – Getting Started](/reference/data-exchange/udm/getting-started) and [Tutorial: Interacting with an Ed-Fi API](/reference/data-exchange/tutorial).

If you are new to the Ed-Fi API, start with [Getting Started with APIs](./getting-started-with-apis/readme.md), which covers what an Ed-Fi API is, the prerequisites, and a hands-on tutorial. For the concepts behind this pattern, and other related pages, see [Related Pages](#related-pages).

## Background

The guidance in this article does not depend on a programming language or tool, because these vary from vendor to vendor.

While this article does not go deep into the dependency order built into the Ed-Fi API, you can find more information in [Resource Dependency Order](/reference/ed-fi-api/8/client-developers-guide/resource-dependency-order). The same dependency order applies whether an education agency runs ODS/API 7.x or Ed-Fi API v8.

Throughout this article, we will be using a fictional student information system, Limitless SIS, to better explain various aspects of architecting an Ed-Fi API integration. For the sake of brevity, let's imagine that Limitless has decided they will sync information from their SIS to the Ed-Fi API resources below.

![SIS Resources Diagram](https://edfidocs.blob.core.windows.net/$web/img/getting-started/provider-playbook/implementation/image-2024-2-11_19-5-23.png)

The arrows note the dependency order that must be adhered to. While data may be sent to Local Education Agencies and Students at the same time, data must be sent to Local Education Agencies prior to sending data to Schools.

While this article is written to assist source system vendors who are developing an Ed-Fi API integration in-house, we also encourage you to seek out a managed service provider or system integrator who can lend their expertise when it comes to developing or even hosting the integration for you. You can find a list of managed providers on our [registry](/partners/badging/registry-of-ed-fi-badges) and discuss this with our Vendor Team directly.

Early on in your development of an Ed-Fi API integration, you will want to understand how your data conforms to the Ed-Fi API. We refer to this as the mapping process. Understanding how the data in your application is represented in the Ed-Fi Data Standard can greatly ease the initial development of the integration as it provides something tangible to work towards.

## Architecture

### Overview

The goal of any Ed-Fi API integration is to create, update, and delete data on a target Ed-Fi API as it changes in the source system. The Ed-Fi API is a RESTful architecture and conforms to the rules one would expect in that architecture when interfacing with API resources.

In our example, Limitless SIS has already mapped the data from their application to the Ed-Fi API resources below.

![SIS Resource Diagram](https://edfidocs.blob.core.windows.net/$web/img/getting-started/provider-playbook/implementation/image-2024-2-11_19-5-23-1.png)

Their Ed-Fi API integration has the following components which we will dive into in the following sections:

- A read-replica of their application database to reduce strain on production systems
- An Ed-Fi sync service which is the codebase that is processing the data and calling the Ed-Fi API
- A sync database to store information related to previous syncs

![Ed-Fi Sync Diagram](https://edfidocs.blob.core.windows.net/$web/img/getting-started/provider-playbook/implementation/image-2024-2-11_19-5-23-2.png)

### Ingestion

One of the first things an Ed-Fi sync needs to do is retrieve data from the application database and transform it into Ed-Fi API payloads. This should be done in such a manner that it is not going to negatively impact the production system and should be as efficient as possible. Using a read-replica of your database and enabling change data capture (CDC) are two things to consider.

#### Read-replica

In an ideal implementation, an Ed-Fi API integration should be as near real-time as possible. Tangibly this means that throughout the day, your integration is regularly making API calls on the Ed-Fi API to keep the data in sync with your application. It is important to note that the integration does not have to be event based. An alternative could be a sync that runs on a schedule throughout the day.

Further, it is best practice to allow your customer to manually trigger an Ed-Fi sync. This means architecting an Ed-Fi API integration that reduces strain on your source database instance. Consider implementing a read-replica of the primary source database and running all SQL queries related to your Ed-Fi API integration on the read-replica.

![Read Replica Diagram](https://edfidocs.blob.core.windows.net/$web/img/getting-started/provider-playbook/implementation/image-2024-2-11_19-5-23-3.png)

#### Change Data Capture

Change data capture (CDC) is a feature typically available on major relational database management systems such as Microsoft SQL Server, PostgreSQL, etc. CDC keeps track of what data has changed (inserted, updated, and deleted). Let's imagine Limitless SIS is going to retrieve data from their application database so they may create the JSON payloads for Student School Attendance Events. Without CDC, they will query the database for all attendance for the respective school year. Their sync process will then look at the sync database (explained in a future section) to determine what API calls need to be triggered on the Ed-Fi API. With CDC, one would be able to query the application database for only the attendance records that have changed since the last Ed-Fi sync occurred.

While CDC is not a necessary component, you can see how utilizing it can greatly increase the efficiency of an Ed-Fi sync process.

## Sync Service and Database

### Overview

In the architecture seen above, the Ed-Fi sync service sits separately from the main application. Said another way, building upon your SIS or assessment platform's code base to implement an Ed-Fi API integration may not be the best architecture. Ed-Fi syncs can on occasion be long running batch style jobs better suited to be managed and executed on a workflow/data orchestrator (for example, Azure Data Factory, Airflow, Dagster, or Prefect). Leveraging an orchestrator provides one with a framework that more easily allows for unified logging, metadata management, and concurrency / parallelism.

Back to our fictional SIS, let's imagine that Limitless develops their integration separate from their SIS application. This allows them more flexibility with programming language and architecture. Importantly, it allows them to run their Ed-Fi sync code via an orchestrator (for example, Airflow or Dagster) providing them with a framework to work within and an environment with separate compute resources.

The diagram below shows a generalized architecture of a workflow / data orchestrator. Typically, these platforms are deployed in a container orchestration system such as Kubernetes allowing pods to be created so a specific job can be run in an environment with its own compute and memory. These pods are ephemeral and are stopped after execution completes.

![Orchestrator Diagram](https://edfidocs.blob.core.windows.net/$web/img/getting-started/provider-playbook/implementation/image-2024-2-11_19-5-23-4.png)

The diagram above shows a SIS application using an API provided by the orchestrator to trigger jobs and read back metadata to report back via their UI the status and result of the job.

Calling an orchestrator's API allows the front-end application to provide their customers with a unified front end. It is this architecture that allows them to run Ed-Fi syncs throughout the day without ever worrying about affecting application performance in the SIS itself.

Because each pod is short-lived, an integration that requests a new API access token for each pod or worker can run out of tokens. Both platforms can limit how many active tokens a client holds. On Ed-Fi API v8.1 the limit depends on the host's identity provider and configuration, and a client can't tell which applies, so design for the limit. Request one token per run, share it across the run's workers, and reuse it until it expires. On Ed-Fi API v8.1, revoke the token when the run finishes if it will not be reused; otherwise it continues counting against any active-token limit until expiry. For details on the limit and revocation, see [Token Limits and Revocation](/reference/ed-fi-api/8/client-developers-guide/authentication#token-limits-and-revocation).

Let's step through what actually happens when Limitless SIS kicks off a sync of their supported Ed-Fi API resources and how the sync database is used. For this example, we will focus on Students, Student School Associations, and Student School Attendance Events.

### Natural Keys

The Students resource has only one natural key, **studentUniqueId**. A SIS has multiple identifiers for a student and should consider a configuration setting in their UI to allow the LEA the choice of identifier for **studentUniqueId** (for example, state student ID, local student ID, or SIS student ID).

The Student School Associations resource has three natural keys: **schoolId**, **studentUniqueId**, and **entryDate**.

The Student School Attendance Events resource has six natural keys: **schoolId**, **schoolYear**, **sessionName**, **studentUniqueId**, **eventDate**, and **attendanceEventCategoryDescriptor**.

### Fetching Data from the Application

The first thing the sync service does is fetch the necessary data from the application database to create the JSON payloads for the API resources. At this stage, consider using a data validation library such as pydantic or FluentValidation. This will allow you to check the validity of records against what the Ed-Fi API requires (for example, Students must have a birthdate) and discard records early in the process that will be rejected by the Ed-Fi API.

We now have our data transformed into the format the Ed-Fi API expects.

```json
{
  "studentUniqueId": "604822",
  "birthDate": "1980-07-31",
  "firstName": "Harry",
  "lastSurname": "Potter"
}
```

(valid Students payload)

### The Sync Database

Let's look at what a simplified sync database could look like and how it is used. This design would likely be built out further in a full production Ed-Fi deployment to take into account things like supporting multiple Ed-Fi sync profiles. Imagine a table per Ed-Fi API resource along with four columns per table:

- **source\_id**: the source record ID, such as the primary key of the enrollment row. It does not change when the record's natural keys change, so it is how the sync service finds a record it has sent before.
- **edfi\_id**: the ID that the Ed-Fi API returns when a record is created.
- **natural\_key\_hash**: a hash of only the natural keys for the Ed-Fi API resource.
- **full\_record\_hash**: a hash of the full JSON payload.

For example, a row in the Students table could look like this (hashes shortened):

| source\_id | edfi\_id   | natural\_key\_hash | full\_record\_hash |
| ---------- | ---------- | ------------------ | ------------------ |
| 88213      | 526e7a4... | 266ae3da47...      | be965eb34...       |

Two refinements for a production sync database:

- If a payload is built from several source rows, use a stable combination of their IDs as the `source_id`.
- If the same source row is sent to more than one Ed-Fi API connection, for example to several education agencies or school years, keep one sync row per connection and include the connection in the key. Look up records, and compare the records read for deletes, within one connection at a time.

The sync database also needs a table of pending key changes, described in [Natural Key Changes](#natural-key-changes).

### The Reconciliation Process

Each run builds a list of Ed-Fi API payloads. A _full run_ builds a payload for every source record. An _incremental run_ builds payloads only for the records that changed since the last run, for example using [change data capture](#change-data-capture). For each payload in the list:

1. Look up the record in the sync database by its `source_id` (and connection, if you sync to more than one).
2. If no row is found, the record is new: run a POST, then store the `source_id`, the Ed-Fi API `id` from the response's `Location` header, and both hashes.
3. If a row is found and the natural key hash has not changed:
   - If the full record hash has changed, run a PUT using the stored Ed-Fi API ID, then store the new full record hash.
   - If the full record hash has **not** changed, do nothing.
4. If a row is found and the natural key hash has changed, a natural key has changed. Follow [Natural Key Changes](#natural-key-changes).

Then send deletes. How depends on the kind of run:

- **Full run:** a sync database row whose `source_id` was not read from the source system during the run was likely deleted there. Run a DELETE using its Ed-Fi API ID, then remove the row. Compare against every source record ID read during the run, including records that failed validation; those still exist in the source and should not be deleted from the Ed-Fi API. If you read from a read-replica, send these deletes only when the replica has caught up with the primary database, or when the run reads a consistent snapshot; otherwise a record the replica has not received yet looks deleted.
- **Incremental run:** do not treat missing records as deleted. Unchanged records are also missing from the list, so this would delete them. Instead, run a DELETE for each delete that the change data reports, using the Ed-Fi API ID stored for that `source_id`, then remove the row.

![POST PUT DELETE Diagram](https://edfidocs.blob.core.windows.net/$web/img/getting-started/provider-playbook/implementation/image-2024-2-11_19-5-23-6.png)

POST and PUT calls should run in dependency order and DELETE calls should run in reverse dependency order.

#### Natural Key Changes

Some Ed-Fi API resources let a PUT change a record's natural key. To find out which ones, see [Identifying Resources that Support Natural Key Updates](/reference/ed-fi-api/8/client-developers-guide/using-the-online-documentation#identifying-resources-that-support-natural-key-updates).

- **If the resource supports natural key updates,** run a PUT with the new payload using the stored Ed-Fi API ID. The record keeps its Ed-Fi API ID. Store the new natural key hash and full record hash. If the PUT response's `type` is `urn:ed-fi:api:bad-request:data-validation-failed:key-change-not-supported`, follow the next bullet. For other `400 Bad Request` responses, leave the sync row unchanged and log the error.
- **If it does not,** POST the record under its new natural key. Save a pending key change with the old and new Ed-Fi API IDs, the new hashes, and progress so far, and keep the existing sync row until the key change finishes. Then move the records that reference the old record to the new one:
  - If the reference is part of a record's natural key, that record's natural key has changed too. Handle it with these same rules: a PUT if its resource supports natural key updates, otherwise a POST under its new natural key.
  - If the reference is not part of the record's natural key, run a PUT on that record with the new reference.

  The API rejects a DELETE on a record that other records still reference, with a [`409 Conflict`](/reference/ed-fi-api/8/client-developers-guide/error-response-knowledge-base#dependent-item-exists) error, so delete the old record last. When no records reference it, run a DELETE using its old Ed-Fi API ID. Only after the DELETE succeeds, update the sync row with the new Ed-Fi API ID and hashes and clear the pending key change in one database transaction. If a run stops partway, the next run resumes pending key changes before normal reconciliation.

When a PUT changes a natural key, the API may also update the records that reference it. The sync database still holds the old natural key hashes for those records, so the next run would treat them as natural key changes and could delete records that the API already updated. After the PUT, store the new natural key hashes and full record hashes for those records.

On an incremental run, records that reference the changed record may not appear in the change data, because nothing changed in their own source rows. Add those records to the run, or run a full sync for their resources.

## Discovering API URLs

Because an education agency may host either platform, keep only the API base URL configurable for each customer. Read everything else from the [Discovery API](/reference/data-exchange/api-guidelines/design-and-implementation-guidelines/api-design-guidelines/discovery-api) at that base URL: its `urls` section gives the `oauth` URL for requesting tokens and the `dataManagementApi` URL for building resource URLs, and the response also lists the application version and the supported data models. For a hands-on example, see the [Discovery](/reference/data-exchange/tutorial#discovery) step of the tutorial. For what to collect from each customer (base URL, client key and secret, Data Standard version), see [Getting Started with APIs](./getting-started-with-apis/readme.md#prerequisites).

:::note

Resource URLs differ between the platforms. For example, `/data/v3/ed-fi/students` on the ODS/API is `/api/data/ed-fi/students` on Ed-Fi API v8 (the host sets the prefix). Building resource URLs from the `dataManagementApi` URL handles this difference without any platform-specific code.

:::

## ODS/API 7.x and Ed-Fi API v8

The architecture in this article applies to both platforms. Ed-Fi API v8 uses the same resources and REST design as the ODS/API, so the ingestion, sync service, sync database, and reconciliation process do not change. These client details differ:

- **Property names are case-sensitive in Ed-Fi API v8.** POST and PUT bodies must use the exact `camelCase` names from the resource's OpenAPI specification. If an optional property is cased wrongly, Ed-Fi API v8 drops it without returning an error. The ODS/API does not check casing, so an integration that works against ODS/API 7.x can lose data on v8. Check property names in your validation step.
- **Ed-Fi API v8.1 limits request rates by default.** Ed-Fi API v8.1 limits requests for each host name, shared by every client that reaches the API through that host name, so a first full load competes with other clients' traffic. It returns `429 Too Many Requests` with a `Retry-After` header when a client goes over the limit. The ODS/API has no built-in rate limiting, but many education agencies add rate limiting in front of it. Assume a `429` response can come from either platform: a sync service, especially during a first full load, should wait for the `Retry-After` time and then retry. A rate limiter in front of the ODS/API may not send `Retry-After`; if it is missing, back off for an increasing time between retries.

For the full list of differences, see the Ed-Fi API v8 [breaking changes and migration checklist](/reference/ed-fi-api/8/whats-new/release-notes#ed-fi-api-v80---breaking-changes-from-previous-releases).

## Related Pages

- [What Does it Mean to Build an Ed-Fi Integration?](../project-planning/what-does-it-mean-to-build-an-ed-fi-integration.md): the concepts behind this pattern (the push model, data mapping, and tracking deletes and natural key changes).
- [Technology Provider Ed-Fi Journey](../project-planning/technology-provider-ed-fi-journey.md): where this work fits in the overall process.
- [Should a new Ed-Fi implementation use ODS/API 7.x or Ed-Fi API v8?](/reference/roadmap/api-faq#q-should-a-new-ed-fi-implementation-use-odsapi-7x-or-ed-fi-api-v8): which platform an agency should use.
- [Supported Versions](/reference/roadmap/supported-versions): support windows.

## Summary

Leveraging an architecture as described in this article can provide you with an Ed-Fi API integration that is efficient, does not make unnecessary API calls, and runs in such a way that your application's production system is not impacted (using an orchestrator).

We hope this article has helped you understand how to approach architecting an Ed-Fi API integration for your application. For further reading on best practices related to interfacing with the Ed-Fi API, we recommend you read our article [Best Practices - API Integration](./best-practices-api-integration.md).
