import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { useDebouncedValue } from '../hooks/useDebouncedValue';

const PAGE_SIZE = 8;

export default function HomePage() {
  const { products, addToCart, wishlist, toggleWishlist } = useStore();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('default');
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebouncedValue(search);
  const categories = useMemo(() => [...new Set(products.map((product) => product.category))].sort(), [products]);
  const filteredProducts = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesSearch = !query || `${product.name} ${product.description}`.toLowerCase().includes(query);
      const matchesCategory = category === 'all' || product.category === category;
      const matchesPrice = maxPrice === '' || product.price <= Number(maxPrice);
      return matchesSearch && matchesCategory && matchesPrice;
    });
    if (sort === 'low') return filtered.sort((a, b) => a.price - b.price);
    if (sort === 'high') return filtered.sort((a, b) => b.price - a.price);
    return filtered;
  }, [products, debouncedSearch, category, maxPrice, sort]);
  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const pageProducts = filteredProducts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const resetPage = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  return (
    <main>
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Welcome to TheTinyLoops</h1>
          <p>Handmade Crochet Products with Love</p>
          <a href="#products" className="cta-btn" onClick={(event) => {
            event.preventDefault();
            document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
          }}>Shop Now</a>
        </div>
      </section>
      <section id="products" className="products-section">
        <h2>Our Products</h2>
        <p className="section-subtitle">Explore our collection of handmade crochet items</p>
        <div className="catalog-tools" aria-label="Product search and filters">
          <label>
            <span>Search products</span>
            <input type="search" value={search} onChange={(event) => resetPage(setSearch)(event.target.value)} placeholder="Search crochet products" />
          </label>
          <label>
            <span>Category</span>
            <select value={category} onChange={(event) => resetPage(setCategory)(event.target.value)}>
              <option value="all">All categories</option>
              {categories.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label>
            <span>Max price (₹)</span>
            <input type="number" min="0" value={maxPrice} onChange={(event) => resetPage(setMaxPrice)(event.target.value)} placeholder="Any price" />
          </label>
          <label>
            <span>Sort by price</span>
            <select value={sort} onChange={(event) => resetPage(setSort)(event.target.value)}>
              <option value="default">Featured</option>
              <option value="low">Low to high</option>
              <option value="high">High to low</option>
            </select>
          </label>
          <Link className="catalog-link" to="/wishlist">Wishlist ({wishlist.length})</Link>
        </div>
        {pageProducts.length ? (
          <div className="product-grid">
            {pageProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        ) : <p className="empty-state" role="status">No products match your search. Try another filter.</p>}
        {pageCount > 1 && (
          <nav className="pagination" aria-label="Product pages">
            <button type="button" disabled={page === 1} onClick={() => setPage((current) => current - 1)}>Previous</button>
            <span>Page {page} of {pageCount}</span>
            <button type="button" disabled={page === pageCount} onClick={() => setPage((current) => current + 1)}>Next</button>
          </nav>
        )}
      </section>
      <section id="about" className="about-section">
        <h2>About Us</h2>
        <p>At TheTinyLoops, we create beautiful handmade crochet products with passion and care. Each piece is crafted with love to bring warmth and joy to your life.</p>
      </section>
      <footer id="contact">
        <div className="footer-content">
          <div className="footer-section"><h3>TheTinyLoops</h3><p>Handmade with love</p></div>
          <div className="footer-section">
            <h3>Contact Us</h3>
            <p><i className="fas fa-envelope" aria-hidden="true"></i> thetinyloops@gmail.com</p>
            <p><i className="fas fa-phone" aria-hidden="true"></i> +91 86077 67087</p>
          </div>
          <div className="footer-section">
            <h3>Follow Us</h3>
            <div className="social-links">
              <a href="https://www.instagram.com/thetinyloops_/" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="https://www.reddit.com/user/thetinyloops_/" target="_blank" rel="noreferrer" aria-label="Reddit"><i className="fab fa-reddit"></i></a>
            </div>
          </div>
          <div className="footer-section feature-links">
            <h3>Explore</h3>
            <Link to="/github">GitHub Profile Viewer</Link>
            <Link to="/admin/products">Product Management</Link>
          </div>
        </div>
        <div className="footer-bottom"><p>&copy; 2024 TheTinyLoops. All rights reserved.</p></div>
      </footer>
    </main>
  );
}
