import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import StoreLayout from './components/StoreLayout';
import HomePage from './pages/HomePage';

const ProductDetailsPage = lazy(() => import('./pages/ProductDetailsPage'));
const WishlistPage = lazy(() => import('./pages/WishlistPage'));
const GitHubPage = lazy(() => import('./pages/GitHubPage'));
const ProductManagementPage = lazy(() => import('./pages/ProductManagementPage'));

function NotFoundPage() {
  return <main className="content-page"><h1>Page not found</h1><p>The page you requested does not exist.</p><a className="back-link" href="/">Return to the shop</a></main>;
}

export default function App() {
  return (
    <Suspense fallback={<main className="content-page loading-state" role="status">Loading page...</main>}>
      <Routes>
        <Route element={<StoreLayout />}>
          <Route index element={<HomePage />} />
          <Route path="products/:productId" element={<ProductDetailsPage />} />
          <Route path="wishlist" element={<WishlistPage />} />
          <Route path="github" element={<GitHubPage />} />
          <Route path="admin/products" element={<ProductManagementPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
