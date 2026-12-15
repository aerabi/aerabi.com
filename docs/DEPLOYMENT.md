# Future Vercel deployment

This repository is prepared locally only. It has no remote, commits, deployment, or DNS changes. The existing aerabi.github.io repository remains the rollback source.

## Preview after owner review

1. Create/push the new repository only after approval. Do not replace the old GitHub Pages repository.
2. Import it into Vercel using the Next.js preset and a supported Node version >=22. Standard commands are `npm ci --ignore-scripts` and `npm run build`. No environment secrets are required.
3. Protect preview deployments or send `X-Robots-Tag: noindex` for preview hosts. Production canonical metadata deliberately continues to identify aerabi.com.
4. Review the preview on mobile and desktop. Test every CV query, its PDF link, the legal routes, original image URLs, source JSON, sitemap, and contact links.
5. Complete the factual/legal review items in AUDIT.md before making it the canonical public deployment.

## Cutover

With separate explicit approval, add aerabi.com to Vercel and follow its current domain verification/DNS instructions. Verify HTTPS and decide the www-to-apex redirect. Save the old DNS configuration before changing it. Keep GitHub Pages in place until the new deployment passes checks, then avoid serving duplicate sites on secondary domains.

Do not use `output: export`: `/cv` uses server-side query parameters, and Vercel's normal Next.js runtime preserves that behavior. No custom domain or Vercel account configuration was changed by this implementation.

## Rollback

Restore the saved domain/DNS configuration to the unchanged GitHub Pages deployment. Keep the new repository for correcting the issue and re-testing. Since no content is stored in a database and no schema migrations exist, the application rollback has no data-migration step.
