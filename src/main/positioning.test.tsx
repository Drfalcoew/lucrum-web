import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import Home from './pages/home/Home';
import About from './pages/about/About';

test('home, header, and footer do not pitch LucrumWeb as an agency', () => {
  render(
    <MemoryRouter>
      <Header />
      <Home />
      <Footer />
    </MemoryRouter>,
  );

  expect(screen.queryByRole('link', { name: 'Services' })).toBeNull();
  expect(screen.queryByRole('link', { name: 'Packages' })).toBeNull();
  expect(screen.queryByText(/Tell us what you want to build/i)).toBeNull();
  expect(screen.queryByText(/advertising and marketing/i)).toBeNull();
  expect(screen.queryByText(/the studio/i)).toBeNull();
  expect(screen.getByRole('heading', { name: 'LucrumWeb', level: 1 })).toBeTruthy();
  expect(screen.getByText('Practical browser extensions and deal-finding tools.')).toBeTruthy();
  expect(screen.getByRole('link', { name: 'drew@lucrumweb.com' }).getAttribute('href')).toBe('mailto:drew@lucrumweb.com');
});

test('about page describes an independent software maker', () => {
  render(
    <MemoryRouter>
      <About />
    </MemoryRouter>,
  );

  expect(screen.getByText('An independent maker of practical browser extensions and deal-finding tools.')).toBeTruthy();
  expect(screen.queryByRole('link', { name: 'Services' })).toBeNull();
  expect(screen.queryByText(/web design/i)).toBeNull();
  expect(screen.queryByText(/client work/i)).toBeNull();
});
