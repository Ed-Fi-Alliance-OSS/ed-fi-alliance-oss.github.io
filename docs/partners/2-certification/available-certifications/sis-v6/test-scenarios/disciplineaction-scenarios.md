---
hide_table_of_contents: true
---

# v6 Student Discipline > DisciplineAction Scenarios

This interchange defines discipline incidents and discipline actions.

DisciplineAction: This event entity represents actions taken by an education
organization after a disruptive event that is recorded as a
discipline incident..

## Prerequisites

* Student
* Staff
* Enrollment
* Discipline Incident

## Scenarios

1. Create a Discipline Action for an elementary school student's discipline
   incident.
2. Create a Discipline Action for a high school student's discipline incident.
3. Modify the elementary student's Action from "Out of School Suspension" to "In
   School Suspension".
4. Modify the high school student's Action from "In School Suspension" to
   "Community Service".
5. Delete the Discipline Action for the elementary school student.

| Resource                                              | Property Name                                         | Is Collection | Data Type                                             | Required | Scenario 1: POST                  | Scenario 2: POST                  | Scenario 3: PUT                   | Scenario 4: PUT                   |
| ----------------------------------------------------- | ----------------------------------------------------- | ------------- | ----------------------------------------------------- | -------- | --------------------------------- | --------------------------------- | --------------------------------- | --------------------------------- |
| DisciplineActions                                     | disciplineActionIdentifier                            | FALSE         | string                                                | REQUIRED | 11                                | 22                                | 11                                | 22                                |
| DisciplineActions                                     | disciplines                                           | TRUE          | disciplineActionDiscipline[]                          | REQUIRED |                                   |                                   |                                   |                                   |
| disciplineActionDisciplines                           | disciplineDescriptor                                  | FALSE         | disciplineDescriptor                                  | REQUIRED | Out of School Suspension          | In School Suspension              | **In School Suspension**          | **Community Service**             |
| DisciplineActions                                     | disciplineDate                                        | FALSE         | date                                                  | REQUIRED | 9/30/<br/>[Current School Year]   | 9/30/<br/>[Current School Year]   | 9/30/<br/>[Current School Year]   | 9/30/<br/>[Current School Year]   |
| DisciplineActions                                     | studentReference                                      | FALSE         | studentReference                                      | REQUIRED |                                   |                                   |                                   |                                   |
| studentReference                                      | studentUniqueId                                       | FALSE         | string                                                | REQUIRED | 111111                            | 222222                            | 111111                            | 222222                            |
| DisciplineActions                                     | actualDisciplineActionLength                          | FALSE         | number                                                | REQUIRED | 2                                 | 5                                 | 2                                 | 5                                 |
| DisciplineActions                                     | studentDisciplineIncidentBehaviorAssociations         | TRUE          | studentDisciplineIncidentBehaviorAssociation[]        | REQUIRED |                                   |                                   |                                   |                                   |
| studentDisciplineIncidentBehaviorAssociations         | studentDisciplineIncidentBehaviorAssociationReference | FALSE         | studentDisciplineIncidentBehaviorAssociationReference | REQUIRED |                                   |                                   |                                   |                                   |
| studentDisciplineIncidentBehaviorAssociationReference | behaviorDescriptor                                    | FALSE         | behaviorDescriptor                                    | REQUIRED | School Code of Conduct            | State Offense                     | School Code of Conduct            | State Offense                     |
| studentDisciplineIncidentBehaviorAssociationReference | incidentIdentifier                                    | FALSE         | string                                                | REQUIRED | ["1" if possible \| system value] | ["2" if possible \| system value] | ["1" if possible \| system value] | ["2" if possible \| system value] |
| studentDisciplineIncidentBehaviorAssociationReference | schoolId                                              | FALSE         | integer                                               | REQUIRED | 255901107                         | 255901001                         | 255901107                         | 255901001                         |
| studentDisciplineIncidentBehaviorAssociationReference | studentUniqueId                                       | FALSE         | string                                                | REQUIRED | 111111                            | 222222                            | 111111                            | 222222                            |
| DisciplineActions                                     | responsibilitySchoolReference                         | FALSE         | responsibilitySchoolReference                         | REQUIRED |                                   |                                   |                                   |                                   |
| responsibilitySchoolReference                         | schoolId                                              | FALSE         | integer                                               | REQUIRED | 255901107                         | 255901001                         | 255901107                         | 255901001                         |
| DisciplineActions                                     | iepPlacementMeetingIndicator                          | FALSE         | boolean                                               | REQUIRED | TRUE                              |                                   | TRUE                              |                                   |
