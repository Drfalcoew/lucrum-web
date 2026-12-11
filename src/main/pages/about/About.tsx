import { Link } from 'react-router-dom';
import { usePageMeta } from '../../usePageMeta';

const pillars = [
  {
    title: 'Web design and development',
    copy: 'Sites that state the offer clearly, load cleanly, and give a visitor one next step.',
  },
  {
    title: 'Marketing',
    copy: 'Video, search, and social pointed the same way, so the site and the campaign agree.',
  },
  {
    title: 'Browser tools',
    copy: 'Pokémon Deal Finder checks eBay Pokémon TCG listings. DC Deal Finder is a used car deal finder for Facebook Marketplace and OfferUp, and also covers phones, computers, and electronics.',
  },
];

const About = () => {
  usePageMeta(
    'About LucrumWeb',
    'LucrumWeb is a studio for web design and development, marketing, and browser tools, including Pokémon Deal Finder and DC Deal Finder.',
    '/about',
  );

  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="eyebrow">The studio</p>
          <h1>LucrumWeb</h1>
          <p>Web design and development, marketing, and the browser tools the studio ships.</p>
        </div>
      </div>
      <div className="page">
        <div className="wrap">
          <p className="lede">
            LucrumWeb is a studio. The client work is websites and the marketing around them. Pokémon Deal Finder is the studio's eBay tool for Pokémon TCG. DC Deal Finder, listed with it, is a used car deal finder for Facebook Marketplace and OfferUp.
          </p>
          <div className="service-grid" style={{ marginTop: '2rem' }}>
            {pillars.map((pillar, index) => (
              <article className="info-card" key={pillar.title}>
                <p className="plan-flag">0{index + 1}</p>
                <h2 className="pillar-title">{pillar.title}</h2>
                <p>{pillar.copy}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: '2rem' }}>
            <Link className="text-link" to="/#services">Services</Link>
            {' · '}
            <Link className="text-link" to="/pokemon-deal-finder">Pokémon Deal Finder</Link>
            {' · '}
            <Link className="text-link" to="/dc-deal-finder">DC Deal Finder</Link>
            {' · '}
            <Link className="text-link" to="/pokemon-deal-finder/privacy">Privacy policy</Link>
            {' · '}
            <Link className="text-link" to="/contact">Contact</Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default About;
