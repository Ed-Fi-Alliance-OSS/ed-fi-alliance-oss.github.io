import React from 'react';
import Content from '@theme-original/DocItem/Content';
import Link from '@docusaurus/Link';
import { useDoc } from '@docusaurus/plugin-content-docs/client';

// Every Community Tools page says who supports the tool, so a reader (or a
// chatbot retrieving one page) can't mistake it for Ed-Fi Alliance software.
// See eng/docs/adr/adr-001-community-tools-support-notice.md. Pages that
// describe the section itself opt out with `community_tools_notice: false`.
const COMMUNITY_TOOLS_SOURCE = '@site/docs/getting-started/community-tools/';

function CommunityToolsNotice() {
  return (
    <div
      className="theme-admonition alert alert--info margin-bottom--md community-tools-notice"
      role="note"
    >
      <strong>Community contributed.</strong> This is a community contribution
      listed in Ed-Fi Community Tools. It is not part of the Ed-Fi Technology
      Suite, and the Ed-Fi Alliance doesn&apos;t support it. For
      Alliance-supported software, see{' '}
      <Link to="/reference/roadmap/supported-versions">
        Ed-Fi Technology Suite Supported Versions
      </Link>
      .
    </div>
  );
}

export default function ContentWrapper(props) {
  const { metadata, frontMatter } = useDoc();
  const showNotice =
    metadata.source.startsWith(COMMUNITY_TOOLS_SOURCE) &&
    frontMatter.community_tools_notice !== false;

  return (
    <>
      {showNotice && <CommunityToolsNotice />}
      <Content {...props} />
    </>
  );
}
