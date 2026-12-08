# Ed-Fi Assessment Outcomes API for Data Standard v5 Certification - Change Log

| Date | Change |
| --- | --- |
| February 2, 2023 | Change log created. |
| November 16, 2026 | Version 2.0, aligned to the Ed-Fi Assessment Vendor Native Integration Playbook. See below. |

## Version 2.0 Summary

Version 2.0 aligns the certification to the
[Ed-Fi Assessment Vendor Native Integration Playbook](/getting-started/provider-playbook/specifics-by-provider-type/assessment-providers/assessment-providers-playbook/).
The main changes are:

- **Requirements are organized by the Playbook's six checklist categories:**
  Structural Integrity, Student Identity and Rostering, Event Completeness, Safe
  Reprocessing, Scalability and Runtime, and Governance and Namespace.
- **Two new documentation steps:** Descriptor Mapping Configuration
  Documentation (Step 9) and Student Identity Crosswalk and Match Rate
  Methodology (Step 10).
- **One new test:** Descriptor Governance and Namespace Validation Test (Step
  16).
- **Extended tests:** student identity now covers match rates and unmatched
  records (Step 12). Batch transmission now covers structure, hierarchy and
  submission order (Step 13). Error handling now covers backoff, logging and
  parallel submission (Step 15).
- **Combined tests:** the Synchronization Recovery and Provider Data Update
  tests are replaced by one Safe Reprocessing Simulation Test (Step 14). The API
  Integration Test is removed, since the new requirements cover it.
- **Shared descriptors:** providers must be able to map AcademicSubject,
  GradeLevel, and Language to the values each receiving implementation uses,
  including state namespaces. Supporting only the default Ed-Fi namespace no
  longer meets the requirement.
- **Retests:** RetestIndicator is required only where the assessment has a
  retest concept.
- **Naming:** the certification name now refers to Data Standard v5 instead of
  Suite 3.

The certification now has 16 steps: 10 documentation steps and 6 tests.

## Old to New Step Mapping

| v1.0 Step | v2.0 Step | Disposition |
| --- | --- | --- |
| 1. Product Availability & Pricing Information | 1 | Unchanged |
| 2. Initial Implementation Verification Information | 2 | Extended (+ version tracking) |
| 3. Data Mapping | 3 | Extended (+ identifier stability, AssessmentFamily, subject assignment) |
| 4. Usage Narrative | 4 | Extended (+ peak-load description) |
| 5. Score Report Template(s) | 5 | Unchanged |
| 6. Fictitious Test Data for 100–500 Students | 6 | Extended (+ 2 sample-data requirements) |
| 7. Sample Learning Standards Reference Identifiers | 7 | Unchanged |
| 8. Custom Enumerations Used by the Vendor in Integrations | 8 | Extended (+ reference to Step 16) |
| — | 9 | **New** — Descriptor Mapping Configuration Documentation |
| — | 10 | **New** — Student Identity Crosswalk and Match Rate Methodology |
| 9. User Interaction and Availability Test | 11 | Unchanged (renumbered only) |
| 10. Student Roster Configurability Test | 12 | Renamed / Extended — Student Identity and Rostering Test (+ match rates, unmatched-record handling) |
| 11. Batch Transmission Test | 13 | Extended — Batch Transmission and Structural Validation Test (adds structural/hierarchy and submission-sequencing sub-sections) |
| 12. Synchronization Recovery Test | 14 | Combined, with Step 13 below, into Safe Reprocessing Simulation Test |
| 13. Provider Data Update Test | 14 | Combined, with Step 12 above, into Safe Reprocessing Simulation Test |
| 14. Error Handling Verification Test | 15 | Extended (+ backoff strategy, upgraded logging, parallelization-safety scenario) |
| 15. API Integration Test | — | Removed — covered by new requirements |
| — | 16 | **New** — Descriptor Governance and Namespace Validation Test |
