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
        />
      </picture>
      <div className="hero-scrim" />
    </div>
    <div className="hero-copy">
      <div className="hero-panel">
        <p className="eyebrow">Independent software</p>
        <h1 id="hero-title">LucrumWeb</h1>
        <p className="deck">
          Practical browser extensions and deal-finding tools.
        </p>
        <div className="hero-actions">
          <a className="btn btn-light" href="#products">See the tools</a>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
