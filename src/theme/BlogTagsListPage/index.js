import React from 'react';
import BlogTagsListPage from '@theme-original/BlogTagsListPage';
import DescriptionMeta from '@site/src/components/DescriptionMeta';

export default function BlogTagsListPageWrapper(props) {
  return (
    <>
      <DescriptionMeta description="All topic tags used on the Ed-Fi Alliance developer blog, with links to the posts for each tag." />
      <BlogTagsListPage {...props} />
    </>
  );
}
