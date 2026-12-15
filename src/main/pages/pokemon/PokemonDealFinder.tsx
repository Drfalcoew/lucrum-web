import { Link } from 'react-router-dom';
import { SITE, STORE_URLS, pokemonFaqs, pokemonPlans, productImages } from '../../data';
import { usePageMeta } from '../../usePageMeta';
import { useEffect } from 'react';
import StudioBall from '../../components/StudioBall';

const description = 'Pokémon Deal Finder shows estimated value, profit after eBay fees and shipping, and a deal score on Pokémon TCG listings. Free, Basic, and Premium plans for Chrome and Firefox. New installs include a 7-day Premium trial.';

const CHROME = STORE_URLS.pokemonDealFinder.chrome;
const FIREFOX = STORE_URLS.pokemonDealFinder.firefox;

function ChromeInstall() {
  return (
    <a className="store-btn is-primary" href={CHROME} target="_blank" rel="noopener noreferrer">
      <strong>Add to Chrome — Free</strong>
      <small>Chrome Web Store · Open listing</small>
    </a>
  );
}

function FirefoxInstall() {
  return (
    <a className="store-btn is-secondary" href={FIREFOX} target="_blank" rel="noopener noreferrer">
      <strong>Add to Firefox — Free</strong>
      <small>Firefox Add-ons · Open listing</small>
    </a>
  );
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Pokémon Deal Finder',
  applicationCategory: 'BrowserApplication',
  operatingSystem: 'Chrome, Firefox',
  url: `${SITE.url}/pokemon-deal-finder`,
  description,
  offers: pokemonPlans.map((plan) => ({
    '@type': 'Offer',
    name: plan.name,
    price: plan.amount,
    priceCurrency: 'USD',
    description: plan.note,
    availability: 'https://schema.org/InStock',
  })),
  publisher: {
    '@type': 'Organization',
    name: 'LucrumWeb',
    url: SITE.url,
  },
};

const PokemonDealFinder = () => {
  usePageMeta('Pokémon Deal Finder | LucrumWeb', description, '/pokemon-deal-finder');

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'pdf-jsonld';
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <>
      <section className="hero product-hero" aria-labelledby="product-title">
        <div className="hero-media" aria-hidden="true">
          <img src="/ethereal_0_sm.webp" alt="" width={960} height={548} />
          <div className="hero-scrim" />
        </div>
        <div className="hero-copy">
          <div className="product-hero-layout">
            <div className="hero-panel">
              <StudioBall />
              <p className="eyebrow">Browser extension</p>
              <h1 id="product-title">Pokémon Deal Finder</h1>
              <p className="deck">
                On eBay Pokémon TCG listings, see the estimated market value, the profit after fees and shipping, and a deal score before you decide.
              </p>
              <div className="store-row">
                <ChromeInstall />
                <FirefoxInstall />
              </div>
              <p className="fine">Available on the Chrome Web Store and Firefox Add-ons.</p>
            </div>
            <figure className="glass-frame product-shot product-hero-shot">
              <img
                src={productImages.panel.src}
                alt="eBay listing for a Charizard card with the Pokémon Deal Finder panel showing a 96 steal score, fees, net profit, and a PSA grade curve."
                width={productImages.panel.width}
                height={productImages.panel.height}
              />
              <figcaption>Listing panel. Example card, not a promise of profit.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="features-heading">
        <div className="wrap">
          <p className="eyebrow">What it does</p>
          <h2 id="features-heading">The numbers, on the listing.</h2>
          <ul className="feature-list">
            <li>
              <strong>Listing panel</strong>
              Estimated value, profit after the eBay fee and shipping you set, and a deal score for the card you are viewing.
            </li>
            <li>
              <strong>Badges on search and carousels</strong>
              Basic and Premium add automatic badges while you scroll search results and carousels. Free checks a listing when you open it, up to 5 a day.
            </li>
            <li>
              <strong>Grade and condition</strong>
              Adjusts for PSA, BGS, and CGC slabs, and for raw cards in LP, MP, or HP. A slider overrides the detected grade.
            </li>
            <li>
              <strong>Alerts, if you want them</strong>
              Premium sends 1–2 hand-picked steal alerts a day by browser notification and by email from {SITE.alertsEmail}. Only if you opt in.
            </li>
          </ul>
          <div className="gallery">
            <figure className="glass-frame product-shot">
              <img
                src={productImages.badges.src}
                alt="eBay search results with deal score badges on Charizard, Blastoise, Venusaur, and Zapdos listings."
                width={productImages.badges.width}
                height={productImages.badges.height}
                loading="lazy"
              />
              <figcaption>Badges on search results as you scroll.</figcaption>
            </figure>
            <figure className="glass-frame product-shot shot-settings">
              <img
                src={productImages.settings.src}
                alt="Extension settings for eBay fee percent, shipping cost, target return, and minimum profit."
                width={productImages.settings.width}
                height={productImages.settings.height}
                loading="lazy"
              />
              <figcaption>Fee, shipping, and profit targets are yours to set.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section" id="plans" aria-labelledby="plans-heading" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eyebrow">Plans</p>
          <h2 id="plans-heading">Five checks free. Badges and alerts when you want them.</h2>
          <p className="lede">A new install includes 7 days of Premium. After that, Free is 5 card checks a day, on click, with no scrolling badges.</p>
          <div className="plan-grid three">
            {pokemonPlans.map((plan) => (
              <article key={plan.name} className={plan.featured ? 'plan-card is-featured' : 'plan-card'}>
                {plan.featured && <p className="plan-flag">Alerts</p>}
                <h3>{plan.name}</h3>
                <p className="price">{plan.price}</p>
                <p>{plan.note}</p>
                <ul>
                  {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <figure className="glass-frame product-shot product-plans-shot">
            <img
              src={productImages.plans.src}
              alt="Plans view with Free at $0, Basic at $6.99 per month, and Premium at $12.99 per month during a 7-day free trial."
              width={productImages.plans.width}
              height={productImages.plans.height}
              loading="lazy"
            />
            <figcaption>Free, Basic, and Premium. A new install includes 7 days of Premium.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-heading" style={{ paddingTop: 0 }}>
        <div className="wrap prose faq">
          <h2 id="faq-heading">Questions</h2>
          {pokemonFaqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
          <p>
            Alert email is sent from <a href={`mailto:${SITE.alertsEmail}`}>{SITE.alertsEmail}</a> only if you opt in.
            {' '}<Link to="/pokemon-deal-finder/privacy">Read the privacy policy</Link>.
          </p>
        </div>
      </section>

      <section className="install-band" aria-labelledby="install-heading">
        <div className="wrap install-cta">
          <p className="eyebrow">Install</p>
          <h2 id="install-heading">Add Pokémon Deal Finder to Chrome.</h2>
          <p className="install-lede">Free to install. A new install includes 7 days of Premium.</p>
          <div className="store-row">
            <ChromeInstall />
            <FirefoxInstall />
          </div>
          <p className="install-support">
            Support <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
      </section>
    </>
  );
};

export default PokemonDealFinder;
