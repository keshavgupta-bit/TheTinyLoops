import { Link } from 'react-router-dom';

const sectionLinks = ['home', 'products', 'about', 'contact'];

export default function Header({ cartCount, onCart, onLogin, user }) {
  return (
    <header>
      <Link className="logo" to="/" aria-label="TheTinyLoops home">TheTinyLoops</Link>
      <nav aria-label="Main navigation">
        <ul>
          {sectionLinks.map((id) => (
            <li key={id}><a href={`/#${id}`}>{id[0].toUpperCase() + id.slice(1)}</a></li>
          ))}
        </ul>
      </nav>
      <div className="header-actions">
        <button className="cart-icon" type="button" onClick={onCart} aria-label={`Open cart, ${cartCount} items`}>
          <i className="fas fa-shopping-cart" aria-hidden="true"></i><span id="cart-count">{cartCount}</span>
        </button>
        <button className="login-btn" type="button" onClick={onLogin}>
          <i className="fas fa-user" aria-hidden="true"></i> {user?.name || 'Login / Sign Up'}
        </button>
      </div>
    </header>
  );
}
