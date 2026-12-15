import Link from 'next/link';
import { Intro, JsonLd } from '@/components/common';
import { identity } from '@/lib/identity';
import { metadata, profileSchema } from '@/lib/seo';
import { roles, roleLabels, parseRole, resumeIntro, resumeSections } from '@/lib/resume';
type Props = { searchParams: Promise<{ role?: string | string[] }> };
export async function generateMetadata({ searchParams }: Props) {
  const role = parseRole((await searchParams).role);
  return metadata(
    `${roleLabels[role]} CV`,
    `${identity.person.name} — experience, education, publications, and technical work.`,
    role === 'general' ? '/cv' : `/cv?role=${role}`,
  );
}
export default async function Cv({ searchParams }: Props) {
  const role = parseRole((await searchParams).role);
  const intro = resumeIntro(role);
  const variant = identity.cvRoles.find((item) => item.id === role);
  return (
    <>
      <JsonLd
        value={profileSchema(
          role === 'general' ? '/cv' : `/cv?role=${role}`,
          `${identity.person.name} — ${roleLabels[role]} CV`,
        )}
      />
      <Intro eyebrow={`Career / ${roleLabels[role]}`} title={identity.person.name}>
        <p>{intro.label}</p>
      </Intro>
      <div className="wrap section">
        <div className="cv-header">
          <nav className="cv-tabs" aria-label="CV perspective">
            {roles.map((item) => (
              <Link
                key={item}
                href={item === 'general' ? '/cv' : `/cv?role=${item}`}
                aria-current={item === role ? 'page' : undefined}
              >
                {roleLabels[item]}
              </Link>
            ))}
          </nav>
          <p className="lede">{intro.summary}</p>
          <div className="actions">
            <a className="button" href={variant?.pdf ?? 'https://containersecurity.dev/cv.pdf'}>
              Download existing PDF ↗
            </a>
            <a className="text-link" href={variant?.url ?? 'https://containersecurity.dev/cv'}>
              Existing CV on ContainerSecurity.dev ↗
            </a>
            <a className="text-link" href={`mailto:${identity.person.email}`}>
              Contact
            </a>
          </div>
          <p className="fine">
            Role-specific CV content is retained from the existing CV source. Employer outcomes and
            readership metrics are self-reported. PDFs are the existing versions hosted on
            ContainerSecurity.dev.
          </p>
        </div>
        {resumeSections(role).map((section) => (
          <section key={section.id} id={section.id} className="cv-section">
            <h2>{section.title}</h2>
            <div>
              {section.entries.map((entry, index) => (
                <article key={`${entry.title}-${index}`}>
                  <h3>{entry.url ? <a href={entry.url}>{entry.title}</a> : entry.title}</h3>
                  {entry.detail && <p className="detail">{entry.detail}</p>}
                  {entry.text && <p>{entry.text}</p>}
                  {entry.bullets && (
                    <ul>
                      {entry.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
              {section.footer && (
                <p>
                  <a className="text-link" href={section.footer.url}>
                    {section.footer.text}
                  </a>
                </p>
              )}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
