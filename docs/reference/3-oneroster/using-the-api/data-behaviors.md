---
sidebar_position: 4
---

# What to Expect in the Data

The Ed-Fi OneRoster® service builds every record from data in an Ed-Fi
ODS. The Ed-Fi model and the OneRoster model don't line up exactly, so
some records look different from what a client written against another
OneRoster provider might expect. This page describes those differences
from the client's point of view. For how each endpoint is built from
Ed-Fi data, see [Data model](../data-model/readme.mdx).

## Freshness

The service reads from a copy of the rostering data that is refreshed
from the Ed-Fi ODS on a schedule set by the host. With the shipped
default schedules, hosts on PostgreSQL refresh every 15 minutes and
hosts on SQL Server once a day. A change made in the ODS appears in the
API after the next refresh. Your host can tell you the schedule it uses.

## Identifiers

Each record carries several identifiers. They serve different purposes:

| Field | What it holds | Use it to |
| --- | --- | --- |
| `sourcedId` | A value derived from the record's Ed-Fi identifiers. Treat it as opaque: don't parse it or build it yourself. It stays the same between refreshes as long as those identifiers don't change. A parent or guardian's `sourcedId` also depends on the school where one of their linked students most recently enrolled, so it can change when a linked student enrolls at another school. | Refer to the record in OneRoster requests and references |
| `identifier` (users, orgs) | The person's Ed-Fi unique ID (for example, the student unique ID), or the organization's Ed-Fi ID | Display or match on the Ed-Fi ID |
| `userIds` (users) | A list of typed IDs. The first entry is the person's Ed-Fi unique ID, labeled `studentUniqueId`, `staffUniqueId`, or `contactUniqueId` (`parentUniqueId` on Ed-Fi Data Standard 4.0). Further entries are identification codes from the identification systems your host allows, labeled with the system names. By default these are `State`, `District` and `School`, plus `Local` and `Student Number` for students. Codes from other systems, such as Social Security numbers, are not returned. For students, they are the codes recorded at that record's school. For staff on Ed-Fi Data Standard 4.0 and 5.2, they are all of the person's allowed codes, the same on every record. On Data Standard 6.1, they are the allowed codes recorded at that record's school, or all of the person's allowed codes if none were recorded there. A person with no allowed codes has only the unique ID entry. See [Descriptor mappings](../data-model/descriptor-mappings.md#studentidentificationsystemdescriptor-12-shipped-entries). | Match people across systems |
| `metadata.edfi` | The Ed-Fi resource name and its natural key values | Trace a record back to the Ed-Fi ODS |

To match students to records in an Ed-Fi ODS, use the `userIds` entry
whose `type` is `studentUniqueId`. Match on that label exactly. Other
entries may carry labels such as `State` or `District` whose values come
from different identification systems.

The `studentUniqueId`, `staffUniqueId`, and `contactUniqueId` labels are
conventions of the Ed-Fi OneRoster service. The OneRoster specification
does not define `userIds` labels.

## Users

### One record per person per school

A student or staff member associated with more than one school appears
as a separate user record for each school. Each record has its own
`sourcedId`, but the same `identifier` and the same `roles` array.
Parents and guardians appear once each.

To count or list distinct people, group user records by `identifier`,
which holds the person's Ed-Fi unique ID.

### Roles and the primary school

The `roles` array lists every school the person is associated with. An
entry with `roleType` set to `primary` marks the person's primary
school, not their primary role:

- For students, the primary school is the one marked as the student's
  primary school in Ed-Fi. When none is marked, it is the school with the
  most recent entry date. On hosts using SQL Server, every school marked
  as primary and the school with the most recent entry date are all
  marked `primary`, so a student can have more than one `primary` entry.
- For staff, exactly one school is `primary`: the school assignment
  added most recently. Each school appears once, with the person's role
  at that school (see [Staff roles and `/teachers`](#staff-roles-and-teachers)).
- For parents and guardians, every entry is `primary`.

The array can include schools the person no longer attends or works at.
To find where a student is enrolled today, use their current enrollments.
See [Current enrollments](./common-tasks.md#current-enrollments).

### Staff roles and `/teachers`

A staff member's `role` comes from their Ed-Fi staff classification,
and is set separately for each school. See [Descriptor
mappings](../data-model/descriptor-mappings.md#staffclassificationdescriptor-25-shipped-entries).
A classification recorded at the school comes first; one recorded at the
district applies to schools that have none. A staff member who is a
teacher at one school and a principal at another has role `teacher`
on their record for the first school and `principal` on the
other, and the `roles` array shows each school's role.

`/teachers` returns the staff records whose role is `teacher`, so it
includes a staff member's record for each school where they are a
teacher. Other staff, such as aides, counselors, and administrators,
appear in `/users`.

A staff member with no classification that maps to a OneRoster role
gets role `teacher` at each school where they teach a section. At other
schools, they get the role from their other schools. A staff member
with no role at any school isn't returned. This works the same on every
host.

### `enabledUser`

`enabledUser` is always `"true"`, including for students who have left a
school but are still associated with it in Ed-Fi.

## Academic sessions

- **School years** are defined per district. A school's year-round
  session also has `type` set to `schoolYear` (see `type` below), so
  sessions of that type can be school-level as well.
- **Terms, semesters, and other sessions** are defined per school. A
  district with 40 schools usually has 40 "Fall Semester" sessions, each
  with its own `sourcedId` and the same `title`.
- **`type`** comes from the district's Ed-Fi term values: semesters
  become `semester`, quarters and similar become `term`, trimesters
  become `gradingPeriod`, and year-round sessions become `schoolYear`.
  See [Descriptor mappings](../data-model/descriptor-mappings.md#termdescriptor-16-shipped-entries).
  A session whose term value has no mapping is not returned.
- **`/terms`** returns only sessions whose `type` is `term`, and
  **`/gradingPeriods`** only those whose `type` is `gradingPeriod`. Use
  `/academicSessions` to see every session.

## Classes

- **`terms`** always has exactly one entry: the session the class is
  scheduled in. That session can be of any type, such as a semester. The
  OneRoster specification describes a class's terms as "terms or
  semesters". Look the session up with `/academicSessions/{sourcedId}`,
  not `/terms/{sourcedId}`, because `/terms` returns only sessions of
  type `term`. If the session's term value has no mapping, the session
  isn't returned (see [Academic sessions](#academic-sessions)) and the
  lookup returns 404.
- **`school`** always refers to a school, never to a district.
- **`title`** is the course title the district has given that course
  offering. When the district doesn't provide one, it is the course's
  own title, the same as `/courses/{sourcedId}` returns.

## Enrollments

- **`beginDate`** is always present for student enrollments. For teacher
  enrollments it is present except on hosts running Ed-Fi Data Standard
  4.0, where it may be missing.
- **`endDate`** is often missing for enrollments that are still in
  progress. A missing `endDate` means the enrollment has no end date
  recorded, not that it has ended. Filters treat it that way:
  `endDate>=` also matches enrollments with no `endDate`. See [Current
  enrollments](./common-tasks.md#current-enrollments).
- **`user`** can occasionally refer to a `sourcedId` that `/users`
  doesn't return, when the person's section assignment and school
  records in Ed-Fi don't match up. Expect `/users/{sourcedId}` to return
  404 in that case.

## Demographics

- Demographic data (birth date, sex, race and ethnicity, and place of
  birth) is available only from `/demographics`. User records don't
  include it, and reading it requires the `roster-demographics.readonly`
  scope.
- Demographics are provided for students only.
- There is one demographics record for each student user record, with
  the same `sourcedId`. A student at two schools has two demographics
  records with identical values.
- Race and ethnicity are combined across everything the district records
  for the student. If different schools record different races, every
  race recorded is set to `"true"`, and Hispanic or Latino ethnicity is
  `"true"` if any record says so.
- `demographicRaceTwoOrMoreRaces` is `"true"` when more than one of the
  five race fields is `"true"`. Hispanic or Latino ethnicity is a
  separate field and doesn't count toward it.

## Status and deleted records

Every record has `status` set to `active`. The service does not return
records marked `tobedeleted`. A record deleted from the Ed-Fi ODS stops
appearing after the next refresh. To detect deletions, compare the
`sourcedId` values from one full read with the next. See [Keeping data
in sync](./common-tasks.md#keeping-data-in-sync).

## `dateLastModified`

`dateLastModified` reflects the last change to the record's main Ed-Fi
data:

| Endpoint | Changes when this Ed-Fi data changes |
| --- | --- |
| `/users` | The student, staff, or contact record |
| `/classes` | The section |
| `/enrollments` | The student's or staff member's section assignment |
| `/courses` | The course |
| `/orgs` | The organization |
| `/academicSessions` | The session |
| `/demographics` | The student record or the student's demographic records |

Changes to related data don't update it. For example, a change to a
course offering's title does not change it on the class. A student's new
school association creates a new user record, with its own `sourcedId`,
that carries the student's existing `dateLastModified`. A sync that
relies only on `dateLastModified` misses those changes, including that
whole new record.
