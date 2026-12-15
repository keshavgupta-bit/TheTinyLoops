import { useMemo } from 'react';

export default function CartSidebar({ cart, open, onToggle, onRemove, onQuantity, onCheckout }) {
  const { itemCount, total } = useMemo(() => cart.reduce(
    (summary, item) => ({
      itemCount: summary.itemCount + item.quantity,
      total: summary.total + item.price * item.quantity
    }),
    { itemCount: 0, total: 0 }
  ), [cart]);

  return (
    <aside className={`cart-sidebar${open ? ' active' : ''}`} aria-label="Shopping cart" aria-hidden={!open}>
      <div className="cart-header">
        <h3>Shopping Cart</h3>
        <button className="close-cart" type="button" onClick={onToggle} aria-label="Close cart">&times;</button>
      </div>
      <div className="cart-items">
        {cart.length === 0 ? <p className="empty-cart">Your cart is empty</p> : cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div className="cart-item-info">
              <h4>{item.name}</h4>
              <p>₹{item.price} x {item.quantity}</p>
              <div className="quantity-controls" aria-label={`${item.name} quantity`}>
                <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => onQuantity(item.id, -1)}>-</button>
                <span>{item.quantity}</span>
                <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => onQuantity(item.id, 1)}>+</button>
              </div>
            </div>
            <button className="cart-item-remove" type="button" aria-label={`Remove ${item.name}`} onClick={() => onRemove(item.id)}>
              <i className="fas fa-trash" aria-hidden="true"></i>
            </button>
          </div>
        ))}
      </div>
      <div className="cart-footer">
        <div className="cart-total"><span>Total ({itemCount}):</span><span>₹{total}</span></div>
        <button className="checkout-btn" type="button" onClick={onCheckout}>Checkout</button>
      </div>
    </aside>
  );
}
