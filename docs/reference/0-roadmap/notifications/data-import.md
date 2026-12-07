# Data Import Transitioning to Ed-Fi Community Tools in 2026

Originally published: Dec 12, 2023

Updated: Jul 24, 2024 extended the maintenance window from summer 2025 to summer
2026.

Updated: Dec 4, 2026 formal support ended June 30, 2026.

## What is Happening

Data Import was in [maintenance mode](./readme.mdx) from the version 2.3 release
in 2024 until June 30, 2026, receiving releases for framework / dependency updates and critical
bugs and security fixes. The last release was
[v2.4.0](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-DataImport/releases/tag/v2.4.0),
in April 2026. On June 30, 2026, formal support ended. Data Import has moved to
[Ed-Fi Community
Tools](/getting-started/community-tools/technology/data-import), and its source
repository has been archived.

## Why?

Data Import was developed as a stopgap to help move CSV files into an Ed-Fi
ODS/API when the vendor who created the CSV was unable/unwilling to build an
integration. This has been a useful tool for many scenarios; however, it sends a
mixed signal from the Ed-Fi Alliance. Ultimately, our aim is to bring vendors
into full integration with an Ed-Fi API.

Since Data Import was built, many new tools - frequently via cloud-based service
providers - have come onto the market that can do the same work or better as
Data Import. Furthermore, more and more Ed-Fi deployments are managed by
dedicated third parties, who have expertise in using their own toolkits for
loading file-based data into an Ed-Fi API. Thus, there exist viable alternatives
that do not require support and maintenance from the Alliance.

## Next Steps for Users

* Anyone wishing to continue using Data Import is welcome to create a fork of
  the archived [source code
  repository](https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-DataImport).
