import React from 'react';
import BlogArchivePage from '@theme-original/BlogArchivePage';
import DescriptionMeta from '@site/src/components/DescriptionMeta';

// The theme sets description="Archive" (its hero subtitle). Render our meta AFTER the
// original so it takes precedence in <head> without changing the visible subtitle.
export default function BlogArchivePageWrapper(props) {
  return (
    <>
      <BlogArchivePage {...props} />
      <DescriptionMeta description="Chronological archive of every post on the Ed-Fi Alliance developer blog, grouped by year." />
    </>
  );
}
