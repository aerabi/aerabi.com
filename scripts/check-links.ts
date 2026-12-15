import { mkdir, writeFile, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import identity from '../data/identity.json';
import resume from '../data/resume.json';
import { extractUrls } from '../lib/validate';
type Result = {
  url: string;
  status: number | null;
  result: 'ok' | 'broken' | 'unverified';
  destination?: string;
  error?: string;
};
async function sourceLinks(directory: string): Promise<string[]> {
  const links: string[] = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) links.push(...(await sourceLinks(path)));
    else if (/\.tsx?$/.test(path)) {
      const content = await readFile(path, 'utf8');
      links.push(...(content.match(/https?:\/\/[^\s"'<>`{}]+/g) ?? []));
    }
  }
  return links;
}
const literals = (await Promise.all(['app', 'components', 'lib'].map(sourceLinks))).flat();
const urls = [...new Set([...extractUrls(identity), ...extractUrls(resume), ...literals])].filter(
  (url) => !['aerabi.com', 'schema.org'].includes(new URL(url).hostname),
);
const results: Result[] = [];
for (let offset = 0; offset < urls.length; offset += 4) {
  await Promise.all(
    urls.slice(offset, offset + 4).map(async (url) => {
      try {
        const response = await fetch(url, {
          signal: AbortSignal.timeout(15000),
          headers: { 'User-Agent': 'aerabi.com-link-check/1.0' },
          redirect: 'follow',
        });
        await response.body?.cancel();
        const result = response.ok
          ? 'ok'
          : [404, 410].includes(response.status)
            ? 'broken'
            : 'unverified';
        results.push({ url, status: response.status, result, destination: response.url });
        console.log(`${response.status} ${result} ${url}`);
      } catch (error) {
        results.push({
          url,
          status: null,
          result: 'unverified',
          error: error instanceof Error ? error.message : String(error),
        });
        console.log(`UNVERIFIED ${url}`);
      }
    }),
  );
}
await mkdir('reports', { recursive: true });
await writeFile(
  'reports/external-links.json',
  JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2),
);
const broken = results.filter((item) => item.result === 'broken');
console.log(
  `${results.length} links: ${broken.length} broken; ${results.filter((item) => item.result === 'unverified').length} unverified (blocked, timed out, or unavailable). HTTP success does not verify claims or page content.`,
);
if (
  broken.length ||
  (process.argv.includes('--strict') && results.some((item) => item.result === 'unverified'))
)
  process.exitCode = 1;
