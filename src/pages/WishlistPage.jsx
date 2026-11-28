import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { SeoHead } from '../seo/SeoHead';
import styles from './WishlistPage.module.css';

export function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <SeoHead
        title="Saved Wishlist — Brand Studio Agra"
        description="Your curated Brand Studio Agra wishlist of shirts, oversized tees, jackets, and trousers."
        noIndex
      />

      <section className={styles.headerBand}>
        <div className="bs-container">
          <p className={`bs-eyebrow ${styles.eyebrowMb}`}>PERSONAL ARCHIVE</p>
          <h1 className="bs-display-section">Saved Wishlist ({savedProducts.length})</h1>
        </div>
      </section>

      <section className={styles.bodySection}>
        <div className="bs-container">
          {savedProducts.length === 0 ? (
            <div className={styles.emptyBox}>
              <Heart strokeWidth={1.2} className={`bs-icon-xl ${styles.emptyIcon}`} />
              <p className={styles.emptyTitle}>No saved garments yet.</p>
              <p className={styles.emptySub}>
                Tap the heart icon on any piece to curate your private Agra wardrobe list.
              </p>
              <Link to="/shop" className={styles.exploreBtn}>
                EXPLORE COLLECTION
              </Link>
            </div>
          ) : (
            <div data-gsap="stagger-grid" className={styles.grid}>
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
