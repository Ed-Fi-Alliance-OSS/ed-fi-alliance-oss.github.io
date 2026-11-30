// SPDX-License-Identifier: Apache-2.0
// Licensed to the Ed-Fi Alliance under one or more agreements.
// The Ed-Fi Alliance licenses this file to you under the Apache License, Version 2.0.
// See the LICENSE and NOTICES files in the project root for more information.

import React from 'react';
import Head from '@docusaurus/Head';

/**
 * Emits <meta name="description"> and og:description for generated pages
 * (blog index/tag/author/archive pages, search) whose theme components do not
 * set a description. Render it before the original component so an explicit
 * description from the original (if any) still takes precedence.
 */
export default function DescriptionMeta({ description }) {
  if (!description) return null;
  return (
    <Head>
      <meta name="description" content={description} />
      <meta property="og:description" content={description} />
    </Head>
  );
}
