import { Link } from 'react-router-dom';

const About = () => (
  <section className="section" id="about" aria-labelledby="about-heading">
    <div className="wrap about-grid">
      <div className="about-copy">
        <p className="eyebrow">About</p>
        <h2 id="about-heading">A small firm, with the work in house.</h2>
        <p className="lede">
          LucrumWeb is an advertising and marketing firm. We take the site, the video, and the promotion around them, so you can stay with your customers. We also ship our own tools, starting with Pokémon Deal Finder.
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
