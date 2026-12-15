import { initialProducts } from '../data/products';
import { loadProducts, saveProducts } from '../services/productStorage';

beforeEach(() => window.localStorage.clear());

test('returns the original crochet catalog until a custom catalog is saved', () => {
  expect(loadProducts()).toEqual(initialProducts);
});

test('persists and validates product changes', () => {
  const customCatalog = [...initialProducts, {
    id: 'custom-1', name: 'Custom flower', description: 'A new flower', price: 99, image: '/flower.jpg', category: 'Decor'
  }];
  saveProducts(customCatalog);
  expect(loadProducts()).toEqual(customCatalog);

  window.localStorage.setItem('thetinyloops.products.v1', JSON.stringify([{ name: 'invalid' }]));
  expect(() => loadProducts()).toThrow('Saved product data is invalid.');
});
