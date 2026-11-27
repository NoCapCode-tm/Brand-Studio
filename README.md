# BRAND STUDIO AGRA — Ecommerce Storefront & Digital Atelier

Contemporary men's clothing & streetwear storefront built with **React 18 + JSX + CSS Modules + Vite + GSAP ScrollTrigger + `react-helmet-async` + SSR Hydration**, engineered for **320px Mobile to 4K (3840px) Desktop**, **SEO + GEO + AEO**, and **GitHub Pages** deployment (`brandstudio.nocapcode.cloud`).

## Store Key Details
- **Address:** 25/34 A/15, Fatehabad Rd, near Gopaldas, Tajganj, Agra, Uttar Pradesh 282001 (Near Rominus Pizza, opposite Zudio and Lenskart)
- **Hours:** Monday–Sunday, 11:30 AM – 9:30 PM
- **Phone / WhatsApp / DM:** `+91 84494 53335` (`8449453335`)
- **Offerings:** Men's shirts, oversized t-shirts, jeans, denim jackets, trousers/cargos, and festive/partywear
- **Payments:** Credit cards, debit cards, and NFC mobile payments

## Folder Structure

```
brand-studio/
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD pipeline
├── public/
│   ├── 404.html                   # GitHub Pages SPA path redirect fallback
│   ├── CNAME                      # brandstudio.nocapcode.cloud
│   ├── favicon.svg                # BS monogram icon
│   ├── images/                    # Self-hosted studio & editorial photography
│   ├── llms.txt                   # GEO standard discovery manifest for AI search
│   ├── llms-full.txt              # Complete catalog, store details & FAQ knowledge base
│   ├── manifest.webmanifest       # PWA metadata
│   └── robots.txt                 # Search & AI search crawler directives
├── scripts/
│   └── postbuild-seo.mjs          # SSR renders every route via dist-ssr, injects Helmet head & sitemap.xml
├── src/
│   ├── animations/gsapMotion.js   # Bidirectional GSAP + ScrollTrigger (top->bottom & bottom->top)
│   ├── components/                # Pure .jsx + .module.css components (Header, Footer, LuxurySelect, ProductCard, CartDrawer, etc.)
│   ├── context/StoreContext.jsx   # Hydration-safe Cart, Wishlist, Promo codes (STUDIO10)
│   ├── data/catalog.js            # Products, Categories, Lookbooks, FAQs & store info
│   ├── pages/                     # Pure .jsx + .module.css pages (Home, Shop, ProductDetail, About, Lookbook, Contact, Checkout, Wishlist, InfoPages, 404)
│   ├── seo/SeoHead.jsx            # React Helmet Async metadata & JSON-LD manager
│   ├── styles/global.css          # CSS tokens, resets & 4K-to-mobile clamp utilities
│   ├── App.jsx                    # Shared route tree
│   ├── entry-server.jsx           # SSR render entry (renderToString + StaticRouter + HelmetProvider)
│   └── main.jsx                   # Client entry (hydrateRoot on pre-rendered routes / createRoot in dev)
└── vite.config.js
```

## Local Development & Production Build

```bash
npm install
npm run dev
npm run build
```

## GitHub Pages Deployment (`brandstudio.nocapcode.cloud`)

1. Push this repository to GitHub (`main` branch).
2. `public/CNAME` is pre-configured with `brandstudio.nocapcode.cloud`.
3. Add a `CNAME` DNS record (`brandstudio` -> `<your-github-username>.github.io`) on `nocapcode.cloud`.
4. Go to **Repository Settings -> Pages -> Build and deployment -> Source** and select **GitHub Actions**, then enable **Enforce HTTPS**.
5. On every push to `main`, `.github/workflows/deploy.yml` runs `npm run build` (building client assets, SSR rendering 26 static route snapshots with `react-helmet-async`, and generating `sitemap.xml` + `404.html`) and deploys to GitHub Pages.
