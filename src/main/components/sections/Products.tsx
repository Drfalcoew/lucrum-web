import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { catalog, productImages } from '../../data';
import StudioBall from '../StudioBall';

const Products = () => (
  <section className="section band" id="products" aria-labelledby="products-heading">
    <div className="wrap">
      <div className="section-intro">
        <p className="eyebrow">From the lab</p>
        <h2 id="products-heading">Tools we ship</h2>
        <p className="lede">
          Browser extensions built in the same shop as the client work. One is ready to look at. Two slots are still open.
        </p>
      </div>
      <div className="product-grid">
        {catalog.map((item) => {
          const inner = (
            <>
              {item.status === 'ready' ? (
                <>
                <StudioBall />
                <figure className="glass-frame">
                  <img
                    src={productImages.panel.src}
                    alt="Pokémon Deal Finder panel showing a Charizard estimate, profit after fees, and a deal score."
                    width={productImages.panel.width}
                    height={productImages.panel.height}
                    loading="lazy"
                  />
                </figure>
                </>
              ) : (
                <div className="soon-mark">Coming soon</div>
              )}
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
          if (item.id === 'pokemon-deal-finder') {
            return (
              <div key={item.id} className="product-stack">
                {card}
                <Link className="product-privacy" to="/pokemon-deal-finder/privacy">
                  Privacy policy
                </Link>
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
