import { Intro, BookEntry, JsonLd } from '@/components/common';
import { identity } from '@/lib/identity';
import { metadata, personSchema, bookSchema } from '@/lib/seo';
export const generateMetadata = () =>
  metadata(
    'Books & bibliography',
    'Published books and work in progress, with editions, ISBNs, publication dates, and source records.',
    '/books',
  );
export default function Books() {
  return (
    <>
      <JsonLd
        value={{
          '@context': 'https://schema.org',
          '@graph': [personSchema(), ...identity.books.map(bookSchema)],
        }}
      />
      <Intro eyebrow="Bibliography" title="Books for the curious engineer.">
        <p>
          Technical guides, a dark fantasy novel, and a comic book. Detailed chapters and learning
          materials live on ContainerSecurity.dev.
        </p>
      </Intro>
      <div className="bibliography wrap">
        {identity.books.map((book) => (
          <BookEntry key={book.id} book={book} detailed />
        ))}
      </div>
      <section className="section wrap prose">
        <h2>Published, and still being written.</h2>
        <p>
          The first three titles are published. Docker Sandboxes in Action is available in early
          access while the manuscript develops. Completion percentages refer to the dated Leanpub
          listings, not a promise of future delivery.
        </p>
        <p>
          ISBNs identify the listed print editions. Digital editions may carry different
          identifiers. No ISBN or final publication date is claimed for the SBX book.
        </p>
      </section>
    </>
  );
}
