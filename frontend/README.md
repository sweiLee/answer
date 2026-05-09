# E-commerce Product Detail Page (PDP)

A React + TypeScript product detail page with variant selection, quantity control, and add-to-cart flow.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (port 3000) |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm test` | Run unit tests |
| `npm run test:watch` | Run tests in watch mode |

## Project Structure

```
src/
├── api/                  # Mock API layer
│   ├── productApi.ts     # Product detail API (simulated)
│   └── cartApi.ts        # Add-to-cart API (simulated)
├── components/           # UI components
│   ├── CartBadge.tsx     # Shopping cart icon with count
│   ├── ProductImage.tsx  # Product image with lazy loading
│   ├── ProductInfo.tsx   # Main product details & interaction logic
│   ├── VariantSelector.tsx   # Chip-style variant picker
│   ├── QuantityControl.tsx   # +/- quantity stepper
│   ├── AddToCartButton.tsx   # Add-to-cart with feedback
│   └── ProductDescription.tsx # Static description section
├── data/
│   └── product.json      # Mock product data (Pixel 9 Pro)
├── hooks/
│   ├── useProduct.ts     # Product fetch hook (loading/error/data)
│   └── useCart.ts        # Cart state hook
├── types/
│   └── product.ts        # TypeScript type definitions
├── App.tsx               # Root component
├── App.css               # All styles
├── main.tsx              # Entry point
└── vite-env.d.ts         # Vite type declarations
```

## Features

- **Variant selection**: 2 dimensions (Color × Storage), 12 SKUs total
- **Dynamic price & stock**: Updates immediately on variant change
- **Smart disabled options**: Variants that lead to out-of-stock combos are greyed out
- **Quantity stepper**: Min 1, max = available stock, resets on variant change
- **Add to cart**: Loading spinner, success/error feedback, cart badge in header
- **State handling**: Loading skeleton, API error with retry, out-of-stock indicator
- **TypeScript**: Strict mode, full type coverage
- **Unit tests**: Vitest + React Testing Library
- **Analytics stub**: `add_to_cart` event logged to console
- **Lazy loading**: Product images use `loading="lazy"`

## Mock API Behavior

Both APIs simulate real network conditions:

- Random delay: 300–1500 ms
- 10% chance of random failure (to test error handling)
- Cart increments are tracked in memory

To use real endpoints, replace the functions in `src/api/`.

## Assumptions

- Product data is static JSON (in production, fetched from a backend API)
- Cart state is session-only (not persisted across page reloads)
- Product images are placeholder URLs from placehold.co
- Single product page (hardcoded product ID `pixel-9-pro`)
