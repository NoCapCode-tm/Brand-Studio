import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, assetUrl } from '../data/catalog';
import { ValuePillars } from '../components/ValuePillars';
import { NewsletterSection } from '../components/NewsletterSection';
import { SeoHead } from '../seo/SeoHead';
import styles from './AboutPage.module.css';

const MILESTONES = [
  {
    step: '01',
    title: 'Men’s Everyday & Statement Staples',
    text: 'Rather than overwhelming racks, Brand Studio builds focused edits across tailored shirts, heavyweight oversized t-shirts, jeans, denim jackets, trousers and cargos.',
  },
  {
    step: '02',
    title: 'Heavyweight Textile Discipline',
    text: 'Every tee starts at 320 GSM combed jersey; cargo trousers hold drape at 440 GSM; outerwear utilizes 410–480 GSM brushed wool-suede and drum-dyed full-grain leather.',
  },
  {
    step: '03',
    title: 'Fatehabad Rd, Tajganj Flagship',
    text: 'Visit us at 25/34 A/15, Fatehabad Rd, near Gopaldas (near Rominus Pizza, opposite Zudio & Lenskart), open Monday–Sunday from 11:30 AM to 9:30 PM.',
  },
];

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="Our Heritage & Tajganj Atelier — Brand Studio Agra"
        description="Discover Brand Studio Agra at 25/34 A/15, Fatehabad Rd, near Gopaldas, Tajganj, Agra 282001. Men's clothing including shirts, oversized t-shirts, jeans, denim jackets, trousers/cargos, and festive partywear."
        keywords="About Brand Studio Agra, Fatehabad Road menswear Agra, Tajganj clothing boutique, Brand Studio 8449453335"
        image={assetUrl('images/storefront-agra.png')}
        structuredData={{
          '@type': 'AboutPage',
          name: 'About Brand Studio Agra',
          url: `${BRAND_INFO.siteUrl}/about`,
          mainEntity: { '@id': `${BRAND_INFO.siteUrl}/#organization` },
        }}
      />

      <section className={styles.heroBand}>
        <div className="bs-container">
          <p data-gsap="hero-stagger" className={`bs-eyebrow ${styles.eyebrowMb}`}>
            THE ATELIER • TAJGANJ, AGRA
          </p>
          <h1 data-gsap="hero-stagger" className={`bs-display-hero ${styles.heroTitle}`}>
            Fashion is personal.
            <br />
            We make it unforgettable.
          </h1>
          <p data-gsap="hero-stagger" className={styles.heroCopy}>
            {BRAND_INFO.heritageBody}
          </p>
        </div>
      </section>

      <section className={styles.splitSection}>
        <div className={`bs-container ${styles.splitGrid}`}>
          <div className={styles.mediaBox} data-gsap="curtain">
            <img
              src={assetUrl('images/atelier-interior.jpg')}
              alt="Brand Studio Agra Minimalist Gallery Interior"
              data-gsap="parallax"
              data-speed="0.8"
              className={styles.mediaImg}
            />
          </div>

          <div data-gsap="reveal" className={styles.splitText}>
            <p className="bs-eyebrow">25/34 A/15 FATEHABAD RD • TAJGANJ</p>
            <h2 className="bs-display-sub">Designed as a calm gallery, not a crowded rack.</h2>
            <p className={styles.bodyText}>
              Located opposite Zudio and Lenskart near Gopaldas on Fatehabad Road, Brand Studio
              invitingly displays crisp shirts, oversized t-shirts, jeans, denim jackets, cargos,
              and festive partywear so you can compare fabric weight and drape without haste.
            </p>
            <div className={styles.ctaPad}>
              <Link to="/contact" className="bs-link-hairline">
                VISIT THE AGRA FLAGSHIP <ArrowRight className="bs-icon-xs" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ValuePillars />

      <section className={styles.pillarsBand}>
        <div className="bs-container">
          <div data-gsap="reveal" className={styles.pillarsIntro}>
            <p className="bs-eyebrow">CRAFT STANDARDS</p>
            <h2 className={`bs-display-sub ${styles.pillarsTitle}`}>
              Everyday wear &amp; festive tailoring with measurable weight.
            </h2>
          </div>

          <div data-gsap="stagger-grid" className={styles.cardsGrid}>
            {MILESTONES.map((item) => (
              <article key={item.step} data-gsap-item className={styles.card}>
                <span className={styles.cardStep}>{item.step}</span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardText}>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.darkBand}>
        <div className={`bs-container ${styles.darkGrid}`}>
          <div data-gsap="reveal" className={styles.darkTextCol}>
            <p className={`bs-eyebrow ${styles.darkEyebrow}`}>EXPERIENCE IN PERSON</p>
            <h2 className="bs-display-section">Open daily 11:30 AM – 9:30 PM on Fatehabad Rd.</h2>
            <p className={styles.darkDesc}>
              Looking for festival partywear, wedding wardrobe options, or everyday denim and
              oversized staples? Drop into Tajganj or WhatsApp us at {BRAND_INFO.phone}.
            </p>
            <div className={styles.darkCtas}>
              <Link to="/contact" className={styles.whiteBtn}>
                CONTACT &amp; DIRECTIONS
              </Link>
              <Link to="/shop" className="bs-link-hairline">
                EXPLORE COLLECTION <ArrowRight className="bs-icon-xs" />
              </Link>
            </div>
          </div>

          <div className={styles.bagFrame} data-gsap="curtain">
            <img
              src={assetUrl('images/hero-bag.jpg')}
              alt="Brand Studio Agra carry bag"
              className={styles.bagImg}
            />
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
