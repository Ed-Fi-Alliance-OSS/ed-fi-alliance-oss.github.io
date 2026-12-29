---
sidebar_position: 3
---

# Filtering and Sorting

Collection endpoints accept the OneRoster v1.2 `filter`, `sort`,
`orderBy`, and `fields` query parameters. This page describes the syntax
the Ed-Fi OneRoster® service accepts and the fields each endpoint can
filter on. The general rules are in section 3.3 of the [OneRoster v1.2
REST
binding](https://www.imsglobal.org/sites/default/files/spec/oneroster/v1p2/rostering-restbinding/OneRosterv1p2RosteringService_RESTBindv1p0.html#Main3p3).

## Filter syntax

A filter is one or more conditions of the form
`field operator 'value'`, passed in a single `filter` query parameter:

```text
/academicSessions?filter=type='semester'
/enrollments?filter=role='student' AND beginDate<='2026-12-08'
```

Put values in single quotes. URL-encode the filter when your HTTP client
does not do it for you.

| Operator | Meaning |
| --- | --- |
| `=` | Equals |
| `!=` | Does not equal |
| `>`, `>=` | Greater than, greater than or equal to |
| `<`, `<=` | Less than, less than or equal to |
| `~` | Contains, ignoring case |

### Combining conditions

Join conditions with `AND` or `OR`. When both appear in one filter,
`AND` is evaluated before `OR`, so

```text
status='active' AND type='semester' OR type='term'
```

means `(status='active' AND type='semester') OR type='term'`.

Parentheses for grouping conditions are not supported, and a filter
that uses them that way returns HTTP 400. Parentheses inside a quoted
value, such as `title~'(AP)'`, are fine. To express `a AND (b OR c)`,
repeat the shared condition (`a AND b OR a AND c`) or make two requests
and combine the results.

### Limits

- Send `filter` once per request. To apply several conditions, combine
  them in one filter with `AND` or `OR`. A repeated `filter`, `sort`,
  `orderBy`, or `fields` parameter returns HTTP 500, not 400.
- A filter can contain up to 20 conditions. The specification recommends
  no more than one `AND` or `OR`, so other OneRoster providers may accept
  fewer.
- Each value can be up to 250 characters.
- Filtering on nested properties with dot notation (for example,
  `roles.role`) is not supported.

### Value formats

| Kind of field | Format | Example |
| --- | --- | --- |
| Dates (`startDate`, `endDate`, `beginDate`, `birthDate`) | `YYYY-MM-DD`. On `/enrollments`, any other `beginDate` or `endDate` value returns HTTP 400. | `startDate<='2026-12-08'` |
| `dateLastModified` | Date and time in UTC, `YYYY-MM-DDThh:mm:ss` | `dateLastModified>'2026-12-01T00:00:00'` |
| True/false fields (`enabledUser`, `primary`, race fields) | The text `'true'` or `'false'` | `primary='true'` |

With `~`, `%` in the value matches any run of characters and `_`
matches any single character, so `title~'50%'` also matches "500
Level". On hosts using SQL Server, `[` also has a special meaning:
`[a-c]` matches any one character in that range.

The specification says filter values are handled without regard to
case. The service follows that for `~`. For `=`, `!=`, `<`, `<=`, `>`,
and `>=`, whether case matters depends on the host's database: on
hosts using PostgreSQL, comparisons are case-sensitive, so
`familyName='smith'` doesn't match "Smith". This differs from the
specification. On hosts using SQL Server, they usually ignore case. Use
`~` when you need a match that ignores case on every host.

A missing value doesn't match a condition, with one exception: on
`/enrollments`, `endDate>` and `endDate>=` also match enrollments that
have no `endDate`, because those enrollments haven't ended. For example,
`endDate>='2026-12-08'` returns the enrollments that end on or after
that date and those with no end date. Every other condition, including
`endDate<`, `endDate<=`, and every `beginDate` condition, excludes
records where the field is missing. See [Current
enrollments](./common-tasks.md#current-enrollments).

## Filterable fields

A filter on any other field returns HTTP 400 with a list of the fields
that are allowed.

| Endpoint | Fields you can filter on |
| --- | --- |
| `/academicSessions`, `/terms`, `/gradingPeriods` | `sourcedId`, `status`, `dateLastModified`, `title`, `type`, `startDate`, `endDate`, `schoolYear` |
| `/orgs`, `/schools` | `sourcedId`, `status`, `dateLastModified`, `name`, `type`, `identifier` |
| `/courses` | `sourcedId`, `status`, `dateLastModified`, `title`, `courseCode` |
| `/classes` | `sourcedId`, `status`, `dateLastModified`, `title`, `classCode`, `classType`, `location` |
| `/users`, `/students`, `/teachers` | `sourcedId`, `status`, `dateLastModified`, `username`, `enabledUser`, `givenName`, `familyName`, `middleName`, `preferredFirstName`, `preferredMiddleName`, `preferredLastName`, `identifier`, `email` |
| `/enrollments` | `sourcedId`, `status`, `dateLastModified`, `role`, `primary`, `beginDate`, `endDate` |
| `/demographics` | `sourcedId`, `status`, `dateLastModified`, `birthDate`, `sex`, `americanIndianOrAlaskaNative`, `asian`, `blackOrAfricanAmerican`, `nativeHawaiianOrOtherPacificIslander`, `white`, `demographicRaceTwoOrMoreRaces`, `hispanicOrLatinoEthnicity`, `countryOfBirthCode`, `stateOfBirthAbbreviation`, `cityOfBirth` |

Fields that hold a list or a reference to another record, such as
`terms` and `school` on classes, can't be filtered on. Two such fields,
`roles` on users and `periods` on classes, are accepted rather than
rejected, but depending on the host's database a filter on them either
fails or matches against the field's raw text. Don't filter on them.

To list users by role, use `/students` and `/teachers`. To find the
classes for a term, see [Current classes](./common-tasks.md#current-classes).

## Sorting

`sort` names one or more fields, separated by commas, and `orderBy` sets
the direction (`asc`, the default, or `desc`):

```text
/users?sort=familyName,givenName&orderBy=asc
```

- Without `sort`, records are ordered by `sourcedId`.
- With `sort`, records that share the same sort values are ordered by
  `sourcedId`, so pages are stable. See [Ordering](./pagination.md#ordering).
- `orderBy` applies to the `sort` fields. The `sourcedId` tiebreaker is
  always ascending unless you name `sourcedId` in `sort`.
- A `sort` field that the endpoint doesn't return, such as a misspelled
  one, is ignored rather than rejected. If none of the `sort` fields is
  valid, records are ordered by `sourcedId`. Check field names
  carefully.

## Selecting fields

`fields` limits each record to the listed fields, separated by commas:

```text
/users?fields=sourcedId,givenName,familyName
```

A field the endpoint doesn't return results in HTTP 400. `fields`
applies to collection requests. Single-record requests
(`/users/{sourcedId}`) always return the full record.
