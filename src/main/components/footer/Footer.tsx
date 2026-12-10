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
          <Link to="/#services">Services</Link>
          <Link to="/#products">Products</Link>
          <Link to="/getstarted">Packages</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/pokemon-deal-finder/privacy">Deal Finder privacy</Link>
        </nav>
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </div>
    </footer>
  );
};

export default Footer;
