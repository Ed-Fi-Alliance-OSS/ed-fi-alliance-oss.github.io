import React from 'react';
import BlogAuthorsListPage from '@theme-original/Blog/Pages/BlogAuthorsListPage';
import DescriptionMeta from '@site/src/components/DescriptionMeta';

export default function BlogAuthorsListPageWrapper(props) {
  return (
    <>
      <DescriptionMeta description="Authors of the Ed-Fi Alliance developer blog, with links to the posts each author has written." />
      <BlogAuthorsListPage {...props} />
    </>
  );
}
