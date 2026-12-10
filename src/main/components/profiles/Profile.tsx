import { SITE } from '../../data';
import { usePageMeta } from '../../usePageMeta';

const Profile = () => {
  usePageMeta(
    'LucrumWeb',
    'Contact the LucrumWeb studio at drew@lucrumweb.com or +1 909-358-5018.',
    '/profile/drew',
  );

  return (
    <div className="page">
      <div className="wrap">
        <article className="profile-card">
          <h1>LucrumWeb</h1>
          <p>Web design, marketing, and browser tools.</p>
          <div className="profile-links">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
            <a href="https://www.instagram.com/lucrumweb/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
          <p>Share the studio</p>
          <img className="qr" src="/drew-qr.svg" alt="QR code for the LucrumWeb profile page" width={180} height={180} />
        </article>
      </div>
    </div>
  );
};

export default Profile;
