import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BRAND_INFO, assetUrl } from '../data/catalog';

export interface SeoProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  type?: 'website' | 'product' | 'article';
  noIndex?: boolean;
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  keywords,
  image = assetUrl('images/hero-bag.jpg'),
  type = 'website',
  noIndex = false,
  structuredData,
}: SeoProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const canonicalUrl = `${BRAND_INFO.siteUrl}${cleanPath}`;
    const absoluteImage = image.startsWith('http')
      ? image
      : `${BRAND_INFO.siteUrl}/${image.replace(/^\/+/, '').replace(/^\.\//, '')}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    if (keywords) upsertMeta('name', 'keywords', keywords);
    upsertMeta(
      'name',
      'robots',
      noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    upsertMeta('property', 'og:type', type === 'product' ? 'product' : 'website');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteImage);
    upsertMeta('property', 'og:site_name', BRAND_INFO.fullName);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImage);

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', canonicalUrl, 'en-IN');
    upsertLink('alternate', canonicalUrl, 'x-default');

    // Remove previous route-level JSON-LD and attach current route structured data
    const existingRouteLd = document.getElementById('brand-studio-route-ld');
    if (existingRouteLd) existingRouteLd.remove();

    if (structuredData) {
      const script = document.createElement('script');
      script.id = 'brand-studio-route-ld';
      script.type = 'application/ld+json';
      const payload = Array.isArray(structuredData)
        ? { '@context': 'https://schema.org', '@graph': structuredData }
        : { '@context': 'https://schema.org', ...structuredData };
      script.textContent = JSON.stringify(payload);
      document.head.appendChild(script);
    }
  }, [title, description, keywords, image, type, noIndex, structuredData, pathname]);

  return null;
}
