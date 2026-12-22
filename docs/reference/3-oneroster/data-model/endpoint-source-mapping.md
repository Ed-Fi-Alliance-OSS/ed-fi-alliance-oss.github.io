# Endpoint to Ed-Fi Source Mapping

Each OneRoster® endpoint is served from a derived `oneroster12` object that
is built from one or more Ed-Fi ODS tables. On PostgreSQL the objects are
materialized views. On Microsoft SQL Server they are tables populated by
refresh stored procedures. Both variants follow the same logical mapping.

## Base URL and authentication

All endpoints are versioned under `/ims/oneroster/rostering/v1p2/`
and require an OAuth 2.0 bearer token with a OneRoster scope. See
[OAuth and JWT](../configuration/oauth-and-jwt.md) for the scope
model and token validation details.

## Query parameters

All endpoints accept the OneRoster v1.2 query parameters `limit`
(default 100), `offset` (default 0), `sort`, `orderBy`, `filter`,
and `fields`. See [Pagination](../using-the-api/pagination.md) and
[Filtering and sorting](../using-the-api/filtering-and-sorting.md)
for the rules and the fields each endpoint can filter on.

## Endpoints

The table below lists every OneRoster v1.2 rostering endpoint implemented
by the service, the primary Ed-Fi entities it reads from, and the SQL
artifact that defines the derivation. For how individual
descriptor-backed fields (sex, race, term type, staff role) are resolved,
see [Descriptor mappings](./descriptor-mappings.md).

| OneRoster endpoint | `oneroster12` object | Primary Ed-Fi sources | Defined in |
| --- | --- | --- | --- |
| `/academicSessions`, `/academicSessions/{id}` | `academicsessions` | `edfi.session`, `edfi.school`, `edfi.calendardate`, `edfi.calendardatecalendarevent` | `academic_sessions.sql` |
| `/classes`, `/classes/{id}` | `classes` | `edfi.section`, `edfi.courseoffering`, `edfi.course` (title fallback), `edfi.school`, `edfi.sectionclassperiod` | `classes.sql` |
| `/courses`, `/courses/{id}` | `courses` | `edfi.course`, `edfi.courseoffering` | `courses.sql` |
| `/demographics`, `/demographics/{id}` | `demographics` | `edfi.student`, `edfi.studentSchoolAssociation`, and the race and ethnicity records: `edfi.studenteducationorganizationassociation` and `edfi.studenteducationorganizationassociationrace` (Data Standard 4.0 and 5.x), `edfi.studentdemographic` and `edfi.studentdemographicrace` (Data Standard 6.1) | `demographics.sql` |
| `/enrollments`, `/enrollments/{id}` | `enrollments` | `edfi.staffSectionAssociation`, `edfi.studentSectionAssociation`, `edfi.section` | `enrollments.sql` |
| `/gradingPeriods`, `/gradingPeriods/{id}` | `academicsessions` (filtered) | see `/academicSessions` | `academic_sessions.sql` |
| `/orgs`, `/orgs/{id}` | `orgs` | `edfi.school`, `edfi.localEducationAgency`, `edfi.stateEducationAgency`, `edfi.educationOrganization` | `orgs.sql` |
| `/schools`, `/schools/{id}` | `orgs` (filtered to `type = 'school'`) | see `/orgs` | `orgs.sql` |
| `/students`, `/students/{id}` | `users` (filtered to `role = 'student'`) | see `/users` | `users.sql` |
| `/teachers`, `/teachers/{id}` | `users` (filtered to `role = 'teacher'`) | see `/users` | `users.sql` |
| `/terms`, `/terms/{id}` | `academicsessions` (filtered) | see `/academicSessions` | `academic_sessions.sql` |
| `/users`, `/users/{id}` | `users` | `edfi.student`, `edfi.staff`, `edfi.contact` plus their school / EdOrg associations (`edfi.studentSchoolAssociation`, `edfi.staffSchoolAssociation`, `edfi.staffEducationOrganizationAssignmentAssociation`, `edfi.staffSectionAssociation`, `edfi.studentContactAssociation`). On Data Standard 4.0, parents come from `edfi.parent` and `edfi.studentParentAssociation` instead. | `users.sql` |

The SQL artifacts live in the OneRoster service repository under
`standard/{dataStandardVersion}/artifacts/{pgsql,mssql}/core/`.

## `sourcedId` construction

OneRoster requires a globally unique `sourcedId` on every record. The
service builds these deterministically from Ed-Fi natural keys using MD5
(PostgreSQL `md5()`, Microsoft SQL Server `HASHBYTES('MD5', ...)`).

In the table, `lower()` marks the parts that are lowercased first, so
case variants of the same section produce one `sourcedId`.

| Record | `sourcedId` input |
| --- | --- |
| School | `md5(schoolId)` |
| LEA (district) | `md5(localEducationAgencyId)` |
| SEA (state) | `md5(stateEducationAgencyId)` |
| Course | `md5(educationOrganizationId + '-' + courseCode)` |
| Class (section) | `md5(lower(localCourseCode) + '-' + schoolId + '-' + schoolYear + '-' + lower(sectionIdentifier) + '-' + lower(sessionName))` |
| Academic session (term, semester, grading period) | `md5(schoolId + '-' + schoolYear + '-' + sessionName)` |
| Academic session (school year) | `md5(localEducationAgencyId + '-' + schoolYear)` |
| Student user | `md5('STU-' + studentUniqueId + '-' + schoolId)`, one per school |
| Staff user | `md5('STA-' + staffUniqueId + '-' + schoolId)`, one per school |
| Parent / contact user | `md5('PAR-' + contactUniqueId + '-' + schoolId)`, where `schoolId` is the school where a linked student most recently enrolled |
| Demographics | Same as the student user |
| Student enrollment | `md5(lower(studentUniqueId) + '-' + lower(localCourseCode) + '-' + schoolId + '-' + schoolYear + '-' + lower(sectionIdentifier) + '-' + lower(sessionName) + '-' + beginDate)` |
| Staff enrollment | `md5('STA-' + lower(staffUniqueId) + '-' + lower(localCourseCode) + '-' + schoolId + '-' + schoolYear + '-' + lower(sectionIdentifier) + '-' + lower(sessionName) + '-' + beginDate)` |

A user with no school association has no `schoolId` part: for example,
`md5('STU-' + studentUniqueId)`.

Because the inputs are Ed-Fi natural keys, `sourcedId` values remain stable
across refreshes so long as the source Ed-Fi identifiers do not change.

:::note

Staff enrollments gained the `STA-` prefix in v1.1, so a staff member and
a student who share a unique ID can't get the same enrollment
`sourcedId`. Every teacher enrollment's `sourcedId` changes once on the
upgrade to v1.1. Clients that store enrollment `sourcedId` values see
the old ones disappear and new ones appear on their next full sync.

:::

## Ed-Fi natural key metadata

Every OneRoster record includes a `metadata.edfi` object that echoes the
source resource name and its natural key values. An example from a class
record:

```json
{
  "metadata": {
    "edfi": {
      "resource": "sections",
      "naturalKey": {
        "localCourseCode": "ALG-I",
        "schoolId": 255901001,
        "sectionIdentifier": "25RM1-ALG-I-001",
        "sessionName": "2024-2025 Fall Semester"
      }
    }
  }
}
```

An integrator can use this to trace a OneRoster record back to the
underlying Ed-Fi resource without having to reconstruct the hashed
`sourcedId`.

## What is not mapped

The following OneRoster fields are omitted from responses in the current
release. The underlying `oneroster12` views emit them as `null`, and the
service strips null fields from each record before serialization for
OneRoster compliance, so clients see the field absent rather than
explicitly `null`.

- `class.grades`, `class.subjects`, `class.subjectCodes` (sections)
- `course.grades`, `course.subjects`, `course.subjectCodes` (courses; SCED
  codes would need to be sourced from Ed-Fi data that is not uniformly
  populated across deployments)
- `user.sms`, `user.phone`, `user.password`, `user.agents`,
  `user.userProfiles`, `user.pronouns`, `user.preferredMiddleName`

The same null-stripping means that optional fields like `middleName`,
`preferredFirstName`, and `preferredLastName` appear on records where the
Ed-Fi source has a value and are omitted on records where it does not.

The `enrollment.role` field is fixed to `'teacher'` for staff enrollments
and `'student'` for student enrollments. For staff enrollments,
`enrollment.primary` comes from the section assignment's
`ClassroomPositionDescriptor` (`'true'` for Teacher of Record); it is
always `'false'` for student enrollments. See [Descriptor
mappings](./descriptor-mappings.md#classroompositiondescriptor-4-shipped-entries).
