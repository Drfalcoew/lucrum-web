import { Link } from 'react-router-dom';

const Hero = () => (
  <section className="hero" aria-labelledby="hero-title">
    <div className="hero-media">
      <picture>
        <source media="(max-width: 768px)" srcSet="/ethereal_0_sm.webp" />
        <img
          src="/ethereal_0.webp"
          alt="A bright marble hall of robed figures walking toward a glowing arch of circuitry and light."
          width={1792}
          height={1024}
          fetchPriority="high"
        />
      </picture>
      <div className="hero-scrim" />
    </div>
    <div className="hero-copy">
      <div className="hero-panel">
        <p className="eyebrow">Advertising and marketing</p>
        <h1 id="hero-title">LucrumWeb</h1>
        <p className="deck">
          Websites, video, and browser tools from a small California firm, with a direct line to Drew Foster.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-light" to="/contact">Start a project</Link>
          <a className="btn btn-ghost" href="#products">See the tools</a>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
