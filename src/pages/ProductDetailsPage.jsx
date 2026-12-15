import { Link, useParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const { products, addToCart, wishlist, toggleWishlist } = useStore();
  const product = products.find((item) => String(item.id) === productId);

  if (!product) {
    return <main className="content-page"><h1>Product not found</h1><p>This product may have been removed from the collection.</p><Link className="submit-btn inline-button" to="/">Back to the shop</Link></main>;
  }

  const isWishlisted = wishlist.includes(product.id);
  return (
    <main className="content-page product-detail">
      <Link to="/" className="back-link">← Back to the collection</Link>
      <div className="detail-layout">
        <img src={product.image} alt={product.name} />
        <div>
          <p className="detail-category">{product.category}</p>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <p className="detail-price">₹{product.price}</p>
          <div className="detail-actions">
            <button className="add-to-cart-btn" type="button" onClick={() => addToCart(product.id)}>Add to Cart</button>
            <button className="wishlist-action" type="button" aria-pressed={isWishlisted} onClick={() => toggleWishlist(product.id)}>
              {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
