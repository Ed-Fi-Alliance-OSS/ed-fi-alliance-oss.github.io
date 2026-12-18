---
sidebar_position: 7.5
sidebar_label: Retrieve Student Enrollment
description: How to retrieve student enrollment through an Ed-Fi API, using StudentSchoolAssociation for school enrollment and StudentSectionAssociation for class enrollment, and when to use the Ed-Fi OneRoster service instead.
---

# How to Retrieve Student Enrollment Through the Ed-Fi API

In the Ed-Fi Data Standard, a student's enrollment in a school is a
_StudentSchoolAssociation_. To retrieve enrollment through an Ed-Fi API, read
the `/ed-fi/studentSchoolAssociations` resource. The `/ed-fi/students`
resource holds a student's identity and demographics, not their enrollment.

## Which Resource Holds Which Enrollment

| What you need                               | Where to read it                                                 |
| ------------------------------------------- | ---------------------------------------------------------------- |
| A student's enrollment in a school          | `/ed-fi/studentSchoolAssociations`                               |
| A student's enrollment in a class (section) | `/ed-fi/studentSectionAssociations`                              |
| A student's identity and demographics       | `/ed-fi/students`                                                |
| A OneRoster v1.2 roster feed                | The Ed-Fi OneRoster service's `/enrollments` (class enrollments) |

Two other student associations are not enrollment records:

- _StudentEducationOrganizationAssociation_ holds student characteristics that
  are specific to an education organization. The Data Standard states that these
  records are not intended to represent a student's enrollment.
- _StudentEducationOrganizationResponsibilityAssociation_ records an education
  organization's responsibility for a student that is not enrollment, such as a
  school of accountability.

See the [Enrollment domain
overview](/reference/data-exchange/data-standard/model-reference/enrollment-domain/overview)
in the Data Standard reference.

## School Enrollment: StudentSchoolAssociation

Each StudentSchoolAssociation records one period of enrollment of one student
in one school. The `entryDate` and `exitWithdrawDate` define that period. A
student can have several StudentSchoolAssociation records with the same
school: the Data Standard recommends a new record when the student's enrollment
status fundamentally changes, for example a new school year or grade level.

To list a school's enrollments, query the resource by `schoolId`. For one
student's enrollment at a school, add `studentUniqueId`. Paths are relative to
the API's data endpoint, for example
`https://api.ed-fi.org/v7.3.2/api/data/v3`.

```text
GET /ed-fi/studentSchoolAssociations?schoolId={schoolId}
GET /ed-fi/studentSchoolAssociations?schoolId={schoolId}&studentUniqueId={studentUniqueId}
```

Results are paged: use the `limit` and `offset` query parameters to read the
whole collection. The [GET request
conventions](./api-guidelines/design-and-implementation-guidelines/api-design-guidelines/rest-api-conventions/get-requests.md)
describe query parameters and paging.

### Current Enrollment

An _active_ enrollment is a StudentSchoolAssociation whose `entryDate` is on or
before today and whose `exitWithdrawDate` is either absent or on or after
today. A record with a future `entryDate`, such as a pre-registered student, is
not active yet. When a student is enrolled in more than one school at the same
time, `primarySchool` marks the primary enrollment. See the [Enrollment domain
best
practices](/reference/data-exchange/data-standard/model-reference/enrollment-domain/best-practices).

To find a school's current enrollments, read its StudentSchoolAssociation
records and keep those that meet both date conditions. The
`entryTypeDescriptor` and `exitWithdrawTypeDescriptor` say how the student
entered and left the school.

## Class Enrollment: StudentSectionAssociation

A student's enrollment in a class is a _StudentSectionAssociation_, which links
the student to a section. For one student's class enrollments, query the
resource by `studentUniqueId`:

```text
GET /ed-fi/studentSectionAssociations?studentUniqueId={studentUniqueId}
```

## Enrollment Through the Ed-Fi OneRoster Service

The [Ed-Fi OneRoster service](/reference/oneroster) serves a OneRoster v1.2
rostering API from data in an Ed-Fi ODS. In OneRoster, "enrollment" means
_class_ enrollment: the service builds OneRoster `/enrollments` from
StudentSectionAssociation, StaffSectionAssociation, and Section records. A
student's schools appear in the `orgs` of the OneRoster user record, which the
service builds from StudentSchoolAssociation. See the [endpoint source
mapping](/reference/oneroster/data-model/endpoint-source-mapping).

Use the OneRoster service when a vendor application expects a OneRoster v1.2
feed and needs to know who is rostered where. Use the Ed-Fi API when you need
enrollment detail that OneRoster does not carry, such as entry and exit dates
and types, or when you need to write data. The [OneRoster
FAQ](/reference/oneroster/faq#oneroster-vs-ed-fi-ods--api-when-to-use-which)
compares the two.

The OneRoster service requires Ed-Fi ODS/API 7.3.2 or later, on Data Standard
4.0 or 5.0–5.2. Support for Data Standard 6 comes with OneRoster service 1.1.
The service does not yet work with Ed-Fi API v8; support is planned for [Ed-Fi
API v8.2](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-Technology-Roadmap/issues/125).
Until then, on a deployment that runs Data Standard 6 or Ed-Fi API v8, read
enrollment through the Ed-Fi API resources described above. See [supported
Data Standard versions](/reference/oneroster#supported-data-standard-versions).

## The Enrollment API Composite Is Deprecated

The Ed-Fi ODS/API deprecated its Enrollment API composite with release 7.3.2,
and a future release will remove it. Don't build new integrations on it. See
the [deprecation
notice](/reference/roadmap/notifications/enrollment-api-deprecation).

## Related Pages

- [Tutorial: Interacting with an Ed-Fi API](./tutorial.md), which creates and
  reads a StudentSchoolAssociation
- [Enrollment domain
  overview](/reference/data-exchange/data-standard/model-reference/enrollment-domain/overview)
  and [best
  practices](/reference/data-exchange/data-standard/model-reference/enrollment-domain/best-practices)
- [Ed-Fi OneRoster FAQ](/reference/oneroster/faq)
