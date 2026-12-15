import { Link } from 'react-router-dom';
import { SITE } from '../../data';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p>© {year} LucrumWeb</p>
        <nav className="footer-links" aria-label="Footer">
          <Link to="/">Home</Link>
          <Link to="/#products">Products</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/pokemon-deal-finder/privacy">Deal Finder privacy</Link>
        </nav>
        <p className="footer-support">
          Support <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
