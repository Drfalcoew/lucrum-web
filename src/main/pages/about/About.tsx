import { Link } from 'react-router-dom';
import { usePageMeta } from '../../usePageMeta';

const pillars = [
  {
    title: 'Pokémon Deal Finder',
    copy: 'Estimated value, profit after eBay fees and shipping, and a deal score on Pokémon TCG listings.',
  },
  {
    title: 'DC Deal Finder',
    copy: 'A used car deal finder for Facebook Marketplace and OfferUp, with a profit meter, dealer blocking, and seller risk. It also covers phones, computers, and electronics.',
  },
  {
    title: 'More tools',
    copy: 'Other deal-finding tools are in progress. This site lists them when they are ready to install.',
  },
];

const About = () => {
  usePageMeta(
    'About LucrumWeb',
    'LucrumWeb is an independent maker of practical browser extensions and deal-finding tools, including Pokémon Deal Finder and DC Deal Finder.',
    '/about',
  );

  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <p className="eyebrow">About</p>
          <h1>LucrumWeb</h1>
          <p>An independent maker of practical browser extensions and deal-finding tools.</p>
        </div>
      </div>
      <div className="page">
        <div className="wrap">
          <p className="lede">
            LucrumWeb builds software you install and use. Pokémon Deal Finder checks eBay Pokémon TCG listings. DC Deal Finder checks used cars on Facebook Marketplace and OfferUp, and also phones, computers, and electronics.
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
