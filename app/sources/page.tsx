import { Intro } from '@/components/common';
import { identity } from '@/lib/identity';
import { metadata } from '@/lib/seo';
export const generateMetadata = () =>
  metadata(
    'Sources & profile data',
    'Evidence, provenance, and review notes for the professional identity, bibliography, and recognition on aerabi.com.',
    '/sources',
  );
export default function SourcesPage() {
  return (
    <>
      <Intro eyebrow="Professional identity / Sources" title="A profile with a paper trail.">
        <p>
          Last reviewed {identity.asOf}. Official recognition, author-maintained records, publisher
          listings, and third-party mentions are labeled separately.
        </p>
      </Intro>
      <section className="section wrap prose">
        <p>
          This website is the canonical home of {identity.person.name}’s professional identity.
          Technical articles, workshop materials, and book chapters remain on ContainerSecurity.dev.
        </p>
        <p>
          <a href="/profile.json">Download the structured identity record</a>. Source links support
          specific claims; inclusion is not a blanket endorsement of every statement on an external
          page.
        </p>
        <ul className="source-list">
          {identity.sources.map((source) => (
            <li key={source.id} id={source.id}>
              <p className="eyebrow">{source.kind.replaceAll('-', ' ')}</p>
              <h2>{source.url ? <a href={source.url}>{source.label} ↗</a> : source.label}</h2>
              {source.note && <p>{source.note}</p>}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
