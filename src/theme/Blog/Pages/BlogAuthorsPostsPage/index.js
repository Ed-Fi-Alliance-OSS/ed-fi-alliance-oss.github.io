import React from 'react';
import BlogAuthorsPostsPage from '@theme-original/Blog/Pages/BlogAuthorsPostsPage';
import DescriptionMeta from '@site/src/components/DescriptionMeta';

// Author pages have no description in Docusaurus 3.10; build one from blog/authors.yml.
export default function BlogAuthorsPostsPageWrapper(props) {
  const { author } = props;
  const who = author.title ? `${author.name}, ${author.title}` : author.name;
  const description =
    author.description ||
    `Ed-Fi Alliance developer blog posts written by ${who}.`;
  return (
    <>
      <DescriptionMeta description={description} />
      <BlogAuthorsPostsPage {...props} />
    </>
  );
}
