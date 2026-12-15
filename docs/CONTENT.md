# Maintaining the canonical profile

## One record per fact

Edit `data/identity.json` for common identity facts, bios, book editions, recognition, speaking, projects, publications, profiles, and source records. Components must read this data instead of embedding another biography. The career history and role-specific summaries live in `data/resume.json`; common books and award nominations are merged into the CV at render time, not copied into it.

The homepage is a selected index. Link to ContainerSecurity.dev for complete talks, workshops, tutorials, security research, chapters, and purchases rather than reproducing those materials here.

## Evidence

Every identity claim collection has source IDs. Add a source record before adding a claim. Use `official-recognition` for organizer-issued recognition, `self-published` for the author's own records, `publisher-listing` for bibliographic status, `contributed-article` for authored work in another outlet, `award-organizer-coverage` for an award publisher's coverage, and `third-party-listing` for a resource list. A publishing platform is not an independent reviewer. A repository's public visibility is not an open-source license.

Record discrepancies and owner confirmations in source notes. Never convert coding since childhood into years of professional employment. Keep discontinued studies labeled as discontinued. Do not imply Staff Engineer is the current title because a CV is tailored for staff-level hiring.

## Books and awards

Keep print ISBNs with their actual edition. Validation checks ISBN-13 checksums and duplicates. Retain the source's date precision. For work in progress, store a dated completion percentage and omit unknown final publication dates and ISBNs. Do not equate an update date with the first publication date.

Award records identify the nominee and status. Four 2026 finalist nominations are protected by validation. If results change, update the evidence, status, tests, and visible wording as an intentional reviewed edit. Do not place all four nominations on the Person's `award` property: two recognize a book and a project.

## Review workflow

1. Read the actual source; a successful URL response alone is not verification.
2. Update the record and any discrepancy note.
3. Update `asOf` only after a real review, and set a realistic `reviewBy` date.
4. Run lint, unit tests, type checking, formatting, build, and the browser suite for rendering changes.
5. Run external-link checks; inspect both broken and unverified results. Never suppress a blocked source by calling it verified.
6. Review the rendered page and schema together. Commit only after owner review.

`check:freshness` uses the real current date and fails after `reviewBy`; regular builds remain deterministic. The maintenance workflow is manually triggered, so no recurring external work is installed implicitly.

## Cross-site identity

Use `https://aerabi.com/#person` as the stable Person identifier. Use aerabi.com as the personal URL, and retain ContainerSecurity.dev as the publication/education destination. In a separate reviewed update, align the name and current short bio across the other profiles. The personal `sameAs` links identify the person, not employers, individual books, or organization accounts.
