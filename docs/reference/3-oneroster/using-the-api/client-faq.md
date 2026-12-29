---
sidebar_position: 6
---

# Client FAQ

Short answers to questions developers commonly ask when building
against the Ed-Fi OneRoster® service, with links to the pages that cover
each topic in full. For questions about adopting the service, see the
[OneRoster FAQ](../faq.md).

## Access

### Q: Does my application need any configuration on the platform?

No. The host creates the client application and gives you a key and
secret. Request a token with the scope you need and call the API. See
[Access and scopes](./access-and-scopes.md).

### Q: Why does `/demographics` return 403 when other endpoints work?

`/demographics` requires the `roster-demographics.readonly` scope, and
`roster.readonly` doesn't include it. Request
`roster-demographics.readonly` in addition to your rostering scope. See
[Scopes](./access-and-scopes.md#scopes-which-endpoints-you-can-call).

## Paging and filtering

### Q: Why do pages come back smaller than the `limit` I asked for?

If more pages follow, the host's maximum page size is lower than your
`limit`. The service returns at most the maximum rather than rejecting
the request. See [Maximum page size](./pagination.md#maximum-page-size).

### Q: How do I know how many records there are, or when I've reached the last page?

The service doesn't return a total count. Keep requesting pages until a
page returns no records. A short page isn't a reliable end signal,
because the host may have reduced your `limit` to its maximum. See
[Pagination](./pagination.md#knowing-when-you-have-reached-the-end).

### Q: Paging gets slower the further I go. What can I do?

Page by `sourcedId` instead of by `offset`. See [Reading large
collections](./pagination.md#reading-large-collections).

### Q: Do I need to pass `sort` to get stable pages?

No. Pages are stable with or without `sort`, as long as the data isn't
refreshed while you page. Without it, records are ordered by
`sourcedId`; with it, records that share the same sort values are
ordered by `sourcedId`. See [Ordering](./pagination.md#ordering).

### Q: Can I pass more than one `filter` parameter, or group conditions with parentheses?

No. Send a single `filter` and join conditions with `AND` or `OR`.
`AND` is evaluated before `OR`. A repeated `filter` parameter returns
HTTP 500, so check for one before treating the error as an outage. See
[Combining
conditions](./filtering-and-sorting.md#combining-conditions).

### Q: How do I get the enrollments that are current today?

Request `/enrollments?filter=beginDate<='<today>' AND endDate>='<today>'`.
On `/enrollments`, `endDate>=` also matches enrollments with no
`endDate`, so enrollments still in progress are included. On hosts
running Data Standard 4.0, some teacher enrollments have no `beginDate`
and need a different approach. See [Current
enrollments](./common-tasks.md#current-enrollments).

### Q: Can I filter users by role, or classes by term?

Not directly. Use `/students` and `/teachers` for users by role. For
classes, see [Current classes](./common-tasks.md#current-classes).

## Records

### Q: Why does the same student appear more than once?

A student associated with more than one school has a user record for
each school, each with its own `sourcedId`. See [One record per person
per school](./data-behaviors.md#one-record-per-person-per-school).

### Q: Does `roleType: primary` mean the person's primary role?

No. It marks the person's primary school. See [Roles and the primary
school](./data-behaviors.md#roles-and-the-primary-school).

### Q: Which field should I use to match students to an Ed-Fi ODS?

The `userIds` entry whose `type` is `studentUniqueId`. See [Matching
students to an Ed-Fi ODS](./common-tasks.md#matching-students-to-an-ed-fi-ods).

### Q: Why can't I find a class's term at `/terms/{sourcedId}`?

A class's session can be a semester or another type, and `/terms`
returns only sessions of type `term`. Look it up with
`/academicSessions/{sourcedId}`. See [Classes](./data-behaviors.md#classes).

### Q: Why are there several sessions with the same title?

Terms and semesters are defined per school, so each school has its own
"Fall Semester" session. See [Academic
sessions](./data-behaviors.md#academic-sessions).

### Q: Why is a teacher missing from `/teachers` at one of their schools?

A staff member's role is set for each school. At a school where their
classification maps to another role, such as `principal`, that
school's record isn't in `/teachers`. See [Staff roles and
`/teachers`](./data-behaviors.md#staff-roles-and-teachers).

### Q: Why do some teacher enrollments have no `beginDate`?

On hosts running Ed-Fi Data Standard 4.0, the begin date of a teacher's
section assignment is optional. See [Teachers without a begin
date](./common-tasks.md#teachers-without-a-begin-date).

### Q: Is demographic data on the student record?

No. It is available only from `/demographics`, with one record per
student user record. See [Demographics](./data-behaviors.md#demographics).

## Keeping data in sync

### Q: Does the service support change queries or deltas?

OneRoster v1.2 doesn't define change queries. Filter on
`dateLastModified` to read records changed since a point in time, and
run a regular full sync. See [Keeping data in
sync](./common-tasks.md#keeping-data-in-sync).

### Q: How do I find records that were deleted?

Compare the `sourcedId` values from one full read with the next. Deleted
records stop appearing; they are not returned with a `tobedeleted`
status.

### Q: Will `status` ever be something other than `active`?

Not in the current release. Every record is returned with `status` set
to `active`.

### Q: What should I include when I report a problem with a request?

The value of the response's `correlation-id` header. The host's logs
record it for every request. See [Correlation IDs](./readme.mdx#correlation-ids).

### Q: How soon do changes in the Ed-Fi ODS appear in the API?

After the next scheduled refresh. With the shipped default schedules,
that is every 15 minutes on PostgreSQL and once a day on SQL Server. Your host can tell you the
schedule it uses. See [Freshness](./data-behaviors.md#freshness).
