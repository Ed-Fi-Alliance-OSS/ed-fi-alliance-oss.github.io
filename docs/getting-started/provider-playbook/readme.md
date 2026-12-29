---
sidebar_position: 2
---

# Technology Providers - Implementation Playbook

![Tech provider playbook cover image](/img/tech-playbook.jpg)

## What This Playbook Is For

This playbook is for technology providers in the K–12 ecosystem. It explains
how to build an integration that exchanges data with education agencies using
the Ed-Fi Data Standard and an Ed-Fi API, and how to get that integration
certified or badged by the Ed-Fi Alliance.

Where to start depends on your role:

* **Product and business teams:** start with the
  [Technology Provider Ed-Fi Journey](./project-planning/technology-provider-ed-fi-journey.md),
  which describes the four stages of an integration: Engage, Develop,
  Credential, and Productize.
* **Software developers:** start with
  [Getting Started with APIs](./implementation/getting-started-with-apis/readme.md),
  which covers what an Ed-Fi API is, the prerequisites, which platform and
  version to use, and the first tutorial.

For new implementations, the Ed-Fi Alliance recommends Ed-Fi API v8. Most
client applications built for the Ed-Fi ODS/API continue to work with Ed-Fi
API v8, so build your integration to the Ed-Fi API specifications and test it
against the platforms your customers run. See
[Should a new Ed-Fi implementation use ODS/API 7.x or Ed-Fi API
v8?](/reference/roadmap/api-faq#q-should-a-new-ed-fi-implementation-use-odsapi-7x-or-ed-fi-api-v8).

Sections 1 and 2 are for anyone who works at a K–12 technology company
interested in the Ed-Fi Data Standard. Sections 3 to 5 are for software
developers, though business analysts may find them helpful too.

## Getting Started and Getting Help

If you're new to the Ed-Fi Data Standard and Ed-Fi technology, first read the
[Ed-Fi Technology Suite Overview](/reference/technology-suite) and
[Unifying Data Model – Getting Started](/reference/data-exchange/udm/getting-started)
before going further in this playbook.

For questions, join the [Ed-Fi Community Slack](https://ed-fi-alliance.slack.com/),
where you can ask other members of the Ed-Fi Community or ask Fiona, an AI
assistant built on the Ed-Fi documentation. You can also visit the
[Ed-Fi Community Hub](https://community.ed-fi.org/).

## Playbook Content

Section 1: [Technology Providers - Project Planning](./project-planning/readme.md)

* [Overview of Ed-Fi Standards and Technology](./project-planning/overview-of-ed-fi-standards-and-technology.md)
* [Why Support the Ed-Fi Data Standard?](./project-planning/why-support-the-ed-fi-data-standard.md)
* [Technology Provider Ed-Fi Journey](./project-planning/technology-provider-ed-fi-journey.md)
* [What Does it Mean to Build an Ed-Fi Integration?](./project-planning/what-does-it-mean-to-build-an-ed-fi-integration.md)

Section 2: [Technology Providers - Data Governance](./data-governance/readme.md)

* [Data Governance for Source System Vendors](./data-governance/data-governance-for-source-system-vendors.md)

Section 3: [Technology Providers - Implementation](./implementation/readme.md)

* [Common Integration Challenges](./implementation/common-integration-challenges.md)
* [Getting Started with APIs](./implementation/getting-started-with-apis/readme.md)
* [Ed-Fi API Fundamentals](./implementation/ed-fi-api-fundamentals/readme.md)
* [Technology Partner - Implementation](./implementation/technology-partner-implementation/readme.md)
* [Ed-Fi API Integration Architecture for Data Providers](./implementation/ed-fi-api-integration-architecture-for-data-providers.md)
* [Best Practices - API Integration](./implementation/best-practices-api-integration.md)
* [Best Practices - UI/UX](./implementation/technology-partner-implementation/invest-in-a-strong-ux.md)

Section 4: [Technology Providers - Support](./support/readme.md)

* [SDKs and Development APIs](./support/sdks-and-development-apis.md)
* [Ed-Fi Credentialing](./support/ed-fi-credentialing.md)
* [Ed-Fi Badge Program](./support/ed-fi-badge-program.md)
* [Technology Versions and Roadmaps](./support/technology-versions-and-roadmaps.md)
* [Community and Governance](./support/community-and-governance.md)

Section 5: [Specifics by Provider Type](./specifics-by-provider-type/readme.md)

* [Assessment Providers](./specifics-by-provider-type/assessment-providers/readme.md)
* [Student Information System Providers](./specifics-by-provider-type/student-information-system-providers/readme.md)

## Useful Links

* [Ed-Fi Certification](/partners/certification)
* [Ed-Fi API sandbox](https://api.ed-fi.org/): hosts the Ed-Fi ODS/API 7.3 and
  Ed-Fi API v8.1
* [Ed-Fi API Platforms](/reference/ods-api-platform)
* [Supported Versions](/reference/roadmap/supported-versions)
