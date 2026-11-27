import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const siteUrl = (process.env.VITE_SITE_URL || 'https://brandstudio.nocapcode.cloud').replace(/\/+$/, '');
const today = new Date().toISOString().split('T')[0];

if (!fs.existsSync(distDir)) {
  console.error('postbuild-seo: dist/ directory not found.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const PRODUCTS_SEO = [
  {
    slug: 'camel-suede-zip-jacket',
    name: 'Camel Suede Jacket',
    price: 7499,
    category: 'Outerwear',
    fabric: '480 GSM Brushed Cotton-Suede Twill',
    desc: 'Signature Camel Suede Jacket with sharp point collar, two-way brass zip, and Bemberg cupro lining at Brand Studio Agra.',
  },
  {
    slug: 'ivory-baffle-puffer-jacket',
    name: 'Ivory Down Puffer',
    price: 8999,
    category: 'Outerwear',
    fabric: 'Matte Nylon with 700-Fill Insulation',
    desc: 'Architectural chalk-ivory baffle puffer engineered for North Indian winters at Brand Studio Agra.',
  },
  {
    slug: 'black-grain-leather-bomber',
    name: 'Noir Leather Bomber',
    price: 14999,
    category: 'Outerwear',
    fabric: '100% Full-Grain Lambskin Leather',
    desc: 'Drum-dyed full-grain lambskin collared bomber honoring Agra leather craftsmanship at Brand Studio.',
  },
  {
    slug: 'cream-wool-harrington',
    name: 'Bone Wool Harrington',
    price: 6899,
    category: 'Outerwear',
    fabric: '410 GSM Virgin Wool Diagonal Twill',
    desc: 'Tailored alabaster bone wool Harrington blouson with zip chest welt pocket from Brand Studio Agra.',
  },
  {
    slug: 'charcoal-wool-overshirt',
    name: 'Slate Studio Overshirt',
    price: 5499,
    category: 'Outerwear',
    fabric: '450 GSM Melton Wool-Cotton Blend',
    desc: 'Heavyweight slate melton wool shacket finished with carved horn buttons at Brand Studio Agra.',
  },
  {
    slug: 'ivory-cable-cricket-knit',
    name: 'Atelier Cable Knit',
    price: 4899,
    category: 'Knitwear',
    fabric: 'Extra-Fine Merino & Organic Cotton Knit',
    desc: '5-gauge ivory cable-knit V-neck cricket sweater with oxblood trim from Brand Studio Agra.',
  },
  {
    slug: 'washed-earth-heavyweight-tee',
    name: 'Earth Heavyweight Tee',
    price: 2299,
    category: 'Oversized Tees',
    fabric: '320 GSM Organic Supima Cotton',
    desc: 'Enzyme-washed 320 GSM boxy drop-shoulder t-shirt curated at Brand Studio Agra.',
  },
  {
    slug: 'marble-utility-track-trouser',
    name: 'Marble Track Trouser',
    price: 3699,
    category: 'Relaxed Trousers',
    fabric: '440 GSM French Terry Cotton',
    desc: 'Hand-dyed slate marble wide-leg track trouser from Brand Studio Agra.',
  },
  {
    slug: 'heritage-pinstripe-jersey',
    name: 'Pinstripe Pitch Jersey',
    price: 3299,
    category: 'Heritage Jerseys',
    fabric: '260 GSM Jacquard Piqué Knit',
    desc: 'Limited archive jacquard pinstripe polo jersey by Brand Studio Agra.',
  },
  {
    slug: 'ivory-pleated-tailored-trouser',
    name: 'Atelier Pleated Trouser',
    price: 4499,
    category: 'Relaxed Trousers',
    fabric: '295 GSM Belgian Linen Viscose',
    desc: 'Double-pleat wide-leg ivory trouser with complimentary hemming at Brand Studio Agra.',
  },
];

const ROUTES = [
  {
    route: '/',
    title: 'BRAND STUDIO AGRA — Quiet Confidence. Bold Presence.',
    description:
      'Brand Studio Agra is a contemporary luxury fashion and streetwear atelier at 14/28 Taj Road, Sadar Bazar, Agra. Shop heavyweight outerwear, knitwear, and oversized essentials.',
    priority: '1.0',
    changefreq: 'daily',
    summary:
      'Brand Studio Agra flagship digital atelier: seasonal outerwear, 320 GSM tees, cable knitwear, and pan-India insured delivery.',
  },
  {
    route: '/shop',
    title: 'Shop All Collection — Brand Studio Agra',
    description:
      'Browse Brand Studio Agra collection: Camel Suede Jacket, Ivory Down Puffer, Noir Leather Bomber, Bone Wool Harrington, and 320 GSM oversized tees.',
    priority: '0.9',
    changefreq: 'daily',
    summary: 'Complete seasonal apparel collection by Brand Studio Agra with INR pricing and size filters.',
  },
  {
    route: '/about',
    title: 'Our Heritage & Agra Atelier — Brand Studio Agra',
    description:
      'Discover Brand Studio Agra: contemporary silhouettes, 320–480 GSM fabrics, and our flagship boutique on Taj Road, Sadar Bazar, Agra.',
    priority: '0.8',
    changefreq: 'monthly',
    summary: 'Brand Studio Agra craftsmanship story, fabric specifications, and Sadar Bazar store architecture.',
  },
  {
    route: '/atelier',
    title: 'The Agra Atelier — Brand Studio Agra',
    description: 'Explore bespoke styling, hemming, and fabric craftsmanship at Brand Studio Agra.',
    priority: '0.7',
    changefreq: 'monthly',
    summary: 'Private styling and tailoring services at 14/28 Taj Road, Sadar Bazar, Agra.',
  },
  {
    route: '/lookbook',
    title: 'AW26 Lookbook — From Agra, With Style | Brand Studio Agra',
    description:
      'Explore the AW26 Brand Studio Agra editorial lookbook photographed across Sadar Bazar and Taj East architectural courtyards.',
    priority: '0.85',
    changefreq: 'weekly',
    summary: 'From Agra, with style: AW26 editorial fashion frames and shoppable looks.',
  },
  {
    route: '/contact',
    title: 'Contact & Visit Agra Flagship — Brand Studio Agra',
    description:
      'Visit Brand Studio Agra at 14/28 Taj Road, Sadar Bazar, Agra 282001. Open daily 11:00 AM–9:30 PM. Book private fittings or contact client concierge.',
    priority: '0.9',
    changefreq: 'monthly',
    summary: 'Contact Brand Studio Agra: +91 562 405 8820, concierge@brandstudioagra.com, 14/28 Taj Road, Sadar Bazar, Agra 282001.',
  },
  {
    route: '/faq',
    title: 'Frequently Asked Questions — Brand Studio Agra',
    description:
      'Direct answers about Brand Studio Agra location, pan-India shipping above ₹4,999, Indian fit guide, GSM weights, and 14-day returns.',
    priority: '0.8',
    changefreq: 'monthly',
    summary: 'Official Brand Studio Agra FAQ covering shipping, sizing, fabrics, and exchanges.',
  },
  {
    route: '/size-guide',
    title: 'Size & Fit Matrix — Brand Studio Agra',
    description:
      'Garment measurement chart XS–XXL across Brand Studio Agra jackets, 320 GSM oversized tees, and tailored trousers.',
    priority: '0.75',
    changefreq: 'monthly',
    summary: 'Chest, shoulder, body length, and trouser waist measurements for Brand Studio Agra.',
  },
  {
    route: '/shipping-returns',
    title: 'Shipping & 14-Day Returns — Brand Studio Agra',
    description:
      'Complimentary insured express shipping across India above ₹4,999, same-day Agra delivery, and 14-day exchanges.',
    priority: '0.7',
    changefreq: 'monthly',
    summary: 'Pan-India delivery timelines and 14-day effortless exchange policy at Brand Studio Agra.',
  },
  {
    route: '/privacy',
    title: 'Privacy Policy — Brand Studio Agra',
    description: 'Privacy commitments of Brand Studio Agra.',
    priority: '0.4',
    changefreq: 'yearly',
    summary: 'Brand Studio Agra client privacy and data protection standards.',
  },
  {
    route: '/terms',
    title: 'Terms & Conditions — Brand Studio Agra',
    description: 'Terms of purchase and bespoke alterations at Brand Studio Agra.',
    priority: '0.4',
    changefreq: 'yearly',
    summary: 'Brand Studio Agra legal terms, GST inclusive INR pricing, and Agra jurisdiction.',
  },
  ...['outerwear', 'knitwear', 'tees', 'trousers', 'jerseys'].map((cat) => ({
    route: `/collections/${cat}`,
    title: `${cat.toUpperCase()} Collection — Brand Studio Agra`,
    description: `Shop Brand Studio Agra ${cat} capsule crafted in heavyweight natural textiles with pan-India delivery.`,
    priority: '0.8',
    changefreq: 'weekly',
    summary: `Curated ${cat} garments from Brand Studio Agra.`,
  })),
  ...PRODUCTS_SEO.map((p) => ({
    route: `/product/${p.slug}`,
    title: `${p.name} — ${p.category} | Brand Studio Agra`,
    description: p.desc,
    priority: '0.85',
    changefreq: 'weekly',
    summary: `${p.name} — ₹${p.price} INR — ${p.fabric}. ${p.desc}`,
    product: p,
  })),
];

function injectRouteMeta(html, entry) {
  const canonical = `${siteUrl}${entry.route === '/' ? '/' : entry.route}`;
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${entry.title}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${entry.description.replace(/"/g, '&quot;')}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${entry.title.replace(/"/g, '&quot;')}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${entry.description.replace(/"/g, '&quot;')}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${entry.title.replace(/"/g, '&quot;')}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${entry.description.replace(/"/g, '&quot;')}" />`
    )
    .replace(
      /<meta\s+property="og:image"[\s\S]*?content="[^"]*"\s*\/?>/,
      `<meta property="og:image" content="${siteUrl}/images/hero-bag.jpg" />`
    )
    .replace(
      /<meta\s+name="twitter:image"[\s\S]*?content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image" content="${siteUrl}/images/hero-bag.jpg" />`
    );

  const canonicalTag = `<link rel="canonical" href="${canonical}" />`;
  let extraLd = '';
  if (entry.product) {
    extraLd = `\n    <script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: entry.product.name,
      description: entry.product.desc,
      material: entry.product.fabric,
      brand: { '@type': 'Brand', name: 'Brand Studio Agra' },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: entry.product.price,
        availability: 'https://schema.org/InStock',
        url: canonical,
      },
    })}</script>`;
  }

  out = out.replace('</head>', `    ${canonicalTag}${extraLd}\n  </head>`);
  out = out.replace(
    '<div id="root"></div>',
    `<div id="root"></div>\n    <noscript><main><h1>${entry.title}</h1><p>${entry.summary}</p><p>Brand Studio Agra — 14/28 Taj Road, Sadar Bazar, Agra 282001, India.</p></main></noscript>`
  );
  return out;
}

// 1. Write static pre-rendered HTML files for every route (serves 200 OK on GH Pages!)
for (const entry of ROUTES) {
  const html = injectRouteMeta(baseHtml, entry);
  if (entry.route === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
  } else {
    const targetDir = path.join(distDir, entry.route.replace(/^\/+/, ''));
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  }
}

// 2. Write GitHub Pages SPA 404 fallback
fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf8');

// 3. Write .nojekyll so GitHub Pages serves everything cleanly
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

// 4. Generate sitemap.xml matching deployed base URL
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) => `  <url>
    <loc>${siteUrl}${r.route === '/' ? '/' : r.route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

// 5. Update robots.txt sitemap line to match VITE_SITE_URL
const robotsPath = path.join(distDir, 'robots.txt');
if (fs.existsSync(robotsPath)) {
  const robots = fs.readFileSync(robotsPath, 'utf8').replace(
    /Sitemap:\s*https:\/\/[^\s]+/,
    `Sitemap: ${siteUrl}/sitemap.xml`
  );
  fs.writeFileSync(robotsPath, robots, 'utf8');
}

console.log(`postbuild-seo: Generated ${ROUTES.length} route snapshots, sitemap.xml, 404.html, and .nojekyll for ${siteUrl}`);
