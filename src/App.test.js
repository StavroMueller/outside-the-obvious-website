import { render, screen, within } from '@testing-library/react';
import App from './App';
import { beforeTheShowImages } from './data/homeImages';

afterEach(() => {
  window.location.hash = '';
});

test('top nav links to the galleries, print room, merch and contact', () => {
  render(<App />);
  expect(screen.getByText('outside the obvious', { selector: '.nav-logo' })).toBeInTheDocument();
  const nav = screen.getByRole('navigation', { name: 'main navigation' });
  expect(within(nav).getByRole('link', { name: 'fashion' })).toHaveAttribute('href', '#/gallery/fashion');
  expect(within(nav).getByRole('link', { name: 'print room' })).toHaveAttribute('href', '#/print-room');
  expect(within(nav).getByRole('link', { name: 'merch' })).toHaveAttribute(
    'href',
    'https://outside-the-obvious-shop.fourthwall.com'
  );
  expect(within(nav).getByRole('link', { name: 'contact' })).toHaveAttribute('href', '#/contact');
});

test('homepage opens with the poem and keeps the poetic sections', () => {
  render(<App />);
  expect(screen.getByText(/^hairspray$/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: "let's talk" })).toHaveAttribute('href', '#/contact');
  expect(screen.getByText('midnight at main')).toBeInTheDocument();
});

test('homepage carries both bodies of work and the services link to them', () => {
  render(<App />);
  const headings = screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent);
  expect(headings.slice(0, 3)).toEqual(['backstage', 'at sea', 'editorial']);
  expect(screen.getByRole('link', { name: /i crew elissa/ })).toHaveAttribute('href', '#/#night-watch');
  expect(screen.getByRole('link', { name: /i shoot the hour/ })).toHaveAttribute('href', '#/#before-the-show');
  expect(screen.getByRole('heading', { level: 2, name: /night\s+watch/ })).toBeInTheDocument();
  expect(screen.getByText(/atelier actara/)).toBeInTheDocument();
  expect(screen.queryByText(/february 2025/)).not.toBeInTheDocument();
});

test('backstage gallery is drawn from the catalogued frames with alt text', () => {
  render(<App />);
  const alts = screen.getAllByRole('img').map((image) => image.getAttribute('alt'));
  expect(alts).toEqual(expect.arrayContaining(beforeTheShowImages.map((image) => image.alt)));
});

test('renders the print room page with the not-yet line for galleries without a link', () => {
  window.location.hash = '#/print-room';
  render(<App />);
  expect(screen.getByRole('heading', { name: 'the print room' })).toBeInTheDocument();
  expect(screen.getByText('new york fashion week', { selector: '.print-room-title' })).toBeInTheDocument();
  expect(screen.getAllByText(/not in the print room yet/).length).toBeGreaterThan(0);
});
