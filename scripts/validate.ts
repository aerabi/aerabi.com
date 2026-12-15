import identity from '../data/identity.json';
import { validateIdentity } from '../lib/validate';
const errors = validateIdentity(identity, new Date(), process.argv.includes('--freshness'));
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else
  console.log(
    `Identity validation passed: ${identity.books.length} books, ${identity.awards.length} nominations, ${identity.sources.length} sources; reviewed ${identity.asOf}.`,
  );
