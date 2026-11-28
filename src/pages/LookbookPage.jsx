import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, LOOKBOOK_FRAMES, PRODUCTS, assetUrl, formatInr } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { NewsletterSection } from '../components/NewsletterSection';
import { SeoHead } from '../seo/SeoHead';
import styles from './LookbookPage.module.css';

export function LookbookPage() {
  const { addToCart } = useStore();

  return (
    <>
      <SeoHead
        title="AW26 Lookbook — From Agra, With Style | Brand Studio Agra"
        description="Explore Brand Studio Agra Autumn/Winter editorial lookbook photographed across Tajganj and Fatehabad Road. Shop shirts, denim jackets, oversized tees, cargos, and festive wear."
        keywords="Brand Studio Lookbook, From Agra with style, AW26 fashion campaign Tajganj, men's partywear Agra"
        image={assetUrl('images/lookbook-2.jpg')}
        structuredData={{
          '@type': 'CollectionPage',
          name: 'Brand Studio AW26 Lookbook',
          url: `${BRAND_INFO.siteUrl}/lookbook`,
        }}
      />

      <section className={styles.heroBand}>
        <div className="bs-container">
          <p data-gsap="hero-stagger" className={`bs-eyebrow ${styles.eyebrowSand}`}>
            AUTUMN / WINTER 2026 CAMPAIGN
          </p>
          <div className={styles.heroRow}>
            <h1 data-gsap="hero-stagger" className="bs-display-hero">
              From Agra,
              <br />
              with style.
            </h1>
            <p data-gsap="hero-stagger" className={styles.heroCopy}>
              Shot across Fatehabad Road &amp; Tajganj architectural corridors. Clean proportion meets
              bold festive and streetwear dressing.
            </p>
          </div>
        </div>
      </section>

      <div className={styles.marqueeBand}>
        <div data-gsap="scrub-x" data-dir="-1" className={styles.marqueeText}>
          BRAND STUDIO AGRA • FATEHABAD RD, TAJGANJ • QUIET CONFIDENCE • BOLD PRESENCE • OPEN DAILY
          11:30 AM – 9:30 PM • BRAND STUDIO AGRA • FATEHABAD RD, TAJGANJ
        </div>
      </div>

      <section className={styles.framesSection}>
        <div className={`bs-container ${styles.framesStack}`}>
          {LOOKBOOK_FRAMES.map((frame, index) => {
            const linkedProducts = PRODUCTS.filter((p) =>
              frame.featuredProductSlugs.includes(p.slug)
            );
            const reverse = index % 2 === 1;

            return (
              <article key={frame.id} className={styles.frameArticle}>
                <div
                  className={`${styles.frameMedia} ${reverse ? styles.orderReverseMedia : ''}`}
                  data-gsap="curtain"
                >
                  <img
                    src={frame.image}
                    alt={`${frame.title} — ${frame.caption}`}
                    data-gsap="parallax"
                    data-speed="0.7"
                    className={styles.frameImg}
                  />
                </div>

                <div
                  data-gsap="reveal"
                  className={`${styles.frameContent} ${reverse ? styles.orderReverseText : ''}`}
                >
                  <div>
                    <p className="bs-eyebrow">
                      LOOK 0{index + 1} • {frame.season}
                    </p>
                    <h2 className={`bs-display-sub ${styles.frameTitle}`}>{frame.title}</h2>
                    <p className={styles.frameLoc}>{frame.location}</p>
                  </div>

                  <p className={styles.frameCap}>{frame.caption}</p>

                  <div className={styles.featuredWrap}>
                    <p className={styles.featuredLabel}>FEATURED IN THIS FRAME</p>
                    <div className={styles.featuredBox}>
                      {linkedProducts.map((prod) => (
                        <div key={prod.id} className={styles.featuredRow}>
                          <div className={styles.featuredLeft}>
                            <Link to={`/product/${prod.slug}`} className={styles.featuredThumb}>
                              <img
                                src={prod.image}
                                alt={prod.name}
                                className={styles.featuredThumbImg}
                              />
                            </Link>
                            <div className={styles.featuredMeta}>
                              <Link to={`/product/${prod.slug}`} className={styles.featuredName}>
                                {prod.name}
                              </Link>
                              <p className={styles.featuredSub}>
                                {formatInr(prod.priceInr)} • {prod.gsmWeight}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => addToCart(prod, prod.sizes[1] ?? 'M', 1)}
                            className={styles.quickAddBtn}
                          >
                            QUICK ADD
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link to="/shop" className="bs-link-hairline">
                    EXPLORE FULL COLLECTION <ArrowRight className="bs-icon-xs" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
