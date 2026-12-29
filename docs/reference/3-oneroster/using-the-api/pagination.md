---
sidebar_position: 2
---

# Pagination

Collection endpoints return one page of records at a time. This page
describes how paging works in the Ed-Fi OneRoster® service and how to
read large collections efficiently. The general rules are in section
3.1 of the [OneRoster v1.2 REST
binding](https://www.imsglobal.org/sites/default/files/spec/oneroster/v1p2/rostering-restbinding/OneRosterv1p2RosteringService_RESTBindv1p0.html#Main3p1).

## `limit` and `offset`

| Parameter | Default | Rules |
| --- | --- | --- |
| `limit` | `100` | Number of records to return. A whole number of 1 or more. |
| `offset` | `0` | Number of records to skip. A whole number of 0 or more. |

Each parameter may appear once per request. Values that are not whole
numbers, such as `1.5`, `-1`, or `1e3`, return HTTP 400.

### Maximum page size

Each host sets a maximum page size. It is 500 unless the host has
changed it with
[`MAX_PAGE_SIZE`](../configuration/environment-variables.md#application),
which the host can set to any positive number. A request with a larger
`limit` is not rejected: the service returns at most the maximum number
of records, and nothing in the response says the limit was reduced. If
pages that aren't the last one come back smaller than your `limit`, the
host's maximum is lower than your request. Ask the host for its
maximum, or to raise it if your application reads large collections.

### Knowing when you have reached the end

The service does not currently return the optional `X-Total-Count` or
`Link` headers described in the specification. Keep requesting pages
until a page returns no records.

A page with fewer records than your `limit` is not a reliable end
signal, because the host may have reduced the `limit` to its maximum
page size. If you know the host's maximum, you can stop as soon as a
page returns fewer records than the smaller of your `limit` and that
maximum.

## Ordering

Without a `sort` parameter, records are ordered by `sourcedId`. With a
`sort` parameter, records are ordered by the fields you name, and
records that share the same values in those fields are ordered by
`sourcedId`. Either way, the order is the same from one request to the
next, so paging with `offset` doesn't skip or repeat records unless the
data changes between requests (see [Data that changes while you
page](#data-that-changes-while-you-page)). See [Filtering and
sorting](./filtering-and-sorting.md#sorting).

## Reading large collections

With very large collections, such as enrollments for a large district,
each request with a large `offset` takes longer than the one before,
because the database steps through every skipped record. Paging by
`sourcedId` instead of by `offset` keeps every page fast:

1. Request the first page without a filter on `sourcedId`, for example
   `/enrollments?limit=500`.
2. Note the `sourcedId` of the last record on the page.
3. Request the next page with a filter on that value and `offset` left
   at 0, for example
   `/enrollments?limit=500&filter=sourcedId>'<last sourcedId>'`.
4. Repeat until a page returns no records. See [Knowing when you have
   reached the end](#knowing-when-you-have-reached-the-end).

This works because records are ordered by `sourcedId` when there is no
`sort` parameter. Do not combine it with a `sort` parameter. It can be
combined with other filters using `AND`, for example:

```text
/enrollments?limit=500&filter=role='student' AND sourcedId>'<last sourcedId>'
```

:::tip

Use the largest page size the host allows. Fewer, larger pages finish
sooner and use fewer of your rate-limit requests.

:::

Each request must finish within the host's database time limit (30
seconds unless the host has changed it). A request that takes longer
returns HTTP 500. If requests for very large pages fail this way, use a
smaller `limit`, or narrow the request with a filter.

## Data that changes while you page

The service's data is refreshed from the Ed-Fi ODS on a schedule set by
the host (see [Freshness](./data-behaviors.md#freshness)). A read that
runs while a refresh happens can see some records change part way
through. Treat a full read as a snapshot of approximately that time,
and reconcile any differences on the next sync. See [Keeping data in
sync](./common-tasks.md#keeping-data-in-sync).

## Rate limits

Hosts limit the number of requests a client can make in a time window,
100 requests per minute per client IP address unless the host has
changed it. Each response carries these headers:

| Header | Value |
| --- | --- |
| `RateLimit-Limit` | Requests allowed in the window |
| `RateLimit-Remaining` | Requests left in the current window |
| `RateLimit-Reset` | Seconds until the window resets |

When the limit is exceeded, the service returns HTTP 429 with a
`Retry-After` header. Wait the number of seconds in `Retry-After` (or
`RateLimit-Reset`) before retrying.
