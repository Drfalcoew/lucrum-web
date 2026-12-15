import { Link } from 'react-router-dom';
import { productImages } from '../../data';

const About = () => (
  <section className="section" id="about" aria-labelledby="about-heading">
    <div className="wrap about-grid">
      <div className="about-copy">
        <p className="eyebrow">About</p>
        <h2 id="about-heading">Software you install and use.</h2>
        <p className="lede">
          LucrumWeb is an independent maker of practical browser extensions and deal-finding tools. Pokémon Deal Finder and DC Deal Finder are ready to install. More tools are on the way.
        </p>
        <p>
          <Link className="text-link" to="/about">About LucrumWeb</Link>
        </p>
      </div>
      <figure className="about-photo about-product">
        <img
          src={productImages.promo.src}
          alt="Pokémon Deal Finder promo with a Charizard card and a plus $301 steal badge."
          width={productImages.promo.width}
          height={productImages.promo.height}
          loading="lazy"
        />
      </figure>
    </div>
  </section>
);

export default About;
