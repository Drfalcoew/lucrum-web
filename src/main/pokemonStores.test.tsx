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

test('landing page links Chrome as the primary install and Firefox as its sibling', () => {
  render(
    <MemoryRouter>
      <PokemonDealFinder />
    </MemoryRouter>,
  );

  const chromeLinks = screen.getAllByRole('link', { name: /Add to Chrome — Free/i });
  expect(chromeLinks).toHaveLength(2);
  chromeLinks.forEach((link) => {
    expectStoreLink(link, CHROME);
    expect(link.textContent).toContain('Chrome Web Store · Open listing');
    expect(link.className).toContain('is-primary');
  });

  const firefoxLinks = screen.getAllByRole('link', { name: /Add to Firefox — Free/i });
  expect(firefoxLinks).toHaveLength(2);
  firefoxLinks.forEach((link) => {
    expectStoreLink(link, FIREFOX);
    expect(link.textContent).toContain('Firefox Add-ons · Open listing');
    expect(link.className).toContain('is-secondary');
    expect(link.className).not.toContain('is-primary');
  });

  expect(screen.queryByText(/Pending review/i)).toBeNull();
  expect(screen.getByRole('link', { name: 'drew@lucrumweb.com' }).getAttribute('href')).toBe('mailto:drew@lucrumweb.com');
  expect(screen.getByRole('heading', { name: 'Add Pokémon Deal Finder to Chrome.' })).toBeTruthy();
});

test('homepage product card links Chrome and the live Firefox listing', () => {
  render(
    <MemoryRouter>
      <Products />
    </MemoryRouter>,
  );

  const chrome = screen.getAllByRole('link', { name: 'Chrome Web Store' })
    .find((link) => link.getAttribute('href') === CHROME);
  expect(chrome).toBeTruthy();
  expectStoreLink(chrome as HTMLElement, CHROME);
  expect(chrome?.className).toContain('store-chip');

  const firefox = screen.getByRole('link', { name: /Add to Firefox — Free/i });
  expectStoreLink(firefox, FIREFOX);
  expect(firefox.textContent).toContain('Firefox Add-ons · Open listing');
  expect(firefox.className).toContain('is-secondary');
  expect(screen.queryByText(/Pending review/i)).toBeNull();
  expect(screen.getByRole('link', { name: /Pokémon Deal Finder/i }).getAttribute('href')).toBe('/pokemon-deal-finder');
});
