# Performance

This page summarizes the tuning decisions that most affect the
Ed-Fi OneRoster® service's response times and ODS load. Measured
latency and throughput numbers, the reference dataset, and the
Vegeta input files used to reproduce a run are maintained with the
service code at
[`tests/README.md`](https://github.com/Ed-Fi-Alliance-OSS/edfi-oneroster/tree/main/tests#performance-testing---initial-postgres-centric-implementation).
They rot quickly as the service, the ODS schema, and the Data
Standard evolve, so this page intentionally does not restate them.

## What tends to dominate response time

Two endpoints do most of the work at refresh time and at read time:

- `/enrollments` spans every staff-section and student-section
  association in the ODS and grows with enrolled population.
- `/users` joins across students, staff, contacts, and their school
  and education-organization associations.

Plan refresh budgets and collection-read SLAs around these two. The
remaining endpoints are comparatively cheap.

## Operational guidance

- **Refresh cadence.** On PostgreSQL,
  [`PGBOSS_CRON`](./environment-variables.md#postgresql) sets the
  schedule; the sample configuration refreshes every 15 minutes, which
  balances ODS load against consumer freshness expectations. Dropping
  below 5 minutes is possible on dedicated database hardware but
  increases ODS-side CPU. On SQL Server, the SQL Server Agent job
  refreshes once a day at 02:00; see [Deploy on Microsoft SQL
  Server](../getting-started/deploy-mssql.md#refresh-behavior) to
  refresh on demand or change the schedule.
- **Query timeout.** Each database query is limited to
  [`DB_REQUEST_TIMEOUT`](./environment-variables.md#application)
  (30 seconds by default) on both engines. A query that runs longer
  returns HTTP 500 to the client. If full-collection reads on a large
  ODS hit the limit, raise the timeout rather than disabling it: an
  unbounded query holds a database connection for as long as it runs.
- **Page size.** [`MAX_PAGE_SIZE`](./environment-variables.md#application)
  (500 by default) caps the records per request. Larger pages mean
  fewer requests but more memory, larger responses, and a higher
  chance of reaching the query timeout.
- **Client access pattern.** Full-collection reads of `/enrollments`
  and `/users` are the most expensive. Where possible, consumers
  should read `/orgs` once, then request only the slices they need
  via `filter` and `fields`. See [Query
  parameters](../data-model/endpoint-source-mapping.md#query-parameters).
- **Sizing.** Published numbers are from a laptop-class reference
  run. A statewide deployment should re-measure on its target
  hardware and data profile before committing to cadence or an SLA.
