import { SITE } from '../../data';
import { usePageMeta } from '../../usePageMeta';

const Profile = () => {
  usePageMeta(
    'LucrumWeb',
    'Email drew@lucrumweb.com or call +1 909-358-5018.',
    '/profile/drew',
  );

  return (
    <div className="page">
      <div className="wrap">
        <article className="profile-card">
          <h1>LucrumWeb</h1>
          <p>Practical browser extensions and deal-finding tools.</p>
          <div className="profile-links">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
            <a href="https://www.instagram.com/lucrumweb/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
          <img className="qr" src="/drew-qr.svg" alt="QR code for the LucrumWeb profile page" width={180} height={180} />
        </article>
      </div>
    </div>
  );
};

export default Profile;
