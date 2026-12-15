import { Intro } from '@/components/common';
import { metadata } from '@/lib/seo';
export const generateMetadata = () =>
  metadata('Privacy Policy', 'Privacy Policy for aerabi.com.', '/privacy.html');
export default function Legal() {
  return (
    <>
      <Intro eyebrow="Site information" title="Privacy Policy" />
      <div
        className="wrap prose legal"
        dangerouslySetInnerHTML={{
          __html:
            '\n      \n      \n      <section>\n        <h2>Controller</h2>\n        <p>\n          Mohammad‑Ali A’râbi<br />\n          Freiburg im Breisgau, Germany<br />\n          E‑mail: <a href="mailto:mohammad-ali@aerabi.com">mohammad-ali@aerabi.com</a>\n        </p>\n      </section>\n      <section>\n        <h2>Hosting &amp; access logs</h2>\n        <p>\n          This site may be hosted on a third‑party provider. When you access the site, your browser may transmit data\n          such as IP address, date/time, referrer, user agent and pages viewed. These server logs are used to ensure the\n          site’s security and proper operation and are deleted or anonymized when no longer required. The legal basis is\n          Art. 6(1)(f) GDPR (legitimate interest in secure operation).\n        </p>\n      </section>\n      <section>\n        <h2>Contacting me</h2>\n        <p>\n          If you contact me by e‑mail, I will process your message to respond to your inquiry. The legal basis is Art.\n          6(1)(b) GDPR (performance of a contract or pre‑contractual measures) or Art. 6(1)(f) GDPR (legitimate interest\n          in responding to inquiries).\n        </p>\n      </section>\n      <section>\n        <h2>Embedded content &amp; external links</h2>\n        <p>\n          This website may link to external sites (e.g., LinkedIn, YouTube, Medium). When you follow these links, the\n          respective providers are responsible for the processing of personal data on their pages. Please consult their\n          privacy notices.\n        </p>\n      </section>\n      <section>\n        <h2>Your rights</h2>\n        <ul>\n          <li>Right of access (Art. 15 GDPR)</li>\n          <li>Right to rectification (Art. 16 GDPR)</li>\n          <li>Right to erasure (Art. 17 GDPR)</li>\n          <li>Right to restriction of processing (Art. 18 GDPR)</li>\n          <li>Right to data portability (Art. 20 GDPR)</li>\n          <li>Right to object (Art. 21 GDPR)</li>\n        </ul>\n        <p>\n          To exercise your rights, contact:\n          <a href="mailto:mohammad-ali@aerabi.com">mohammad-ali@aerabi.com</a>.\n        </p>\n      </section>\n      <section>\n        <h2>Changes to this policy</h2>\n        <p>\n          I may update this policy to reflect legal, technical or business developments. The updated policy will apply\n          from its publication on this page.\n        </p>\n        \n      </section>\n      \n    ',
        }}
      />
    </>
  );
}
