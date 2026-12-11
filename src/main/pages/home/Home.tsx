import Hero from '../../components/hero/Hero';
import Services from '../../components/sections/Services';
import Products from '../../components/sections/Products';
import About from '../../components/sections/About';
import { usePageMeta } from '../../usePageMeta';

const Home = () => {
  usePageMeta(
    'LucrumWeb | Advertising, marketing, and browser tools',
    'LucrumWeb is a California advertising and marketing firm. We build websites, produce video, and ship browser tools, including Pokémon Deal Finder and DC Deal Finder.',
    '/',
  );

  return (
    <>
      <Hero />
      <Services />
      <Products />
      <About />
    </>
  );
};

export default Home;
