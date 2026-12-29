# Descriptor Mappings

Several OneRoster® fields are produced by translating Ed-Fi descriptor
values (for example, `SexDescriptor.Female`) into OneRoster enumeration
values (`sex = 'female'`). The translation uses rows in
`edfi.descriptormapping` that are seeded when the OneRoster SQL artifacts
are deployed. Implementations can extend the mapping with their own
`INSERT` statements.

This page lists the eight shipped descriptor mappings, documents what each
mapping produces in OneRoster output, describes what happens to Ed-Fi
descriptor values that are not in the mapping, and shows the `INSERT`
template for extending a mapping.

## Where descriptor mappings live

Two SQL files define the shipped mappings:

- `01_descriptors.sql` inserts the OneRoster-namespaced descriptor rows
  (for example, `uri://1edtech.org/oneroster12/SexDescriptor / female`)
  into `edfi.descriptor` so that `edfi.descriptormapping` can reference
  them on the mapped side.
- `02_descriptorMappings.sql` inserts the Ed-Fi-to-OneRoster mapping rows
  into `edfi.descriptormapping`.

Both files live under
`standard/{dataStandardVersion}/artifacts/{pgsql,mssql}/core/`. Running
the deployment script (`deploy-postgres.sh` or `deploy-mssql.js`) executes
both.

## Shipped mappings

Each shipped mapping uses a `mappedNamespace` of
`uri://1edtech.org/oneroster12/{Descriptor}`. The tables below list the
Ed-Fi value to OneRoster value pairs and the OneRoster field each
mapping populates.

### `CalendarEventDescriptor` (10 shipped entries)

Used by `academic_sessions.sql` to decide which Ed-Fi calendar dates count
as school days when computing the school-year start and end dates.

| Ed-Fi value | Mapped value | Contributes to school year? |
| --- | --- | --- |
| `Emergency day` | `FALSE` | No |
| `Holiday` | `FALSE` | No |
| `Instructional day` | `TRUE` | Yes |
| `Make-up day` | `TRUE` | Yes |
| `Non-instructional day` | `FALSE` | No |
| `Other` | `FALSE` | No |
| `Strike` | `FALSE` | No |
| `Student late arrival/early dismissal` | `TRUE` | Yes |
| `Teacher only day` | `FALSE` | No |
| `Weather day` | `FALSE` | No |

### `TermDescriptor` (16 shipped entries)

Populates the `type` field on academic-session records derived from
`edfi.session`.

| Ed-Fi value | OneRoster `type` |
| --- | --- |
| `Semester`, `Fall Semester`, `Spring Semester`, `Summer Semester` | `semester` |
| `Quarter`, `First Quarter`, `Second Quarter`, `Third Quarter`, `Fourth Quarter` | `term` |
| `MiniTerm` | `term` |
| `Other` | `term` |
| `Trimester`, `First Trimester`, `Second Trimester`, `Third Trimester` | `gradingPeriod` |
| `Year Round` | `schoolYear` |

### `SexDescriptor` (4 shipped entries)

Populates the `sex` field on `/demographics` records.

| Ed-Fi value | OneRoster `sex` |
| --- | --- |
| `Female` | `female` |
| `Male` | `male` |
| `Non-binary` | `other` |
| `Not Selected` | `unspecified` |

### `RaceDescriptor` (5 shipped entries)

Populates the five race-flag fields on `/demographics` records
(`americanIndianOrAlaskaNative`, `asian`, `blackOrAfricanAmerican`,
`nativeHawaiianOrOtherPacificIslander`, `white`) and the derived
`demographicRaceTwoOrMoreRaces` boolean.

| Ed-Fi value | OneRoster value |
| --- | --- |
| `American Indian or Alaska Native` | `americanIndianOrAlaskaNative` |
| `Asian` | `asian` |
| `Black or African American` | `blackOrAfricanAmerican` |
| `Native Hawaiian or Pacific Islander` | `nativeHawaiianOrOtherPacificIslander` |
| `White` | `white` |

A student associated with two or more _mapped_ race values gets
`demographicRaceTwoOrMoreRaces = 'true'`.

### `StaffClassificationDescriptor` (25 shipped entries)

Populates the `role` field on staff `/users` records. The role is set
separately for each school, so a staff member can be a `teacher` at one
school and a `principal` at another. For each school, a mapped
classification recorded at that school comes first, then a mapped one
recorded at the district. When several mapped classifications apply at
the same level, the one whose OneRoster value sorts first
alphabetically wins (for example, `districtAdministrator` before
`teacher`). The most commonly used entries are grouped below. The full
list is in `02_descriptorMappings.sql`.

| Ed-Fi value | OneRoster `role` |
| --- | --- |
| `Teacher`, `Elementary Teacher`, `Secondary Teacher`, `Substitute Teacher`, `Instructional Coordinator`, `Ungraded Teacher`, `Pre-Kindergarten Teacher`, `Kindergarten Teacher` | `teacher` |
| `Paraprofessional/Instructional Aide`, `Instructional Aide` | `aide` |
| `Counselor`, `School Counselor`, `Elementary School Counselor`, `Secondary School Counselor` | `counselor` |
| `Principal`, `Assistant Principal` | `principal` |
| `School Administrator`, `School Administrative Support Staff`, `School Leader` | `siteAdministrator` |
| `LEA Administrator`, `LEA Administrative Support Staff`, `LEA System Administrator`, `Superintendent`, `Assistant Superintendent`, `State Administrator` | `districtAdministrator` |

Several Ed-Fi staff classifications are left unmapped in the shipped SQL.
See _Known unmapped Ed-Fi StaffClassificationDescriptor values_ below.

### `ClassroomPositionDescriptor` (4 shipped entries)

Populates the `primary` field on staff `/enrollments` records, from the
classroom position on the Ed-Fi staff section association.

| Ed-Fi value | OneRoster `primary` |
| --- | --- |
| `Teacher of Record` | `true` |
| `Assistant Teacher`, `Substitute Teacher`, `Support Teacher` | `false` |

Student enrollments always have `primary` set to `false`.

### `StudentIdentificationSystemDescriptor` (12 shipped entries)

Decides which student identification codes appear in `userIds` on
`/users` and `/students` records. Only codes whose identification system
maps to `TRUE` are returned, after the student's Ed-Fi unique ID.

| Ed-Fi value | Mapped value | Returned in `userIds`? |
| --- | --- | --- |
| `State`, `District`, `School`, `Local`, `Student Number` | `TRUE` | Yes |
| `SSN`, `Canadian SIN`, `Federal`, `Family`, `National Migrant`, `State Migrant`, `Other` | `FALSE` | No |

### `StaffIdentificationSystemDescriptor` (15 shipped entries)

Decides which staff identification codes appear in `userIds` on `/users`
and `/teachers` records, after the staff member's Ed-Fi unique ID.

| Ed-Fi value | Mapped value | Returned in `userIds`? |
| --- | --- | --- |
| `State`, `District`, `School` | `TRUE` | Yes |
| `SSN`, `Canadian SIN`, `Drivers License`, `Health Record`, `Medicaid`, `US Visa`, `Selective Service`, `PIN`, `Professional Certificate`, `Federal`, `Other Federal`, `Other` | `FALSE` | No |

**Allowing or hiding an identification system.** The shipped rows cover
the `uri://ed-fi.org` values only. A locally-added system, or one in any
other namespace even with the same name, is hidden until you map it to
`TRUE` (see [Extending a mapping](#extending-a-mapping)). To hide a system,
map it to `FALSE`. A system mapped to both `TRUE` and `FALSE` is hidden.

:::warning

**Write access to descriptor mappings controls which identifiers are
exposed.** Mapping an identification system to `TRUE` returns its codes to
every OneRoster client that can read users. Anyone who can create or
update rows in `edfi.descriptormapping`, directly or through the Ed-Fi
API `descriptorMappings` resource, can therefore expose Social Security
numbers or other sensitive identifiers.

Hosts should:

- limit write access to the `descriptorMappings` resource (Ed-Fi API
  claim sets) and to the `edfi.descriptormapping` table to trusted
  administrators;
- review the `TRUE` mappings for these two descriptors after any change,
  and before mapping a locally-added identification system to `TRUE`.

:::

## Behavior for unmapped values

An _unmapped_ descriptor is an Ed-Fi descriptor value that has no row in
`edfi.descriptormapping` whose `mappednamespace` is the OneRoster v1.2
namespace for that descriptor. This includes Ed-Fi values that ship
unmapped and locally-added descriptor values that a deployment has not
mapped itself.

The behavior is not uniform across descriptors. Each view handles
unmapped values differently:

| Descriptor | Join style in the view | Unmapped behavior |
| --- | --- | --- |
| `CalendarEventDescriptor` | Inner join with `WHERE mappedvalue = 'TRUE'` | Unmapped calendar-event values are not counted as school days. School-year start and end dates are computed only from mapped-`TRUE` events. |
| `TermDescriptor` | Inner join | **The entire session is dropped from `/academicSessions`.** Any `edfi.session` whose `TermDescriptor` is unmapped will not appear in OneRoster output. |
| `SexDescriptor` | Left join | `sex` is emitted as `null` on `/demographics`. The student is still returned. |
| `RaceDescriptor` | Left join plus `array_remove(..., null)` | Unmapped race values are dropped from the student's race array. If all of a student's race values are unmapped, every race boolean is `'false'` and `demographicRaceTwoOrMoreRaces = 'false'`. The student is still returned. |
| `StaffClassificationDescriptor` | Left join, resolved per school | At a school where the staff member has no mapped classification, their role is `'teacher'` if they have a section assignment at that school; otherwise it is their role from their other schools. If they have no role at any school, **they are filtered out of `/users`**. |
| `ClassroomPositionDescriptor` | Left join plus default | `primary` is `'false'` on the staff enrollment. |
| `StudentIdentificationSystemDescriptor`, `StaffIdentificationSystemDescriptor` | Inner join with `mappedvalue = 'TRUE'`, skipping values that also have a `FALSE` row | The code is left out of `userIds`. The person is still returned, and `userIds` still starts with their Ed-Fi unique ID. Locally-added identification systems stay hidden until they are mapped to `TRUE`. For a value mapped to both, see [Allowing or hiding an identification system](#staffidentificationsystemdescriptor-15-shipped-entries). |

:::warning

The two high-impact cases are `TermDescriptor` and
`StaffClassificationDescriptor`:

- Custom `TermDescriptor` values (for example, district-specific term
  names) require a descriptor mapping or the corresponding sessions will
  not appear in OneRoster output.
- A principal or counselor with a non-shipped local classification and no
  section assignments will not appear in `/users` until the descriptor is
  mapped, unless a mapped classification gives them a role at another
  school.

:::

## Extending a mapping

Additional mappings are added by inserting rows into
`edfi.descriptormapping`. Use the OneRoster v1.2 namespace for
`mappednamespace` and the same `mappedvalue` as one of the shipped rows
for that descriptor so the view's downstream logic continues to work.

### Generic `INSERT` template

```sql
INSERT INTO edfi.descriptormapping
    (namespace,             value,           mappednamespace,                                 mappedvalue,         discriminator)
VALUES
    ('<ed-fi namespace>',   '<ed-fi value>', 'uri://1edtech.org/oneroster12/<Descriptor>',    '<oneroster value>', 'edfi.<Descriptor>')
ON CONFLICT DO NOTHING;
```

On Microsoft SQL Server, replace `ON CONFLICT DO NOTHING` with an
`IF NOT EXISTS` guard or a `MERGE` statement.

### Worked examples

Map a custom state-defined `StaffClassificationDescriptor` value
`Intervention Specialist` to `aide`:

```sql
INSERT INTO edfi.descriptormapping
    (namespace, value, mappednamespace, mappedvalue, discriminator)
VALUES
    ('uri://mystate.gov/StaffClassificationDescriptor',
     'Intervention Specialist',
     'uri://1edtech.org/oneroster12/StaffClassificationDescriptor',
     'aide',
     'edfi.StaffClassificationDescriptor')
ON CONFLICT DO NOTHING;
```

Map a custom `TermDescriptor` value `Intersession` to `term`:

```sql
INSERT INTO edfi.descriptormapping
    (namespace, value, mappednamespace, mappedvalue, discriminator)
VALUES
    ('uri://ed-fi.org/TermDescriptor',
     'Intersession',
     'uri://1edtech.org/oneroster12/TermDescriptor',
     'term',
     'edfi.TermDescriptor')
ON CONFLICT DO NOTHING;
```

Map a locally-added `CalendarEventDescriptor` value `Remote instructional
day` as an instructional day so it counts toward the school year:

```sql
INSERT INTO edfi.descriptormapping
    (namespace, value, mappednamespace, mappedvalue, discriminator)
VALUES
    ('uri://mydistrict.edu/CalendarEventDescriptor',
     'Remote instructional day',
     'uri://1edtech.org/oneroster12/CalendarEventDescriptor',
     'TRUE',
     'edfi.CalendarEventDescriptor')
ON CONFLICT DO NOTHING;
```

Return the codes of a locally-added student identification system
`Badge` in `userIds`. Read [the warning about write access](#staffidentificationsystemdescriptor-15-shipped-entries)
first:

```sql
INSERT INTO edfi.descriptormapping
    (namespace, value, mappednamespace, mappedvalue, discriminator)
VALUES
    ('uri://mydistrict.edu/StudentIdentificationSystemDescriptor',
     'Badge',
     'uri://1edtech.org/oneroster12/StudentIdentificationSystemDescriptor',
     'TRUE',
     'edfi.StudentIdentificationSystemDescriptor')
ON CONFLICT DO NOTHING;
```

### Changing a shipped mapping

To change what a value maps to, update its existing row. Don't insert a
second row with a different `mappedvalue`: the table's primary key
includes `mappedvalue`, so `ON CONFLICT DO NOTHING` adds the second row
instead of replacing the first, and the value then maps to both. For
identification systems, a duplicate row hides the codes rather than
exposing them (see
[Allowing or hiding an identification system](#staffidentificationsystemdescriptor-15-shipped-entries)).

For example, stop returning students' `District` codes in `userIds`:

```sql
UPDATE edfi.descriptormapping
SET mappedvalue = 'FALSE'
WHERE namespace = 'uri://ed-fi.org/StudentIdentificationSystemDescriptor'
  AND value = 'District'
  AND mappednamespace = 'uri://1edtech.org/oneroster12/StudentIdentificationSystemDescriptor';
```

Redeploying the OneRoster SQL artifacts keeps changed mappings: the
deployment adds a shipped row only when that Ed-Fi value has no mapping
for the OneRoster descriptor yet.

:::note

In earlier releases, redeploying on PostgreSQL inserted the shipped row
again next to a changed one. After upgrading, look for values that map to
more than one OneRoster value, and delete the rows you don't want:

```sql
SELECT namespace, value, mappednamespace, count(*)
FROM edfi.descriptormapping
WHERE mappednamespace LIKE 'uri://1edtech.org/oneroster12/%'
GROUP BY namespace, value, mappednamespace
HAVING count(*) > 1;
```

:::

### Applying changes

After inserting or updating `descriptormapping` rows, refresh the
OneRoster views so the change takes effect.

On PostgreSQL, run the refresh via pg-boss, or manually:

```sql
REFRESH MATERIALIZED VIEW CONCURRENTLY oneroster12.<view_name>;
```

On Microsoft SQL Server, run the refresh procedure for the affected
entity, or run `sp_refresh_all`. `sp_refresh_all` skips the run when a
full refresh finished in the last 10 minutes, so pass `@ForceRefresh = 1`
to apply a change straight away (for example, to hide a system):

```sql
EXEC oneroster12.sp_refresh_<table_name>;
EXEC oneroster12.sp_refresh_all @ForceRefresh = 1;
```

See [Configuration](../configuration/readme.mdx) for the scheduled
refresh cadence.

## Known unmapped Ed-Fi `StaffClassificationDescriptor` values

Twelve Ed-Fi-shipped values have no mapping row in
`02_descriptorMappings.sql`. They are listed as comments at the bottom of
that file:

- `Librarian/Media Specialist`
- `Library/Media Support Staff`
- `School Psychologist`
- `Student Support Services Staff (w/o Psychology)`
- `All Other Support Staff`
- `Instr Coordinator and Supervisor to the Staff`
- `Missing`
- `LEA Specialist`
- `Operational Support`
- `Other`
- `School Specialist`
- `Support Services Staff`

Deployments that use any of these values should add their own mapping
rows, pointing at the OneRoster role that best fits their deployment's
conventions (commonly `teacher`, `aide`, or `siteAdministrator`).
