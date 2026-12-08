import React from 'react';
import MDXA from '@theme-original/MDXComponents/A';

// With `trailingSlash: true`, <Link> appends "/" to every internal URL, which turns
// downloadable files (e.g. /assets/files/x.pdf) into /assets/files/x.pdf/ -> 404 on
// GitHub Pages. `pathname://` tells Docusaurus <Link> the URL is not a route, so no
// trailing slash is applied. Only known file extensions are matched, so routes that
// contain dots (e.g. /reference/metaed/releases/4.7.0) are unaffected.
const FILE_URL =
  /^\/(?!\/)[^?#]*\.(pdf|zip|mmd|png|jpe?g|gif|svg|webp|xlsx?|docx?|pptx?|json|xml|xsd|ya?ml|txt|csv|mp4|sql|ps1|sh|7z|gz|tgz|msi|exe|nupkg|bacpac|bak|postman_collection)(?:[?#].*)?$/i;

export default function MDXAWrapper(props) {
  const { href } = props;
  if (typeof href === 'string' && FILE_URL.test(href)) {
    return <MDXA {...props} href={`pathname://${href}`} />;
  }
  return <MDXA {...props} />;
}
