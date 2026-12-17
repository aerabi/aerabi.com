import { Insignia } from '@/components/insignia';
import type { Metadata } from 'next';
import Link from 'next/link';
import localFont from 'next/font/local';
import { identity } from '@/lib/identity';
import './globals.css';

const blackletter = localFont({
  src: '../public/fonts/pirata-one.ttf',
  variable: '--font-blackletter',
  display: 'swap',
});
const oldPrint = localFont({
  src: '../public/fonts/im-fell-english-sc.ttf',
  variable: '--font-old-print',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(identity.url),
  title: {
    default: `${identity.person.name} · Engineer, Author, Advocate`,
    template: `%s · ${identity.person.name}`,
  },
  description: identity.person.shortBio,
  authors: [{ name: identity.person.name, url: identity.url }],
  icons: { icon: '/favicon.ico' },
};
export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${blackletter.variable} ${oldPrint.variable}`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link href="/" className="wordmark">
              <span className="brand-hat" aria-hidden="true" />
              aerabi<span className="wordmark-dot">.</span>
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/#about">About</Link>
              <Link href="/career">Career</Link>
              <Link href="/books">Books</Link>
              <Link href="/#speaking">Speaking</Link>
              <Link href="/press">Press</Link>
              <Link href="/#contact">
                <Insignia name="letter" /> Contact
              </Link>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="site-footer wrap">
          <div>
            <Link href="/" className="footer-name">
              {identity.person.name}
            </Link>
            <p>
              Engineer. Author. Advocate.
              <br />
              Freiburg im Breisgau, Germany.
            </p>
          </div>
          <nav aria-label="Footer">
            <Link href="/sources">Sources & profile data</Link>
            <Link href="/press">Press kit</Link>
            <a href="https://containersecurity.dev">ContainerSecurity.dev ↗</a>
            <Link href="/imprint.html">Imprint</Link>
            <Link href="/privacy.html">Privacy</Link>
          </nav>
          <p className="fine">
            © {identity.asOf.slice(0, 4)} · Profile reviewed {identity.asOf}
          </p>
        </footer>
      </body>
    </html>
  );
}
