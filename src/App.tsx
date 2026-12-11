import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Header from './main/components/header/Header';
import Footer from './main/components/footer/Footer';
import ContactBand from './main/components/sections/Contact';
import Home from './main/pages/home/Home';
import About from './main/pages/about/About';
import ContactPage from './main/pages/contact/Contact';
import GetStarted from './main/pages/get-started/GetStarted';
import Privacy from './main/pages/privacy/Privacy';
import PokemonDealFinder from './main/pages/pokemon/PokemonDealFinder';
import PokemonPrivacy from './main/pages/pokemon/PokemonPrivacy';
import DcDealFinder from './main/pages/dc/DcDealFinder';
import Profile from './main/components/profiles/Profile';
import NotFound from './main/pages/NotFound';
import ScrollToTop from './reusable-components/ScrollToTop';

const RestaurantDemo = lazy(() => import('./demos/demo-restaurant/DemoShell'));
const BarberDemo = lazy(() => import('./demos/demo-barber/DemoShell'));

const MarketingSite = () => (
  <div className="site">
    <a className="skip-link" href="#main">Skip to content</a>
    <Header />
    <main id="main" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Navigate to="/#services" replace />} />
        <Route path="/getstarted" element={<GetStarted />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/pokemon-deal-finder" element={<PokemonDealFinder />} />
        <Route path="/dc-deal-finder" element={<DcDealFinder />} />
        <Route path="/dc-deal-finder/" element={<DcDealFinder />} />
        <Route path="/dc-deal-finder.html" element={<DcDealFinder />} />
        <Route path="/dc-deal-finder/index.html" element={<DcDealFinder />} />
        <Route path="/pokemon-deal-finder/" element={<PokemonDealFinder />} />
        <Route path="/pokemon-deal-finder.html" element={<PokemonDealFinder />} />
        <Route path="/pokemon-deal-finder/index.html" element={<PokemonDealFinder />} />
        <Route path="/pokemon-deal-finder/privacy" element={<PokemonPrivacy />} />
        <Route path="/pokemon-deal-finder/privacy/" element={<PokemonPrivacy />} />
        <Route path="/pokemon-deal-finder/privacy.html" element={<PokemonPrivacy />} />
        <Route path="/profile/:id" element={<Profile />} />
        <Route path="/success" element={<Navigate to="/contact" replace />} />
        <Route path="/schedule" element={<Navigate to="/contact" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <ContactBand />
    <Footer />
  </div>
);

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <Suspense fallback={<p className="boot">Loading…</p>}>
      <Routes>
        <Route path="/demo/restaurant/*" element={<RestaurantDemo />} />
        <Route path="/demo/barbershop/*" element={<BarberDemo />} />
        <Route path="/*" element={<MarketingSite />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;
