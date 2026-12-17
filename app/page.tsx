import { Clockwork } from '@/components/clockwork';
import Image from 'next/image';
import { Insignia } from '@/components/insignia';
import Link from 'next/link';
import { identity, dateLabel } from '@/lib/identity';
import { metadata, profileSchema } from '@/lib/seo';
import { BookEntry, JsonLd, RoleLinks } from '@/components/common';

export const generateMetadata = () => ({
  ...metadata("A'râbi, Mohammad-Ali: Engineer, Author, Advocate", identity.person.shortBio, '/'),
  title: { absolute: "A'râbi, Mohammad-Ali: Engineer, Author, Advocate" },
});
const cast = [
  { name: 'Rothütle', slug: 'rothuetle', portrait: 'rothuetle' },
  { name: 'The Valkyrie', slug: 'the-valkyrie', portrait: 'valkyrie' },
  { name: 'Mina', slug: 'mina', portrait: 'mina' },
];

export default function Home() {
  const featuredVideo = identity.talks.find((talk) => talk.video)!;
  return (
    <>
      <JsonLd value={profileSchema('/', identity.person.name)} />
      <Clockwork />
      <section className="hero" id="home">
        <div className="engraving" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              Engineer <span>◆</span> Author <span>◆</span> Advocate
            </p>
            <h1>
              {identity.person.name.slice(0, identity.person.name.lastIndexOf(' '))}
              <br />
              <em>{identity.person.name.slice(identity.person.name.lastIndexOf(' ') + 1)}</em>
            </h1>
            <p className="hero-line">
              Building software.
              <br />
              Making security understandable.
            </p>

            <div className="actions">
              <Link className="button" href="/career">
                Explore my work <span aria-hidden="true">→</span>
              </Link>
              <Link className="button secondary" href="/#contact">
                <Insignia name="letter" /> Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>
      <div className="credentials">
        <div className="credential-strip wrap">
          <a href="https://www.docker.com/captains/mohammad-ali-arabi/">
            <Insignia name="anchor" />
            Docker Captain
          </a>
          <span>
            <Insignia name="gear" />
            Senior Software Engineer · JobRad
          </span>
          <Link href="/#recognition">
            <Insignia name="trophy" />4 finalist nominations · DevOps Dozen 2026
          </Link>
        </div>
      </div>
      <section id="about" className="section wrap">
        <div className="biography">
          <div className="section-heading">
            <p className="eyebrow">01 / A connected practice</p>
            <h2>Engineering is the starting point.</h2>
            <p>{identity.person.shortBio}</p>
            <p>{identity.person.longBio}</p>
          </div>
          <figure>
            <Image
              src="/assets/portrait.webp"
              alt={identity.person.name}
              width={310}
              height={310}
              sizes="(max-width:760px) 230px, 310px"
            />
            <figcaption>
              Based in the Black Forest
              <br />
              Freiburg, Germany
            </figcaption>
          </figure>
        </div>
        <div className="pillars">
          {identity.pillars.map((pillar, index) => (
            <article key={pillar.id}>
              <span className="pillar-number">0{index + 1}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
              <Link className="text-link" href={pillar.href}>
                {pillar.label} <span aria-hidden="true">↗</span>
              </Link>
            </article>
          ))}
        </div>
        <p className="fine">
          Biography and credentials: <Link href="/sources">sources and review notes</Link>.
        </p>
      </section>
      <section className="section section-tinted" id="books">
        <div className="wrap">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">02 / On the bookshelf</p>
              <h2>Security, in different forms.</h2>
            </div>
            <Link className="text-link" href="/books">
              Full bibliography <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="book-grid">
            {identity.books.map((book) => (
              <BookEntry key={book.id} book={book} />
            ))}
          </div>
          <a
            className="reading-feature"
            href="https://containersecurity.dev/blog/docker-read-list-2026"
          >
            <Image
              src="/assets/reading.webp"
              width={1200}
              height={675}
              sizes="(max-width:760px) 95vw, 580px"
              alt="Gord reading by the fire in the Black Forest"
            />
            <div>
              <p className="eyebrow">From the reading list</p>
              <h3>Best Docker Books of 2026</h3>
              <span className="text-link">See the top six and bonus picks ↗</span>
            </div>
          </a>
        </div>
      </section>
      <section className="section wrap" id="speaking">
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">03 / On stage & in the workshop</p>
            <h2>From the code to the conversation.</h2>
          </div>
          <a className="text-link" href="https://sessionize.com/aerabi/">
            Speaker profile <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="section-lede">
          Selected 2026 talks and hands-on sessions. Full abstracts, recordings, and workshop
          materials live on ContainerSecurity.dev.
        </p>
        <div className="playbill">
          <Image
            src="/assets/stage.webp"
            alt="Rothütle pointing into the audience at the opera house"
            width={900}
            height={1350}
            sizes="(max-width:760px) 95vw, 420px"
          />
          <div className="event-list" id="talks">
            {identity.talks.map((talk) => (
              <article className="event-row" key={talk.id}>
                <div className="event-date">
                  <time dateTime={talk.date}>{dateLabel(talk.date)}</time>
                  <span>{talk.kind}</span>
                </div>
                <div>
                  <h3>
                    <a href={talk.url}>{talk.title}</a>
                  </h3>
                  <p>
                    {talk.event} · {talk.location}
                  </p>
                </div>
                <a
                  href={talk.url}
                  aria-label={`Details: ${talk.title} at ${talk.event}`}
                  className="row-arrow"
                >
                  ↗
                </a>
              </article>
            ))}
          </div>
        </div>
        <div className="actions">
          <a className="text-link" href="https://containersecurity.dev/talks">
            All talks ↗
          </a>
          <a className="text-link" href="https://containersecurity.dev/workshop">
            Workshop formats & enquiries ↗
          </a>
          <a className="text-link" href="https://github.com/aerabi/talks">
            Talk archive ↗
          </a>
        </div>
        <div id="video" className="video-feature">
          <p className="eyebrow">Watch a talk / Jfokus 2026</p>
          <h3>{featuredVideo.title}</h3>
          <p>SBOMs, attestations, and secure container builds, explained on stage.</p>
          <a className="text-link" href={featuredVideo.video}>
            Watch the recording on YouTube ↗
          </a>
        </div>
      </section>
      <section className="section section-dark" id="writing">
        <div className="wrap writing-grid">
          <div>
            <a className="dispatch-cover" href={identity.newsletter.archive}>
              <Image
                src="/assets/dispatch.webp"
                width={1024}
                height={768}
                sizes="(max-width:760px) 95vw, 530px"
                alt="Docker Security Dispatch, issue 9. The Valkyrie and Rothütle inspect a shipping container."
              />
            </a>
            <p className="eyebrow">04 / Field notes</p>
            <h2>{identity.newsletter.title}</h2>
            <p className="section-lede">{identity.newsletter.description}</p>
            <div className="actions">
              <a className="button" href={identity.newsletter.url}>
                Read & subscribe ↗
              </a>
              <a className="text-link" href={identity.newsletter.archive}>
                December 2026 issue ↗
              </a>
            </div>
            <p className="fine">
              Also writing <a href="https://git-weekly.com">Git Weekly</a> and on{' '}
              <a href="https://aerabi.medium.com">Medium</a>.
            </p>
            <p className="fine">
              For book releases and workshop updates,{' '}
              <a href={identity.newsletter.bookUpdates}>join the email list</a>.
            </p>
          </div>
          <div className="publication-list" id="featured-posts">
            <h3>Selected publications</h3>
            {identity.publications.map((item) => (
              <article key={item.id}>
                <p className="eyebrow">
                  {item.publisher} · {item.date.slice(0, 4)}
                </p>
                <h4>
                  <a href={item.url}>{item.title} ↗</a>
                </h4>
                <p className="fine">{item.kind}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section wrap" id="projects">
        <div className="section-heading">
          <p className="eyebrow">05 / In the open</p>
          <h2>Code you can inspect.</h2>
          <p>
            Open-source contributions and public learning materials that connect the writing to
            working implementations.
          </p>
        </div>
        <div className="workbench">
          <div>
            <div className="project-list">
              {identity.projects.map((project) => (
                <article key={project.id}>
                  <p className="eyebrow">{project.kind}</p>
                  <h3>
                    <a href={project.url}>{project.title} ↗</a>
                  </h3>
                  <p>{project.description}</p>
                  {project.relatedArticle && (
                    <a className="text-link" href={project.relatedArticle.url}>
                      {project.relatedArticle.label} ↗
                    </a>
                  )}
                </article>
              ))}
            </div>
            <a className="text-link" href="https://github.com/aerabi">
              More work on GitHub ↗
            </a>
          </div>
          <figure className="comic">
            <a href="/assets/opera.webp" aria-label="Open the opera comic at full size">
              <Image
                src="/assets/opera.webp"
                width={1024}
                height={1536}
                sizes="(max-width:760px) 95vw, 435px"
                alt="At the opera, Rothütle asks Schmidt to show him the scrolls. Schmidt replies, “Request denied.” The Valkyrie asks, “May I?” Rothütle replies, “By all means!”"
              />
            </a>
            <figcaption>
              At the opera · <a href="/assets/opera.webp">View full page ↗</a>
            </figcaption>
          </figure>
        </div>
        <div className="cast">
          <div>
            <p className="eyebrow">From the story world</p>
            <h3>Black Forest Commandos</h3>
            <a
              className="text-link"
              href="https://containersecurity.dev/wiki/black-forest-commandos"
            >
              Meet the team ↗
            </a>
          </div>
          {cast.map(({ name, slug, portrait }) => (
            <a key={slug} href={`https://containersecurity.dev/wiki/${slug}`}>
              <span className={portrait}>
                <Image
                  src={`/assets/${portrait}.webp`}
                  width={1086}
                  height={1448}
                  sizes="(max-width:760px) 100vw, 560px"
                  alt=""
                />
              </span>
              {name}
            </a>
          ))}
        </div>
      </section>
      <section className="section section-tinted" id="recognition">
        <div className="wrap recognition-grid">
          <div className="honours">
            <p className="eyebrow">06 / Recognition</p>
            <h2>
              DevOps Dozen.
              <br />
              Four 2026 finalists.
            </h2>
            <p>
              DevOps Dozen 2026 finalist nominations for advocacy, education, a book, and a
              community program.
            </p>
            <p className="fine">Finalist nominations, not wins. Checked December 2026.</p>
            <a className="text-link" href="https://devopsdozen.com/finalists/community.html">
              Official finalist list ↗
            </a>
          </div>
          <ul className="award-list">
            {identity.awards
              .filter((award) => award.year === 2026)
              .map((award) => (
                <li key={award.id}>
                  <span className="eyebrow">2026 / Finalist</span>
                  <h3>{award.category}</h3>
                  <p>{award.nominee}</p>
                </li>
              ))}
          </ul>
        </div>
      </section>
      <section className="section wrap community-grid" id="meetups">
        <div>
          <Image
            className="woodland"
            src="/assets/forest.webp"
            width={1500}
            height={1000}
            sizes="(max-width:760px) 95vw, 600px"
            alt="Gord and Rothütle on a lantern-lit trail in the Black Forest"
          />
          <p className="eyebrow">07 / Close to home</p>
          <h2>A community in the Black Forest.</h2>
          <p>
            Founder of Docker Black Forest and organizer of Cloud Native Freiburg. Local meetups
            bring developers together around containers, cloud native software, and practical
            security.
          </p>
          <div className="actions">
            <a className="text-link" href="https://community.cncf.io/cloud-native-freiburg/">
              Cloud Native Freiburg ↗
            </a>
            <a className="text-link" href="https://dockburg.com">
              Meetup history ↗
            </a>
          </div>
        </div>
        <aside>
          <p className="eyebrow">For hiring teams</p>
          <h3>
            Engineering experience.
            <br />
            Different perspectives.
          </h3>
          <p>Choose the CV most relevant to your role.</p>
          <RoleLinks />
        </aside>
      </section>
      <section className="section contact-section" id="contact">
        <div className="wrap">
          <p className="eyebrow">08 / Start a conversation</p>
          <h2>Let’s talk.</h2>
          <p>Engineering roles, conference talks, workshops, publishing, or an interview.</p>
          <a className="contact-email" href={`mailto:${identity.person.email}`}>
            {identity.person.email} <span aria-hidden="true">↗</span>
          </a>
          <div className="contact-bottom">
            <div className="actions">
              {identity.profiles
                .filter((p) => ['linkedin', 'github', 'bluesky'].includes(p.id))
                .map((profile) => (
                  <a key={profile.id} href={profile.url}>
                    {profile.label} ↗
                  </a>
                ))}
            </div>
            <Link className="text-link" href="/press">
              Biography, headshots & press kit ↗
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
