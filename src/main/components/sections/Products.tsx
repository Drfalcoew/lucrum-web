import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { CatalogCard, CatalogStoreLink, catalog, productImages } from '../../data';
import StudioBall from '../StudioBall';
import StudioCar from '../StudioCar';

function ProductVisual({ item }: { item: CatalogCard }) {
  if (item.id === 'pokemon-deal-finder') {
    return (
      <>
        <StudioBall />
        <figure className="glass-frame">
          <img
            className="product-promo"
            src={productImages.promo.src}
            alt="Pokémon Deal Finder promo with a Charizard card and a plus $301 steal badge."
            width={productImages.promo.width}
            height={productImages.promo.height}
            loading="lazy"
          />
        </figure>
      </>
    );
  }
  if (item.id === 'dc-deal-finder') {
    return (
      <>
        <div className="car-lane">
          <StudioCar />
        </div>
        <figure className="glass-frame">
          <img
            className="product-promo"
            src={productImages.dcPromo.src}
            alt="DC Deal Finder promo with a sports coupe and a profit meter for Marketplace and OfferUp."
            width={productImages.dcPromo.width}
            height={productImages.dcPromo.height}
            loading="lazy"
          />
        </figure>
      </>
    );
  }
  return <div className="soon-mark">Coming soon</div>;
}

function StoreList({ stores }: { stores: readonly CatalogStoreLink[] }) {
  return (
    <div className="product-stores">
      {stores.map((store) => {
        if (!store.href) return null;
        if (store.detail) {
          return (
            <a
              key={store.href}
              className="store-btn is-secondary"
              href={store.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>{store.name}</strong>
              <small>{store.detail}</small>
            </a>
          );
        }
        return (
          <a
            key={store.href}
            className="store-chip"
            href={store.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {store.name}
          </a>
        );
      })}
    </div>
  );
}

const Products = () => (
  <section className="section band" id="products" aria-labelledby="products-heading">
    <div className="wrap">
      <div className="section-intro">
        <p className="eyebrow">Tools</p>
        <h2 id="products-heading">Extensions</h2>
        <p className="lede">
          Practical browser extensions and deal-finding tools. Two are ready to install. More are on the way.
        </p>
      </div>
      <div className="product-grid">
        {catalog.map((item) => {
          const inner = (
            <>
              <ProductVisual item={item} />
              <p className="product-kicker">{item.kicker}</p>
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
              {item.href && <span className="card-more">View the extension</span>}
            </>
          );
          const card = item.href ? (
            <Link to={item.href} className="product-card">
              {inner}
            </Link>
          ) : (
            <article className="product-card is-soon">
              {inner}
            </article>
          );
          const stores = item.stores ?? [];
          if (stores.length > 0 || item.privacyHref) {
            return (
              <div key={item.id} className="product-stack">
                {card}
                {stores.length > 0 && <StoreList stores={stores} />}
                {item.privacyHref && (
                  <Link className="product-privacy" to={item.privacyHref}>
                    Privacy policy
                  </Link>
                )}
              </div>
            );
          }
          return (
            <Fragment key={item.id}>{card}</Fragment>
          );
        })}
      </div>
    </div>
  </section>
);

export default Products;
