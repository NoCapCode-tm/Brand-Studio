import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart } from 'lucide-react';
import { formatInr } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import styles from './ProductCard.module.css';

export function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const [sizePickerOpen, setSizePickerOpen] = useState(false);
  const saved = isWishlisted(product.id);

  const handleSizeAdd = (size) => {
    addToCart(product, size, 1);
    setSizePickerOpen(false);
  };

  return (
    <article
      data-gsap-item
      className={styles.card}
      onMouseLeave={() => setSizePickerOpen(false)}
    >
      <div className={styles.mediaBox} style={{ backgroundColor: product.backdropColor }}>
        <Link to={`/product/${product.slug}`} className={styles.imageLink}>
          <img
            src={product.image}
            alt={`${product.name} — ${product.subtitle} by Brand Studio Agra`}
            loading="lazy"
            decoding="async"
            className={styles.image}
          />
        </Link>

        {product.badge && <span className={styles.badge}>{product.badge}</span>}

        <div className={styles.actionCol}>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={styles.circleBtn}
          >
            <Heart
              className="bs-icon-sm"
              strokeWidth={1.6}
              fill={saved ? '#0A0A0A' : 'none'}
              color="#0A0A0A"
            />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className={`${styles.circleBtn} ${styles.quickEyeBtn}`}
          >
            <Eye className="bs-icon-sm" strokeWidth={1.6} color="#0A0A0A" />
          </button>
        </div>

        <div className={`${styles.quickBar} ${sizePickerOpen ? styles.quickBarOpen : ''}`}>
          {!sizePickerOpen ? (
            <button
              type="button"
              onClick={() => setSizePickerOpen(true)}
              className={styles.quickAddBtn}
            >
              QUICK ADD
            </button>
          ) : (
            <div className={styles.sizeRow}>
              <span className={styles.sizeLabel}>SIZE:</span>
              <div className={styles.sizePills}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => handleSizeAdd(size)}
                    className={styles.sizePill}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={styles.meta}>
        <div className={styles.titleBlock}>
          <Link to={`/product/${product.slug}`} className={styles.titleLink}>
            {product.name}
          </Link>
          <p className={styles.colorLabel}>{product.colorName}</p>
        </div>
        <div className={styles.priceBlock}>
          <span className={styles.price}>{formatInr(product.priceInr)}</span>
          {product.compareAtInr && (
            <span className={styles.comparePrice}>{formatInr(product.compareAtInr)}</span>
          )}
        </div>
      </div>
    </article>
  );
}
