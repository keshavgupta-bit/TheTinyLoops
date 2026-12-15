import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { initialProducts } from '../data/products';
import { loadProducts, saveProducts } from '../services/productStorage';

const StoreContext = createContext(null);

function readStorage(key, fallback, isValid) {
  try {
    const value = window.localStorage.getItem(key);
    if (!value) return fallback;
    const parsed = JSON.parse(value);
    return isValid(parsed) ? parsed : fallback;
  } catch (error) {
    console.error(`Unable to read ${key} from local storage.`, error);
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Unable to save ${key} to local storage.`, error);
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => {
    try {
      return loadProducts();
    } catch (error) {
      console.error('Unable to load saved products.', error);
      return initialProducts;
    }
  });
  const [cart, setCart] = useState(() => readStorage('thetinyloops.cart.v1', [], Array.isArray));
  const [user, setUser] = useState(() => readStorage('thetinyloops.user.v1', null,
    (value) => value === null || (typeof value.name === 'string' && typeof value.email === 'string')));
  const [wishlist, setWishlist] = useState(() => readStorage('thetinyloops.wishlist.v1', [], Array.isArray));
  const [notification, setNotification] = useState('');
  const notificationTimer = useRef(null);

  useEffect(() => {
    try {
      saveProducts(products);
    } catch (error) {
      console.error('Unable to save product changes.', error);
    }
  }, [products]);
  useEffect(() => writeStorage('thetinyloops.cart.v1', cart), [cart]);
  useEffect(() => writeStorage('thetinyloops.user.v1', user), [user]);
  useEffect(() => writeStorage('thetinyloops.wishlist.v1', wishlist), [wishlist]);
  useEffect(() => () => window.clearTimeout(notificationTimer.current), []);

  const notify = useCallback((message) => {
    setNotification(message);
    window.clearTimeout(notificationTimer.current);
    notificationTimer.current = window.setTimeout(() => setNotification(''), 3000);
  }, []);

  const addToCart = useCallback((id) => {
    const product = products.find((item) => item.id === id);
    if (!product) {
      notify('This product is no longer available.');
      return;
    }
    setCart((items) => {
      const currentItem = items.find((item) => item.id === id);
      return currentItem
        ? items.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...items, { ...product, quantity: 1 }];
    });
    notify(`Added "${product.name}" to cart!`);
  }, [notify, products]);

  const removeFromCart = useCallback((id) => {
    setCart((items) => items.filter((item) => item.id !== id));
    notify('Item removed from cart.');
  }, [notify]);

  const clearCart = useCallback(() => setCart([]), []);

  const updateQuantity = useCallback((id, change) => {
    setCart((items) => items
      .map((item) => item.id === id ? { ...item, quantity: Math.max(0, item.quantity + change) } : item)
      .filter((item) => item.quantity > 0));
  }, []);

  const toggleWishlist = useCallback((id) => {
    setWishlist((items) => {
      const removing = items.includes(id);
      notify(removing ? 'Removed from your wishlist.' : 'Added to your wishlist!');
      return removing ? items.filter((itemId) => itemId !== id) : [...items, id];
    });
  }, [notify]);

  const login = useCallback(({ name, email }) => {
    setUser({ name, email });
    notify(`Welcome to TheTinyLoops, ${name}!`);
  }, [notify]);

  const logout = useCallback(() => {
    setUser(null);
    notify('You have been signed out.');
  }, [notify]);

  const createProduct = useCallback((product) => {
    const newProduct = { ...product, id: `product-${Date.now()}` };
    setProducts((items) => [...items, newProduct]);
    notify('Product created successfully.');
  }, [notify]);

  const updateProduct = useCallback((id, changes) => {
    setProducts((items) => items.map((product) => product.id === id ? { ...product, ...changes } : product));
    notify('Product updated successfully.');
  }, [notify]);

  const deleteProduct = useCallback((id) => {
    setProducts((items) => items.filter((product) => product.id !== id));
    setWishlist((items) => items.filter((productId) => productId !== id));
    notify('Product deleted successfully.');
  }, [notify]);

  const value = useMemo(() => ({
    products, cart, user, wishlist, notification,
    addToCart, removeFromCart, updateQuantity, clearCart, toggleWishlist,
    login, logout, notify, createProduct, updateProduct, deleteProduct
  }), [
    products, cart, user, wishlist, notification, addToCart, removeFromCart,
    updateQuantity, clearCart, toggleWishlist, login, logout, notify, createProduct, updateProduct, deleteProduct
  ]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider.');
  return context;
}
