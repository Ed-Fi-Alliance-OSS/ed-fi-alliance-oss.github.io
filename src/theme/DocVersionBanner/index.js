import React from 'react';
import DocVersionBanner from '@theme-original/DocVersionBanner';
import { useDocsVersion } from '@docusaurus/plugin-content-docs/client';
import { useDocVersionSuggestions } from '@docusaurus/plugin-content-docs/client';
import Link from '@docusaurus/Link';

export default function DocVersionBannerWrapper(props) {
  const versionMetadata = useDocsVersion();

  // The default unmaintained banner reads "documentation for Ed-Fi Alliance 4,
  // which is no longer actively maintained": it names the site, not the Data
  // Standard, and doesn't use the Supported Versions status term.
  if (
    versionMetadata.pluginId === 'dataStandard' &&
    versionMetadata.banner === 'unmaintained'
  ) {
    return (
      <div className="theme-doc-version-banner alert alert--warning margin-bottom--md">
        Ed-Fi Data Standard v{versionMetadata.label} is out of support. For
        supported versions and end-of-support dates, see{' '}
        <Link to="/reference/roadmap/supported-versions#ed-fi-data-standard">
          Ed-Fi Technology Suite Supported Versions
        </Link>
        .
      </div>
    );
  }

  switch (versionMetadata.className) {
    case 'active':
      const getVersionMainDoc = (version) =>
        version.docs.find((doc) => doc.id === version.mainDocId);
      const { latestDocSuggestion, latestVersionSuggestion } =
        useDocVersionSuggestions(versionMetadata.pluginId);
      const latestVersionSuggestedDoc =
        latestDocSuggestion ?? getVersionMainDoc(latestVersionSuggestion);

      return (
        <>
          <div className="theme-doc-version-banner alert alert--warning margin-bottom--md">
            This is documentation for an older release that is still maintained.{' '}
            <Link to={latestVersionSuggestedDoc.path}>Latest version</Link>
          </div>
        </>
      );
    default:
      return (
        <>
          <DocVersionBanner {...props} />
        </>
      );
  }
}
