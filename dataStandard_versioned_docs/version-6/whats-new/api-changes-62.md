---
draft: true
---

# API Changes from 6.1 to 6.2

## New Endpoints

### Graduation and Enrollment Domain Additions

#### studentGraduationPlan

- `GET /ed-fi/studentGraduationPlans`
    Retrieves specific student graduation plans using property values.
- `POST /ed-fi/studentGraduationPlans`
    Creates or updates student graduation plans based on natural key values.
- `GET /ed-fi/studentGraduationPlans/{id}`
    Retrieves a specific student graduation plan by ID.
- `PUT /ed-fi/studentGraduationPlans/{id}`
    Updates a specific student graduation plan by ID.
- `DELETE /ed-fi/studentGraduationPlans/{id}`
    Deletes a specific student graduation plan by ID.

### Special Education Data Model Domain Additions

#### studentIEPResponsibleContactAssociation

This endpoint is [Early Access](/reference/data-exchange/versioning-and-releases/#early-access-material).

- `GET /ed-fi/studentIEPResponsibleContactAssociations`
    Retrieves specific student IEP responsible contact associations using property values.
- `POST /ed-fi/studentIEPResponsibleContactAssociations`
    Creates or updates student IEP responsible contact associations based on natural key values.
- `GET /ed-fi/studentIEPResponsibleContactAssociations/{id}`
    Retrieves a specific student IEP responsible contact association by ID.
- `PUT /ed-fi/studentIEPResponsibleContactAssociations/{id}`
    Updates a specific student IEP responsible contact association by ID.
- `DELETE /ed-fi/studentIEPResponsibleContactAssociations/{id}`
    Deletes a specific student IEP responsible contact association by ID.

### Graduation and Enrollment Descriptor Additions

#### choiceStatusDescriptor

The status of a plan choice, such as selected, recommended, or completed.

- `GET /ed-fi/choiceStatusDescriptors`
    Retrieves specific choice status descriptors using property values.
- `POST /ed-fi/choiceStatusDescriptors`
    Creates or updates choice status descriptors based on natural key values.
- `GET /ed-fi/choiceStatusDescriptors/{id}`
    Retrieves a specific choice status descriptor by ID.
- `PUT /ed-fi/choiceStatusDescriptors/{id}`
    Updates a specific choice status descriptor by ID.
- `DELETE /ed-fi/choiceStatusDescriptors/{id}`
    Deletes a specific choice status descriptor by ID.

#### meetingTypeDescriptor

The purpose of a meeting held about a student graduation plan.

- `GET /ed-fi/meetingTypeDescriptors`
    Retrieves specific meeting type descriptors using property values.
- `POST /ed-fi/meetingTypeDescriptors`
    Creates or updates meeting type descriptors based on natural key values.
- `GET /ed-fi/meetingTypeDescriptors/{id}`
    Retrieves a specific meeting type descriptor by ID.
- `PUT /ed-fi/meetingTypeDescriptors/{id}`
    Updates a specific meeting type descriptor by ID.
- `DELETE /ed-fi/meetingTypeDescriptors/{id}`
    Deletes a specific meeting type descriptor by ID.

#### participantTypeDescriptor

The role of a person who took part in a graduation plan meeting.

- `GET /ed-fi/participantTypeDescriptors`
    Retrieves specific participant type descriptors using property values.
- `POST /ed-fi/participantTypeDescriptors`
    Creates or updates participant type descriptors based on natural key values.
- `GET /ed-fi/participantTypeDescriptors/{id}`
    Retrieves a specific participant type descriptor by ID.
- `PUT /ed-fi/participantTypeDescriptors/{id}`
    Updates a specific participant type descriptor by ID.
- `DELETE /ed-fi/participantTypeDescriptors/{id}`
    Deletes a specific participant type descriptor by ID.

#### participationMethodDescriptor

How a participant took part in a graduation plan meeting.

- `GET /ed-fi/participationMethodDescriptors`
    Retrieves specific participation method descriptors using property values.
- `POST /ed-fi/participationMethodDescriptors`
    Creates or updates participation method descriptors based on natural key values.
- `GET /ed-fi/participationMethodDescriptors/{id}`
    Retrieves a specific participation method descriptor by ID.
- `PUT /ed-fi/participationMethodDescriptors/{id}`
    Updates a specific participation method descriptor by ID.
- `DELETE /ed-fi/participationMethodDescriptors/{id}`
    Deletes a specific participation method descriptor by ID.

#### planChoiceTypeDescriptor

The kind of selection recorded in a graduation plan, such as a career cluster, major, or post-secondary plan.

- `GET /ed-fi/planChoiceTypeDescriptors`
    Retrieves specific plan choice type descriptors using property values.
- `POST /ed-fi/planChoiceTypeDescriptors`
    Creates or updates plan choice type descriptors based on natural key values.
- `GET /ed-fi/planChoiceTypeDescriptors/{id}`
    Retrieves a specific plan choice type descriptor by ID.
- `PUT /ed-fi/planChoiceTypeDescriptors/{id}`
    Updates a specific plan choice type descriptor by ID.
- `DELETE /ed-fi/planChoiceTypeDescriptors/{id}`
    Deletes a specific plan choice type descriptor by ID.

#### planDesignationDescriptor

Whether a student graduation plan is the student's primary plan or an alternative plan.

- `GET /ed-fi/planDesignationDescriptors`
    Retrieves specific plan designation descriptors using property values.
- `POST /ed-fi/planDesignationDescriptors`
    Creates or updates plan designation descriptors based on natural key values.
- `GET /ed-fi/planDesignationDescriptors/{id}`
    Retrieves a specific plan designation descriptor by ID.
- `PUT /ed-fi/planDesignationDescriptors/{id}`
    Updates a specific plan designation descriptor by ID.
- `DELETE /ed-fi/planDesignationDescriptors/{id}`
    Deletes a specific plan designation descriptor by ID.

#### planGoalTypeDescriptor

The category of a goal in a graduation plan.

- `GET /ed-fi/planGoalTypeDescriptors`
    Retrieves specific plan goal type descriptors using property values.
- `POST /ed-fi/planGoalTypeDescriptors`
    Creates or updates plan goal type descriptors based on natural key values.
- `GET /ed-fi/planGoalTypeDescriptors/{id}`
    Retrieves a specific plan goal type descriptor by ID.
- `PUT /ed-fi/planGoalTypeDescriptors/{id}`
    Updates a specific plan goal type descriptor by ID.
- `DELETE /ed-fi/planGoalTypeDescriptors/{id}`
    Deletes a specific plan goal type descriptor by ID.

### Contact Responsibility Descriptor Addition

This descriptor is used in the following domains:

- AlternativeAndSupplementalServices Domain
- SpecialEducation Domain
- SpecialEducationDataModel Domain
- StudentIdentificationAndDemographics Domain

#### contactResponsibilityDescriptor

Defines the type of responsibility a contact has for a specific student.

- `GET /ed-fi/contactResponsibilityDescriptors`
    Retrieves specific contact responsibility descriptors using property values.
- `POST /ed-fi/contactResponsibilityDescriptors`
    Creates or updates contact responsibility descriptors based on natural key values.
- `GET /ed-fi/contactResponsibilityDescriptors/{id}`
    Retrieves a specific contact responsibility descriptor by ID.
- `PUT /ed-fi/contactResponsibilityDescriptors/{id}`
    Updates a specific contact responsibility descriptor by ID.
- `DELETE /ed-fi/contactResponsibilityDescriptors/{id}`
    Deletes a specific contact responsibility descriptor by ID.

## Modified Endpoints

### studentContactAssociations Endpoints and Associated Domains

- StudentIdentificationAndDemographics Domain

#### Changes to studentContactAssociations

- `GET /ed-fi/studentContactAssociations`

  - **Response**
    - **Added** property: contactResponsibilities[].contactResponsibilityDescriptor (string)

- `POST /ed-fi/studentContactAssociations`

  - **Request**
    - **Added** property: contactResponsibilities[].contactResponsibilityDescriptor (string)

- `GET /ed-fi/studentContactAssociations/{id}`

  - **Response**
    - **Added** property: contactResponsibilities[].contactResponsibilityDescriptor (string)

- `PUT /ed-fi/studentContactAssociations/{id}`

  - **Request**
    - **Added** property: contactResponsibilities[].contactResponsibilityDescriptor (string)

### studentSpecialEducationProgramAssociations Endpoints and Associated Domains

- AlternativeAndSupplementalServices Domain
- SpecialEducation Domain

#### Changes to studentSpecialEducationProgramAssociations

- `GET /ed-fi/studentSpecialEducationProgramAssociations`

  - **Response**
    - **Added** property: responsibleContacts[].contactReference (object)
    - **Added** property: responsibleContacts[].contactResponsibilityDescriptor (string)
    - **Added** property: responsibleContacts[].contactResponsibilityBeginDate (date)
    - **Added** property: responsibleContacts[].contactResponsibilityEndDate (date)

- `POST /ed-fi/studentSpecialEducationProgramAssociations`

  - **Request**
    - **Added** property: responsibleContacts[].contactReference (object)
    - **Added** property: responsibleContacts[].contactResponsibilityDescriptor (string)
    - **Added** property: responsibleContacts[].contactResponsibilityBeginDate (date)
    - **Added** property: responsibleContacts[].contactResponsibilityEndDate (date)

- `GET /ed-fi/studentSpecialEducationProgramAssociations/{id}`

  - **Response**
    - **Added** property: responsibleContacts[].contactReference (object)
    - **Added** property: responsibleContacts[].contactResponsibilityDescriptor (string)
    - **Added** property: responsibleContacts[].contactResponsibilityBeginDate (date)
    - **Added** property: responsibleContacts[].contactResponsibilityEndDate (date)

- `PUT /ed-fi/studentSpecialEducationProgramAssociations/{id}`

  - **Request**
    - **Added** property: responsibleContacts[].contactReference (object)
    - **Added** property: responsibleContacts[].contactResponsibilityDescriptor (string)
    - **Added** property: responsibleContacts[].contactResponsibilityBeginDate (date)
    - **Added** property: responsibleContacts[].contactResponsibilityEndDate (date)

### surveyQuestionResponses Endpoints and Associated Domains

- Survey Domain

#### Changes to surveyQuestionResponses

- `GET /ed-fi/surveyQuestionResponses`

  - **Response**
    - **Added** property: values[].decimalResponse (number)
    - **Changed** property: values[].numericResponse (integer) - The maximum value of 100 was removed.
    - **Changed** property: surveyQuestionMatrixElementResponses[].numericResponse (integer) - The maximum value of 100 was removed.

- `POST /ed-fi/surveyQuestionResponses`

  - **Request**
    - **Added** property: values[].decimalResponse (number)
    - **Changed** property: values[].numericResponse (integer) - The maximum value of 100 was removed.
    - **Changed** property: surveyQuestionMatrixElementResponses[].numericResponse (integer) - The maximum value of 100 was removed.

- `GET /ed-fi/surveyQuestionResponses/{id}`

  - **Response**
    - **Added** property: values[].decimalResponse (number)
    - **Changed** property: values[].numericResponse (integer) - The maximum value of 100 was removed.
    - **Changed** property: surveyQuestionMatrixElementResponses[].numericResponse (integer) - The maximum value of 100 was removed.

- `PUT /ed-fi/surveyQuestionResponses/{id}`

  - **Request**
    - **Added** property: values[].decimalResponse (number)
    - **Changed** property: values[].numericResponse (integer) - The maximum value of 100 was removed.
    - **Changed** property: surveyQuestionMatrixElementResponses[].numericResponse (integer) - The maximum value of 100 was removed.

### communityOrganizations Endpoints and Associated Domains

- EducationOrganization Domain

#### Changes to communityOrganizations

- `GET /ed-fi/communityOrganizations`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `POST /ed-fi/communityOrganizations`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

- `GET /ed-fi/communityOrganizations/{id}`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `PUT /ed-fi/communityOrganizations/{id}`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

### communityProviders Endpoints and Associated Domains

- EducationOrganization Domain

#### Changes to communityProviders

- `GET /ed-fi/communityProviders`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `POST /ed-fi/communityProviders`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

- `GET /ed-fi/communityProviders/{id}`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `PUT /ed-fi/communityProviders/{id}`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

### educationOrganizationNetworks Endpoints and Associated Domains

- EducationOrganization Domain

#### Changes to educationOrganizationNetworks

- `GET /ed-fi/educationOrganizationNetworks`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `POST /ed-fi/educationOrganizationNetworks`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

- `GET /ed-fi/educationOrganizationNetworks/{id}`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `PUT /ed-fi/educationOrganizationNetworks/{id}`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

### educationServiceCenters Endpoints and Associated Domains

- EducationOrganization Domain
- Staff Domain

#### Changes to educationServiceCenters

- `GET /ed-fi/educationServiceCenters`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `POST /ed-fi/educationServiceCenters`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

- `GET /ed-fi/educationServiceCenters/{id}`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `PUT /ed-fi/educationServiceCenters/{id}`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

### localEducationAgencies Endpoints and Associated Domains

- EducationOrganization Domain
- Enrollment Domain
- Staff Domain

#### Changes to localEducationAgencies

- `GET /ed-fi/localEducationAgencies`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `POST /ed-fi/localEducationAgencies`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

- `GET /ed-fi/localEducationAgencies/{id}`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `PUT /ed-fi/localEducationAgencies/{id}`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

### organizationDepartments Endpoints and Associated Domains

- EducationOrganization Domain

#### Changes to organizationDepartments

- `GET /ed-fi/organizationDepartments`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `POST /ed-fi/organizationDepartments`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

- `GET /ed-fi/organizationDepartments/{id}`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `PUT /ed-fi/organizationDepartments/{id}`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

### postSecondaryInstitutions Endpoints and Associated Domains

- EducationOrganization Domain
- Graduation Domain

#### Changes to postSecondaryInstitutions

- `GET /ed-fi/postSecondaryInstitutions`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `POST /ed-fi/postSecondaryInstitutions`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

- `GET /ed-fi/postSecondaryInstitutions/{id}`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `PUT /ed-fi/postSecondaryInstitutions/{id}`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

### schools Endpoints and Associated Domains

- AlternativeAndSupplementalServices Domain
- BellSchedule Domain
- Discipline Domain
- EducationOrganization Domain
- Enrollment Domain
- Graduation Domain
- SchoolCalendar Domain
- SpecialEducation Domain
- Staff Domain
- StudentAcademicRecord Domain
- StudentAttendance Domain
- TeachingAndLearning Domain
- CourseCatalog Domain
- SectionsAndPrograms Domain

#### Changes to schools

- `GET /ed-fi/schools`

  - **Response**
    - **Changed** property: educationOrganizationCategories (array) - Changed from required to optional.

- `POST /ed-fi/schools`

  - **Request**
    - **Changed** property: educationOrganizationCategories (array) - Changed from required to optional.

- `GET /ed-fi/schools/{id}`

  - **Response**
    - **Changed** property: educationOrganizationCategories (array) - Changed from required to optional.

- `PUT /ed-fi/schools/{id}`

  - **Request**
    - **Changed** property: educationOrganizationCategories (array) - Changed from required to optional.

### stateEducationAgencies Endpoints and Associated Domains

- EducationOrganization Domain
- Staff Domain

#### Changes to stateEducationAgencies

- `GET /ed-fi/stateEducationAgencies`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `POST /ed-fi/stateEducationAgencies`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.

- `GET /ed-fi/stateEducationAgencies/{id}`

  - **Response**
    - **Changed** property: categories (array) - Changed from required to optional.

- `PUT /ed-fi/stateEducationAgencies/{id}`

  - **Request**
    - **Changed** property: categories (array) - Changed from required to optional.
