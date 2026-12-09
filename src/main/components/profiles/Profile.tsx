import { Link, useParams } from 'react-router-dom';
import { SITE } from '../../data';
import { usePageMeta } from '../../usePageMeta';

const Profile = () => {
  const { id } = useParams();
  const isDrew = (id || '').toLowerCase() === 'drew';

  usePageMeta(
    isDrew ? 'Drew Foster | LucrumWeb' : 'Profile | LucrumWeb',
    isDrew
      ? 'Drew Foster, marketing and web development at LucrumWeb. Email drew@lucrumweb.com or call +1 909-358-5018.'
      : 'This LucrumWeb profile is not available.',
    isDrew ? '/profile/drew' : '/profile',
  );

  if (!isDrew) {
    return (
      <div className="page">
        <div className="wrap prose">
          <h1>This profile is not available.</h1>
          <p><Link to="/profile/drew">Drew Foster’s card</Link></p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="wrap">
        <article className="profile-card">
          <img className="avatar" src="/headshots/drew.jpg" alt="Drew Foster" width={800} height={800} />
          <h1>{SITE.person}</h1>
          <p>{SITE.title}</p>
          <p>{SITE.location}</p>
          <p>Tap below to connect.</p>
          <div className="profile-links">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
            <a href="https://www.instagram.com/lucrumweb/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
          <p>Share this card</p>
          <img className="qr" src="/drew-qr.svg" alt="QR code for https://lucrumweb.com/profile/drew" width={180} height={180} />
        </article>
      </div>
    </div>
  );
};

export default Profile;
