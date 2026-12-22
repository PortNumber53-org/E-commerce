# E-commerce Hub

## Goal

E-commerce Hub is a starter storefront for small shops that want a fast, low-cost online catalog on Cloudflare. It pairs a React and Vite frontend with a Cloudflare Worker backend, giving developers a simple base to turn into a real shop without managing servers. The current code is an early boilerplate, so its main value is a clean starting point for building a full store.

## Existing Features

- Product grid that shows a catalog of sample products with name, description, price, and image.

- Product cards with optional badges such as "Bestseller", "New", and "Sale".

- Live search box that filters products by name or description.

- "Add to Cart" button on each card with a short "Added!" confirmation state.

- Header cart counter that increases when a product is added.

- Responsive storefront layout with hero, product section, and footer.

- Cloudflare Worker route under `/api/` that returns JSON and serves static assets for all other paths.

- Vite + React + TypeScript toolchain with ESLint, Wrangler config, and one-command build and deploy scripts.

- Dark-friendly product card styling and reusable product data shape.

## Next Steps

- **Real product backend** — Move products out of the hardcoded `sampleProducts` array into a Cloudflare D1 database or KV store, with an admin API for creating and editing products.

- **Working cart and checkout** — Replace the cart counter with a persistent cart (items, quantities, totals) and add Stripe Checkout so visitors can actually pay.

- **Product detail pages** — Add routes for each product with image gallery, variants, stock status, and reviews; this raises trust and conversion.

- **Order management** — Store orders and send confirmation emails so shop owners can fulfill purchases and buyers get receipts.

- **Shop owner onboarding** — Add a setup flow where a merchant configures shop name, currency, shipping, and payment keys without editing code.

- **Search and filters** — Add category, price range, and sort controls on top of the current text search to help shoppers find items faster.

- **SEO and sharing** — Add per-product titles, descriptions, Open Graph tags, and a sitemap so links preview well and search engines index the shop.

- **Automated checks** — Add tests for product filtering and checkout flow, plus a CI job that runs lint, build, and type checks before deploy.
