import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Products from './components/sections/Products';
import { STORE_URLS } from './data';
import PokemonDealFinder from './pages/pokemon/PokemonDealFinder';

const CHROME = 'https://chromewebstore.google.com/detail/efpgagbihlklfjdapcnomcnnmgcdjjbd';
const FIREFOX = 'https://addons.mozilla.org/en-US/firefox/addon/pokemon-deal-finder-ebay/';
const PENDING = 'Firefox Add-ons · Pending review';

function expectStoreLink(link: HTMLElement, href: string) {
  expect(link.getAttribute('href')).toBe(href);
  expect(link.getAttribute('target')).toBe('_blank');
  expect(link.getAttribute('rel')).toBe('noopener noreferrer');
}

test('Pokémon Deal Finder store config keeps the Chrome listing and the unlinked Firefox URL', () => {
  expect(STORE_URLS.pokemonDealFinder.chrome).toBe(CHROME);
  expect(STORE_URLS.pokemonDealFinder.firefox).toBe(FIREFOX);
});

test('landing page links Chrome only and shows a non-link Firefox pending badge', () => {
  const { container } = render(
    <MemoryRouter>
      <PokemonDealFinder />
    </MemoryRouter>,
  );

  const chromeLinks = screen.getAllByRole('link', { name: /Add to Chrome — Free/i });
  expect(chromeLinks).toHaveLength(2);
  chromeLinks.forEach((link) => {
    expectStoreLink(link, CHROME);
    expect(link.textContent).toContain('Chrome Web Store · Open listing');
  });
  expect(screen.getAllByText(PENDING)).toHaveLength(2);
  expect(screen.queryByRole('link', { name: /Firefox/i })).toBeNull();
  expect(container.innerHTML).not.toContain('addons.mozilla.org');
  expect(container.innerHTML).not.toContain(FIREFOX);
  expect(screen.getByRole('link', { name: 'drew@lucrumweb.com' }).getAttribute('href')).toBe('mailto:drew@lucrumweb.com');
  expect(screen.getByRole('heading', { name: 'Add Pokémon Deal Finder to Chrome.' })).toBeTruthy();
});

test('homepage product card links Chrome and does not link Firefox Add-ons', () => {
  const { container } = render(
    <MemoryRouter>
      <Products />
    </MemoryRouter>,
  );

  const chrome = screen.getAllByRole('link', { name: 'Chrome Web Store' })
    .find((link) => link.getAttribute('href') === CHROME);
  expect(chrome).toBeTruthy();
  expectStoreLink(chrome as HTMLElement, CHROME);
  expect(screen.getByText(PENDING).tagName).toBe('SPAN');
  expect(screen.queryByRole('link', { name: /Firefox/i })).toBeNull();
  expect(container.innerHTML).not.toContain('addons.mozilla.org');
  expect(screen.getByRole('link', { name: /Pokémon Deal Finder/i }).getAttribute('href')).toBe('/pokemon-deal-finder');
});
