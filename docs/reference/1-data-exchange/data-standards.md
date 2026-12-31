---
sidebar_position: 0
---

# About the Ed-Fi Data Standard

## What is the Ed-Fi Data Standard?

The Ed-Fi Data Standard is the widely adopted, CEDS-aligned, open-source data
standard developed by the educational community for the betterment of the
community. The Ed-Fi Data Standard serves as the foundation for enabling
interoperability among secure data systems and contains a [Unifying Data
Model](./udm/readme.md) designed to capture the meaning and inherent structure
in the most important information in the K–12 education enterprise.

### What it is and is not

* **It is a specification.** It describes the meaning and structure of
  education data. It is not software: the [Ed-Fi ODS/API](../2-ods-api-platform/readme.mdx) and
  [Ed-Fi API v8](/reference/ed-fi-api/8) are Ed-Fi Alliance products that
  implement it, and any party can build a compatible API by following the [Ed-Fi
  API Guidelines](./api-guidelines/readme.md).
* **It is not a database or a reporting tool.** It defines what is exchanged,
  not how a system stores or reports on that data.
* **It does not cover everything a school records.** See [What does the Ed-Fi
  Data Standard cover?](#what-does-the-ed-fi-data-standard-cover) for what is
  in scope and what is deliberately left out.
* **It is versioned.** Each major version supports specific school years. See
  [Versions](#active-versions).

### Who uses it

* **Technology providers**, such as student information system and assessment
  vendors, build API clients that send data to or read data from an agency's
  API. See the [Technology Providers
  Playbook](/getting-started/provider-playbook).
* **State education agencies** use it to collect data from districts and
  vendors. See the [SEA Playbook](/getting-started/sea-playbook).
* **Education service agencies and districts** use it to bring data from many
  products together. See the [ESA Playbook](/getting-started/esa-playbook).

For example, when a student enrolls, the district's student information system
sends a `StudentSchoolAssociation` record to the agency's API. Later, an
assessment vendor sends that student's results to the same API. Because both
follow the Data Standard, the agency can connect the records without a custom
mapping for each vendor.

### How it relates to the Unifying Data Model and APIs

* The [Ed-Fi Unifying Data Model (UDM)](./udm/readme.md) is the logical model
  behind the Data Standard. It is non-normative, except for its Best Practices
  pages, and keeps the Data Standard's specifications consistent with each
  other. See [What is the purpose of the
  Ed-Fi Unifying Data
  Model?](#what-is-the-purpose-of-the-ed-fi-unifying-data-model)
* The Ed-Fi Alliance's normative standards include the API endpoint
  descriptions and JSON messages in the [Ed-Fi API
  Specifications](./readme.md#ed-fi-api-specifications). See [What standards do
  the Ed-Fi Alliance publish?](#what-standards-do-the-ed-fi-alliance-publish) The
  Ed-Fi ODS/API and Ed-Fi API v8 implement those specifications.
* For a side-by-side comparison of the Data Standard, the UDM, the API
  Specifications, the API Guidelines, and an Ed-Fi API, see [Ed-Fi Data
  Standard vs. UDM vs. API Specifications vs. Ed-Fi
  API](./data-standard-vs-udm-vs-api.md).

## Versions {#active-versions}

For the date support ends for each version, see [End-of-Support
Dates](/reference/roadmap/supported-versions#end-of-support-dates).

### Supported Versions

#### Version 6.x

Version 6.0 was released in 2025. For the school years this version supports,
see [Ed-Fi Technology Suite Supported
Versions](/reference/roadmap/supported-versions).

➡️ [Documentation for 6.x](/reference/data-exchange/data-standard/)

#### Version 5.x

Version 5.0 was released in 2023 and again modified in 2024 with minor releases
5.1 and 5.2. For the school years this version supports, see [Ed-Fi Technology
Suite Supported Versions](/reference/roadmap/supported-versions).

➡️ [Documentation for 5.2](/reference/data-exchange/data-standard/5/)

### Versions No Longer Supported

#### Version 4.0

Version 4.0 was released in 2022, following a prior convention of breaking
changes in consecutive years followed by a year with no breaking changes. There
is no plan for a 4.1 or other minor release. Support for version 4.0 ended
June 30, 2026, at the end of the 2025-2026 school year; see [Ed-Fi Technology
Suite Supported Versions](/reference/roadmap/supported-versions).

➡️ [Documentation for 4.0](/reference/data-exchange/data-standard/4/)

#### Version 3.x

Version 3.0 was released in 2018 and received several updates until 2022,
through version 3.3.1. Support for all 3.x releases ended June 30, 2025, at the
end of the 2024-2025 school year; see [Ed-Fi Technology Suite Supported
Versions](/reference/roadmap/supported-versions).

➡️ [Documentation for 3.3](/reference/data-exchange/data-standard/3/)

## Data Standard Principles

Those new to the Ed-Fi Community, particularly those with expertise in other data domains, often have questions about the data covered by the Ed-Fi Data Standard — why some pieces of information are included while others are not, why we bother with an extension model in a "standard," and other good questions. Brief answers to the big questions follow.

### Our Core Principles

There are a number of standards in the K–12 education space or that intersect with that space, and understanding how organizations develop those standards is important. The core principles that inform how we work are:

* **The standards center on exchange of data related to student academic outcomes.** This is not to say that the standards won't evolve to cover related areas, like teacher credentialing, student food service eligibility, bus routes, or a myriad of other things that make up the school life of a student. All of those things are important and contribute to student performance. But, the polestar for the Ed-Fi Data Standard is to surface and make useful the data that is most directly relevant in decision making related to teaching and learning.
* **The standards rely on proven field work.** The standards focus on what has already been shown to work in field projects, not on what might theoretically work. This is one reason why the Alliance and community focus their efforts on producing robust software components that implement and use the standards. Of course, it is not always possible or efficient to implement first given the competing demand for timeliness and community agreement. In such cases, tiebreakers between designs are made based on the weight of available field evidence.
* **The standards work hard to balance standardization with customization.** The real world demands flexibility that challenges the power of standardization, but that also drives adoption. Handled correctly as a community, customization is an opportunity for further exploration and evolution of standards. The Ed-Fi Data Standard recognizes both sides of this equation, and this is seen most specifically in the extension system for the Ed-Fi Data Standard.

### What does the Ed-Fi Data Standard cover?

The Ed-Fi Data Standard focuses on K–12 information related to students and their academic performance. The standard covers:

* Directly related information, such as student names, assessment scores, report card data, and transcript data.
* Indirect-but-relevant information, such as enrollments, student class schedules, graduation plans, links to teachers, and links to programs.
* Common leading indicator and common research information, such as attendance and discipline records.
* Common disaggregation variables, such as demographic data.
* Useful roster information such as contact information, student IDs, and parent/guardian information.
* Basic information from students' Pre-K and post-secondary experiences.

The standard is student-centric, meaning that detailed data is described at the individual student level. Many Ed-Fi Technology Suite aggregate or otherwise process information to give a look at school, district, and state-level trends – but central to our philosophy is that any aggregation should be calculated based on student-level information, since each student's story is unique.

Data Standard 6 organizes this information into domains, including:

* Enrollment, education organizations, school calendars, and bell schedules
* Student identification and demographics
* Student attendance (daily and class period)
* Assessment, student academic records (grades, report cards, transcripts), and graduation
* Teaching and learning (courses, sections, and student class schedules)
* Programs, through the Alternative and Supplemental Services domain, including
  special education, Title I, migrant, and school food service program participation
* Discipline, interventions, and student cohorts
* Student health, which currently holds immunization records
* Staff, credentials and certifications, educator preparation, recruiting and staffing, and performance evaluation
* Finance and surveys

Data Standard 6.1 also includes the Special Education Data Model domain as
early access material. See [Ed-Fi
Domains](/reference/data-exchange/udm/getting-started/ed-fi-domains) for a
description of each domain and the [Model
Reference](/reference/data-exchange/data-standard/model-reference) for the
complete list and entity details.

Some things are deliberately outside the standard:

* **Calculated or aggregate values**, such as attendance rates or average daily
  attendance. Attendance is recorded as individual events, and aggregates are
  expected to be calculated from that student-level data.
* **Health records beyond immunizations.** The Student Health domain may grow
  in the future, but immunizations are its current scope.
* **Data unique to one state or district.** Agencies capture this through
  [extensions](#why-is-the-ed-fi-data-standard-extensible-doesnt-that-work-against-interoperability)
  rather than the core standard.

### What standards do the Ed-Fi Alliance publish?

The Alliance publishes a number of normative and non-normative standards.

Normative standards include API endpoint descriptions and JSON messages. The [API Technical Design and Implementation Guidelines](./api-guidelines/readme.md) are also normative: an implementation that doesn't follow them doesn't conform to the standard. The [Ed-Fi Unifying Data Model](./udm/readme.md) is a logical model and is non-normative, except for its Best Practices pages, which are normative guidance on how to conform to the standard.

### What is the purpose of the Ed-Fi Unifying Data Model?

The Ed-Fi Unifying Data Model (UDM) serves a special function in the Ed-Fi Technology Suite. The Ed-Fi UDM is an abstract model that specifies the organization, structure, and types for all concrete Ed-Fi Data Standard and Ed-Fi Technology Suite – meaning that elements like Student First Name will contain similar and analogous definitions in all Ed-Fi Technology Suite, including API endpoints, XSD definitions, ODS SQL tables, and so forth.

The UDM exists primarily to reconcile all Ed-Fi Data Standard specifications to ensure they work together consistently. It takes more effort as a community to maintain and ensure this harmonization via the UDM, but the experience of many data standards efforts shows that it is common to produce specifications with conflicting underlying data models, which results in complexity and incompatibility in actual data systems in the field.

### Why is the Ed-Fi Data Standard extensible? Doesn't that work against interoperability?

Extensibility exists in a natural state of tension with standardization – and the Ed-Fi Data Standard is no exception. However, all our field work has shown that extensions are a necessary complexity in the K–12 education space. Schools, districts, and state education agencies are often required by law to track or report certain data unique to their environment, but that otherwise directly relates to the information covered by the Ed-Fi Data Standard.

Rather than deny implementers the means to extend the standard, the Alliance issues non-normative Extension Framework Guidelines for each technology component. These guidelines are updated with each version, with the goal of increasing flexibility while getting as close as possible to perfect interoperability.

## Data Standard Governance

The Ed-Fi Data Standard is not static, nor is the Ed-Fi Unifying Data Model intended to fulfill every possible use case. For this reason, the Alliance has a governance process that allows for gradual change.

The process also supports the creation and publication of standards for leading-edge work, and the publication of standards that support technology aligned to the Alliance's mission – even if that technology is not baked into the Ed-Fi core technology offerings.

### What are the classes of Ed-Fi Data Standard?

As noted, the Alliance may publish standards that aren't necessarily part of the Ed-Fi Technology Suite core offerings. This section outlines the distinctions.

#### Standard

The Core Standard contains data elements that are part of our student-centric, academically focused K–12 data model. These standards are directly developed by (or under the auspices of) the Ed-Fi Alliance.

Data elements in Core Standard are found in the Ed-Fi Unifying Data Model and the Ed-Fi Data Handbook, and generally adhere to Ed-Fi Design and Implementation Guidelines.

#### Request for Comment

Request for Comment (RFC) versions contain data elements and models proposed for use by the community, but not yet part of core standards. It is expected that elements and exchanges defined in RFCs will be implemented in field usage in order to find issues and refine the model further. However, those using RFC versions should be cautious to stay on the latest versions, in order to avoid fragmenting the ecosystem, as early iterations naturally occur more frequently.

#### Data Standard Certification

The Ed-Fi Alliance has a certification program that covers many use cases based on its Core Standards.

Certifications allow product developers to demonstrate a product's fidelity to the Ed-Fi Data Standard, and for purchasers or users to be confident that a product conforms to that same standard's specifications. The program's goal is to ensure that systems can inter-operate and exchange data using the Ed-Fi Data Standard and the Ed-Fi Technology Suite.

The Ed-Fi Certification program was developed from the experience of education agencies in certifying Ed-Fi-compliant data exchanges for their enterprise systems. The Ed-Fi Alliance has built on that foundation to provide a certification that can be used across different agencies and organizations, alleviating the need for vendors to undergo multiple, overlapping local quality assurance efforts.

Information about the Ed-Fi Certification Program [can be found here](/partners/certification).

## Data Standard Development

The Ed-Fi Alliance doesn't develop standards in a vacuum. It relies on field work and community expertise to produce solid, workable solutions. The Alliance's role in data standard development is a coordinating one: it sets schedules, assigns (and often funds) development work on the standard, arranges for field testing, shepherds draft standards through an RFC process, and publishes the final, authoritative artifacts.
