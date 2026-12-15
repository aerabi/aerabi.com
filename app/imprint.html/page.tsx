import { Intro } from '@/components/common';
import { metadata } from '@/lib/seo';
export const generateMetadata = () =>
  metadata('Imprint', 'Imprint for aerabi.com.', '/imprint.html');
export default function Legal() {
  return (
    <>
      <Intro eyebrow="Site information" title="Imprint" />
      <div
        className="wrap prose legal"
        dangerouslySetInnerHTML={{
          __html:
            '\n      \n      \n      <section>\n        <h2>Responsible for this site</h2>\n        <p>\n          Mohammad‑Ali A’râbi<br />\n          Freiburg im Breisgau<br />\n          Germany\n        </p>\n        <p>\n          <span>Contact:</span><br />\n          E‑mail: <a href="mailto:mohammad-ali@aerabi.com">mohammad-ali@aerabi.com</a>\n        </p>\n      </section>\n      <section>\n        <h2>Accountability for content</h2>\n        <p>\n          The contents of these pages have been created with the utmost care. However, we cannot guarantee the contents’\n          accuracy, completeness, or timeliness. As a service provider we are responsible for our own content on these\n          pages in accordance with general laws. We are not obliged to monitor transmitted or stored external\n          information or to investigate circumstances indicating illegal activity. Obligations to remove or block the\n          use of information under general law remain unaffected.\n        </p>\n      </section>\n      <section>\n        <h2>Accountability for links</h2>\n        <p>\n          This website contains links to external websites of third parties. We have no influence on the contents of\n          those sites; therefore we cannot assume any liability for these external contents. The respective provider or\n          operator of the sites is always responsible for the contents of the linked pages. If we become aware of any\n          infringements of the law we will remove such links immediately.\n        </p>\n      </section>\n      <section>\n        <h2>Copyright</h2>\n        <p>\n          The content and works created by the site operator on these pages are subject to copyright. Duplication,\n          processing, distribution, or any form of commercialization of such material beyond the scope of copyright law\n          requires prior written consent.\n        </p>\n      </section>\n      \n    ',
        }}
      />
    </>
  );
}
