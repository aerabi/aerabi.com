import Image from 'next/image';
import Link from 'next/link';
import { Intro, JsonLd, Sources } from '@/components/common';
import { identity } from '@/lib/identity';
import { metadata, profileSchema } from '@/lib/seo';
export const generateMetadata = () =>
  metadata(
    'Contact & press kit',
    'Biographies, headshots, books, official recognition, and third-party references for journalists and event organizers.',
    '/press',
  );
export default function Press() {
  return (
    <>
      <JsonLd value={profileSchema('/press', `${identity.person.name} — Press kit`)} />
      <Intro
        eyebrow="For organizers, editors & journalists"
        title="The person behind the red fedora."
      >
        <p>
          Biographies, profile links, and images for conference programs, interviews, and publishing
          enquiries.
        </p>
      </Intro>
      <div className="section wrap press-grid">
        <div>
          <section className="bio-block">
            <h2>Short biography</h2>
            <p>{identity.person.shortBio}</p>
          </section>
          <section className="bio-block">
            <h2>Extended biography</h2>
            <p>{identity.person.shortBio}</p>
            <p>{identity.person.longBio}</p>
            <Sources ids={identity.person.sources} />
          </section>
          <section className="prose">
            <h2>Contact</h2>
            <p>
              <a href={`mailto:${identity.person.email}`}>{identity.person.email}</a>
            </p>
            <p>
              For speaking invitations, include the event date, audience, format, location, and the
              topic you have in mind.
            </p>
            <p>
              <a href="https://sessionize.com/aerabi/">Session abstracts on Sessionize</a> ·{' '}
              <Link href="/books">Book details and ISBNs</Link>
            </p>
          </section>
        </div>
        <aside>
          <figure className="press-photo">
            <Image
              src="/assets/portrait.webp"
              alt={`${identity.person.name} wearing a red fedora`}
              width={720}
              height={720}
              sizes="(max-width: 760px) 90vw, 360px"
            />
            <figcaption>
              Red-fedora portrait ·{' '}
              <a href="/me-colored.png" download>
                Download original PNG
              </a>
            </figcaption>
          </figure>
          <p className="fine">
            For image credits, reuse permissions, and other press assets, contact the author.
          </p>
          <div className="role-links">
            <a href="/me-red.jpeg" download>
              Alternate portrait (JPEG) <span>↓</span>
            </a>
            <a href="https://containersecurity.dev/press">
              Book covers & publication assets <span>↗</span>
            </a>
            <a href="/profile.json">
              Structured profile data (JSON) <span>↗</span>
            </a>
          </div>
          <nav className="role-links" aria-label="Public profiles">
            {identity.profiles.map((profile) => (
              <a key={profile.id} href={profile.url}>
                {profile.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        </aside>
      </div>
      <section className="section section-tinted">
        <div className="wrap">
          <div className="section-heading">
            <p className="eyebrow">Official recognition</p>
            <h2>Awards & finalist nominations</h2>
            <p>
              Four DevOps Dozen finalist nominations in 2026. These are nominations, not wins; each
              names the person, book, or project recognized.
            </p>
          </div>
          <ul className="award-list">
            {identity.awards.map((award) => (
              <li key={award.id}>
                <span className="eyebrow">{award.year} / Finalist</span>
                <h3>{award.category}</h3>
                <p>{award.nominee}</p>
                <Sources ids={award.sources} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section wrap">
        <div className="section-heading">
          <p className="eyebrow">Coverage & citations</p>
          <h2>Outside references, in context.</h2>
          <p>
            Contributed articles and self-published research are listed under{' '}
            <Link href="/#writing">publications</Link>. The references below describe how other
            sites mention the work.
          </p>
        </div>
        <div className="project-list">
          {identity.coverage.map((item) => (
            <article key={item.id}>
              <p className="eyebrow">{item.kind}</p>
              <h3>
                <a href={item.url}>{item.title} ↗</a>
              </h3>
              <p>{item.description}</p>
              <p className="fine">{item.publisher}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
