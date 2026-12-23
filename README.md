# Boutique Chocolate Website

A responsive, elegant single-page storefront for a boutique artisan chocolate business, built with Vite, React, Tailwind CSS, and react-router-dom.

## Features

- **Hero** — welcoming brand tagline with rich, warm imagery
- **Product catalog** — truffles, artisan bars, and seasonal gift boxes with descriptions and pricing (static JSON data)
- **Our Story** — craftsmanship and quality-ingredient storytelling
- **Contact form** — inquiries for custom orders, events, and general questions
- **Responsive layout** — mobile-first navigation and grids with a luxury chocolate color palette

## Project structure

```
index.html            Vite entry HTML
src/main.jsx          React root
src/App.jsx           Routes: /, /products, /story, /contact
src/index.css         Tailwind layers + brand styles
src/components/       Header, Hero, ProductCatalog, OurStory, ContactForm
src/data/products.json Placeholder product catalog
src/__tests__/        Vitest + Testing Library component tests
smoke_test.py         Verifies scaffold files exist
```

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run preview  # preview the production build
```

## Tests

```bash
npm test         # Vitest component tests
python3 smoke_test.py
```

## Next steps

- Replace placeholder imagery and product copy with real assets
- Wire the contact form to a backend or email service
- Add a simple cart/checkout flow if online ordering is required
- Cross-device visual QA and accessibility review
