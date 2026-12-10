import { Link } from 'react-router-dom';
import { SITE } from '../../data';
import { usePageMeta } from '../../usePageMeta';

const Privacy = () => {
  usePageMeta(
    'Privacy policy | LucrumWeb',
    'LucrumWeb collects contact details only when you email us, and sends extension alerts only if you opt in. We do not sell personal information.',
    '/privacy',
  );

  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Privacy</p>
          <h1>Privacy policy</h1>
          <p>Last updated December 9, 2026.</p>
        </div>
      </div>
      <div className="page">
        <div className="wrap prose">
          <h2>This website</h2>
          <p>
            If you email the studio, we receive whatever you include: your name, email address, phone number, and the message. We use that to reply and to do the work you asked about.
          </p>
          <p>
            The contact form on this site opens your email app. It does not store the message on lucrumweb.com. This website does not use third-party advertising or analytics.
          </p>
          <h2>Pokémon Deal Finder</h2>
          <p>
            The extension runs in your browser. Paid plans and alerts are optional. If you opt in to deal alerts, we send them by browser notification and by email from {SITE.alertsEmail}. That address is used only for alerts you opted into.
          </p>
          <p>
            Alert emails stop when you turn alerts off or when a Premium plan ends. To cancel, email {SITE.email} from the address on the plan.
          </p>
          <p>
            <Link className="text-link" to="/pokemon-deal-finder/privacy">Pokémon Deal Finder privacy policy</Link>
          </p>
          <h2>Selling data</h2>
          <p>We do not sell personal information.</p>
          <h2>Questions</h2>
          <p>
            LucrumWeb<br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />
            <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
          </p>
        </div>
      </div>
    </>
  );
};

export default Privacy;
