import assert from 'node:assert/strict';
import { test } from 'node:test';
import identity from '../data/identity.json';
import { validateIdentity, validIsbn } from '../lib/validate';
import { bookSchema, personSchema } from '../lib/seo';
import { parseRole, resumeSections } from '../lib/resume';
test('identity passes validation and retains valid ISBNs', () => {
  assert.deepEqual(validateIdentity(identity), []);
  assert.equal(validIsbn('978-3-9828298-6-9'), true);
  assert.equal(validIsbn('978-3-9828298-6-0'), false);
});
test('rejects duplicate records, missing evidence, and stale credentials', () => {
  const bad = structuredClone(identity);
  bad.books.push(bad.books[0]);
  bad.person.shortBio = 'Current Snyk Ambassador';
  bad.books[0].sources = ['invented'];
  assert.ok(validateIdentity(bad).some((error) => error.includes('Duplicate books')));
  assert.ok(validateIdentity(bad).some((error) => error.includes('Unknown source')));
  assert.ok(validateIdentity(bad).some((error) => error.includes('Outdated current')));
});
test('rejects wins, impossible dates, and unaudited recognition changes', () => {
  const bad = structuredClone(identity);
  bad.awards[0].status = 'winner';
  bad.talks[0].date = '2026-02-31';
  assert.ok(validateIdentity(bad).some((error) => error.includes('finalist nominations')));
  assert.ok(validateIdentity(bad).some((error) => error.includes('Invalid date')));
});
test('freshness review can fail independently of deterministic builds', () => {
  assert.ok(validateIdentity(identity, new Date('2027-02-01'), true).length > 0);
  assert.deepEqual(validateIdentity(identity, new Date('2027-02-01'), false), []);
});
test('schema uses one person ID and does not invent an SBX ISBN or publication date', () => {
  const sbx = bookSchema(identity.books.find((book) => book.id === 'sbx')!);
  assert.deepEqual(sbx.author, { '@id': personSchema()['@id'] });
  assert.equal('isbn' in sbx, false);
  assert.equal('datePublished' in sbx, false);
  assert.equal('award' in personSchema(), false);
});
test('CV role parsing and preserved role-specific section ordering', () => {
  assert.equal(parseRole('backend'), 'backend');
  assert.equal(parseRole(['staff', 'devrel']), 'general');
  assert.equal(parseRole('invalid'), 'general');
  assert.equal(resumeSections('backend')[1].id, 'experience');
  assert.equal(resumeSections('devrel')[1].id, 'awards');
  assert.ok(resumeSections('staff').find((section) => section.id === 'education'));
});
