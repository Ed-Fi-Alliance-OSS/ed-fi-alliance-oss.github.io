import React from 'react';
import BlogTagsPostsPage from '@theme-original/BlogTagsPostsPage';
import DescriptionMeta from '@site/src/components/DescriptionMeta';

// Tag pages only get a description when tags.yml defines one; supply a factual default.
export default function BlogTagsPostsPageWrapper(props) {
  const { tag } = props;
  const description = tag.description
    ? undefined
    : `Ed-Fi Alliance developer blog posts tagged “${tag.label}” (${tag.count} post${tag.count === 1 ? '' : 's'}).`;
  return (
    <>
      <DescriptionMeta description={description} />
      <BlogTagsPostsPage {...props} />
    </>
  );
}
