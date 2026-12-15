# Audit and implementation plan — 14 December 2026

## Scope and baseline

Audited `aerabi/aerabi.github.io`, default branch `master`, and the live aerabi.com website. The user subsequently chose a separate `aerabi.com` repository using Next.js, with Vercel deployment later. The previous checkout and public site remain untouched. No commits, pushes, remote repositories, deployments, or DNS changes were made.

The baseline repository contains nine top-level files: a 47 KB homepage, two legal HTML pages, CNAME, favicon, two portraits, and two book covers. There are no package manifests, source components, tests, lockfiles, or in-repository CI/deployment workflows. `CNAME` specifies aerabi.com. GitHub Pages is consistent with the repository layout and live site; hosting account settings were not changed or independently verified through an administration API.

## Findings and priorities

| Priority | Finding                                                                         | Implementation                                                                                                               |
| -------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| P0       | Current Snyk Ambassador claims repeated in hero, biography, and social metadata | Former status, owner-confirmed; central identity record                                                                      |
| P0       | Black Forest Shadow described as upcoming; Asgard and SBX absent                | Four-book bibliography; edition-specific ISBNs and dated completion information                                              |
| P0       | CV routes absent from the cloned repository                                     | Import existing ContainerSecurity.dev CV source; preserve three role queries and original PDF links                          |
| P0       | Essential speaking content only rendered by client-side React/Babel             | Server components; prerendered homepage and server-rendered CV queries                                                       |
| P1       | Speaker-only headline and fragmented contact/biographical copy                  | Engineer / Author / Advocate positioning; career, books, press, sources                                                      |
| P1       | No canonical tags, sitemap, robots, or stable Person entity ID                  | Next metadata routes; `https://aerabi.com/#person`; ProfilePage and Book graphs                                              |
| P1       | Legacy DockerSecurity.io website links and newsletter branding                  | ContainerSecurity.dev website links; Docker Security Dispatch feature                                                        |
| P1       | Award finalist claim has no year, category, or nominee                          | Four 2026 nominations with official sources; 2025 book finalist kept separately                                              |
| P1       | No evidence classification                                                      | Separate contributed articles, self-published work, official recognition, award-organizer coverage, and third-party listings |
| P1       | Unpinned runtime CDN dependencies and browser JSX compilation                   | Locked Next/React dependencies; compile at build time; no runtime CDN scripts                                                |
| P1       | No automated content or regression checks                                       | Typed source, source/ISBN/date/status validation, link checks, unit tests, Playwright/axe and CI                             |
| P2       | Mobile navigation hidden; repeated decorative cards; remote logo failures       | Wrapping navigation; editorial sections, local assets, visible focus, skip link                                              |
| P2       | Large originals and external font/icon requests                                 | Optimized local WebP display assets; originals retained for existing URLs and press downloads; system fonts                  |
| P2       | Legal pages display a fresh date on every visit                                 | Remove automatic date; preserve substantive existing text; flag hosting/address review before launch                         |

## Dependencies and unused functionality

The original homepage loads Tailwind Play CDN, React 18 UMD, ReactDOM, Babel standalone, Google Fonts, and Floating UI. Floating UI has no call sites. React/Babel only power the speaking list and footer year. The original pages also fetch external logo images, embed YouTube, and load a Kit newsletter form. The new app uses native/server-rendered elements for content and links to the video, original hosted Kit signup form, and Docker Security Dispatch subscription page, preserving those actions without eager third-party embeds. No unused libraries are carried forward.

There were no reusable source components in the original repository. The new implementation has a shared layout, a small set of server-rendered presentational components, common SEO helpers, and the existing CV tailoring logic. No animation framework, icon package, UI kit, database, or content service was introduced.

## Evidence and resolved discrepancies

- Docker's official Captain profile establishes Captain/community status but still lists Jodel. The existing CV and Sessionize identify JobRad. The CV's employment title is Senior Software Engineer, with backend engineering positioned as the work focus.
- The user explicitly requested former Snyk Ambassador. The existing CV records 2022–2025. DockerSecurity/ContainerSecurity, Sessionize, Leanpub, and the GitHub biography still have stale current-tense wording. No external profile was edited.
- Docker and Kubernetes Security: October 2025, print ISBN 979-8-31-384581-4. The user confirmed version **1.0.1** on 14 December 2026, superseding the public site's 0.10.1 metadata. Leanpub lists 100% complete, updated 27 November 2026.
- Black Forest Shadow: first edition 13 March 2026, ISBN 978-3-9828298-5-2; second edition v2.0.0, 13 November 2026, ISBN 978-3-9828298-6-9. Leanpub lists 100% complete, updated 28 November. Some book-list caches still show the first edition; the book page and launch article resolve the discrepancy.
- Black Forest Commandos: Asgard Mission: published September 2026, edition 1.0, ISBN 978-3-9828298-7-6. Preserve month precision; do not infer a day from a first-of-month configuration value. The display cover is the existing publication asset; its filename says v0.9.5, which should be reviewed against the current print artwork.
- Docker Sandboxes in Action: early access v0.0.1, 10% complete as of 18 November 2026. No verified final publication date or ISBN. Early access is not represented as a completed book.
- The official 2026 DevOps Dozen list confirms two personal nominations, one for Black Forest Shadow, and one for ContainerSecurity.dev. Finalist status is not a win. The awards page's employer label does not make ContainerSecurity.dev an employer-run program.
- LinkedIn restricts automated retrieval. The profile/newsletter URLs are corroborated by public GitHub and Sessionize records; this is not a claim that the private/logged-in LinkedIn profile was reviewed.
- RxJSx is Apache-2.0 licensed and credits aerabi for infrastructure, maintenance, and packaging. SIP and SBX examples are public repositories without a detected license in GitHub metadata; the site calls them public reference/learning repositories rather than promising open-source reuse rights.
- The independent resource-list mention is not a book review or academic citation. DevOps.com and the DevOps Dozen awards have shared Techstrong affiliation, explicitly disclosed. Authored JAVAPRO articles are not presented as independent coverage.

## Preserved behavior

All existing local content/asset URLs and homepage fragment IDs are retained. The newsletter and featured talk remain reachable through explicit external links. Old talk history remains reachable through the linked GitHub talk archive. Original portraits and covers remain available even where optimized/current images are displayed.

The CV role parser, section ordering, employment/education dates, and role-specific highlights are retained from the existing CV implementation. Canonical book and finalist records supply updated CV bibliography/recognition. Existing PDF links point to the existing role-specific files; they are not silently replaced with newly generated documents. Staff and DevRel perspectives do not change historical employment titles.

## Prioritized implementation sequence

1. Audit repository/live pages, locate CV source, reconcile public evidence and owner corrections.
2. Establish typed data, evidence categories, common bios and stable identity IDs.
3. Implement editorial home, career/CV, bibliography, press, and source pages; preserve URLs.
4. Add SEO metadata, source validation, automated browser tests, and CI.
5. Run clean installation, lint/type/tests/build, link checks, accessibility/responsiveness review, screenshots, and Lighthouse where available.
6. Leave local changes for review. Deployment and profile synchronization follow separately after approval.

## Outstanding editorial and launch items

- Existing CV impact metrics, employer outcomes, historical awards, and older academic entries are owner-maintained/self-reported. Preserve them with provenance, but ask the owner to review them before publishing this new site. Public employer homepages do not independently substantiate quantitative outcomes.
- Review the existing imprint's postal address and the privacy policy's hosting details for the chosen Vercel setup. Do not invent an address or claim legal compliance. No Vercel deployment exists yet.
- Update stale bios and book versions on ContainerSecurity.dev, GitHub, Sessionize, Leanpub, and Docker's profile in a separate task; point their identity URL/Person references to aerabi.com.
- Add explicit licenses to SIP/SBX repositories if public reuse is intended. This audit does not change those repositories.
- Recheck DevOps Dozen results after announcements and update outcome/source records together. The review deadline is 15 January 2027; no win is assumed.
- ESLint 9 is retained for compatibility with the current Next.js-config React/import/accessibility plugin peer ranges. npm marks that major as unsupported; upgrade the lint stack together when those ranges support ESLint 10. Runtime dependencies are not tied to this limitation.

The inherited Docker C++ guide link returned HTTP 404. It now points to [the merged Docker documentation contribution](https://github.com/docker/docs/pull/21562), and its description is narrowed to the verified multi-stage build guidance.

See `VALIDATION.md` for measured results and remaining link-check limitations.
