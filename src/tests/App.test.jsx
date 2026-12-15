import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { StoreProvider } from '../context/StoreContext';

function renderApp(initialEntry = '/') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <StoreProvider><App /></StoreProvider>
    </MemoryRouter>
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

test('cart preserves quantity, removal, and checkout behavior', async () => {
  renderApp();
  fireEvent.click(screen.getAllByRole('button', { name: /Add to Cart/ })[0]);
  fireEvent.click(screen.getByRole('button', { name: 'Open cart, 1 items' }));

  const cart = screen.getByRole('complementary', { name: 'Shopping cart' });
  expect(within(cart).getByText('₹400 x 1')).toBeInTheDocument();
  fireEvent.click(within(cart).getByRole('button', { name: 'Increase Crochet Doctor Doll quantity' }));
  expect(within(cart).getByText('₹400 x 2')).toBeInTheDocument();
  expect(within(cart).getByText('₹800')).toBeInTheDocument();

  fireEvent.click(within(cart).getByRole('button', { name: 'Remove Crochet Doctor Doll' }));
  expect(within(cart).getByText('Your cart is empty')).toBeInTheDocument();
  fireEvent.click(within(cart).getByRole('button', { name: 'Checkout' }));
  expect(await screen.findByText('Your cart is empty. Add some products first.')).toBeInTheDocument();
});

test('registration validates matching passwords and saves the account name', async () => {
  renderApp();
  fireEvent.click(screen.getByRole('button', { name: /Login \/ Sign Up/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Create account' }));
  fireEvent.change(screen.getByLabelText('Full Name'), { target: { value: 'Loop Maker' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'maker@example.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret12' } });
  fireEvent.change(screen.getByLabelText('Confirm Password'), { target: { value: 'different' } });
  fireEvent.click(screen.getByRole('button', { name: 'Register' }));
  expect(screen.getByRole('alert')).toHaveTextContent('Passwords do not match.');

  fireEvent.change(screen.getByLabelText('Confirm Password'), { target: { value: 'secret12' } });
  fireEvent.click(screen.getByRole('button', { name: 'Register' }));
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  expect(screen.getByRole('button', { name: /Loop Maker/ })).toBeInTheDocument();
  expect(JSON.parse(window.localStorage.getItem('thetinyloops.user.v1'))).toEqual({ name: 'Loop Maker', email: 'maker@example.com' });
});

test('product detail route renders its matching product', async () => {
  renderApp('/products/2');
  expect(await screen.findByRole('heading', { name: 'Ghost Keychain' })).toBeInTheDocument();
  expect(screen.getByText('₹80')).toBeInTheDocument();
});

test('search filters products and shows the empty state', async () => {
  renderApp();
  fireEvent.change(screen.getByRole('searchbox', { name: 'Search products' }), { target: { value: 'not in this collection' } });
  expect(await screen.findByText('No products match your search. Try another filter.')).toBeInTheDocument();
});

test('wishlist actions are reflected on the wishlist page', async () => {
  renderApp();
  fireEvent.click(screen.getByRole('button', { name: 'Add Ghost Keychain to wishlist' }));
  fireEvent.click(screen.getByRole('link', { name: 'Wishlist (1)' }));
  expect(await screen.findByRole('heading', { name: 'Your Wishlist' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Ghost Keychain' })).toBeInTheDocument();
});

test('product management creates, updates, and deletes a product', async () => {
  jest.spyOn(window, 'confirm').mockReturnValue(true);
  renderApp('/admin/products');
  expect(await screen.findByRole('heading', { name: 'Product Management' })).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Product name'), { target: { value: 'Test flower' } });
  fireEvent.change(screen.getByLabelText('Description'), { target: { value: 'A handmade flower' } });
  fireEvent.change(screen.getByLabelText('Price (₹)'), { target: { value: '90' } });
  fireEvent.change(screen.getByLabelText('Image URL or path'), { target: { value: '/images/flower.jpeg' } });
  fireEvent.change(screen.getByLabelText('Category'), { target: { value: 'Decor' } });
  fireEvent.click(screen.getByRole('button', { name: 'Create Product' }));
  expect(await screen.findByRole('heading', { name: 'Test flower' })).toBeInTheDocument();

  const product = screen.getByRole('heading', { name: 'Test flower' }).closest('.managed-product');
  fireEvent.click(within(product).getByRole('button', { name: 'Edit' }));
  fireEvent.change(screen.getByLabelText('Price (₹)'), { target: { value: '95' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }));
  expect(await screen.findByText('Decor · ₹95')).toBeInTheDocument();

  fireEvent.click(within(product).getByRole('button', { name: 'Delete' }));
  await waitFor(() => expect(screen.queryByRole('heading', { name: 'Test flower' })).not.toBeInTheDocument());
});
