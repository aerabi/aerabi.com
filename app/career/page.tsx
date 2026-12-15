import Link from 'next/link';
import { Intro, RoleLinks, JsonLd } from '@/components/common';
import { identity } from '@/lib/identity';
import { resume } from '@/lib/resume';
import { metadata, profileSchema } from '@/lib/seo';
export const generateMetadata = () =>
  metadata(
    'Career & CVs',
    'Backend engineering, technical leadership, and developer relations: experience and role-specific CVs.',
    '/career',
  );
export default function Career() {
  return (
    <>
      <JsonLd value={profileSchema('/career', `${identity.person.name} — Career`)} />
      <Intro eyebrow="Engineer / Career" title="A foundation in building things.">
        <p>{identity.person.shortBio}</p>
      </Intro>
      <div className="section wrap career-grid">
        <section>
          <h2>Professional experience</h2>
          <div className="timeline">
            {resume.work.map((job) => (
              <article key={`${job.name}-${job.startDate}`}>
                <p className="eyebrow">
                  {job.startDate} — {job.endDate ?? 'Present'}
                </p>
                <h3>{job.position}</h3>
                <p>
                  {job.name}
                  {job.location ? ` · ${job.location}` : ''}
                </p>
                {job.summary && <p>{job.summary}</p>}
              </article>
            ))}
          </div>
          <p className="fine">
            Employment history is drawn from the existing professional CV.{' '}
            <Link href="/sources#career">Source and provenance</Link>.
          </p>
        </section>
        <aside>
          <h2>Choose a perspective.</h2>
          <p>The same career, with the emphasis adjusted for the work you’re hiring for.</p>
          <RoleLinks />
          <p className="fine">
            Staff and DevRel are CV perspectives, not claims of a current employment title.
          </p>
          <section className="prose">
            <h2>Areas of work</h2>
            <ul>
              {identity.person.focus.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <h2>Education</h2>
            {resume.education.map((education) => (
              <div key={education.institution}>
                <h3>
                  {education.studyType} · {education.area}
                </h3>
                <p>
                  {education.institution}
                  <br />
                  {education.startDate} — {education.endDate}
                </p>
              </div>
            ))}
          </section>
        </aside>
      </div>
    </>
  );
}
