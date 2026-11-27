# BRAND STUDIO AGRA — Ecommerce Storefront & Digital Atelier

Contemporary luxury apparel & tailored streetwear storefront built with **React + TypeScript + Vite + Tailwind CSS v4 + GSAP ScrollTrigger**, engineered for **320px Mobile to 4K (3840px) Desktop**, bidirectional scroll choreography, **SEO + GEO + AEO**, and zero-config **GitHub Pages** deployment.

## Folder Structure

```
brand-studio/
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD pipeline
├── public/
│   ├── favicon.svg                # Brand Studio BS monogram icon
│   ├── images/                    # Self-hosted studio & editorial photography
│   ├── llms.txt                   # GEO standard discovery manifest for LLMs
│   ├── llms-full.txt              # Complete catalog, specs, & FAQ knowledge base
│   ├── manifest.webmanifest       # PWA metadata
│   └── robots.txt                 # Crawler & AI search directives
├── scripts/
│   └── postbuild-seo.mjs          # Generates route snapshots, sitemap.xml, 404.html, .nojekyll
├── src/
│   ├── animations/gsapMotion.ts   # Bidirectional GSAP + ScrollTrigger (top->bottom & bottom->top)
│   ├── components/                # Shared luxury UI (Header, Footer, ProductCard, CartDrawer, SearchOverlay, QuickViewModal, ValuePillars, NewsletterSection, ScrollNavigator)
│   ├── context/StoreContext.tsx   # Persistent Cart, Wishlist, Promo codes (STUDIO10), Toast state
│   ├── data/catalog.ts            # Products, Categories, Lookbooks, FAQs, Agra store metadata
│   ├── pages/                     # Home, Shop, ProductDetail, About, Lookbook, Contact, Checkout, Wishlist, FAQ, SizeGuide, Shipping/Privacy/Terms, 404
│   ├── seo/SeoHead.tsx            # Dynamic per-route meta tags, canonical links, OG/Twitter, JSON-LD
│   └── styles/index.css           # Tailwind v4 tokens & fluid 4K-to-mobile clamp typography
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
npm run build
```

## GitHub Pages Deployment (`brandstudio.nocapcode.cloud`)

1. Push this repository to GitHub (`main` branch).
2. `public/CNAME` is pre-configured with `brandstudio.nocapcode.cloud` (automatically copied into `dist/CNAME`).
3. Configure DNS at your domain registrar (`nocapcode.cloud`) with a `CNAME` record for `brandstudio` pointing to `<your-github-username>.github.io`.
4. Go to **Repository Settings -> Pages -> Build and deployment -> Source** and select **GitHub Actions**, then set Custom Domain to `brandstudio.nocapcode.cloud` (and enable **Enforce HTTPS**).
5. On every push to `main`, `.github/workflows/deploy.yml` builds with `VITE_BASE_PATH=/` and `VITE_SITE_URL=https://brandstudio.nocapcode.cloud`, pre-renders 26 static SEO route snapshots (`dist/<route>/index.html` + `404.html`), generates `sitemap.xml`, and deploys to GitHub Pages.

## Off-Site Actions Recommended to Maximize #1 Rankings (SEO + GEO + AEO)

Code alone establishes technical, schema, and semantic readiness; pairing it with these off-site actions drives #1 rankings on Google, Bing, ChatGPT Search, Perplexity, and Google AI Overviews:

1. **Custom Domain DNS & HTTPS**: Verify `https://brandstudio.nocapcode.cloud` has Enforce HTTPS active in GitHub Pages Settings.
2. **Google Business Profile (Critical for Agra Local SEO)**: Verify *Brand Studio Agra* at `14/28 Taj Road, Sadar Bazar, Agra 282001` with authentic store photos, hours, and verified client reviews.
3. **Google Search Console & Bing Webmaster Tools**: Submit `https://brandstudio.nocapcode.cloud/sitemap.xml` immediately after launch and verify indexing.
4. **Authentic Editorial Press & Reviews**: Feature client reviews with verified structured ratings and build local press / Indian streetwear lookbook mentions back to your canonical URL.
