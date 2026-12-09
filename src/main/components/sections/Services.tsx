import { Link } from 'react-router-dom';
import { services } from '../../data';

const icons = [
  <svg key="web" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 8h18M8 18v2M6 20h12" /></svg>,
  <svg key="ai" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /><circle cx="12" cy="12" r="3.2" /></svg>,
  <svg key="video" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10l5-3v10l-5-3z" /></svg>,
  <svg key="rise" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 16l5-5 3.5 3.5L20 7" /><path d="M14 7h6v6" /></svg>,
  <svg key="support" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 13a7 7 0 0 1 14 0" /><rect x="3" y="13" width="4" height="6" rx="1" /><rect x="17" y="13" width="4" height="6" rx="1" /><path d="M12 19v1.5a2 2 0 0 0 2 2H15" /></svg>,
  <svg key="budget" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="8" /><path d="M12 7v10M9.5 9.5c.6-.8 1.5-1.2 2.5-1.2 1.6 0 2.6.9 2.6 2.1S13.6 12.4 12 12.4s-2.6.8-2.6 2.1 1 2.2 2.6 2.2c1 0 1.9-.4 2.5-1.1" /></svg>,
];

const Services = () => (
  <section className="section" id="services" aria-labelledby="services-heading">
    <div className="wrap">
      <div className="section-intro">
        <p className="eyebrow">Services</p>
        <h2 id="services-heading">What we do</h2>
        <p className="lede">
          Six offers. Each one is scoped so you know what you are buying before the work starts.
        </p>
      </div>
      <div className="service-grid">
        {services.map((service, index) => (
          <Link
            key={service.title}
            className="service-card"
            to={`/contact?topic=${encodeURIComponent(service.title)}`}
          >
            <span className="service-index">0{index + 1}</span>
            <span className="service-icon">{icons[index]}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="card-more">Ask about this</span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
