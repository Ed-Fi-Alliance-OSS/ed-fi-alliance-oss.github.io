---
sidebar_position: 0
---

# Ed-Fi Data Standard v4

:::warning Out of support

Support for Data Standard v4 ended June 30, 2026, at the end of the 2025-2026
school year. The Ed-Fi Alliance makes no further changes to it. Agencies on
Data Standard v4 should move to Data Standard 5.2 or 6.1. For supported
versions and end-of-support dates, see [Ed-Fi Technology Suite Supported
Versions](/reference/roadmap/supported-versions). For what the Ed-Fi Data
Standard is, independent of version, see [About the Ed-Fi Data
Standard](/reference/data-exchange/data-standards).

:::

## About Data Standard v4

Data Standard v4 is a major version of the Ed-Fi Data Standard, released in
2022, and the predecessor of [Data Standard
v5](/reference/data-exchange/data-standard/5/). Version 4.0 (full version
number v4.0.0) introduced breaking changes from Data Standard v3. ODS/API 7.3.x
still includes Data Standard 4.0.0 so that existing deployments keep working,
but Data Standard v4 itself is out of support.

This page is kept as technical reference for agencies still running Data
Standard v4.

## Data Model

The Ed-Fi Unifying Data Model (UDM) is the widely adopted, CEDS-aligned,
open-source data standard developed by the Ed-Fi community for the improvement
of the community, and for the broader purpose of helping the K–12 education
community in using data as a strategic asset to improve educational outcomes of
students. The UDM captures the meaning and inherent structure of the most
important information in the K–12 education enterprise.

The Ed-Fi UDM, along with the normative and non-normative guidance in the Ed-Fi
Standards, serve as the foundation for enabling interoperability among secure
data systems.

### Data Model Documentation

The data model is referred to as the Ed-Fi Unifying Data Model, or UDM. The UDM
is documented via 2 primary artifacts: the **Ed-Fi Data Handbook** and a set of
**Unified Modeling Language (UML)** diagrams.

* <a href="https://edfidocs.blob.core.windows.net/$web/handbook/v4.0/index.html" target="_blank">Ed-Fi Data Handbook for DS v4.0</a>
* [Ed-Fi UDM UML Diagrams](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-Data-Standard/tree/v4.0.1/Models) (Visio format, on GitHub)

Additional documentation is provided in the [Ed-Fi Unifying Data
Model](/reference/data-exchange/udm) documentation. This additional documentation provides narrative overviews of domains and
key entities, as well as normative best practice guidance.

### Version

The full name of this release is Ed-Fi Data Standard for Suite 3 v4.0.0.

* For more information on the community development and governance process,
    please visit [Standards Development
    Process](https://edfi.atlassian.net/wiki/spaces/GOV/pages/20325368/Standards+Development+Process) (in Confluence).
* For more information on data standard versioning, please consult: [Ed-Fi Data Standard Versioning and Releases](/reference/data-exchange/versioning-and-releases)

#### Bulk / XML Bindings

In addition, a [set of Bulk / XML
standards](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-Standard/tree/main/Schemas/Bulk)
(core entity XML definitions and interchange specifications) based on this
release are available on GitHub.

#### Sample Data

The Data Standard includes [sample data in the bulk XML
format](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-Standard/tree/main/Samples/Sample%20XML).
The sample data is based on an entirely fictitious district called "Grand Bend
ISD." Note that the sample data does not cover all model elements, and that
while some effort is made to provide realistic data, the data is managed more to
provide coverage of elements rather than realism.

#### Default Descriptors

The Standard includes default "code sets" or "enumeration values" and their
definitions. Descriptor values are [published on GitHub in XML
format](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-Standard/tree/main/Descriptors).

Only descriptor values in the "ed-fi.org" namespace are part of the standard. In
some contexts, the Alliance publishes values in the Grand Bend "gbisd.edu"
namespace (Grand Bend the fictitious district for the sample data). This is done
for descriptors whose actual values are nearly always locally defined, and
therefore non-standardizable.

## Data Exchange Standards

For a list of standards built on the Ed-Fi Unifying Data Model, visit the [Ed-Fi
Data Exchange Standards Home](/reference/data-exchange).

## Guidelines

The Ed-Fi Alliance publishes technical guidelines for building solutions based
on the Ed-Fi Data Standard:

* For REST API design and implementation guidelines, visit the [Ed-Fi API
    Design & Implementation
    Guidelines](/reference/data-exchange/api-guidelines)
    documentation.
