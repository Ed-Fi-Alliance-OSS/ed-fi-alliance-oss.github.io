# SIS Certification: Data Standard v5 to v6 Gap Analysis (draft)

Status: working draft, not published (`drafts/` is not built).

## Scope and method

- **Question:** For the resources and elements the SIS v5 certification tests,
  what does the Data Standard v6 model newly require, remove, or change?
- **Target version (decided):** Data Standard **v6.1**. All v6.0 and v6.1
  changes are in scope.
- **Out of scope:** API version changes (the certification is API-version
  agnostic), the proposed-changes items in `docs/partners/3-proposed-changes`,
  and a redesign around the SIS playbook.
- **Sources:**
  - **Field-level spec diff (primary):** `resources-api-5.2.yaml` and
    `resources-api-6.1.yaml` from the
    [Ed-Fi-API-Specifications](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-API-Specifications/tree/main/api-specifications/resources)
    repository. Every POST request schema was flattened (following references
    and nested collections) and compared field by field: name, required flag,
    type and maximum length.
  - **Descriptor values:** `Descriptors/StateAbbreviationDescriptor.xml` at tags
    `v5.2.0` and `v6.1.0` of the
    [Ed-Fi-Standard](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-Standard)
    repository.
  - **Release notes and guidance:** `dataStandard_versioned_docs/version-6/whats-new/`
    (`api-changes-6.md`, `api-changes-61.md`, `whats-new-v60.md`,
    `whats-new-v61.md`). Used for deprecations and recommendations, which the
    spec files do not mark.
  - **Scenario check:** every element name in the 43 test-scenario tables was
    checked against the v6.1 spec for its resource.
- **Result of the spec diff:** It confirms every breaking change found in the
  release notes. It also found changes the release notes do not mention
  (section 5) and several field-name errors in the scenario pages that were
  already wrong in v5 (section 8). v6.2 is still a draft and is not covered.

## Summary

| Impact | Resources |
| ------ | --------- |
| **Breaking: scenario must change** | StudentEducationOrganizationAssociation, Staff |
| **New resources needed to keep existing coverage** | StudentDemographic, StudentDirectory, StudentIdentificationCode, StaffDemographic, StaffDirectory, (StaffIdentificationCode: decision) |
| **v6.1: deprecated field still required by a scenario** | StudentSchoolAssociation (`residencyStatusDescriptor`) |
| **v6.1: new field the Alliance advises populating** | StudentEducationOrganizationResponsibilityAssociation (`responsibleEducationOrganizationReference`) |
| **Model tightened, scenario already compliant** | DisciplineAction |
| **Field lengths widened (60 to 120), no scenario change** | Course, Calendar, Session, CourseOffering, CourseTranscript and every reference to their codes |
| **Renamed fields, not tested today** | StudentSpecialEducationProgramAssociation |
| **New optional fields: decide whether to test** | School, Contact, StudentDirectory, StaffDirectory (address characteristics), Staff, StudentSpecialEducationProgramAssociation, StaffEducationOrganizationAssignmentAssociation, GraduationPlan |
| **Removed, not tested today** | StaffEducationOrganizationContactAssociation; School and LEA `identificationCodes`; Student `citizenshipStatusDescriptor`, `identificationDocuments`, `visas` |
| **Out of scope for SIS** | v6.1 Special Education Data Model (early access) |
| **No v6 change found** | The remaining scenario pages, including Student |
| **Pre-existing field-name errors (v5 and v6)** | Staff, Calendar, Course, StudentDisciplineIncidentBehaviorAssociation, DisciplineAction, scenario index |

## 1. Breaking changes that affect existing scenarios

### 1.1 StudentEducationOrganizationAssociation (SEOA)

v6.0 removed identification, demographic and contact fields from SEOA and moved
them to three new resources (RFC 27b). The spec diff confirms that all 24 v5
scenario elements in these groups are absent from the v6.1 SEOA.

| v5 scenario element | v6.1 location |
| ------------------- | ------------- |
| `limitedEnglishProficiencyDescriptor` | StudentDemographic |
| `studentCharacteristics[].studentCharacteristicDescriptor` | StudentDemographic |
| `sexDescriptor` | StudentDemographic |
| `hispanicLatinoEthnicity` | StudentDemographic (deprecated in the release notes, removal planned for 2029) |
| `races[].raceDescriptor` | StudentDemographic |
| `languages[].languageDescriptor`, `languages[].uses[].languageUseDescriptor` | StudentDemographic |
| `studentIdentificationCodes[]` (`assigningOrganizationIdentificationCode`, `identificationCode`, `studentIdentificationSystemDescriptor`) | StudentIdentificationCode (one record per code) |
| `addresses[]` (type, city, postal code, state, street) | StudentDirectory |
| `telephones[]` (number, type) | StudentDirectory |
| `electronicMails[]` (address, type) | StudentDirectory |

Also removed from SEOA but not tested in v5: `disabilities`,
`ancestryEthnicOrigins`, `tribalAffiliations`, `supporterMilitaryConnectionDescriptor`,
`genderIdentity`, `internationalAddresses`.

**What remains on SEOA in the v5 scenario:** `educationOrganizationReference`
and `studentReference` only.

**Scenario steps affected:**

- Step 3, "Update the Phone number on the first Student", moves to
  StudentDirectory.
- Step 4, "Update the Address on the second Student", moves to StudentDirectory.
- Steps 1–2 (create) still apply, but the created record carries only the two
  references unless optional SEOA fields are added (for example `cohortYears`,
  `studentIndicators`, `displacedStudents`, internet access and device fields).

### 1.2 Staff

v6.0 removed demographic, identification and contact fields from Staff and
moved them to StaffDemographic, StaffDirectory and StaffIdentificationCode.

| v5 scenario element | v6.1 location |
| ------------------- | ------------- |
| `hispanicLatinoEthnicity` (REQUIRED in scenario) | StaffDemographic |
| `sexType` (REQUIRED in scenario; the real field is `sexDescriptor`) | StaffDemographic |
| `electronicMails[]` (address, type) | StaffDirectory |

Also removed from Staff but not tested in v5: `addresses`, `telephones`,
`internationalAddresses`, `identificationCodes`, `races`, `languages`,
`tribalAffiliations`, `ancestryEthnicOrigins`, `citizenshipStatusDescriptor`,
`genderIdentity`, `identificationDocuments`, `visas`.

**Scenario steps affected:**

- Step 4, "Update the hispanicLatinoEthnicity on the second staff record",
  moves to StaffDemographic.

**New optional Staff fields in v6.1** (names from the spec):
`highlyQualifiedAcademicSubjects[].academicSubjectDescriptor`,
`educatorResearch`, `educatorPreparationPrograms[]`,
`openStaffPositionReference`. The scenario already tests
`highlyQualifiedTeacher`; `highlyQualifiedAcademicSubjects` is a possible
companion.

## 2. New resources needed to preserve current coverage

To keep testing what v5 tests, the v6 certification needs scenarios for the
resources below. Required fields (\*) are from the v6.1 spec. Each one is
scoped to an education organization, like the SEOA it replaces.

| New v6 resource | Top-level fields | Carries over from | Draft scenario steps |
| --------------- | ---------------- | ----------------- | -------------------- |
| StudentDemographic | `educationOrganizationReference`\*, `studentReference`\*, `sexDescriptor`, `hispanicLatinoEthnicity`, `races`, `languages`, `limitedEnglishProficiencyDescriptor`, `studentCharacteristics`, `economicDisadvantageDescriptor`, `disabilities`, and others | SEOA demographics | Create for elementary and high school students; update one demographic field |
| StudentDirectory | `educationOrganizationReference`\*, `studentReference`\*, `addresses`, `telephones`, `electronicMails`, `internationalAddresses` | SEOA addresses, telephones, emails | Create for both students; update telephone (old SEOA step 3) and address (old SEOA step 4) |
| StudentIdentificationCode | `educationOrganizationReference`\*, `studentReference`\*, `studentIdentificationSystemDescriptor`\*, `identificationCode`\*, `assigningOrganizationIdentificationCode` | SEOA identification codes | Create a state or district ID for both students |
| StaffDemographic | `educationOrganizationReference`\*, `staffReference`\*, `sexDescriptor`, `hispanicLatinoEthnicity`, `races`, and others | Staff ethnicity and sex | Create for both staff; update `hispanicLatinoEthnicity` (old Staff step 4) |
| StaffDirectory | `educationOrganizationReference`\*, `staffReference`\*, `addresses`, `telephones`, `electronicMails`, `internationalAddresses` | Staff electronic mails | Create for both staff with a work email |
| StaffIdentificationCode | `educationOrganizationReference`\*, `staffReference`\*, `staffIdentificationSystemDescriptor`\*, `identificationCode`\* | Not tested in v5 | **Decision:** add for parity with StudentIdentificationCode, or leave out |

Each new page also needs:

- A row in the resource table in `test-scenarios/readme.md`
- A decision about which operations are required (Create, Update, Delete)
- Updates to the use-case pages (see section 6)

**Notes:**

- `economicDisadvantageDescriptor` (Yes, No, Unknown) on StudentDemographic
  replaces an earlier boolean. v5 did not test it.
- `identificationCode` maximum length is now 120 characters.
- v6 also adds ContactIdentificationCode and
  EducationOrganizationIdentificationCode. v5 tested neither kind of code, so
  they are optional for v6.

## 3. Model tightened: scenario already compliant

### 3.1 DisciplineAction

The spec diff confirms `studentDisciplineIncidentBehaviorAssociations` changed
from optional to **required**. The v5 scenario already marks it REQUIRED, so no
change is needed.

## 4. Data Standard v6.1 guidance that affects existing scenarios

v6.1 is non-breaking, but it changes guidance for two resources the
certification tests. The spec files do not mark fields as deprecated, so
these items come from the release notes.

### 4.1 StudentSchoolAssociation: `residencyStatusDescriptor` deprecated

v6.1 deprecates `residencyStatusDescriptor` on StudentSchoolAssociation (removal
planned for v8.0). The field is still present in the v6.1 spec. Residency now
belongs on the StudentEducationOrganizationResponsibilityAssociation (SEORA),
to keep enrollment and responsibility apart.

- **Current scenario:** `student-school-association-scenarios.md` marks
  `residencyStatusDescriptor` as **REQUIRED** in all five records ("Resident
  of admin unit and school area").
- **Recommendation:** In v6, stop requiring it on StudentSchoolAssociation
  (remove the row or mark it optional and deprecated), and test residency
  through SEORA instead (see 4.2). Not decided; see open question 2.

### 4.2 StudentEducationOrganizationResponsibilityAssociation: responsible organization

v6.1 adds an optional `responsibleEducationOrganizationReference`
(`educationOrganizationId`). The release notes advise the community to populate
it consistently whenever the `responsibilityDescriptor` names an alternate
responsible organization (for example residency, funding or services).

- **Current scenario:** Two records with `responsibilityDescriptor` values
  "Residency" and "Individualized Education Program". It does not test the new
  reference.
- **Recommendation:** Add `responsibleEducationOrganizationReference` to the
  SEORA scenario, at least on the Residency record. Together with 4.1, this
  moves residency testing to where v6.1 says it belongs.

### 4.3 `StateAbbreviationDescriptor` values: no change needed

**Resolved.** The release notes say v6.1 spelled out state names. The Ed-Fi
Standard descriptor files show that only the description changed: the `TX` code
value is the same in v5.2 and v6.1 (its description changed from "TX" to
"Texas"). The sample data's "TX" stays valid.

### 4.4 Address characteristics

v6.1 adds an optional `addresses[].characteristics[].addressCharacteristicDescriptor`
collection (for example Primary, Validated, Receives Disciplinary Reports) to
School, LocalEducationAgency, Contact, StudentDirectory and StaffDirectory
addresses. Include it only if the community wants the "Primary" address tested.

### 4.5 Special Education Data Model (early access)

v6.1 adds five early-access resources (StudentIEP, IDEAEvent and others). The
release notes recommend initial adoption by special education vendors rather
than SIS vendors. **Out of scope** for SIS v6.

## 5. Changes found only by the spec diff

These are not described in the release notes. None breaks a current scenario.

| Change | Resources | Impact |
| ------ | --------- | ------ |
| `identificationCodes[]` removed; moved to the new EducationOrganizationIdentificationCode resource | School, LocalEducationAgency | The School scenario does not test it. No change. |
| `identificationDocuments[]` and `visas[]` removed; moved to the Demographic resources | Student, Staff | Not tested. No change. |
| Maximum length widened from 60 to 120 | `courseCode`, `courseTitle`, `calendarCode`, `sessionName`, `localCourseTitle`, `loginId`, course identification codes, and every reference to them | Widened, so v5 data stays valid. No change. |
| `postSecondaryInstitutionReference` added (optional) | School | Not tested. Optional. |

## 6. Renamed or new optional fields

| Resource | v6 change (spec names) | Tested in v5? | Recommendation |
| -------- | ---------------------- | ------------- | -------------- |
| StudentSpecialEducationProgramAssociation | Renamed `lastEvaluationDate` to `iepLastEvaluationDate` and `iepReviewDate` to `iepLastReviewDate` (breaking); added `iepEvaluationDueDate`, `iepReviewDueDate` | No | No required change. Decide whether to test the IEP dates. |
| School | Added `federalLocaleCodeDescriptor`, `improvingSchool`, `accreditationStatusDescriptor`, `postSecondaryInstitutionReference` | No | Optional; probably leave out. |
| StaffEducationOrganizationAssignmentAssociation | Added `yearsOfExperienceAtCurrentEducationOrganization` | No | Optional; probably leave out. |
| GraduationPlan | Added `requiredCertifications[]` | No | Leave out (Credential domain). |

## 7. Use cases

The use-case pages list API resources by use case. The SEOA appears on 8 of
the 10 pages, and three use cases depend on demographics (student equity,
multiple measures, and appendix items 2, 3 and 16).

For v6, each use case that lists `/studentEducationOrganizationAssociations`
for demographic or contact purposes should also list `/studentDemographics`,
`/studentDirectories` and, where identifiers matter,
`/studentIdentificationCodes`. The same applies to `/staffs` and the new staff
resources.

## 8. Pre-existing errors in the scenario pages

The scenario check found element names that match neither the v5.2 nor the
v6.1 spec. They were already wrong in v5. **Decision: fix them in v6. Status:
all fixed in `sis-v6/` (v5 pages unchanged).**

| Page | Scenario uses | Spec name |
| ---- | ------------- | --------- |
| `staff-scenarios.md` | `sexType` | `sexDescriptor` (moves to StaffDemographic) |
| `staff-scenarios.md` | `electronicMailType` (integer) | `electronicMailTypeDescriptor` (string; moves to StaffDirectory) |
| `calendar-scenarios.md` | `schooYearTypeReference` | `schoolYearTypeReference` |
| `course-scenarios.md` | `courseIdentificationCodes` | `identificationCodes` |
| `student-discipline-incident-behavior-association.md` | `behaviors[]` collection | `behaviorDescriptor` (single value; part of the record's identity) |
| `disciplineaction-scenarios.md` | Parent names `disciplineActionStudentDisciplineIncidentAssociations`, `studentDisciplineIncidentAssociationReference` | `studentDisciplineIncidentBehaviorAssociations[].studentDisciplineIncidentBehaviorAssociationReference` |
| `test-scenarios/readme.md` | Resource names Parent, StudentParentAssociation | Contact, StudentContactAssociation (renamed in v5) |

Two more errors were found while making these fixes, and also fixed:

| Page | Scenario used | Fix |
| ---- | ------------- | --- |
| `student-discipline-incident-behavior-association.md` | `DisciplineIncidentParticipationCodeDescriptor` as a single field | `disciplineIncidentParticipationCodes[].disciplineIncidentParticipationCodeDescriptor` (a collection) |
| `disciplineaction-scenarios.md` | Behavior association reference without `behaviorDescriptor` | Added `behaviorDescriptor`, which is part of the referenced record's identity (values match the behavior association scenario) |

**Notes on the fixes:**

- Staff `sexDescriptor` and `electronicMailTypeDescriptor` now have correct
  names, but still sit on Staff. They move to StaffDemographic and
  StaffDirectory as part of the section 1.2 work.
- The edited tables were realigned (whitespace only), so the calendar and
  discipline pages show larger diffs than the fixes themselves.

**Type and flag errors, also fixed** on `disciplineaction-scenarios.md`:
`studentReference` typed as integer (now `studentReference`), reference
`studentUniqueId` and `iepPlacementMeetingIndicator` marked as collections
(now not collections), `responsibilityschoolReference` (now
`responsibilitySchoolReference`), and `disciplineActionIdentifier` typed as
`nvarchar` (now `string`).

### 8.1 Type, collection and parent checks across all pages

Every table row on the 43 scenario pages was checked against the v6.1 spec
for three things: the "Is Collection" flag, the data type, and the parent
("Resource") column. Rows whose field moves out of SEOA or Staff in v6 were
skipped; they are rewritten in the section 1 work. All findings below are fixed
in `sis-v6/`, and all three checks now report no errors.

| Page | Row | Was | Now |
| ---- | --- | --- | --- |
| `bellschedule-scenarios.md` | `classPeriodReference` | Marked as a collection directly on BellSchedule | `classPeriods[]` collection containing `classPeriodReference` (row added) |
| `calendardate-scenarios.md` | `calendarReference.calendarCode` | `int` | `string` |
| `class-period-scenarios.md` | `meetingTimes` | Type "Collection" | `classPeriodMeetingTime[]` |
| `cohort-scenarios.md` | `cohortDescription` | Type "cohortDescription" | `string` |
| `course-scenarios.md` | `academicSubjectDescriptor` | Single field on Course | `academicSubjects[]` collection containing `academicSubjectDescriptor` (row added) |
| `course-scenarios.md` | `identificationCodes` | Type `courseIdentificationCode` | `courseIdentificationCode[]` |
| `courseoffering-scenarios.md` | `schoolReference` | `integer` | `schoolReference` |
| `coursetranscript-scenarios.md` | `finalNumericGradeEarned` | `string` | `number` |
| `grade-scenarios.md` | `numericGradeEarned` | `string` | `number` |
| `section-scenarios.md` | `classPeriods` | Type `classPeriods{}` | `sectionClassPeriod[]` |
| `staff-cohort-association-scenarios.md` | `staffReference` | `integer` | `staffReference` |
| `staff-school-association-scenarios.md` | `staffReference` | `integer` | `staffReference` |
| `student-ed-org-responsibility-association-scenarios.md` | `beginDate`, `endDate` | `string` | `date` |
| `student-school-association-scenarios.md` | `calendarCode` | Parent "Calendars" | Parent `calendarReference` |
| `student-school-food-services-program-association-scenarios.md` | `studentReference.studentUniqueId` | `integer` | `string` |
| `student-special-education-program-association-scenarios.md` | `reasonExitedDescriptor`, `programReference` | Data types swapped with other rows | `reasonExitedDescriptor`, `programReference` |
| Six program association pages (CTE, Homeless, Language Instruction, Migrant, Neglected or Delinquent, Special Education) | `educationOrganizationId` | Parent is the association itself | Parent `educationOrganizationReference` |

**Limits:** The checks match rows to spec fields by name, so they do not cover
sample values, the "Required" column (a certification choice, not a spec
property), `mapping-scenarios.md` (no single resource), or the use-case pages.

## Open questions

1. ~~**Target minor version:**~~ Decided: v6.1.
2. **Residency (open, needs SIS working group or data standard team input):**
   Where should v6 test residency (sections 4.1 and 4.2)? Options:
   - **Move:** Drop `residencyStatusDescriptor` from the StudentSchoolAssociation
     scenario and test residency only through SEORA, with
     `responsibleEducationOrganizationReference`. Follows the v6.1 guidance and
     the planned v8.0 removal.
   - **Middle option:** Keep the StudentSchoolAssociation field but make it
     optional, and require residency on SEORA. Points vendors to the new
     approach without failing those who still send the old field.
   - **Keep both as required:** The field is still valid in v6.1 and certified
     v5 vendors already send it, but the certification would require a field
     the standard is phasing out. Not recommended.

   **Caveat:** The two may not carry the same information. The
   StudentSchoolAssociation field records a residency _status_ (for example
   "Resident of admin unit and school area"); SEORA records which organization
   is responsible for residency. If states need the status category, moving
   entirely to SEORA could lose it. Confirm before choosing "Move".
3. ~~**State abbreviations:**~~ Resolved: code values unchanged (section 4.3).
4. **Required level for new resources:** Should StudentDemographic,
   StudentDirectory and StudentIdentificationCode be required for all SIS
   vendors, as their SEOA fields were in v5?
5. **StaffIdentificationCode:** Add, or leave out because v5 did not test staff
   IDs?
6. **Optional v6 fields:** Add any (IEP dates, address characteristics, SEOA
   internet access and device fields, `highlyQualifiedAcademicSubjects`), or
   keep v6 as a strict carry-over of v5 coverage?
7. ~~**Spec diff:**~~ Done (see Scope and method).
8. ~~**Pre-existing errors:**~~ Decided: fix in v6. Done (section 8).
9. **Test assets:** Does `Certification/certification-testing-main` need
   matching updates for these scenarios?
