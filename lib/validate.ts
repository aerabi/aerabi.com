import type data from '@/data/identity.json';
export type Identity = typeof data;
export function validIsbn(value: string): boolean {
  const digits = value.replaceAll('-', '');
  return (
    /^\d{13}$/.test(digits) &&
    [...digits].reduce((sum, digit, i) => sum + Number(digit) * (i % 2 ? 3 : 1), 0) % 10 === 0
  );
}
export function validateIdentity(value: Identity, now = new Date(), freshness = false): string[] {
  const errors: string[] = [];
  const unique = (entries: { id: string }[], label: string) => {
    const ids = entries.map((item) => item.id);
    if (new Set(ids).size !== ids.length) errors.push(`Duplicate ${label} IDs`);
  };
  const date = (input: string) => {
    if (!/^\d{4}(?:-\d{2})?(?:-\d{2})?$/.test(input)) return false;
    const full = input.length === 4 ? `${input}-01-01` : input.length === 7 ? `${input}-01` : input;
    const parsed = new Date(`${full}T12:00:00Z`);
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === full;
  };
  if (!date(value.asOf) || !date(value.reviewBy) || value.reviewBy < value.asOf)
    errors.push('Invalid review dates');
  if (freshness && now.toISOString().slice(0, 10) > value.reviewBy)
    errors.push(`Profile review overdue: ${value.reviewBy}`);
  const sourceIds = new Set(value.sources.map((source) => source.id));
  for (const [label, entries] of Object.entries({
    sources: value.sources,
    profiles: value.profiles,
    credentials: value.credentials,
    books: value.books,
    awards: value.awards,
    talks: value.talks,
    publications: value.publications,
    projects: value.projects,
    coverage: value.coverage,
    cvRoles: value.cvRoles,
  }))
    unique(entries, label);
  for (const record of [
    value.person,
    value.newsletter,
    ...value.credentials,
    ...value.books,
    ...value.awards,
    ...value.talks,
    ...value.publications,
    ...value.projects,
    ...value.coverage,
  ]) {
    if (!record.sources.length) errors.push('Claim without sources');
    for (const source of record.sources)
      if (!sourceIds.has(source)) errors.push(`Unknown source: ${source}`);
  }
  const isbns: string[] = [];
  for (const book of value.books) {
    for (const isbn of [book.isbn, book.firstEdition?.isbn].filter((v): v is string =>
      Boolean(v),
    )) {
      if (!validIsbn(isbn)) errors.push(`Invalid ISBN: ${isbn}`);
      if (isbns.includes(isbn)) errors.push(`Duplicate ISBN: ${isbn}`);
      isbns.push(isbn);
    }
    if (!['published', 'early-access'].includes(book.status))
      errors.push(`Invalid book status: ${book.id}`);
    if (book.status === 'published' && !book.datePublished)
      errors.push(`Published book missing date: ${book.id}`);
    if (book.datePublished && (!date(book.datePublished) || book.datePublished > value.asOf))
      errors.push(`Invalid publication date: ${book.id}`);
    if (
      book.completion !== undefined &&
      (book.completion < 0 ||
        book.completion > 100 ||
        !book.completionAsOf ||
        !date(book.completionAsOf))
    )
      errors.push(`Invalid completion metadata: ${book.id}`);
    if (book.status === 'early-access' && book.completion === 100)
      errors.push(`Conflicting completion status: ${book.id}`);
  }
  const nominations = value.awards.filter((award) => award.year === 2026);
  if (nominations.length !== 4 || nominations.some((award) => award.status !== 'finalist'))
    errors.push(
      '2026 recognition must preserve four finalist nominations; update evidence before changing outcomes',
    );
  if (
    new Set(value.awards.map((award) => `${award.year}/${award.category}/${award.nominee}`))
      .size !== value.awards.length
  )
    errors.push('Duplicate nomination');
  for (const item of [...value.talks, ...value.publications])
    if (!date(item.date)) errors.push(`Invalid date: ${item.id}`);
  const publicBio = `${value.person.shortBio} ${value.person.longBio} ${value.credentials.map((item) => item.title).join(' ')}`;
  if (/(?<!former )Snyk Ambassador/i.test(publicBio))
    errors.push('Outdated current Snyk Ambassador claim');
  if (value.credentials.find((item) => item.id === 'snyk-ambassador')?.status !== 'former')
    errors.push('Snyk status must be former');
  if (
    new Set(value.cvRoles.map((role) => role.id)).size !== 3 ||
    !['backend', 'staff', 'devrel'].every((role) => value.cvRoles.some((item) => item.id === role))
  )
    errors.push('Missing CV variant');
  for (const item of value.coverage) {
    if (
      item.sources.some(
        (id) => value.sources.find((source) => source.id === id)?.kind === 'self-published',
      )
    )
      errors.push(`Self-published content classified as coverage: ${item.id}`);
  }
  for (const url of extractUrls(value)) {
    try {
      if (new URL(url).protocol !== 'https:') errors.push(`Non-HTTPS link: ${url}`);
    } catch {
      errors.push(`Invalid URL: ${url}`);
    }
    if (/https:\/\/(?:www\.|buy\.)?dockersecurity\.io/i.test(url))
      errors.push(`Legacy website branding: ${url}`);
  }
  return errors;
}
export function extractUrls(value: unknown): string[] {
  const found = new Set<string>();
  function visit(item: unknown) {
    if (typeof item === 'string' && /^https?:\/\//.test(item)) found.add(item);
    else if (Array.isArray(item)) item.forEach(visit);
    else if (item && typeof item === 'object') Object.values(item).forEach(visit);
  }
  visit(value);
  return [...found];
}
