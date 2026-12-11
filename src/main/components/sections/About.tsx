import { Link } from 'react-router-dom';

const About = () => (
  <section className="section" id="about" aria-labelledby="about-heading">
    <div className="wrap about-grid">
      <div className="about-copy">
        <p className="eyebrow">About</p>
        <h2 id="about-heading">A studio for the site and the tools.</h2>
        <p className="lede">
          LucrumWeb designs and builds websites, runs the marketing around them, and ships browser tools. Pokémon Deal Finder and DC Deal Finder are ready to install.
        </p>
        <p>
          <Link className="text-link" to="/about">More about the firm</Link>
        </p>
      </div>
      <figure className="about-photo">
        <img
          src="/digital_marketing.webp"
          alt="Two colleagues reviewing a laptop together in an office."
          width={1400}
          height={635}
          loading="lazy"
        />
      </figure>
    </div>
  </section>
);

export default About;
