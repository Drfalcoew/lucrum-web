import { FormEvent, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SITE } from '../../data';
import { usePageMeta } from '../../usePageMeta';

const ContactPage = () => {
  const [params] = useSearchParams();
  const topic = params.get('topic') || params.get('package') || '';
  const [note, setNote] = useState('');

  usePageMeta(
    'Contact Drew Foster | LucrumWeb',
    'Email or call Drew Foster at LucrumWeb. Messages open in your email app and are not stored on this website.',
    '/contact',
  );

  const starter = useMemo(() => {
    if (!topic) return '';
    return `I'd like to talk about ${topic}.`;
  }, [topic]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const message = String(data.get('message') || '').trim();
    const subject = topic ? `LucrumWeb inquiry: ${topic}` : 'LucrumWeb project inquiry';
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : '',
      topic ? `Topic: ${topic}` : '',
      '',
      message,
    ].filter((line) => line !== '').join('\n');
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNote(`Your email app should open with this message addressed to ${SITE.email}. If it does not, copy the note and send it yourself.`);
  };

  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>Talk with Drew Foster.</h1>
          <p>Email or call. The form opens your own email app. This site does not store the message.</p>
        </div>
      </div>
      <div className="page">
        <div className="wrap split">
          <div>
            <div className="call-card">
              <h2>Direct</h2>
              <p className="lede">Drew Foster answers these.</p>
              <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
              <div className="stack">
                <a className="btn btn-deep" href={`mailto:${SITE.email}`}>Email Drew</a>
                <a className="btn btn-line" href={`tel:${SITE.phoneTel}`}>Call {SITE.phoneDisplay}</a>
              </div>
              <div className="social-row">
                {SITE.socials.map((social) => (
                  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
            <p className="fine">
              <Link to="/privacy">Privacy policy</Link>
            </p>
          </div>
          <form className="form-card" onSubmit={onSubmit} key={topic}>
            <h2>Draft a message</h2>
            <div className="form-row">
              <label className="field" htmlFor="name">
                Name
                <input id="name" name="name" autoComplete="name" required />
              </label>
              <label className="field" htmlFor="email">
                Email
                <input id="email" name="email" type="email" autoComplete="email" required />
              </label>
            </div>
            <label className="field" htmlFor="phone">
              Phone, if you want a call back
              <input id="phone" name="phone" type="tel" autoComplete="tel" />
            </label>
            <label className="field" htmlFor="message">
              Message
              <textarea id="message" name="message" required defaultValue={starter} />
            </label>
            <button className="btn btn-deep" type="submit">Open in email</button>
            <p className="form-note" role="status">{note}</p>
          </form>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
