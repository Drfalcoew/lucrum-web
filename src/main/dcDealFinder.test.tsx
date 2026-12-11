import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Products from './components/sections/Products';
import { STORE_URLS } from './data';
import DcDealFinder from './pages/dc/DcDealFinder';

const CHROME = 'https://chromewebstore.google.com/detail/dc-deal-finder/idddfdepflinbjemngidpblolnnpopnk';

function expectStoreLink(link: HTMLElement, href: string) {
  expect(link.getAttribute('href')).toBe(href);
  expect(link.getAttribute('target')).toBe('_blank');
  expect(link.getAttribute('rel')).toBe('noopener noreferrer');
}

test('DC Deal Finder store config points at the live listing', () => {
  expect(STORE_URLS.dcDealFinder.chrome).toBe(CHROME);
});

test('DC Deal Finder page links to the Chrome Web Store and does not invent pricing', () => {
  render(
    <MemoryRouter>
      <DcDealFinder />
    </MemoryRouter>,
  );

  expect(screen.getByRole('heading', { name: 'DC Deal Finder', level: 1 })).toBeTruthy();
  expect(screen.getByText('Used car deal finder')).toBeTruthy();
  expect(screen.getByText(/Facebook Marketplace and OfferUp/i)).toBeTruthy();
  expect(screen.getByText(/phones, computers, and electronics/i)).toBeTruthy();
  expect(screen.getByText('Profit meter')).toBeTruthy();
  expect(screen.getByText('Dealer blocking')).toBeTruthy();
  expect(screen.getByText('Seller risk')).toBeTruthy();
  expect(screen.getByRole('img', { name: 'DC Deal Finder promo with a sports coupe and a profit meter for Marketplace and OfferUp.' }).getAttribute('src')).toBe('/products/dc-deal-finder.png');
  expect(screen.getByText('Profit meter, dealer blocking, and seller risk on Marketplace and OfferUp.')).toBeTruthy();
  expect(screen.queryByText('Icon from the Chrome Web Store listing.')).toBeNull();
  expect(document.querySelector('.hero-panel .studio-car')).toBeTruthy();
  expectStoreLink(screen.getByRole('link', { name: /Chrome Web Store/i }), CHROME);
  expect(screen.queryByText(/\$/)).toBeNull();
  expect(screen.queryByText(/rating/i)).toBeNull();
  expect(screen.queryByText(/\busers\b/i)).toBeNull();
});

test('homepage card links to the DC Deal Finder page and the store listing', () => {
  render(
    <MemoryRouter>
      <Products />
    </MemoryRouter>,
  );

  expect(screen.getByRole('link', { name: /DC Deal Finder/i }).getAttribute('href')).toBe('/dc-deal-finder');
  const store = screen.getAllByRole('link', { name: 'Chrome Web Store' })
    .find((link) => link.getAttribute('href') === CHROME);
  expect(store).toBeTruthy();
  expectStoreLink(store as HTMLElement, CHROME);
  expect(screen.queryByText('Car Deal Finder')).toBeNull();
  expect(document.querySelector('.product-card .studio-car')).toBeTruthy();
  expect(document.querySelector('.product-card .car-lane')).toBeTruthy();
  expect(screen.getByRole('img', { name: /sports coupe and a profit meter/i }).getAttribute('src')).toBe('/products/dc-deal-finder.png');
});
