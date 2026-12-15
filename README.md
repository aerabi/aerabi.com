# aerabi.com

Canonical personal identity and professional portfolio for Mohammad-Ali A’râbi. Next.js App Router, TypeScript, server components, and local CSS. No CMS, database, external font requests, browser-side content fetching, or third-party scripts are required.

## Run locally

Requires Node.js 22 or newer and npm.

```bash
npm ci --ignore-scripts
npm run dev
```

Open http://localhost:3000. For a production preview, run `npm run build` followed by `npm start`.

## Validate

```bash
npm run lint
npm run type-check
npm test
npm run format:check
npm run build
npx playwright install chromium
npm run test:e2e
npm run check:links
npm run check:freshness
```

Browser tests start a production server on port 3100. They require a prior build. Set `CHROMIUM_PATH` to an existing Chromium executable if needed. Screenshots and link reports are written to ignored `reports/` files. Tests cover no-JavaScript content, internal links and fragments, canonical metadata, the three CV perspectives, desktop/mobile overflow, keyboard navigation, and automated WCAG checks. Automated checks supplement manual review; they do not prove full accessibility conformance.

The external-link command reports HTTP 404/410 as broken and blocked requests/timeouts as unverified. `npm run check:links -- --strict` also fails on unverified responses. It checks availability, not factual accuracy. Source review remains a human editorial step.

## Content ownership

- `data/identity.json`: professional identity, biographies, books, recognition, talks, projects, publications, profiles, and evidence classification.
- `data/resume.json`: existing role-specific CV experience and presentation data, imported from the ContainerSecurity.dev workspace. It intentionally retains self-reported employment outcomes. Common identity, books, and nominations are supplied from `identity.json` at render time.
- `lib/resume.ts`: original CV tailoring and ordering, adapted to the canonical identity data.
- `lib/seo.ts`: metadata and shared entity identifiers.
- `/profile.json`: machine-readable public profile, from the same data used by the pages.
- `docs/AUDIT.md`: repository audit, decisions, prioritized implementation, and outstanding facts.
- `docs/CONTENT.md`: maintenance and evidence rules.
- `docs/DEPLOYMENT.md`: future Vercel migration and rollback checklist.

Do not put credentials, private recruiter notes, or private contact data in either JSON file. The identity record is public. Do not edit the existing ContainerSecurity.dev site from this repository.

## URLs

The existing homepage anchors and `/imprint.html`, `/privacy.html`, `/cover.png`, `/cover-bfs.png`, `/me-colored.png`, `/me-red.jpeg`, and `/favicon.ico` are preserved. `/index.html` redirects permanently to `/`.

New routes: `/career`, `/books`, `/press`, `/sources`, `/profile.json`, `/sitemap.xml`, `/robots.txt`, and `/cv`. The CV query variants remain exactly `/cv?role=backend`, `/cv?role=staff`, and `/cv?role=devrel`; the selected variant is server-rendered. Existing PDFs stay on ContainerSecurity.dev and are linked without copying or regenerating them. Unknown or repeated `role` parameters safely select the general CV.

## Hosting

Ready for a standard Next.js deployment on Vercel. No deployment has been created and DNS has not been changed. The previous GitHub Pages repository remains unchanged. This app requires the Next.js server for CV query rendering; do not use static export or deploy it directly to GitHub Pages.

GitHub Actions validate changes but do not deploy. A separate manually triggered maintenance workflow runs freshness and strict external-link checks. No scheduled tasks are installed.

There are no runtime environment variables required. Production metadata intentionally uses `https://aerabi.com`; protect/noindex Vercel previews before sharing them publicly.
