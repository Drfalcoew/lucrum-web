import { STORE_URLS, productImages, SITE } from '../../data';
import { usePageMeta } from '../../usePageMeta';
import { useEffect } from 'react';
import StudioCar from '../../components/StudioCar';

const description = 'DC Deal Finder is a used car deal finder for Facebook Marketplace and OfferUp, with a profit meter, dealer blocking, and seller risk. It also checks vehicles, phones, computers, and electronics.';

const STORE = STORE_URLS.dcDealFinder.chrome;

const points = [
  {
    title: 'Profit meter',
    copy: 'A profit meter on the Facebook Marketplace or OfferUp listing you are viewing.',
  },
  {
    title: 'Dealer blocking',
    copy: 'Dealer blocking on those marketplaces.',
  },
  {
    title: 'Seller risk',
    copy: 'Seller risk shown with the listing.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'DC Deal Finder',
  applicationCategory: 'BrowserApplication',
  operatingSystem: 'Chrome',
  url: `${SITE.url}/dc-deal-finder`,
  downloadUrl: STORE,
  image: `${SITE.url}${productImages.dcPromo.src}`,
  description,
  publisher: {
    '@type': 'Organization',
    name: 'LucrumWeb',
    url: SITE.url,
  },
};

const DcDealFinder = () => {
  usePageMeta('DC Deal Finder | LucrumWeb', description, '/dc-deal-finder');

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'dc-jsonld';
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <section className="hero product-hero" aria-labelledby="dc-title">
      <div className="hero-media" aria-hidden="true">
        <img src="/ethereal_0_sm.webp" alt="" width={960} height={548} />
        <div className="hero-scrim" />
      </div>
      <div className="hero-copy">
        <div className="split">
          <div className="hero-panel">
            <div className="car-lane">
              <StudioCar />
            </div>
            <p className="eyebrow">Used car deal finder</p>
            <h1 id="dc-title">DC Deal Finder</h1>
            <p className="deck">
              On Facebook Marketplace and OfferUp, check a used car with a profit meter, dealer blocking, and seller risk. The same check covers vehicles, phones, computers, and electronics.
            </p>
            <div className="store-row">
              <a className="store-btn" href={STORE} target="_blank" rel="noopener noreferrer">
                <strong>Chrome Web Store</strong>
                <small>Open listing</small>
              </a>
            </div>
            <p className="fine">
              The Chrome Web Store listing offers in-app purchases. Pricing is on the store page.
            </p>
          </div>
          <div className="dc-hero-side">
            <figure className="glass-frame product-shot dc-mark">
              <img
                src={productImages.dcPromo.src}
                alt="DC Deal Finder promo with a sports coupe and a profit meter for Marketplace and OfferUp."
                width={productImages.dcPromo.width}
                height={productImages.dcPromo.height}
              />
              <figcaption>Profit meter, dealer blocking, and seller risk on Marketplace and OfferUp.</figcaption>
            </figure>
            <ul className="dc-points">
              {points.map((point) => (
                <li key={point.title}>
                  <strong>{point.title}</strong>
                  <span>{point.copy}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DcDealFinder;
