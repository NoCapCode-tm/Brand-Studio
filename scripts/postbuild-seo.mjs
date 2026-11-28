import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const distDir = path.resolve(process.cwd(), 'dist');
const ssrDir = path.resolve(process.cwd(), 'dist-ssr');
const siteUrl = (process.env.VITE_SITE_URL || 'https://brandstudio.nocapcode.cloud').replace(/\/+$/, '');
const basePath = process.env.VITE_BASE_PATH || '/';
const today = new Date().toISOString().split('T')[0];

if (!fs.existsSync(distDir) || !fs.existsSync(ssrDir)) {
  console.error('postbuild-seo: dist/ or dist-ssr/ directory missing.');
  process.exit(1);
}

const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const ssrEntryFile = fs.readdirSync(ssrDir).find((f) => f.startsWith('entry-server') && f.endsWith('.js'));
if (!ssrEntryFile) {
  console.error('postbuild-seo: compiled SSR entry-server.js not found in dist-ssr/.');
  process.exit(1);
}

const { render } = await import(pathToFileURL(path.join(ssrDir, ssrEntryFile)).href);

const PRODUCT_SLUGS = [
  'camel-suede-zip-jacket',
  'ivory-baffle-puffer-jacket',
  'black-grain-leather-bomber',
  'cream-wool-harrington',
  'charcoal-wool-overshirt',
  'ivory-cable-cricket-knit',
  'washed-earth-heavyweight-tee',
  'marble-utility-track-trouser',
  'heritage-pinstripe-jersey',
  'ivory-pleated-tailored-trouser',
];

const STATIC_ROUTES = [
  { route: '/', priority: '1.0', changefreq: 'daily' },
  { route: '/shop', priority: '0.9', changefreq: 'daily' },
  { route: '/about', priority: '0.8', changefreq: 'monthly' },
  { route: '/atelier', priority: '0.7', changefreq: 'monthly' },
  { route: '/lookbook', priority: '0.85', changefreq: 'weekly' },
  { route: '/contact', priority: '0.9', changefreq: 'monthly' },
  { route: '/faq', priority: '0.8', changefreq: 'monthly' },
  { route: '/size-guide', priority: '0.75', changefreq: 'monthly' },
  { route: '/shipping-returns', priority: '0.7', changefreq: 'monthly' },
  { route: '/privacy', priority: '0.4', changefreq: 'yearly' },
  { route: '/terms', priority: '0.4', changefreq: 'yearly' },
  ...['outerwear', 'knitwear', 'tees', 'trousers', 'jerseys'].map((cat) => ({
    route: `/collections/${cat}`,
    priority: '0.8',
    changefreq: 'weekly',
  })),
  ...PRODUCT_SLUGS.map((slug) => ({
    route: `/product/${slug}`,
    priority: '0.85',
    changefreq: 'weekly',
  })),
];

function buildRouteHtml(routePath) {
  const { html: appHtml, helmet } = render(routePath, basePath);
  const headTags = [
    helmet?.title?.toString() ?? '',
    helmet?.meta?.toString() ?? '',
    helmet?.link?.toString() ?? '',
    helmet?.script?.toString() ?? '',
  ]
    .filter(Boolean)
    .join('\n    ');

  let out = templateHtml
    .replace('<!--helmet-head-->', headTags)
    .replace('<div id="root"><!--ssr-outlet--></div>', `<div id="root" data-ssr-route="${routePath}">${appHtml}</div>`);

  if (helmet?.htmlAttributes?.toString()) {
    out = out.replace(/<html[^>]*>/, `<html ${helmet.htmlAttributes.toString()}>`);
  }

  return out;
}

// 1. Pre-render every indexable route with SSR + Helmet tags for instant HTTP 200 & hydrateRoot
// Write both /<route>/index.html (trailing-slash) and /<route>.html (extensionless preview/CDN match)
for (const entry of STATIC_ROUTES) {
  const renderedHtml = buildRouteHtml(entry.route);
  if (entry.route === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), renderedHtml, 'utf8');
  } else {
    const cleanRel = entry.route.replace(/^\/+/, '');
    const targetDir = path.join(distDir, cleanRel);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), renderedHtml, 'utf8');

    const flatHtmlPath = path.join(distDir, `${cleanRel}.html`);
    fs.mkdirSync(path.dirname(flatHtmlPath), { recursive: true });
    fs.writeFileSync(flatHtmlPath, renderedHtml, 'utf8');
  }
}

// 2. Ensure GitHub Pages 404.html exists from public/404.html (and adjust segment keep count if subpath)
const gh404Path = path.join(distDir, '404.html');
if (fs.existsSync(gh404Path) && basePath !== '/') {
  const segments = basePath.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean).length;
  const content404 = fs
    .readFileSync(gh404Path, 'utf8')
    .replace(/var pathSegmentsToKeep = \d+;/, `var pathSegmentsToKeep = ${segments};`);
  fs.writeFileSync(gh404Path, content404, 'utf8');
}

// 3. Disable Jekyll on GitHub Pages
fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');

// 4. Write sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${STATIC_ROUTES.map(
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

// 5. Sync robots.txt Sitemap URL
const robotsPath = path.join(distDir, 'robots.txt');
if (fs.existsSync(robotsPath)) {
  const robots = fs
    .readFileSync(robotsPath, 'utf8')
    .replace(/Sitemap:\s*https:\/\/[^\s]+/, `Sitemap: ${siteUrl}/sitemap.xml`);
  fs.writeFileSync(robotsPath, robots, 'utf8');
}

// 6. Clean temporary SSR build directory
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(
  `postbuild-seo: Hydrated SSR prerendered ${STATIC_ROUTES.length} routes + Helmet head + sitemap.xml + 404.html for ${siteUrl}`
);
