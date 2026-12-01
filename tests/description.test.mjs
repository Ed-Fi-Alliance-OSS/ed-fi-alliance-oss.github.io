// SPDX-License-Identifier: Apache-2.0
// Licensed to the Ed-Fi Alliance under one or more agreements.
// The Ed-Fi Alliance licenses this file to you under the Apache License, Version 2.0.
// See the LICENSE and NOTICES files in the project root for more information.

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  odsApiVersions,
  dataStandardVersions,
  cleanInline,
  sentencesOf,
  fit,
  scanBlocks,
  usableProse,
  versionContext,
  humanize,
  fallbackDescription,
  generateDescription,
} from '../src/utils/description.mjs';

const LONG =
  'This guide explains how to configure the example service for a new environment.';

describe('cleanInline', () => {
  test('strips HTML tags', () => {
    assert.equal(cleanInline('<b>Bold</b> and <br/>text'), 'Bold and text');
  });
  test('removes images entirely', () => {
    assert.equal(cleanInline('See ![diagram](img/a.png) here'), 'See here');
  });
  test('keeps link text for inline and reference links', () => {
    assert.equal(
      cleanInline('Read [the docs](https://example.org/x) and [guide][1]'),
      'Read the docs and guide',
    );
  });
  test('removes bold and italic with * and _', () => {
    assert.equal(
      cleanInline('**bold** __bold__ *ital* _ital_'),
      'bold bold ital ital',
    );
  });
  test('escaped underscores are consumed by the italic rule (current quirk)', () => {
    assert.equal(cleanInline('a \\_c\\_'), 'a c');
  });
  test('does not touch snake_case or intra-word markers', () => {
    assert.equal(
      cleanInline('use my_snake_case_name now'),
      'use my_snake_case_name now',
    );
    assert.equal(cleanInline('a*b*c'), 'a*b*c');
  });
  test('unwraps inline code', () => {
    assert.equal(
      cleanInline('Call `get_students` now'),
      'Call get_students now',
    );
  });
  test('removes {#heading-id}', () => {
    assert.equal(cleanInline('Heading {#my-heading}'), 'Heading');
  });
  test('resolves backslash escapes and drops lone backslashes', () => {
    assert.equal(cleanInline('a\\*b \\# c'), 'a*b # c');
    assert.equal(cleanInline('lone \\ backslash'), 'lone backslash');
    assert.ok(!cleanInline('x\\y').includes('\\'));
  });
  test('replaces U+2028 and U+2029 with spaces', () => {
    assert.equal(cleanInline('a\u2028b\u2029c'), 'a b c');
  });
  test('collapses whitespace and trims', () => {
    assert.equal(cleanInline('  a \n\t b   c  '), 'a b c');
  });
});

describe('sentencesOf', () => {
  test('splits on terminal punctuation followed by a capital or digit', () => {
    assert.deepEqual(sentencesOf('One. Two! Three? Four.'), [
      'One.',
      'Two!',
      'Three?',
      'Four.',
    ]);
  });
  test('does not split before a lowercase word', () => {
    assert.deepEqual(sentencesOf('Is it? yes. Done.'), [
      'Is it? yes.',
      'Done.',
    ]);
  });
  test('splits before quote or paren openers and digits', () => {
    assert.deepEqual(sentencesOf('Intro. "Quoted" next. (Paren) x. 3 items.'), [
      'Intro.',
      '"Quoted" next.',
      '(Paren) x.',
      '3 items.',
    ]);
  });
  test('does not split inside version numbers', () => {
    assert.deepEqual(sentencesOf('Version 1.2 works.'), ['Version 1.2 works.']);
  });
  test('empty string yields no sentences', () => {
    assert.deepEqual(sentencesOf(''), []);
  });
});

describe('fit', () => {
  test('packs whole sentences under the max', () => {
    assert.equal(
      fit(['aaa bbb.', 'ccc ddd.', 'eee fff.'], 18),
      'aaa bbb. ccc ddd.',
    );
  });
  test('stops before the sentence that would exceed the max', () => {
    assert.equal(fit(['aaaa.', 'bbbb.'], 9), 'aaaa.');
  });
  test('truncates the first sentence at a word boundary with an ellipsis', () => {
    assert.equal(fit(['aaaa bbbb cccc dddd'], 10), 'aaaa…');
  });
  test('strips trailing punctuation before the ellipsis', () => {
    assert.equal(fit(['aaaa, bbbbbbbbbbbbbbb'], 12), 'aaaa…');
  });
  test('first sentence without spaces: current behavior drops the last char of the cut', () => {
    // lastIndexOf(' ') is -1, so slice(0, -1) removes one extra character.
    assert.equal(fit(['aaaaaaaaaaaaaaaa'], 10), 'aaaaaaaa…');
  });
  test('empty input returns an empty string', () => {
    assert.equal(fit([]), '');
  });
  test('defaults to 160 characters', () => {
    const out = fit(['word '.repeat(60).trim() + '.']);
    assert.ok(out.length <= 160);
    assert.ok(out.endsWith('…'));
  });
});

describe('scanBlocks', () => {
  test('skips fenced code (backticks and tildes)', () => {
    const b = scanBlocks(
      'Before text.\n\n```js\nconst x = 1;\n\nmore\n```\n\n~~~\nhidden\n~~~\n\nAfter text.',
    );
    assert.deepEqual(
      b.map((x) => x.text),
      ['Before text.', 'After text.'],
    );
  });
  test('captures admonitions with type and text', () => {
    const b = scanBlocks(':::Warning\nThis is old.\n- item one\n:::\n');
    assert.equal(b.length, 1);
    assert.equal(b[0].kind, 'admonition');
    assert.equal(b[0].type, 'warning');
    assert.equal(b[0].text, 'This is old. item one');
    assert.equal(b[0].inLead, true);
  });
  test('captures an unterminated admonition at end of file', () => {
    const b = scanBlocks(':::note\nOpen ended.');
    assert.deepEqual(
      b.map((x) => [x.kind, x.type, x.text]),
      [['admonition', 'note', 'Open ended.']],
    );
  });
  test('skips single- and multi-line imports and exports', () => {
    const b = scanBlocks(
      "import Tabs from '@theme/Tabs';\nimport {\n  A,\n  B,\n} from 'x';\nexport const meta = 1;\n\nReal paragraph.",
    );
    assert.deepEqual(
      b.map((x) => x.text),
      ['Real paragraph.'],
    );
  });
  test('skips list items and their continuations', () => {
    const b = scanBlocks(
      'Intro line.\n\n- one\n  continued\n- two\n\n1. first\n\nAfter list.',
    );
    assert.deepEqual(
      b.map((x) => x.text),
      ['Intro line.', 'After list.'],
    );
  });
  test('H2 ends the lead; later blocks have inLead false', () => {
    const b = scanBlocks('# Title\n\nLead text.\n\n## Section\n\nBody text.');
    assert.deepEqual(
      b.map((x) => [x.text, x.inLead]),
      [
        ['Lead text.', true],
        ['Body text.', false],
      ],
    );
  });
  test('skips HTML, table, image, blockquote and rule lines', () => {
    const b = scanBlocks(
      '<div>html</div>\n\n| a | b |\n|---|---|\n\n![img](x.png)\n\n> quote\n\n---\n\nKept paragraph.',
    );
    assert.deepEqual(
      b.map((x) => x.text),
      ['Kept paragraph.'],
    );
  });
  test('joins wrapped lines into one paragraph and drops trailing backslashes', () => {
    const b = scanBlocks('line one\\\nline **two**\n');
    assert.deepEqual(
      b.map((x) => x.text),
      ['line one line two'],
    );
  });
  test('handles CRLF line endings', () => {
    const b = scanBlocks('A para.\r\n\r\nB para.');
    assert.deepEqual(
      b.map((x) => x.text),
      ['A para.', 'B para.'],
    );
  });
});

describe('usableProse', () => {
  test('rejects empty and too-short text', () => {
    assert.equal(usableProse(''), null);
    assert.equal(usableProse('Too short.'), null);
  });
  test('rejects text starting lowercase or with punctuation', () => {
    assert.equal(
      usableProse('this starts lowercase but is long enough to pass length.'),
      null,
    );
    assert.equal(
      usableProse(
        '- starts with punctuation and is long enough to pass the length check.',
      ),
      null,
    );
  });
  test('rejects See and Note style lead-ins', () => {
    assert.equal(
      usableProse(
        'See the installation guide for much more detail on this topic.',
      ),
      null,
    );
    assert.equal(
      usableProse('Also see the installation guide for much more detail here.'),
      null,
    );
    assert.equal(
      usableProse(
        'Note: this paragraph is long enough but starts with a note.',
      ),
      null,
    );
    assert.equal(
      usableProse(
        'Warning this paragraph is long enough but starts with warning.',
      ),
      null,
    );
  });
  test('does not reject words that merely start with see', () => {
    assert.equal(
      usableProse(
        'Seeding the database requires several carefully ordered steps.',
      ),
      'Seeding the database requires several carefully ordered steps.',
    );
  });
  test('rejects epigraph quotations with attribution', () => {
    assert.equal(
      usableProse(
        '"A very long famous quotation goes here to pass length" - Someone',
      ),
      null,
    );
  });
  test('rejects metadata lines', () => {
    assert.equal(
      usableProse(
        'Last updated: January 2024 and this line is long enough to pass.',
      ),
      null,
    );
    assert.equal(
      usableProse(
        'Version: 7.3 and this metadata line is long enough to pass.',
      ),
      null,
    );
  });
  test('accepts terminal punctuation as is', () => {
    for (const end of ['.', '!', '?', ':', ')', '"', '…']) {
      const t = `This is a sufficiently long sentence for the test${end}`;
      assert.equal(usableProse(t), t);
    }
  });
  test('rejects dangling endings', () => {
    assert.equal(
      usableProse('This sentence is long enough but it runs straight into the'),
      null,
    );
    assert.equal(
      usableProse('This sentence is long enough but it ends with a comma,'),
      null,
    );
    assert.equal(
      usableProse('This sentence is long enough and the options including'),
      null,
    );
  });
  test('appends a period to a complete unpunctuated clause', () => {
    assert.equal(
      usableProse('This sentence is long enough and lacks final punctuation'),
      'This sentence is long enough and lacks final punctuation.',
    );
  });
});

describe('versionContext', () => {
  test('ODS/API versions', () => {
    assert.deepEqual(
      versionContext('odsApi_versioned_docs/version-7.3/a/b.md'),
      {
        product: 'Ed-Fi ODS/API 7.3',
        unmaintained: false,
        path: 'odsApi_versioned_docs/version-7.3/a/b.md',
      },
    );
  });
  test('ODS/API 8 is labeled Ed-Fi API v8', () => {
    const c = versionContext('odsApi_versioned_docs/version-8/x.md');
    assert.equal(c.product, 'Ed-Fi API v8');
    assert.equal(c.unmaintained, false);
  });
  test('unmaintained detection follows the versions objects', () => {
    for (const [v, cfg] of Object.entries(odsApiVersions)) {
      const c = versionContext(`odsApi_versioned_docs/version-${v}/x.md`);
      assert.equal(
        c.unmaintained,
        cfg.banner === 'unmaintained',
        `odsApi ${v}`,
      );
    }
    for (const [v, cfg] of Object.entries(dataStandardVersions)) {
      const c = versionContext(`dataStandard_versioned_docs/version-${v}/x.md`);
      assert.equal(
        c.unmaintained,
        cfg.banner === 'unmaintained',
        `dataStandard ${v}`,
      );
    }
    assert.equal(
      versionContext('odsApi_versioned_docs/version-5.4/x.md').unmaintained,
      true,
    );
    assert.equal(
      versionContext('odsApi_versioned_docs/version-9.9/x.md').unmaintained,
      false,
    );
  });
  test('Data Standard versions', () => {
    const c = versionContext('dataStandard_versioned_docs/version-4/x.md');
    assert.equal(c.product, 'Ed-Fi Data Standard v4');
    assert.equal(c.unmaintained, true);
    assert.equal(
      versionContext('dataStandard_versioned_docs/version-5/x.md').unmaintained,
      false,
    );
  });
  test('normalizes Windows path separators', () => {
    const c = versionContext(
      'C:\\repo\\odsApi_versioned_docs\\version-7.1\\x.md',
    );
    assert.equal(c.product, 'Ed-Fi ODS/API 7.1');
    assert.equal(c.unmaintained, true);
    assert.ok(!c.path.includes('\\'));
  });
  test('section products', () => {
    const cases = [
      ['blog/2024-01-01-post.md', 'Ed-Fi Alliance developer blog'],
      [
        'docs/getting-started/community-tools/x.md',
        'Ed-Fi Community Tools documentation',
      ],
      ['docs/getting-started/x.md', 'Ed-Fi Getting Started documentation'],
      ['docs/partners/x.md', 'Ed-Fi partner program documentation'],
      ['docs/community/x.md', 'Ed-Fi community documentation'],
      ['docs/reference/x.md', 'Ed-Fi technical reference documentation'],
      ['somewhere/else.md', 'Ed-Fi technical documentation'],
    ];
    for (const [p, product] of cases) {
      const c = versionContext(p);
      assert.equal(c.product, product, p);
      assert.equal(c.unmaintained, false);
    }
  });
  test('missing path falls back to the default', () => {
    assert.deepEqual(versionContext(undefined), {
      product: 'Ed-Fi technical documentation',
      unmaintained: false,
      path: '',
    });
  });
});

describe('humanize', () => {
  test('strips numeric prefix, converts separators, uppercases acronyms', () => {
    assert.equal(humanize('01-ods-api_guide'), 'ODS API guide');
    assert.equal(humanize('tpdm-model'), 'TPDM model');
  });
});

describe('fallbackDescription', () => {
  const ctx = (path, extra = {}) => ({
    product: 'Ed-Fi technical documentation',
    unmaintained: false,
    path,
    ...extra,
  });
  test('uses the front matter title, then H1', () => {
    assert.equal(
      fallbackDescription(
        '# H1 Title',
        { title: 'FM Title' },
        ctx('docs/x/a.md'),
      ),
      'FM Title – documentation page in the Ed-Fi technical documentation.',
    );
    assert.equal(
      fallbackDescription('# H1 Title', {}, ctx('docs/x/a.md')),
      'H1 Title – documentation page in the Ed-Fi technical documentation.',
    );
  });
  test('derives a title from the file name when none exists', () => {
    assert.match(
      fallbackDescription('', {}, ctx('docs/x/my-cool-page.md')),
      /^My cool page /,
    );
  });
  test('uses the folder name for readme/index files', () => {
    assert.match(
      fallbackDescription('', {}, ctx('docs/ods-api/index.md')),
      /^ODS API – section overview/,
    );
  });
  test('combines generic titles with the folder name', () => {
    assert.equal(
      fallbackDescription(
        '# Overview',
        {},
        ctx('docs/reference/security/a.md'),
      ),
      'Security – Overview – documentation page in the Ed-Fi technical documentation.',
    );
  });
  test('does not prefix a version-* folder to a generic title', () => {
    assert.match(
      fallbackDescription('# Overview', {}, ctx('x/version-7.3/a.md')),
      /^Overview /,
    );
  });
  test('page types from path and file name', () => {
    const t = (p) => fallbackDescription('# Foo', {}, ctx(p));
    assert.match(t('a/model-diagrams/x.md'), /Foo – model diagrams in/);
    assert.match(
      t('a/entities.md'),
      /Foo – entity, reference, and descriptor definitions in/,
    );
    assert.match(t('a/model-reference/x.md'), /Foo – model reference in/);
    assert.match(t('a/changelog.md'), /Foo – change log in/);
    assert.match(t('a/technical-articles/x.md'), /Foo – technical article in/);
    assert.match(t('a/how-to/x.md'), /Foo – how-to guide in/);
  });
  test('drops the type when the title already says it', () => {
    const out = fallbackDescription(
      '# Student Model Diagrams',
      {},
      ctx('a/model-diagrams/x.md'),
    );
    assert.equal(
      out,
      'Student Model Diagrams in the Ed-Fi technical documentation.',
    );
  });
  test('blog post wording', () => {
    const out = fallbackDescription(
      '# Hello World',
      {},
      ctx('blog/2024-hello.md', { product: 'Ed-Fi Alliance developer blog' }),
    );
    assert.equal(
      out,
      'Hello World – post on the Ed-Fi Alliance developer blog.',
    );
  });
  test('unmaintained pages get a prefix and omit the "in the" tail', () => {
    const out = fallbackDescription(
      '# Hello',
      {},
      ctx('odsApi_versioned_docs/version-7.1/x.md', {
        product: 'Ed-Fi ODS/API 7.1',
        unmaintained: true,
      }),
    );
    assert.equal(
      out,
      'Ed-Fi ODS/API 7.1 (no longer maintained): Hello – documentation page.',
    );
  });
  test('truncates very long titles and stays within 160 characters', () => {
    const title = 'word '.repeat(40).trim();
    const out = fallbackDescription(`# ${title}`, {}, ctx('docs/x/a.md'));
    assert.ok(out.length <= 160);
    assert.ok(out.includes('…'));
  });
});

describe('generateDescription', () => {
  const gen = (content, filePath, frontMatter = {}) =>
    generateDescription({ content, frontMatter, filePath });

  test('uses the first usable prose paragraph', () => {
    const md = `# Title\n\nshort\n\n${LONG} It also covers more topics in detail.\n\n## Next\n\nOther.`;
    assert.equal(
      gen(md, 'docs/reference/a.md'),
      `${LONG} It also covers more topics in detail.`,
    );
  });
  test('skips imports, admonitions without lifecycle words and code before the prose', () => {
    const md = `import X from 'x';\n\n# T\n\n:::info\nJust a helpful note here.\n:::\n\n\`\`\`\ncode\n\`\`\`\n\n${LONG}`;
    assert.equal(gen(md, 'docs/reference/a.md'), LONG);
  });
  test('result never exceeds 160 characters', () => {
    const sentence = (n) =>
      `Sentence number ${n} is here with some padding words to take up space.`;
    const md = `# T\n\n${[1, 2, 3, 4, 5].map(sentence).join(' ')}`;
    const out = gen(md, 'docs/reference/a.md');
    assert.ok(out.length <= 160);
    assert.ok(out.startsWith('Sentence number 1'));
    const unbroken = `# T\n\n${'word '.repeat(80).trim()}.`;
    assert.ok(gen(unbroken, 'docs/reference/a.md').length <= 160);
  });
  test('lifecycle status sentence in the lead leads the description', () => {
    const md = `# T\n\n${LONG}\n\n:::warning\nThis feature is deprecated and will be removed soon. Use the new one.\n:::\n`;
    const out = gen(md, 'docs/reference/a.md');
    assert.ok(
      out.startsWith('This feature is deprecated and will be removed soon.'),
    );
    assert.ok(out.includes('configure the example service'));
  });
  test('lifecycle wording after the first H2 is ignored', () => {
    const md = `# T\n\n${LONG}\n\n## Later\n\nThis part is deprecated and obsolete everywhere.`;
    assert.equal(gen(md, 'docs/reference/a.md'), LONG);
  });
  test('lifecycle stated only in the title surfaces as the status', () => {
    const md = `# Widget – End of Support Notice\n\n${LONG}`;
    const out = gen(md, 'docs/reference/a.md');
    assert.ok(out.startsWith('Widget – End of Support Notice.'));
    assert.ok(out.includes(LONG.slice(0, 20)));
  });
  test('title lifecycle also works via front matter title', () => {
    const out = gen(`${LONG}`, 'docs/reference/a.md', {
      title: 'Archived Notes',
    });
    assert.ok(out.startsWith('Archived Notes.'));
  });
  test('unmaintained versions get a product prefix', () => {
    const out = gen(`# T\n\n${LONG}`, 'odsApi_versioned_docs/version-7.1/a.md');
    assert.equal(out, `Ed-Fi ODS/API 7.1 (no longer maintained): ${LONG}`);
  });
  test('maintained versions get no prefix', () => {
    const out = gen(`# T\n\n${LONG}`, 'odsApi_versioned_docs/version-7.3/a.md');
    assert.equal(out, LONG);
  });
  test('CURRENCY_CLAIM sentences are filtered on unmaintained pages only', () => {
    const md = `# T\n\n${LONG} This is the latest version of the product. Another closing sentence follows here.`;
    const old = gen(md, 'odsApi_versioned_docs/version-7.1/a.md');
    assert.ok(!/latest version/.test(old));
    assert.ok(old.includes('Another closing sentence'));
    const cur = gen(md, 'odsApi_versioned_docs/version-7.3/a.md');
    assert.ok(/latest version/.test(cur));
  });
  test('a trailing sentence ending in a colon is dropped', () => {
    const md = `# T\n\n${LONG} The steps are:\n\n- one\n- two`;
    assert.equal(gen(md, 'docs/reference/a.md'), LONG);
  });
  test('falls back to a title-based description when no prose exists', () => {
    assert.equal(
      gen('# Student Entities\n\n- a\n- b\n', 'docs/reference/a.md'),
      'Student Entities – documentation page in the Ed-Fi technical reference documentation.',
    );
  });
  test('falls back when the prose is too short', () => {
    assert.equal(
      gen('# Hello\n\nTiny.', 'docs/getting-started/hello.md'),
      'Hello – documentation page in the Ed-Fi Getting Started documentation.',
    );
  });
  test('generic title is combined with the folder name', () => {
    assert.equal(
      gen('# Overview\n\n- x', 'docs/reference/security/overview.md'),
      'Security – Overview – documentation page in the Ed-Fi technical reference documentation.',
    );
  });
  test('blog post fallback wording', () => {
    assert.equal(
      gen('# Release Notes\n\n![x](y.png)', 'blog/2024-05-01-release.md'),
      'Release Notes – post on the Ed-Fi Alliance developer blog.',
    );
  });
  test('unmaintained fallback', () => {
    assert.equal(
      gen('# Setup\n\n- x', 'dataStandard_versioned_docs/version-3/setup.md'),
      'Ed-Fi Data Standard v3 (no longer maintained): Setup – documentation page.',
    );
  });
  test('output is single-line text without Markdown syntax', () => {
    const out = gen(
      `# T\n\nThis **bold** [link](http://x) and \`code\` paragraph has enough words to pass.`,
      'docs/reference/a.md',
    );
    assert.equal(
      out,
      'This bold link and code paragraph has enough words to pass.',
    );
  });
});
