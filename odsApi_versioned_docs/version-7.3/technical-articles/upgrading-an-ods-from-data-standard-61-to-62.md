# Upgrading an Existing ODS from Data Standard 6.1 to 6.2

Ed-Fi ODS / API v7.3.3 ships Data Standard v6.2 in place of v6.1, together
with v5.2 and v4.0. A host that runs v7.3.2 with Data Standard v6.1 and wants to
move to v7.3.3 must therefore upgrade its ODS databases to v6.2. This article
describes what changes in the ODS, the two ways to get there, and what to check
afterwards.

:::warning Preliminary guidance

This article is based on the Data Standard v6.2 content integrated in Ed-Fi ODS
/ API v7.3.3 as of its release candidate. Verify the list of changes against the
final v6.2.0 artifacts shipped with the release. Upgrade scripts for this path
are being prepared for the ODS-API-Upgrade-Scripts repository; until they are
published, the in-place path below relies on a schema comparison tool.

:::

## Scope

* **ODS databases** (`EdFi_Ods_*`): the schema changes described below must be
  applied to every ODS instance the API serves.
* **Admin and Security databases** (`EdFi_Admin`, `EdFi_Security`): these are
  not tied to a Data Standard version. Deploy them with the v7.3.3
  `EdFi.Suite3.RestApi.Databases` package, which applies the v7.3.3 scripts to an
  existing database (including the new `ApiClients.InheritsApplicationEducationOrganizations`
  column) and the security metadata for the new v6.2 resources.
* **API clients**: Data Standard v6.2 is a non-breaking release. Existing
  integrations keep working; the new fields and resources are optional. Refer to
  [What's New in Data Standard v6](/reference/data-exchange/data-standard/whats-new/)
  for the data model changes.

## What Changes in the ODS

| Area | Change |
| --- | --- |
| `util.GetEdFiStandardVersion()` | Returns `6.2.0`. Script `1540-UpdateEdFiStandardVersionTo62.sql` under `Standard/6.2.0/Artifacts/<engine>/Structure/Ods`. |
| EducationOrganization | `educationOrganizationCategories` is optional. No table change; the API no longer requires at least one category. |
| StudentSpecialEducationProgramAssociation | New optional `responsibleContacts` collection, with the new `ContactResponsibility` descriptor. New child table. |
| StudentContactAssociation | New optional `contactResponsibilities` collection (same descriptor). New child table. |
| StudentIEPResponsibleContactAssociation | New resource (new table). Its resource claim sits under the `specialEducation` claim. |
| SurveyQuestionResponse | `numericResponse` is no longer limited to 0 to 100. New optional `decimalResponse` column (decimal 11,4). |
| Individualized Graduation Plan | New `StudentGraduationPlan` resource with its child tables (meetings, participants, plan choices, plan goals) and seven new descriptors: PlanDesignation, MeetingType, ParticipantType, ParticipationMethod, PlanChoiceType, ChoiceStatus and PlanGoalType. |
| Change Queries | Tracked change tables and triggers for the new tables (`changes` schema on SQL Server, `tracked_changes_edfi` on PostgreSQL). |
| Security metadata (`EdFi_Security`) | Resource claims and claim set grants for the new resources and descriptors. Scripts `3010-Datastandard6.2-StudentIEPResponsibleContactAssociation-Security-metadata` and `3020-Datastandard6.2-IndividualizedGraduationPlan-Security-metadata` under `Standard/6.2.0/Artifacts/<engine>/Data/Security`. |

## Upgrade Paths

### Path A: Deploy a New ODS and Reload the Data

This is the simplest path when the data can be reloaded from the source
systems, for example at the start of a school year:

1. Deploy a new v6.2 ODS with the v7.3.3 `EdFi.Suite3.RestApi.Databases`
   package (minimal template), following the [Binary
   Installation](../getting-started/binary-installation/readme.md) steps.
2. Register the new ODS instance in `EdFi_Admin`, or point the existing
   instance to the new database (see [How To: Configure ODS
   Instances](../how-to-guides/how-to-configure-ods-instances.md)). Keep the
   same encryption key, so that the existing connection strings and API client
   secrets stay readable.
3. If a new `EdFi_Security` database is deployed as well, create the custom
   claim sets again (their API clients receive 403 on every request until
   then) and apply again any change made to the shipped claim sets.
4. Reload the data through the API from the source systems, or with the [Bulk
   Load Client Utility](../platform-dev-guide/utilities/bulk-load-client-utility.md).

A new ODS has no serialized copies made under v6.1, so the note on Serialized
Data below does not apply.

### Path B: Upgrade the Schema In Place

Use this path when the ODS must keep its data, for example in the middle of a
school year. The [Database Deploy
Tool](../platform-dev-guide/utilities/database-deploy-tool.md) does not upgrade
an existing ODS from one version to another, so the schema changes are
generated with a schema comparison tool such as SQL Server Data Tools Schema
Compare or RedGate SQL Compare.

1. **Back up** every ODS instance, `EdFi_Admin` and `EdFi_Security`.
2. **Stop the API** (all instances) so no writes happen during the upgrade.
3. **Create a reference ODS.** Deploy an empty v6.2 ODS with the v7.3.3
   `EdFi.Suite3.RestApi.Databases` package, with the same extensions and
   features (Change Queries, Record Ownership) as the production ODS. This is
   the source for the schema comparison.
4. **Generate and review the upgrade script** by comparing the reference ODS
   (source) with the existing v6.1 ODS (target). Keep only additive changes:
   new tables, columns, constraints, indexes, the tracked change tables and
   triggers of the new tables, and the updated authorization views. Do not
   drop or rebuild existing tables; the data must stay in place.
5. **Apply the script** to each ODS instance, then run
   `1540-UpdateEdFiStandardVersionTo62.sql` so that
   `util.GetEdFiStandardVersion()` returns `6.2.0`.
6. **Load the new descriptor values** (ContactResponsibility and the seven
   Individualized Graduation Plan descriptors) through the API or the Bulk Load
   Client, using the descriptor XML of Ed-Fi Data Standard v6.2.
7. **Deploy Admin and Security** with the v7.3.3 package against the existing
   `EdFi_Admin` and `EdFi_Security` databases, only after steps 4 and 5 are
   complete on every ODS instance (see _Security Database_ below). Afterwards, verify that
   `EdFi_Security.dbo.ResourceClaims` contains `studentIEPResponsibleContactAssociation`,
   `studentGraduationPlan` and the seven new descriptor claims; if any is
   missing, run the `3010` and `3020` security metadata scripts listed above.
8. **Redeploy extensions** regenerated for Data Standard v6.2 (artifacts under
   `Standard/6.2.0`), as described in [How To: Deploy an Extension
   Plugin](../how-to-guides/how-to-deploy-an-extension-plugin.md).
9. **Install the v7.3.3 API** and start it.

#### Security Database

:::warning

On a `EdFi_Security` database created under Data Standard v6.1, the v7.3.3
deployment runs the security metadata scripts again. Changes that restrict the
shipped claim sets, such as a removed permission or a changed authorization
strategy, go back to the shipped values with no warning. Custom claim sets and
permissions added to the shipped claim sets are kept. Record those changes
before step 7 and apply them again afterwards.

The v7.3.3 deployment stops with _Upgrades are not supported at this time for
database type ODS_ when it reaches an ODS that is still on v6.1. The ODS data
does not change, but `EdFi_Admin` and `EdFi_Security` are upgraded before it
stops.

:::

#### Serialized Data

With the [Serialized Data](../platform-dev-guide/features/serialized-data.md)
feature on (the default), each record keeps a serialized copy in the
`AggregateData` column. Copies written under v6.1 do not contain the collections
that v6.2 adds to `studentContactAssociations` and
`studentSpecialEducationProgramAssociations`. Ed-Fi ODS / API v7.3.3 handles
those copies: records of the two resources that existed before the upgrade can
be changed and deleted without clearing `AggregateData`. Earlier builds return
500 on POST, PUT and DELETE for those records.

## Verification

* The API root endpoint lists `"Ed-Fi"` with version `6.2.0` under `dataModels`.
* `SELECT util.GetEdFiStandardVersion()` returns `6.2.0` on every ODS instance.
* GET, PUT and DELETE work on `studentContactAssociations` and
  `studentSpecialEducationProgramAssociations` records that existed before the
  upgrade.
* A client with the Ed-Fi Sandbox claim set can create and read a
  `studentIEPResponsibleContactAssociations` and a `studentGraduationPlans`
  record.
* With Change Queries enabled, deletes of the new resources appear in their
  `/deletes` endpoints.

## Related

* [What's New In This Release](../whats-new/whats-new-in-this-release.md)
* [How To: Extend the Ed-Fi ODS / API - Alternative Education Program Example](../how-to-guides/how-to-extend-the-ed-fi-ods-api-alternative-education-program-example.md)
  (extension artifacts under `Standard/6.2.0`)
