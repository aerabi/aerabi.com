import Image from 'next/image';
import Link from 'next/link';
import { identity, sourceById, dateLabel, type Book } from '@/lib/identity';

export function JsonLd({ value }: { value: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, '\\u003c') }}
    />
  );
}
export function Sources({ ids }: { ids: string[] }) {
  return (
    <span className="source-links">
      {ids.map((id) => {
        const source = sourceById.get(id);
        return source ? (
          <Link key={id} href={`/sources#${id}`}>
            {source.label}
          </Link>
        ) : null;
      })}
    </span>
  );
}
export function Intro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="page-intro wrap">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {children && <div className="lede">{children}</div>}
    </header>
  );
}
export function RoleLinks() {
  return (
    <div className="role-links">
      {identity.cvRoles.map((role) => (
        <Link href={`/cv?role=${role.id}`} key={role.id}>
          <span>{role.label}</span>
          <span aria-hidden="true">↗</span>
        </Link>
      ))}
    </div>
  );
}
export function BookEntry({ book, detailed = false }: { book: Book; detailed?: boolean }) {
  const Heading = detailed ? 'h2' : 'h3';
  return (
    <article className="book" id={detailed ? book.id : undefined}>
      <a href={book.url} className="book-art">
        {book.image ? (
          <Image
            src={book.image}
            alt={`${book.title} cover`}
            width={480}
            height={640}
            sizes="(max-width: 600px) 140px, 220px"
            className="book-cover"
          />
        ) : (
          <div className="manuscript">
            <span>WORK IN PROGRESS</span>
            <strong>
              Docker
              <br />
              Sandboxes
              <br />
              <em>in Action</em>
            </strong>
            <span>SBX · KITS · CLOUD</span>
          </div>
        )}
      </a>
      <div>
        <p className="eyebrow">
          {book.status === 'early-access' ? 'Early access' : book.datePublished?.slice(0, 4)}
        </p>
        <Heading>
          <a href={book.url}>{book.title}</a>
        </Heading>
        <p>{book.description}</p>
        {detailed && (
          <>
            <dl className="book-details">
              <div>
                <dt>Status</dt>
                <dd>{book.statusLabel}</dd>
              </div>
              <div>
                <dt>Edition</dt>
                <dd>{book.edition}</dd>
              </div>
              {book.datePublished && (
                <div>
                  <dt>Published</dt>
                  <dd>{dateLabel(book.datePublished)}</dd>
                </div>
              )}
              {book.isbn && (
                <div>
                  <dt>Print ISBN</dt>
                  <dd>{book.isbn}</dd>
                </div>
              )}
              {book.publisher && (
                <div>
                  <dt>Publisher</dt>
                  <dd>{book.publisher}</dd>
                </div>
              )}
              {book.completion !== undefined && (
                <div>
                  <dt>Completion</dt>
                  <dd>
                    {book.completion}% · Leanpub, {dateLabel(book.completionAsOf!)}
                  </dd>
                </div>
              )}
            </dl>
            {book.firstEdition && (
              <p className="fine">
                First edition: {dateLabel(book.firstEdition.datePublished)} · ISBN{' '}
                {book.firstEdition.isbn}.
              </p>
            )}
            <Sources ids={book.sources} />
          </>
        )}
        <a className="text-link" href={book.url}>
          {book.status === 'early-access' ? 'Follow the manuscript' : 'Explore the book'}{' '}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
