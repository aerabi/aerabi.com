import type { MetadataRoute } from 'next';
import { identity } from '@/lib/identity';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/career',
    '/books',
    '/press',
    '/sources',
    '/cv',
    ...identity.cvRoles.map((role) => `/cv?role=${role.id}`),
    '/imprint.html',
    '/privacy.html',
  ].map((path) => ({ url: `${identity.url}${path}`, lastModified: identity.asOf }));
}
