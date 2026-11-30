import React from 'react';
import SearchPage from '@theme-original/SearchPage';
import DescriptionMeta from '@site/src/components/DescriptionMeta';

export default function SearchPageWrapper(props) {
  return (
    <>
      <SearchPage {...props} />
      <DescriptionMeta description="Search the Ed-Fi Alliance documentation on docs.ed-fi.org, including Data Standard, Ed-Fi API, and community tools pages." />
    </>
  );
}
