import { memo } from 'react';
import { Link } from 'react-router-dom';

function ProductCard({ product, onAdd, isWishlisted, onToggleWishlist }) {
  return (
    <article className="product-card">
      <button
        className={`wishlist-toggle${isWishlisted ? ' selected' : ''}`}
        type="button"
        aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}
        aria-pressed={isWishlisted}
        onClick={() => onToggleWishlist(product.id)}
      >
        <i className={`${isWishlisted ? 'fas' : 'far'} fa-heart`} aria-hidden="true"></i>
      </button>
      <Link to={`/products/${encodeURIComponent(product.id)}`} aria-label={`View ${product.name} details`}>
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
          onError={(event) => { event.currentTarget.src = '/images/WhatsApp%20Image%202026-04-12%20at%2016.27.02.jpeg'; }}
        />
      </Link>
      <div className="product-info">
        <h3><Link to={`/products/${encodeURIComponent(product.id)}`}>{product.name}</Link></h3>
        <p>{product.description}</p>
        <div className="product-price">
          <span>₹{product.price}</span>
          <button className="add-to-cart-btn" type="button" onClick={() => onAdd(product.id)}>
            <i className="fas fa-cart-plus" aria-hidden="true"></i> Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
