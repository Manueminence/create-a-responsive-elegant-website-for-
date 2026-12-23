# Maison Cacao — Boutique Chocolate Website

A responsive, elegant single-page website for a boutique artisan chocolate business. It showcases the product catalog, tells the brand story, and provides a contact/inquiry form for custom orders, events, and general questions.

## Tech Stack

- **Vite** — build tooling and dev server
- **React 18** — UI library
- **Tailwind CSS** — utility-first, mobile-first styling
- **react-router-dom** — client-side routing between sections
- **Vitest + @testing-library/react** — unit tests

## Getting Started

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# run the unit test suite
npm test

# create a production build in dist/
npm run build

# preview the production build locally
npm run preview
```

## Project Structure

```
.
├── index.html                     # Vite HTML entry point
├── package.json
├── postcss.config.js
├── tailwind.config.js             # Brand palette, fonts, breakpoints
└── src
    ├── main.jsx                   # React root + router setup
    ├── App.jsx                    # Layout, routes, section composition
    ├── index.css                  # Tailwind directives + base styles
    ├── components
    │   ├── Header.jsx             # Responsive nav (mobile menu + desktop links)
    │   ├── Hero.jsx               # Full-width hero with brand tagline
    │   ├── ProductCatalog.jsx     # Categorized product grid with pricing
    │   ├── OurStory.jsx           # Craftsmanship and ingredient story
    │   └── ContactForm.jsx        # Custom order / inquiry form
    ├── data
    │   ├── products.json          # Static product catalog (truffles, bars, gift boxes)
    │   └── db.json                # Mock backend data used by the contact form
    └── __tests__
        ├── Header.test.jsx        # Navigation and responsive menu tests
        ├── ProductCatalog.test.jsx# Catalog rendering, categories, pricing tests
        └── smoke_test.py          # Optional end-to-end smoke check script
```

## Features

- **Hero section** with high-quality imagery placeholder and a welcoming brand tagline
- **Product catalog** grouped by type — truffles, artisan bars, and seasonal gift boxes — each with a description and price
- **Our Story** section highlighting chocolate-making craftsmanship and quality ingredients
- **Contact & inquiry form** for custom orders, events, and general questions
- **Responsive design** with a warm, rich color palette suited to a luxury chocolate brand

## Testing

The unit test suite covers the header navigation and the product catalog:

```bash
npm test
```

An optional smoke check script is included for verifying the built site end-to-end:

```bash
python3 src/__tests__/smoke_test.py
```

## Customization Notes

- **Imagery:** hero and product images are placeholders — swap them for real product photography in `src/components/Hero.jsx` and `src/data/products.json`.
- **Copy:** product descriptions and the brand story live in `src/data/products.json` and `src/components/OurStory.jsx`.
- **Palette:** brand colors and fonts are defined in `tailwind.config.js`.
- **Orders:** `ContactForm.jsx` currently posts to the mock endpoint in `src/data/db.json`; wire it to a real email or order service before going live.

## Roadmap

- Replace placeholder assets and copy with real brand content
- Connect the contact form to a real backend or email provider
- Add a shopping cart and checkout flow
