import Hero from '../../components/hero/Hero';
import Products from '../../components/sections/Products';
import About from '../../components/sections/About';
import { usePageMeta } from '../../usePageMeta';

const HOME_TITLE = 'LucrumWeb | Browser extensions and deal-finding tools';
const HOME_DESCRIPTION = 'LucrumWeb makes practical browser extensions and deal-finding tools, including Pokémon Deal Finder and DC Deal Finder.';

const Home = () => {
  usePageMeta(HOME_TITLE, HOME_DESCRIPTION, '/');

  return (
    <>
      <Hero />
      <Products />
      <About />
    </>
  );
};

export default Home;
