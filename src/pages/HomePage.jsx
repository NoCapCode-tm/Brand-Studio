import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, CATEGORIES, LOOKBOOK_FRAMES, PRODUCTS, assetUrl } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { ValuePillars } from '../components/ValuePillars';
import { NewsletterSection } from '../components/NewsletterSection';
import { SeoHead } from '../seo/SeoHead';
import styles from './HomePage.module.css';

export function HomePage() {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);

  return (
    <>
      <SeoHead
        title="BRAND STUDIO AGRA — Men's Clothing, Denim, Oversized Tees & Festive Wear"
        description="Brand Studio Agra at 25/34 A/15, Fatehabad Rd, Tajganj, Agra 282001. Shop men's shirts, oversized t-shirts, jeans, denim jackets, trousers/cargos, and festive partywear."
        keywords="Brand Studio Agra, Fatehabad Rd menswear Agra, Tajganj fashion store, oversized t-shirts, denim jackets, trousers cargos, festive partywear"
        image={assetUrl('images/hero-bag.jpg')}
        structuredData={[
          {
            '@type': 'WebPage',
            '@id': `${BRAND_INFO.siteUrl}/#webpage`,
            url: `${BRAND_INFO.siteUrl}/`,
            name: 'Brand Studio Agra — Men’s Clothing & Streetwear Atelier',
            isPartOf: { '@id': `${BRAND_INFO.siteUrl}/#website` },
            about: { '@id': `${BRAND_INFO.siteUrl}/#organization` },
            description:
              'Explore men’s shirts, oversized t-shirts, jeans, denim jackets, trousers/cargos, and festive partywear curated at Brand Studio Agra, Fatehabad Rd, Tajganj.',
          },
          {
            '@type': 'ItemList',
            name: 'Brand Studio Best Sellers',
            numberOfItems: bestSellers.length,
            itemListElement: bestSellers.map((prod, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              url: `${BRAND_INFO.siteUrl}/product/${prod.slug}`,
              name: prod.name,
            })),
          },
        ]}
      />

      {/* 1. HERO */}
      <section aria-label="Hero Campaign" className={styles.hero}>
        <img
          src={assetUrl('images/hero-bag.jpg')}
          alt="Brand Studio Agra shopping bag on travertine stone in warm sunlight"
          data-gsap="hero-media"
          className={styles.heroMedia}
        />
        <div className={styles.heroScrim} />

        <div className={`bs-container ${styles.heroContent}`}>
          <div className={styles.heroTextBox}>
            <p data-gsap="hero-stagger" className={`bs-eyebrow ${styles.heroEyebrow}`}>
              AUTUMN / WINTER COLLECTION • TAJGANJ, AGRA
            </p>
            <h1 data-gsap="hero-stagger" className={`bs-display-hero ${styles.heroTitle}`}>
              Quiet confidence.
              <br />
              Bold presence.
            </h1>
            <div data-gsap="hero-stagger" className={styles.heroCtas}>
              <Link to="/shop" className={styles.heroPrimaryBtn}>
                EXPLORE COLLECTION
              </Link>
              <Link to="/about" className="bs-link-hairline">
                OUR STORY <ArrowRight className="bs-icon-xs" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND HERITAGE & STOREFRONT */}
      <section aria-labelledby="heritage-heading" className={styles.heritageSection}>
        <div className="bs-container">
          <div data-gsap="reveal" className={styles.heritageHeader}>
            <p className={`bs-eyebrow ${styles.eyebrowSpacing}`}>THE ATELIER</p>
            <h2 id="heritage-heading" className="bs-display-section">
              Fashion is personal.
              <br />
              We make it unforgettable.
            </h2>
          </div>

          <div className={styles.heritageGrid}>
            <div
              className={`${styles.storefrontCard} ${styles.heritageCardSlot}`}
              data-gsap="curtain"
            >
              <div className={styles.storefrontMediaWrap}>
                <img
                  src={assetUrl('images/storefront-agra.png')}
                  alt="Brand Studio Flagship Entrance, Fatehabad Rd, Tajganj, Agra"
                  loading="lazy"
                  data-gsap="parallax"
                  data-speed="0.8"
                  className={styles.storefrontImg}
                />
              </div>
              <div className={styles.storefrontCaption}>
                <span className={styles.captionLeft}>AGRA FLAGSHIP • FATEHABAD RD, TAJGANJ</span>
                <span className={styles.captionRight}>11:30 AM – 9:30 PM</span>
              </div>
            </div>

            <div data-gsap="reveal" className={styles.heritageCopy}>
              <p className={styles.leadText}>{BRAND_INFO.heritageBody}</p>
              <p className={styles.subText}>
                Visit us at 25/34 A/15, Fatehabad Rd, near Gopaldas (near Rominus Pizza, opposite
                Zudio and Lenskart) for curated shirts, oversized t-shirts, jeans, denim jackets,
                cargos, and festive partywear.
              </p>
              <div className={styles.heritageLinks}>
                <Link to="/about" className="bs-link-hairline">
                  READ OUR STORY <ArrowRight className="bs-icon-xs" />
                </Link>
                <Link to="/contact" className={`bs-link-hairline ${styles.mutedLink}`}>
                  VISIT AGRA STORE <ArrowRight className="bs-icon-xs" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VALUE PILLARS */}
      <ValuePillars />

      {/* 4. CATEGORIES */}
      <section aria-labelledby="essentials-heading" className={styles.categoriesSection}>
        <div className="bs-container">
          <div data-gsap="reveal" className={styles.catHeader}>
            <div>
              <p className="bs-eyebrow">CATEGORIES</p>
              <Link to="/shop" className={`bs-link-hairline ${styles.catShopLink}`}>
                SHOP BY CATEGORY <ArrowRight className="bs-icon-xs" />
              </Link>
            </div>
            <h2 id="essentials-heading" className={`bs-display-section ${styles.catHeading}`}>
              The new
              <br />
              essentials.
            </h2>
          </div>

          <div data-gsap="stagger-grid" className={styles.catGrid}>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/collections/${cat.slug}`}
                data-gsap-item
                className={styles.catCard}
              >
                <img
                  src={cat.image}
                  alt={`${cat.title} collection at Brand Studio Agra`}
                  loading="lazy"
                  className={styles.catImg}
                />
                <div className={styles.catScrim} />

                <span className={styles.catTopTag}>{cat.eyebrow}</span>

                <div className={styles.catBottom}>
                  <div>
                    <h3 className={styles.catTitle}>{cat.title}</h3>
                    <p className={styles.catCount}>{cat.count} Styles</p>
                  </div>
                  <span className={styles.catArrow}>
                    <ArrowRight className="bs-icon-xs" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BEST SELLERS */}
      <section aria-labelledby="bestsellers-heading" className={styles.bestsellersSection}>
        <div className="bs-container">
          <div data-gsap="reveal" className={styles.sectionBar}>
            <div>
              <p className={`bs-eyebrow ${styles.eyebrowMb}`}>CURATED EDIT</p>
              <h2 id="bestsellers-heading" className="bs-display-sub">
                Best sellers
              </h2>
            </div>

            <Link to="/shop" className="bs-link-hairline">
              VIEW ALL <ArrowRight className="bs-icon-xs" />
            </Link>
          </div>

          <div data-gsap="stagger-grid" className={styles.productGrid}>
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. FROM AGRA WITH STYLE */}
      <section aria-labelledby="agra-style-heading" className={styles.editorialBand}>
        <div className={styles.editorialGrid}>
          <div data-gsap="reveal" className={styles.editorialIntro}>
            <p className={`bs-eyebrow ${styles.editorialEyebrow}`}>CAMPAIGN STILLS</p>

            <div className={styles.editorialCopy}>
              <h2 id="agra-style-heading" className="bs-display-section">
                From
                <br />
                Agra,
                <br />
                with style.
              </h2>
              <p className={styles.editorialDesc}>
                Photographed across Tajganj and Fatehabad Road architectural corridors. Tailoring,
                denim jackets, and festive wear built for bold presence.
              </p>
            </div>

            <div>
              <Link to="/lookbook" className="bs-link-hairline">
                DISCOVER LOOKBOOK <ArrowRight className="bs-icon-xs" />
              </Link>
            </div>
          </div>

          {LOOKBOOK_FRAMES.map((frame) => (
            <Link key={frame.id} to="/lookbook" className={styles.editorialFrame}>
              <img
                src={frame.image}
                alt={`${frame.title} — ${frame.caption}`}
                loading="lazy"
                data-gsap="parallax"
                data-speed="0.7"
                className={styles.editorialImg}
              />
              <div className={styles.editorialOverlay}>
                <p className={styles.overlaySeason}>{frame.season}</p>
                <p className={styles.overlayTitle}>{frame.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. NEWSLETTER */}
      <NewsletterSection />
    </>
  );
}
