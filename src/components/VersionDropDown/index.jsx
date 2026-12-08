// SPDX-License-Identifier: Apache-2.0
// Licensed to the Ed-Fi Alliance under one or more agreements.
// The Ed-Fi Alliance licenses this file to you under the Apache License, Version 2.0.
// See the LICENSE and NOTICES files in the project root for more information.

import { useLocation } from '@docusaurus/router';

const edFiApi = [
  {
    path: '/reference/ed-fi-api/8/',
    number: '8.1 (Latest, Fully supported)',
  },
  {
    path: '/reference/ed-fi-api/',
    number: '7.3 (Fully supported)',
  },
  {
    path: '/reference/ed-fi-api/7.2/',
    number: '7.2 (Out of support)',
  },
  {
    path: '/reference/ed-fi-api/7.1/',
    number: '7.1 (Out of support)',
  },
  {
    path: '/reference/ed-fi-api/6.2/',
    number: '6.2 (Out of support)',
  },
  {
    path: '/reference/ed-fi-api/5.4/',
    number: '5.4 (Out of support)',
  },
];

const dataStandard = [
  {
    path: '/reference/data-exchange/data-standard/',
    number: '6 (Fully supported)',
  },
  {
    path: '/reference/data-exchange/data-standard/5/',
    number: '5 (Fully supported)',
  },
  {
    path: '/reference/data-exchange/data-standard/4/',
    number: '4 (Out of support)',
  },
  {
    path: '/reference/data-exchange/data-standard/3/',
    number: '3 (Out of support)',
  },
];

function VersionDropDown(product, versions) {
  return (
    <div className="dropdown dropdown--hoverable margin-top--md margin-left--md">
      <button className="button button--secondary navbar__link">
        {product} Versions
      </button>
      <ul className="dropdown__menu">
        {versions.map((version, index) => (
          <li key={index}>
            <a className="dropdown__link" href={version.path}>
              v{version.number}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function EdFiApiDropDown() {
  return VersionDropDown('Ed-Fi API', edFiApi);
}

// Backward-compatible alias; prefer EdFiApiDropDown in new code.
const OdsApiDropDown = EdFiApiDropDown;

function DataStandardDropDown() {
  return VersionDropDown('Data Standard', dataStandard);
}

function SideBarVersionDropDown() {
  // Match the versioned-doc route prefixes explicitly. With siteConfig.trailingSlash: true,
  // substring checks such as includes('/ed-fi-api/') would also match unversioned pages
  // like /reference/ods-api-platform/ed-fi-api/.
  const pathname = useLocation().pathname.replace(/\/+$/, '');
  const under = (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`);
  if (under('/reference/ed-fi-api')) {
    return EdFiApiDropDown();
  }
  else if (under('/reference/data-exchange/data-standard')) {
    return DataStandardDropDown();
  }
  else {
    return '';
  }
}

export { VersionDropDown, EdFiApiDropDown, OdsApiDropDown, SideBarVersionDropDown, DataStandardDropDown };
