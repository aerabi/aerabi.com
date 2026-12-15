import type { MetadataRoute } from 'next';
import { identity } from '@/lib/identity';
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${identity.url}/sitemap.xml`,
    host: identity.url,
  };
}
