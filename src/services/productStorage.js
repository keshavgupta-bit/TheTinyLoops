import { initialProducts } from '../data/products';

const STORAGE_KEY = 'thetinyloops.products.v1';

const isProduct = (value) => value
  && (typeof value.id === 'number' || typeof value.id === 'string')
  && typeof value.name === 'string'
  && typeof value.description === 'string'
  && Number.isFinite(value.price)
  && value.price >= 0
  && typeof value.image === 'string'
  && typeof value.category === 'string';

export function loadProducts() {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) return initialProducts;

  const parsed = JSON.parse(saved);
  if (!Array.isArray(parsed) || !parsed.every(isProduct)) {
    throw new Error('Saved product data is invalid. Clear the product data from local storage to recover.');
  }
  return parsed;
}

export function saveProducts(products) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}
