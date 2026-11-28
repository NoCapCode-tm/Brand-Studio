import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Heart, Ruler, ShieldCheck, Truck } from 'lucide-react';
import { BRAND_INFO, PRODUCTS, formatInr } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { SeoHead } from '../seo/SeoHead';
import styles from './ProductDetailPage.module.css';

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[Math.min(1, product.sizes.length - 1)] ?? 'M'
  );
  const [activeImage, setActiveImage] = useState(product.image);
  const [openAccordion, setOpenAccordion] = useState('fabric');

  useEffect(() => {
    setSelectedSize(product.sizes[Math.min(1, product.sizes.length - 1)] ?? 'M');
    setActiveImage(product.image);
  }, [product]);

  const saved = isWishlisted(product.id);
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <>
      <SeoHead
        title={`${product.name} — ${product.subtitle} | Brand Studio Agra`}
        description={`${product.description} Crafted in ${product.fabric}. Priced at ${formatInr(product.priceInr)} from Brand Studio Agra.`}
        keywords={`${product.name}, Brand Studio Agra, ${product.categoryLabel}, ${product.gsmWeight}`}
        image={product.image}
        type="product"
        structuredData={[
          {
            '@type': 'Product',
            name: product.name,
            image: [
              `${BRAND_INFO.siteUrl}/${product.image.replace(/^\/+/, '').replace(/^\.\//, '')}`,
              `${BRAND_INFO.siteUrl}/${product.secondaryImage.replace(/^\/+/, '').replace(/^\.\//, '')}`,
            ],
            description: product.description,
            sku: product.id.toUpperCase(),
            material: product.fabric,
            brand: { '@type': 'Brand', name: 'Brand Studio Agra' },
            offers: {
              '@type': 'Offer',
              url: `${BRAND_INFO.siteUrl}/product/${product.slug}`,
              priceCurrency: 'INR',
              price: product.priceInr,
              availability: product.inStock
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
              itemCondition: 'https://schema.org/NewCondition',
              seller: { '@id': `${BRAND_INFO.siteUrl}/#organization` },
            },
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: product.rating,
              reviewCount: product.reviewCount,
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${BRAND_INFO.siteUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Shop', item: `${BRAND_INFO.siteUrl}/shop` },
              {
                '@type': 'ListItem',
                position: 3,
                name: product.name,
                item: `${BRAND_INFO.siteUrl}/product/${product.slug}`,
              },
            ],
          },
        ]}
      />

      <div className={styles.breadcrumbBar}>
        <div className={`bs-container ${styles.breadcrumbInner}`}>
          <Link to="/" className={styles.crumbLink}>
            HOME
          </Link>{' '}
          /{' '}
          <Link to="/shop" className={styles.crumbLink}>
            SHOP
          </Link>{' '}
          /{' '}
          <Link to={`/collections/${product.category}`} className={styles.crumbLink}>
            {product.categoryLabel}
          </Link>{' '}
          / <span className={styles.crumbActive}>{product.name}</span>
        </div>
      </div>

      <section className={styles.mainSection}>
        <div className={`bs-container ${styles.layoutGrid}`}>
          <div className={styles.galleryCol}>
            <div
              data-gsap="curtain"
              className={styles.heroFrame}
              style={{ backgroundColor: product.backdropColor }}
            >
              <img
                src={activeImage}
                alt={`${product.name} editorial studio view`}
                className={styles.heroImg}
              />
            </div>

            <div className={styles.thumbGrid}>
              {[product.image, product.secondaryImage].map((imgSrc, idx) => (
                <button
                  key={`${imgSrc}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(imgSrc)}
                  className={`${styles.thumbBtn} ${
                    activeImage === imgSrc ? styles.thumbBtnActive : ''
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={`${product.name} alternate angle ${idx + 1}`}
                    className={styles.heroImg}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className={styles.stickyBox}>
              <div>
                <div className={styles.topMeta}>
                  <p className="bs-eyebrow">{product.categoryLabel}</p>
                  {product.badge && <span className={styles.badge}>{product.badge}</span>}
                </div>

                <h1 data-gsap="hero-stagger" className={styles.productTitle}>
                  {product.name}
                </h1>
                <p className={styles.subtitle}>{product.subtitle}</p>

                <div className={styles.priceRow}>
                  <span className={styles.price}>{formatInr(product.priceInr)}</span>
                  {product.compareAtInr && (
                    <span className={styles.comparePrice}>
                      {formatInr(product.compareAtInr)}
                    </span>
                  )}
                  <span className={styles.taxNote}>Incl. all taxes (GST)</span>
                </div>
              </div>

              <p className={styles.description}>{product.description}</p>

              <div className={styles.swatchRow}>
                <span className={styles.swatchBox} style={{ backgroundColor: product.colorHex }} />
                <span className={styles.swatchMuted}>Colour:</span>
                <span className={styles.swatchName}>{product.colorName}</span>
              </div>

              <div>
                <div className={styles.sizeHeader}>
                  <span className={styles.sizeHeading}>SELECT SIZE — {selectedSize}</span>
                  <Link to="/size-guide" className={styles.sizeMatrixLink}>
                    <Ruler className="bs-icon-xs" /> Size &amp; Fit Matrix
                  </Link>
                </div>
                <div className={styles.sizeGrid}>
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`${styles.sizeBtn} ${
                        selectedSize === size ? styles.sizeBtnActive : ''
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.ctaRow}>
                <button
                  type="button"
                  onClick={() => addToCart(product, selectedSize, 1)}
                  className={styles.addBtn}
                >
                  ADD TO BAG — {formatInr(product.priceInr)}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle Wishlist"
                  className={styles.wishBtn}
                >
                  <Heart
                    className="bs-icon-md"
                    fill={saved ? '#0A0A0A' : 'none'}
                    color="#0A0A0A"
                  />
                </button>
              </div>

              <div className={styles.trustGrid}>
                <div className={styles.trustItem}>
                  <Truck className={`bs-icon-md ${styles.trustIcon}`} />
                  <span>Free express India shipping above ₹4,999</span>
                </div>
                <div className={styles.trustItem}>
                  <ShieldCheck className={`bs-icon-md ${styles.trustIcon}`} />
                  <span>14-day effortless exchange &amp; Tajganj fitting</span>
                </div>
              </div>

              <div className={styles.accordions}>
                <div className={styles.accordionItem}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(openAccordion === 'fabric' ? 'care' : 'fabric')}
                    className={styles.accordionBtn}
                  >
                    <span>CONSTRUCTION &amp; GSM SPECIFICATIONS</span>
                    <span>{openAccordion === 'fabric' ? '−' : '+'}</span>
                  </button>
                  {openAccordion === 'fabric' && (
                    <div className={styles.accordionBody}>
                      <p>
                        <strong>Material:</strong> {product.fabric} ({product.gsmWeight})
                      </p>
                      <p>
                        <strong>Silhouette:</strong> {product.fit}
                      </p>
                      <ul className={styles.detailList}>
                        {product.details.map((d) => (
                          <li key={d} className={styles.detailItem}>
                            <Check className={`bs-icon-xs ${styles.checkIcon}`} />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className={styles.accordionItem}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(openAccordion === 'care' ? 'shipping' : 'care')}
                    className={styles.accordionBtn}
                  >
                    <span>GARMENT CARE &amp; PROVENANCE</span>
                    <span>{openAccordion === 'care' ? '−' : '+'}</span>
                  </button>
                  {openAccordion === 'care' && (
                    <div className={styles.accordionBody}>
                      <p>{product.origin}</p>
                      <ul className={styles.careList}>
                        {product.care.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className={styles.accordionItem}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion('shipping')}
                    className={styles.accordionBtn}
                  >
                    <span>DELIVERY &amp; FATEHABAD RD PICKUP</span>
                    <span>{openAccordion === 'shipping' ? '−' : '+'}</span>
                  </button>
                  {openAccordion === 'shipping' && (
                    <div className={styles.accordionBody}>
                      <p>
                        Dispatched within 24 hours from our Fatehabad Rd, Tajganj flagship (near
                        Rominus Pizza, opposite Zudio &amp; Lenskart). Same-day courier available in
                        Agra; 2–5 days insured transit across India.
                      </p>
                      <p>
                        Accepted payments: {BRAND_INFO.payments}. Call/WhatsApp {BRAND_INFO.phone}.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.relatedSection}>
        <div className="bs-container">
          <div className={styles.relatedHeader}>
            <div>
              <p className="bs-eyebrow">COMPLETE THE LOOK</p>
              <h2 className={`bs-display-sub ${styles.relatedTitle}`}>Paired at the Studio</h2>
            </div>
            <Link to="/shop" className="bs-link-hairline">
              VIEW ALL <ArrowRight className="bs-icon-xs" />
            </Link>
          </div>
          <div data-gsap="stagger-grid" className={styles.relatedGrid}>
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
