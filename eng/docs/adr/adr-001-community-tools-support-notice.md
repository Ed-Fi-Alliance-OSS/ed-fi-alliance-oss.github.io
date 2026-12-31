# ADR-001: Show a "community contributed, not supported" notice on every Community Tools page from the site theme, not page by page

**Status:** Proposed \
**Date:** 2026-12-31 \
**Deciders:** Robert Hunter (docs owner, DOC-422 OD-1) and the DOC-422 PR reviewer. The notice states an Ed-Fi Alliance
position, so its wording also needs the Alliance technology lead's approval. \
**Author:** Robert Hunter, with analysis and drafting assistance from Claude Code.

## Executive summary

Asked "Does the Ed-Fi Alliance provide software that districts can use?", Fiona for Web answered from a Community
Tools page and presented a community tool as Alliance software (Dec 3 assessment item W07). That page is a 22-line
summary with links to its repository. Neither it nor any of the other 200 or so pages under Ed-Fi Community Tools says
who supports the tool, and the section overview listed the Ed-Fi Alliance among the contributors.

1. **Every page under Ed-Fi Community Tools shows the same notice**: the tool is a community contribution, not part of
   the Ed-Fi Technology Suite, and not supported by the Ed-Fi Alliance.
1. **The site theme adds it**, keyed on the section's folder, so new contributions get it without anyone remembering.
1. **Pages about the section itself opt out**, and the section overview says the same thing in its own words.

## Context

### Scope

The Ed-Fi Community Tools section of docs.ed-fi.org (`docs/getting-started/community-tools/`): about 50 short tool
pages, multi-page manuals for retired Alliance products (Data Import, ODS Admin App 3.x, LMS Toolkit, Analytics Middle
Tier) and community guides. Which content stays in the section, and what moves to source repositories, is DOC-422's
other work (DC-DOC-422-01, DC-DOC-422-02 and the follow-ups), not this decision.

### The published position

The support notifications overview already states the Alliance's position: a product moved to Community Tools gets
"community support", and "the Alliance tech team will not formally offer updates". The notice restates it; it adds no
new policy.

### Constraints

- **Coverage over time.** Contributors write the pages, through a request on the Ed-Fi Community Hub. A per-page
  convention depends on every contributor and reviewer remembering it.
- **Server-rendered.** Crawlers and the Intercom bot read the built HTML, so the notice has to be in it, not added by
  script in the browser.
- **Stable URLs.** Moving pages costs citation health: DOC-315 showed what moved pages cost in search and in Fiona's
  citations.
- **Familiar pattern.** The site already wraps theme components to change every doc page or every page of a version.

## Decision

### Add the notice from the site theme, keyed on the section folder

The doc page's content area is wrapped so that, for any doc whose source file is under the Community Tools folder, a
notice in the site's info-box style appears above the page title:

> **Community contributed.** This is a community contribution listed in Ed-Fi Community Tools. It is not part of the
> Ed-Fi Technology Suite, and the Ed-Fi Alliance doesn't support it. For Alliance-supported software, see Ed-Fi
> Technology Suite Supported Versions.

The wording lives in one place, so changing it is one edit.

**Why:** it covers every page in the section, current and future, with no content edits and no URL changes. It is the
same kind of theme wrapper the site already uses for its doc pages and version banners.

### Let pages about the section opt out

A page opts out with the front matter `community_tools_notice: false`. The section overview, the contribution guide and
the two category index pages do. The overview carries its own statement of the same position, and no longer lists the
Ed-Fi Alliance as a contributor.

**Why:** "This is a community contribution" is wrong on a page that describes the section or how to contribute to it.

## Alternatives considered

| Alternative | Outcome | Reason |
| --- | --- | --- |
| An info box pasted into each page | Rejected | About 200 edits now, and every new contribution has to remember it. The wording drifts as copies are edited one by one. |
| A shared MDX snippet imported by each page | Rejected | Wording in one place, but still a per-page convention, and it means converting about 200 `.md` pages to `.mdx`, which changes how they are linted and formatted. |
| Move Community Tools into its own docs plugin and use a version banner | Rejected | Every URL in the section changes and needs a redirect, and a "version" banner on unversioned content misuses the mechanism. Solves a bigger problem than this one. |
| Remove the short tool pages and keep a single catalog page | Not decided here | Fewer pages for a model to retrieve, but about 60 redirects. It is a content decision for DC-DOC-422-01, and the notice still applies to whatever pages remain. |
| A notice from the site theme, keyed on the section folder, with a front matter opt-out | **Chosen** | Complete coverage with no content churn and no URL changes; one place to change the wording. |

## Consequences

- **Readers and models:** every Community Tools page states, near the top of the built HTML, that the tool is not
  Alliance software and not supported by the Alliance.
- **Contributors:** nothing to add; a new page under the folder gets the notice. A page about the section needs the
  opt-out.
- **Wording changes:** one edit, approved by the Alliance technology lead because it states an Alliance position.
- **Moving the section:** the folder check has to move with it. The DOC-422 PR checks the notice in the built HTML of a
  short tool page, a manual page and a guide, and its absence outside the section; repeat that check after a move.
- **Docusaurus upgrades:** the wrapper passes the page content through unchanged, but a theme upgrade that restructures
  the doc page needs the same check.
- **What would change this decision:** if DC-DOC-422-01 decides the Alliance's retired products need their own message
  ("Ed-Fi Alliance product, no longer supported"), the theme gains a second message selected by front matter. If the
  section is replaced by a single catalog page, the notice moves into that page and the theme rule goes.
- **Unaffected:** pages outside Ed-Fi Community Tools, and the version banners on the Data Standard and ODS/API
  versioned docs.

## Known limitations

- **Behavior not visible in the Markdown.** An author reading a page's source won't see the notice. This ADR, a comment
  in the wrapper and the ADR pointer in `CLAUDE.md` are where to find it.
- **Folder, not intent.** A page under the folder gets the notice even if it shouldn't, until someone adds the opt-out;
  a community page outside the folder doesn't get it.
- **Bot reach.** Whether the ed-fi.org bot reads docs.ed-fi.org at all is open (DC-DOC-420-02). If it doesn't, the
  notice helps search engines and the docs-site bot, but not Fiona for Web's ed-fi.org answers.

## References

- DOC-422: W07 docs ticket; analysis, DC-DOC-422-01 and DC-DOC-422-02 in `fiona-eval`, `knowledge-decisions`.
- DOC-421: W07 prompt ticket (don't describe Community Tools in answers).
- DOC-357: the same theme mechanism marks Data Standard v4 and v3 as out of support (PR #811).
- DOC-418 and KDR-0009 (draft): retired tools' manuals move to their repositories; the AMT status page (PR #809).
- DOC-315: what moved pages cost in search and citations.
- DC-DOC-420-02: which sources the ed-fi.org bot reads.
