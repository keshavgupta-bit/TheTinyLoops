import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import AuthModal from './AuthModal';
import CartSidebar from './CartSidebar';
import Header from './Header';

export default function StoreLayout() {
  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const location = useLocation();
  const {
    cart, user, notification, removeFromCart, updateQuantity, clearCart, login, logout, notify
  } = useStore();
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  useEffect(() => {
    if (location.hash) {
      window.requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  const checkout = () => {
    if (!cart.length) {
      notify('Your cart is empty. Add some products first.');
      return;
    }
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    notify(`Thank you for your order! Total amount: ₹${total}`);
    clearCart();
    setCartOpen(false);
  };

  return (
    <>
      <Header cartCount={cartCount} onCart={() => setCartOpen((open) => !open)} onLogin={() => setLoginOpen(true)} user={user} />
      <Outlet />
      <CartSidebar
        cart={cart}
        open={cartOpen}
        onToggle={() => setCartOpen((open) => !open)}
        onRemove={removeFromCart}
        onQuantity={updateQuantity}
        onCheckout={checkout}
      />
      <AuthModal open={loginOpen} onClose={() => setLoginOpen(false)} onSuccess={login} user={user} onLogout={logout} />
      {notification && <div className="notification" role="status">{notification}</div>}
    </>
  );
}
