import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { BRAND_INFO, assetUrl } from '../data/catalog';

export function SeoHead({
  title,
  description,
  keywords,
  image = assetUrl('images/hero-bag.jpg'),
  type = 'website',
  noIndex = false,
  structuredData,
}) {
  const { pathname } = useLocation();
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const canonicalUrl = `${BRAND_INFO.siteUrl}${cleanPath}`;
  const absoluteImage = image.startsWith('http')
    ? image
    : `${BRAND_INFO.siteUrl}/${image.replace(/^\/+/, '').replace(/^\.\//, '')}`;

  const ldPayload = structuredData
    ? Array.isArray(structuredData)
      ? { '@context': 'https://schema.org', '@graph': structuredData }
      : { '@context': 'https://schema.org', ...structuredData }
    : null;

  return (
    <Helmet htmlAttributes={{ lang: 'en-IN' }}>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta
        name="robots"
        content={
          noIndex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />

      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hrefLang="en-IN" href={canonicalUrl} />
      <link rel="alternate" hrefLang="x-default" href={canonicalUrl} />

      <meta property="og:type" content={type === 'product' ? 'product' : 'website'} />
      <meta property="og:site_name" content={BRAND_INFO.fullName} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={absoluteImage} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />

      {ldPayload && <script type="application/ld+json">{JSON.stringify(ldPayload)}</script>}
    </Helmet>
  );
}
