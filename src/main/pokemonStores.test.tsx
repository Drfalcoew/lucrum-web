import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Products from './components/sections/Products';
import { STORE_URLS } from './data';
import PokemonDealFinder from './pages/pokemon/PokemonDealFinder';

const CHROME = 'https://chromewebstore.google.com/detail/efpgagbihlklfjdapcnomcnnmgcdjjbd';
const FIREFOX = 'https://addons.mozilla.org/en-US/firefox/addon/pokemon-deal-finder-ebay/';

function expectStoreLink(link: HTMLElement, href: string) {
  expect(link.getAttribute('href')).toBe(href);
  expect(link.getAttribute('target')).toBe('_blank');
  expect(link.getAttribute('rel')).toBe('noopener noreferrer');
}

test('Pokémon Deal Finder store config points at the live listings', () => {
  expect(STORE_URLS.pokemonDealFinder.chrome).toBe(CHROME);
  expect(STORE_URLS.pokemonDealFinder.firefox).toBe(FIREFOX);
});

test('landing page store buttons open both listings in a new tab', () => {
  render(
    <MemoryRouter>
      <PokemonDealFinder />
    </MemoryRouter>,
  );

  screen.getAllByRole('link', { name: /Chrome Web Store/i }).forEach((link) => {
    expectStoreLink(link, CHROME);
  });
  screen.getAllByRole('link', { name: /Firefox Add-ons/i }).forEach((link) => {
    expectStoreLink(link, FIREFOX);
  });
});

test('homepage product card links to both listings in a new tab', () => {
  render(
    <MemoryRouter>
      <Products />
    </MemoryRouter>,
  );

  const chrome = screen.getAllByRole('link', { name: 'Chrome Web Store' })
    .find((link) => link.getAttribute('href') === CHROME);
  expect(chrome).toBeTruthy();
  expectStoreLink(chrome as HTMLElement, CHROME);
  expectStoreLink(screen.getByRole('link', { name: 'Firefox Add-ons' }), FIREFOX);
  expect(screen.getByRole('link', { name: /Pokémon Deal Finder/i }).getAttribute('href')).toBe('/pokemon-deal-finder');
});
