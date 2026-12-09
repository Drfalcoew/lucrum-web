import { Link, useLocation } from 'react-router-dom';
import { SITE } from '../../data';

const Contact = () => {
  const { pathname } = useLocation();
  if (pathname === '/contact') return null;

  return (
    <section className="section band contact-band" id="contact" aria-labelledby="contact-heading">
      <div className="wrap">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-heading">Tell Drew what you want to build.</h2>
          <p className="lede">
            A site, a video, or a question about the extensions. You will reach {SITE.person} directly.
          </p>
          <p className="contact-person">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
          </p>
          <div className="contact-actions">
            <a className="btn btn-light" href={`mailto:${SITE.email}?subject=LucrumWeb%20project%20inquiry`}>
              Email Drew
            </a>
            <Link className="btn btn-ghost" to="/contact">Write a message</Link>
          </div>
        </div>
        <div>
          <p className="eyebrow">Elsewhere</p>
          <div className="social-row">
            {SITE.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
