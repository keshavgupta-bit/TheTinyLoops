import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

export default function WishlistPage() {
  const { products, wishlist, addToCart, toggleWishlist } = useStore();
  const savedProducts = products.filter((product) => wishlist.includes(product.id));

  return (
    <main className="content-page">
      <h1>Your Wishlist</h1>
      {savedProducts.length ? (
        <div className="product-grid">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={addToCart} isWishlisted onToggleWishlist={toggleWishlist} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>Your wishlist is empty.</p>
          <Link to="/">Explore the crochet collection</Link>
        </div>
      )}
    </main>
  );
}
