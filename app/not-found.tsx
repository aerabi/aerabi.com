import Link from 'next/link';
import { Intro } from '@/components/common';
export default function NotFound() {
  return (
    <div className="error-page">
      <Intro eyebrow="404 / Not found" title="This page isn’t here.">
        <p>
          <Link href="/">Return to the homepage</Link>, or find{' '}
          <Link href="/career">career information</Link> and <Link href="/books">books</Link>.
        </p>
      </Intro>
    </div>
  );
}
