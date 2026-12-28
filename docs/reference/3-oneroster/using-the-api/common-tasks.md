---
sidebar_position: 5
---

# Common Tasks

This page walks through tasks that client applications commonly
perform against the Ed-Fi OneRoster® service. The examples use
`2026-12-08` as today's date. Replace it with the current date in
`YYYY-MM-DD` form.

For large collections, read each collection with the paging approach in
[Reading large collections](./pagination.md#reading-large-collections).

## Current enrollments

An enrollment is current when it has started and has not ended. Because
enrollments still in progress usually have no `endDate`, and a filter
never matches a missing value, filter on `beginDate` on the server and
check `endDate` in your application:

1. Request enrollments that have started:

   ```text
   /enrollments?filter=beginDate<='2026-12-08'
   ```

   To read only students or only teachers, add a role condition, for
   example `role='student' AND beginDate<='2026-12-08'`.

2. Keep the enrollments whose `endDate` is missing or on or after today.

On hosts running Ed-Fi Data Standard 4.0, a teacher enrollment may have
no `beginDate`, and the filter in step 1 leaves it out. If your host runs
Data Standard 4.0, or you're not sure, read teacher enrollments with
`role='teacher'` and no date condition, and check their dates as
described in [Teachers without a begin date](#teachers-without-a-begin-date).

Current enrollments also tell you where a student is today: each one
carries a `school` reference. That is more reliable than the student's
`roles` array, which can include past schools.

## Current classes

OneRoster classes don't have dates of their own. A class is current when
the session it is scheduled in is current. There are two ways to find
current classes:

- **From current enrollments.** Collect the `class` `sourcedId` values
  from your [current enrollments](#current-enrollments). Read `/classes`
  and keep the classes in that set. This finds every class that has at
  least one current enrollment.
- **From current sessions.** Request the sessions in progress today:

  ```text
  /academicSessions?filter=startDate<='2026-12-08' AND endDate>='2026-12-08'
  ```

  Then read `/classes` and keep the classes whose `terms` entry refers to
  one of those sessions. This also finds current classes that have no
  enrollments yet.

Use `/academicSessions`, not `/terms`, to find the sessions. A class's
session can be a semester or another type that `/terms` doesn't return.
The results also include the school year, which you can ignore if your
classes are scheduled by semester or term.

The class collection is typically much smaller than the enrollment
collection, so reading it in full adds relatively little.

## Teachers without a begin date

On hosts running Ed-Fi Data Standard 4.0, a teacher enrollment may have
no `beginDate`. To tell whether such an enrollment is current:

1. Look up the enrollment's class with `/classes/{sourcedId}`.
2. Look up the session in the class's `terms` with
   `/academicSessions/{sourcedId}`.
3. Treat the enrollment as current when today falls between the
   session's `startDate` and `endDate`, and the enrollment's own
   `endDate`, if present, is not before today.

The session tells you the class is running. The enrollment's `endDate`
catches a teacher whose assignment ended before the session did.

## Users by role

Use `/students` for students and `/teachers` for teachers. Other staff,
such as aides, counselors, and administrators, and parents and
guardians are returned by `/users`. Filtering on `roles` isn't supported,
so read `/users` and check `roles[].role` in your application. See
[Staff roles and `/teachers`](./data-behaviors.md#staff-roles-and-teachers)
for how a staff member's role is set.

## Matching students to an Ed-Fi ODS

To connect OneRoster users to student records in an Ed-Fi ODS, for
example to submit assessment results:

1. Take the `userIds` entry whose `type` is `studentUniqueId`. Its
   `identifier` is the student's Ed-Fi student unique ID.
2. Group user records by that value. A student at more than one school
   has a user record for each school.

Don't use `sourcedId` for this. It is different on each of a student's
school records and doesn't hold the student unique ID. See
[Identifiers](./data-behaviors.md#identifiers).

## Keeping data in sync

OneRoster v1.2 doesn't define change tracking or deletion events. Keep a
local copy current with a combination of full and incremental reads.

### Full sync

1. Read every collection your application uses, in full.
2. Add or update each record by `sourcedId`.
3. Remove, or mark inactive, local records whose `sourcedId` was not
   returned. Records deleted from the Ed-Fi ODS stop appearing; they are
   not returned with a `tobedeleted` status.

A full sync is the only way to detect deletions and to pick up changes
that don't update `dateLastModified` (see
[`dateLastModified`](./data-behaviors.md#datelastmodified)). Run one on
a regular schedule, such as nightly.

### Incremental sync

Between full syncs, read only records changed since the last sync:

```text
/enrollments?filter=dateLastModified>'2026-12-08T13:45:00'
```

- Use the time your previous sync **started**, in UTC, minus twice the
  host's refresh interval (see [Freshness](./data-behaviors.md#freshness)).
  Changes reach the API only after a refresh but keep their original
  `dateLastModified`. A change made while a refresh is running appears
  only after the following refresh, so without this overlap a change
  made shortly before your previous sync could be missed.
- The overlap returns some records you already have. Update them by
  `sourcedId`.
- An incremental sync doesn't report deletions or changes to related
  data. Rely on the regular full sync for those.
