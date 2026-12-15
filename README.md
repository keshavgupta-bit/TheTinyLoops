# TheTinyLoops

The original crochet storefront and product photos remain the customer homepage. Run `npm install`, `npm run dev`, `npm test`, and `npm run build`.

## Evaluation features

- The homepage retains the original products, header, cards, cart drawer, login UI, and cream/coral styling. Catalog search is debounced; category, maximum-price, sorting, wishlist, product detail, and paging controls are available.
- React Router handles the home, product detail, wishlist, GitHub viewer, and product management pages. `StoreProvider` shares cart, account display data, notifications, wishlist, and catalog state.
- Registration validates name, email, password length, and matching confirmation. The browser stores only the display name and email; this demo has no authentication backend and does not save passwords.
- The GitHub viewer uses the unauthenticated public API (no API key), validates the response, shows loading/error/empty states, and allows retries. Set `VITE_GITHUB_API_BASE` in a local `.env` only when using a compatible API endpoint; `.env.example` contains the public default.
- Product management supports create/read/update/delete and persists catalog changes in browser `localStorage` under `thetinyloops.products.v1`. Cart, account display data, and wishlist also persist locally. This is a client-side coursework persistence strategy, not a secure multi-user backend or payment system.
- Jest and React Testing Library cover cart interactions, registration validation, details routing, search, product persistence, and GitHub API handling.

Vercel SPA rewrites are in `vercel.json`; Netlify history fallback is in `public/_redirects`. Deploy the Vite production build from `dist`.
