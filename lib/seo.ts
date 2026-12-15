import type { Metadata } from 'next';
import { identity, personId, type Book } from './identity';
export function metadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${identity.person.name}`,
      description,
      url: path,
      type: 'website',
      siteName: identity.person.name,
      images: [
        {
          url: '/me-colored.png',
          width: 1152,
          height: 1152,
          alt: `${identity.person.name} in a red fedora`,
        },
      ],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/me-colored.png'] },
  };
}
export function personSchema() {
  return {
    '@type': 'Person',
    '@id': personId,
    name: identity.person.name,
    alternateName: identity.person.alternateName,
    url: `${identity.url}/`,
    image: `${identity.url}/me-colored.png`,
    description: identity.person.shortBio,
    jobTitle: identity.person.jobTitle,
    worksFor: { '@type': 'Organization', name: identity.person.employer },
    homeLocation: { '@type': 'Place', name: identity.person.location },
    knowsAbout: identity.person.focus,
    sameAs: identity.profiles.filter((profile) => profile.sameAs).map((profile) => profile.url),
    subjectOf: identity.coverage.map((item) => ({
      '@type': 'CreativeWork',
      name: item.title,
      url: item.url,
    })),
  };
}
export function profileSchema(path: string, title: string) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      personSchema(),
      {
        '@type': 'ProfilePage',
        '@id': `${identity.url}${path}#profile`,
        url: `${identity.url}${path}`,
        name: title,
        dateModified: identity.asOf,
        mainEntity: { '@id': personId },
      },
    ],
  };
}
export function bookSchema(book: Book) {
  return {
    '@type': 'Book',
    '@id': `${identity.url}/books#${book.id}`,
    name: book.title,
    description: book.description,
    author: { '@id': personId },
    url: book.url,
    bookEdition: book.edition,
    inLanguage: 'en',
    ...(book.datePublished ? { datePublished: book.datePublished } : {}),
    ...(book.isbn ? { isbn: book.isbn, bookFormat: 'https://schema.org/Paperback' } : {}),
    ...(book.publisher ? { publisher: { '@type': 'Organization', name: book.publisher } } : {}),
    ...(book.image ? { image: `${identity.url}${book.image}` } : {}),
    creativeWorkStatus: book.status === 'early-access' ? 'In progress; early access' : 'Published',
  };
}
