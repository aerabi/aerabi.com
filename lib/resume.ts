import raw from '@/data/resume.json';
import { identity } from '@/lib/identity';
const bookPublications = identity.books.map((book) => ({
  name: book.title,
  publisher: book.publisher ?? 'Leanpub · early access',
  releaseDate: book.datePublished ?? 'In progress',
  url: book.url,
  summary: book.description,
}));
const bookEntries = identity.books
  .filter((book) => book.status === 'published')
  .map((book) => ({
    title: book.title,
    detail: [book.publisher, book.datePublished, book.edition].filter(Boolean).join(' | '),
    text: book.description,
    url: book.url,
  }));
const source = {
  ...raw,
  publications: [...bookPublications, ...raw.publications],
  awards: [
    ...identity.awards.map((award) => ({
      title: `${award.category} — Finalist`,
      awarder: 'DevOps Dozen',
      summary: award.nominee,
      date: String(award.year),
      url: identity.sources.find((source) => source.id === award.sources[0])?.url,
    })),
    ...raw.awards,
  ],
  basics: {
    name: identity.person.name,
    label: identity.person.jobTitle,
    summary: identity.person.shortBio,
    url: identity.url,
    profiles: identity.profiles,
  },
};

export interface ResumeWork {
  name: string;
  url?: string;
  position: string;
  startDate: string;
  endDate?: string;
  location?: string;
  summary?: string;
  highlights?: string[];
}
export type Resume = Omit<typeof source, 'work'> & { work: ResumeWork[] };
export const resume: Resume = source;
export const roles = ['general', 'backend', 'staff', 'devrel'] as const;
export type ResumeRole = (typeof roles)[number];
export const roleLabels: Record<ResumeRole, string> = {
  general: 'General',
  backend: 'Backend engineering',
  staff: 'Technical leadership',
  devrel: 'Developer advocacy',
};

export function parseRole(value: string | string[] | undefined): ResumeRole {
  return roles.find((role) => role === value) ?? 'general';
}

export function resumeIntro(role: ResumeRole) {
  return role === 'backend'
    ? resume.meta.presentations.backend
    : role === 'devrel'
      ? resume.meta.presentations.devrel
      : resume.basics;
}

export function resumeImpact(role: ResumeRole) {
  return role === 'backend'
    ? resume.meta.presentations.backend.selectedImpact
    : role === 'devrel'
      ? resume.meta.presentations.devrel.selectedImpact
      : resume.meta.selectedImpact;
}

/** Reorder emphasis, never change employment titles, dates, or achievements. */
export function tailoredResume(role: ResumeRole, data: Resume = resume): Resume {
  const priorities: Record<ResumeRole, number[]> = {
    general: [0, 1, 2, 3],
    backend: [0, 1, 2, 3],
    staff: [2, 3, 1, 0],
    devrel: [3, 1, 0, 2],
  };
  const relevant: Record<ResumeRole, RegExp> = {
    general: /architecture|backend|migrat/i,
    backend: /90%|backend|microservice|TypeScript|pipeline|on-call|keyword/i,
    staff: /architect|standard|mentor|migrat|type system|review|committee/i,
    devrel: /workshop|mentor|interview|review|hackathon|class/i,
  };
  return {
    ...data,
    skills: priorities[role].map((index) => data.skills[index]),
    work: data.work.map((job) => ({
      ...job,
      highlights: job.highlights
        ? [...job.highlights].sort(
            (a, b) => Number(relevant[role].test(b)) - Number(relevant[role].test(a)),
          )
        : undefined,
    })),
  };
}

/** Preserve source precision: a year must not become an invented month/day. */
export function dateRange(start: string, end?: string) {
  return `${start} - ${end || 'Present'}`;
}

export type ResumeEntry = {
  title: string;
  detail?: string;
  text?: string;
  bullets?: string[];
  url?: string;
};
export type ResumeSection = {
  id: string;
  title: string;
  entries: ResumeEntry[];
  footer?: { text: string; url: string };
  pageBreakBefore?: boolean;
};

/** The web and print renderers share content and ordering; print is deliberately concise. */
export function resumeSections(role: ResumeRole, compact = false): ResumeSection[] {
  const data = tailoredResume(role);
  const talks = data.projects.filter((project) => project.type === 'Conference talk');
  const sections: ResumeSection[] = [
    {
      id: 'impact',
      title: 'Selected Impact',
      entries: resumeImpact(role),
    },
    {
      id: 'skills',
      title: 'Skills',
      entries: data.skills.map((s) => ({
        title: s.name,
        text: s.keywords.join(', '),
      })),
    },
    {
      id: 'experience',
      title: 'Professional Experience',
      entries: data.work.map((j) => ({
        title: `${j.position} | ${j.name}`,
        url: j.url,
        detail: [dateRange(j.startDate, j.endDate), j.location].filter(Boolean).join(' | '),
        bullets: compact
          ? j.highlights?.slice(0, j.name === 'JobRad GmbH' || j.name === 'Jodel' ? 2 : 1)
          : j.highlights,
        text: compact ? undefined : j.summary,
      })),
    },
    {
      id: 'education',
      title: 'Education',
      entries: data.education.map((e) => ({
        title: `${e.studyType}, ${e.area}`,
        detail: `${e.institution} | ${dateRange(e.startDate, e.endDate)}`,
      })),
    },
    {
      id: 'publications',
      title: compact ? 'Selected Publications' : 'Publications',
      entries: (compact ? data.publications.slice(0, 1) : data.publications).map((p) => ({
        title: p.name,
        detail: [p.publisher, p.releaseDate].filter(Boolean).join(' | '),
        text: compact && role !== 'devrel' ? undefined : p.summary,
        url: p.url,
      })),
    },
    {
      id: 'awards',
      title: 'Awards',
      entries: (role === 'devrel'
        ? [...data.awards].sort((a, b) => {
            const rank = (award: typeof a) =>
              award.awarder === 'DevOps Dozen' ? 0 : award.awarder === 'Docker' ? 1 : 2;
            return rank(a) - rank(b);
          })
        : data.awards
      ).map((a) => ({
        title: a.title,
        detail: [a.awarder, a.date].filter(Boolean).join(' | '),
        text: compact && role !== 'devrel' ? undefined : a.summary,
        url: a.url,
      })),
    },
    {
      id: 'community',
      title: 'Community & Leadership',
      entries: (compact ? data.volunteer.slice(0, 5) : data.volunteer).map((v) => ({
        title: `${v.position} | ${v.organization}`,
        detail: dateRange(v.startDate, v.endDate),
        text: compact && role !== 'devrel' ? undefined : v.summary,
        url: v.url,
      })),
    },
    {
      id: 'speaking',
      title: 'Selected Speaking',
      footer: {
        text: 'For the full list of talks, visit ContainerSecurity.dev/talks.',
        url: 'https://containersecurity.dev/talks',
      },
      entries: (compact && role !== 'devrel'
        ? talks.slice(0, 2)
        : [...talks].sort((a, b) => (b.startDate ?? '').localeCompare(a.startDate ?? ''))
      ).map((p) => ({
        title: p.name,
        detail: `${p.entity} | ${p.country} | ${p.startDate}`,
        url: p.url,
      })),
    },
  ];
  if (!compact || role === 'devrel')
    sections.push({
      id: 'advocacy',
      title: 'Technical Advocacy Projects',
      entries: data.projects
        .filter((project) => project.type === 'Technical advocacy')
        .map((project) => ({
          title: project.name,
          text: project.description,
          url: project.url,
        })),
    });
  if (role === 'backend') {
    const selected = sections.filter((section) =>
      ['impact', 'experience', 'skills', 'education', 'publications', 'community'].includes(
        section.id,
      ),
    );
    for (const section of selected) {
      if (section.id === 'skills') {
        section.entries = data.meta.presentations.backend.skills.map((skill) => ({
          title: skill.name,
          text: skill.keywords.join(', '),
        }));
      }
      if (section.id === 'publications') {
        section.title = 'Publications';
        section.entries = bookEntries;
      }
      if (section.id === 'community') {
        section.title = 'Recognition';
        section.entries = section.entries.filter(
          (entry) => entry.title === 'Docker Captain | Docker',
        );
      }
      if (section.id === 'experience') {
        const overrides: Record<string, string[]> = data.meta.presentations.backend.workHighlights;
        const detailedEmployers = ['JobRad GmbH', 'Jodel', 'AppTec GmbH', 'Picnic Supermarkets'];
        section.entries = section.entries.map((entry, index) => {
          const job = data.work[index];
          const bullets = overrides[job.name] ?? job.highlights;
          return {
            ...entry,
            bullets: compact
              ? bullets?.slice(0, detailedEmployers.includes(job.name) ? 3 : 1)
              : bullets,
          };
        });
      }
    }
    selected.push({
      id: 'advocacy',
      title: 'Security Engineering Projects & Labs',
      entries: resume.meta.presentations.backend.projects,
    });
    const order = [
      'impact',
      'experience',
      'skills',
      'advocacy',
      'education',
      'publications',
      'community',
    ];
    return selected.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  }
  if (compact && role === 'devrel') {
    const selected = sections.filter((section) => section.id !== 'publications');
    for (const section of selected) {
      if (section.id === 'experience') {
        section.entries = section.entries.map((entry, index) => ({
          ...entry,
          bullets:
            index <= 2
              ? data.work[index].highlights
                  ?.filter((text) => !text.includes('90%'))
                  .slice(0, index === 0 ? 3 : 2)
              : index <= 4
                ? data.work[index].highlights?.slice(0, 1)
                : undefined,
        }));
      }
      if (section.id === 'awards') {
        section.entries = section.entries
          .filter((entry) => !entry.title.includes('Most Innovative'))
          .map((entry) => ({ ...entry, text: undefined }));
      }
      if (section.id === 'community') {
        section.entries = section.entries.map((entry, index) =>
          index < 2 ? entry : { ...entry, text: undefined },
        );
      }
      if (section.id === 'speaking') {
        // Distinct talk subjects, newest first, with no duplicate deliveries.
        section.entries = section.entries
          .filter(
            (entry, index, entries) =>
              entries.findIndex((other) => other.title === entry.title) === index,
          )
          .slice(0, 5);
      }
    }
    const order = [
      'impact',
      'experience',
      'education',
      'skills',
      'community',
      'advocacy',
      'awards',
      'speaking',
    ];
    return selected
      .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
      .map((section) => ({
        ...section,
        pageBreakBefore: section.id === 'skills',
      }));
  }
  if (role === 'devrel') {
    const order = [
      'impact',
      'awards',
      'publications',
      'advocacy',
      'community',
      'speaking',
      'skills',
      'experience',
      'education',
    ];
    return sections
      .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
      .map((section) => ({
        ...section,
        pageBreakBefore: compact && section.id === 'speaking',
      }));
  }
  return sections;
}
