import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatInr } from '../data/catalog';
import styles from './QuickViewModal.module.css';

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isWishlisted } =
    useStore();
  const [selectedSize, setSelectedSize] = useState('M');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes[Math.min(1, quickViewProduct.sizes.length - 1)] ?? 'M');
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const saved = isWishlisted(quickViewProduct.id);

  return (
    <div
      className={styles.root}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.name}`}
    >
      <div className={styles.backdrop} onClick={() => setQuickViewProduct(null)} />

      <div className={styles.dialog}>
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          className={styles.closeBtn}
          aria-label="Close quick view"
        >
          <X className="bs-icon-sm" strokeWidth={1.5} />
        </button>

        <div className={styles.mediaWrap} style={{ backgroundColor: quickViewProduct.backdropColor }}>
          <img src={quickViewProduct.image} alt={quickViewProduct.name} className={styles.image} />
        </div>

        <div className={styles.content}>
          <div>
            <p className="bs-eyebrow">{quickViewProduct.categoryLabel}</p>
            <h2 className={styles.title}>{quickViewProduct.name}</h2>
            <p className={styles.subtitle}>{quickViewProduct.subtitle}</p>

            <div className={styles.priceRow}>
              <span className={styles.price}>{formatInr(quickViewProduct.priceInr)}</span>
              {quickViewProduct.compareAtInr && (
                <span className={styles.comparePrice}>
                  {formatInr(quickViewProduct.compareAtInr)}
                </span>
              )}
            </div>

            <p className={styles.desc}>{quickViewProduct.description}</p>

            <div className={styles.specBox}>
              <p>
                <span className={styles.specMuted}>Fabric:</span>{' '}
                <span className={styles.specStrong}>{quickViewProduct.fabric}</span>
              </p>
              <p>
                <span className={styles.specMuted}>Fit:</span> <span>{quickViewProduct.fit}</span>
              </p>
            </div>

            <div className={styles.sizeBlock}>
              <div className={styles.sizeHeader}>
                <span className={styles.sizeHeading}>SELECT SIZE</span>
                <Link
                  to="/size-guide"
                  onClick={() => setQuickViewProduct(null)}
                  className={styles.sizeGuideLink}
                >
                  Size Guide
                </Link>
              </div>
              <div className={styles.sizeGrid}>
                {quickViewProduct.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeBtnActive : ''}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.actions}>
            <div className={styles.actionRow}>
              <button
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct, selectedSize, 1);
                  setQuickViewProduct(null);
                }}
                className={styles.addBtn}
              >
                ADD TO BAG — {selectedSize}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id)}
                aria-label="Save to wishlist"
                className={styles.wishBtn}
              >
                <Heart
                  className="bs-icon-md"
                  fill={saved ? '#0A0A0A' : 'none'}
                  color="#0A0A0A"
                />
              </button>
            </div>

            <Link
              to={`/product/${quickViewProduct.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className={styles.detailsLink}
            >
              VIEW FULL GARMENT DETAILS <ArrowRight className="bs-icon-xs" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
