import data from '@/data/identity.json';
export const identity = data;
export const personId = `${identity.url}/#person`;
export type Book = (typeof identity.books)[number];
export const sourceById = new Map(identity.sources.map((source) => [source.id, source]));
export function dateLabel(date: string): string {
  if (/^\d{4}$/.test(date)) return date;
  return new Intl.DateTimeFormat('en-GB', {
    year: 'numeric',
    month: 'long',
    ...(date.length === 10 ? { day: 'numeric' } : {}),
    timeZone: 'UTC',
  }).format(new Date(date.length === 7 ? `${date}-01T12:00:00Z` : `${date}T12:00:00Z`));
}
