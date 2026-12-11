import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/#services', label: 'Services' },
  { to: '/#products', label: 'Products' },
  { to: '/getstarted', label: 'Packages' },
  { to: '/about', label: 'About' },
];

function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}

const Header = () => {
  const { pathname, hash } = useLocation();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const pokemonPage = pathname === '/pokemon-deal-finder'
    || pathname === '/pokemon-deal-finder/'
    || pathname === '/pokemon-deal-finder.html'
    || pathname === '/pokemon-deal-finder/index.html';
  const dcPage = pathname === '/dc-deal-finder'
    || pathname === '/dc-deal-finder/'
    || pathname === '/dc-deal-finder.html'
    || pathname === '/dc-deal-finder/index.html';
  const cinematic = pathname === '/' || pokemonPage || dcPage;
  const overlay = cinematic && !scrolled && !open;

  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const active = (label: string) => {
    if (label === 'Home') return pathname === '/' && hash === '';
    if (label === 'Services') return hash === '#services';
    if (label === 'Products') {
      return hash === '#products'
        || pokemonPage
        || dcPage
        || pathname.startsWith('/pokemon-deal-finder/')
        || pathname.startsWith('/dc-deal-finder/');
    }
    if (label === 'Packages') return pathname === '/getstarted';
    if (label === 'About') return pathname === '/about';
    return false;
  };

  return (
    <header className={overlay ? 'site-header is-overlay' : 'site-header is-solid'}>
      <div className="header-inner">
        <Link to="/" className="brand">
          <img src="/LW-icon.webp" alt="" width={46} height={46} />
          <span className="brand-name">LucrumWeb</span>
        </Link>
        <nav className="nav-desktop" aria-label="Primary">
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.end}
              className={active(link.label) ? 'nav-link is-active' : 'nav-link'}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-deep header-cta">Contact</Link>
        </nav>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="nav-toggle-bars" aria-hidden="true" />
        </button>
      </div>
      <nav id="site-menu" className={open ? 'nav-mobile is-open' : 'nav-mobile'} aria-label="Mobile" hidden={!open}>
        {links.map((link) => (
          <Link key={link.label} to={link.to}>{link.label}</Link>
        ))}
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
};

export default Header;
