import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { formatInr, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import styles from './SearchOverlay.module.css';

const TRENDING_TERMS = ['Camel Suede', 'Puffer', 'Leather', '320 GSM', 'Knit', 'Cargo'];

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.colorName.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      className={styles.root}
      role="dialog"
      aria-modal="true"
      aria-label="Search Brand Studio Catalog"
    >
      <div className={styles.backdrop} onClick={() => setSearchOpen(false)} />

      <div className={styles.panel}>
        <div className={`bs-container ${styles.inner}`}>
          <div className={styles.inputRow}>
            <Search strokeWidth={1.5} className={`bs-icon-lg ${styles.searchIcon}`} />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Camel Suede, 320 GSM Tees, Leather Bomber, Cargo..."
              className={styles.input}
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className={styles.closeBtn}
              aria-label="Close search"
            >
              <X strokeWidth={1.5} className="bs-icon-lg" />
            </button>
          </div>

          <div className={styles.chips}>
            <span className={`bs-eyebrow ${styles.chipLabel}`}>POPULAR:</span>
            {TRENDING_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className={styles.chip}
              >
                {term}
              </button>
            ))}
          </div>

          <div className={styles.resultsWrap}>
            <div className={styles.resultsHeader}>
              <p className="bs-eyebrow">
                {query.trim() ? `${results.length} MATCHES FOUND` : 'CURATED HIGHLIGHTS'}
              </p>
              <Link
                to={query.trim() ? `/shop?q=${encodeURIComponent(query)}` : '/shop'}
                onClick={() => setSearchOpen(false)}
                className="bs-link-hairline"
              >
                VIEW ALL IN SHOP <ArrowRight className="bs-icon-xs" />
              </Link>
            </div>

            {results.length === 0 ? (
              <p className={styles.emptyText}>
                No pieces matched &ldquo;{query}&rdquo;. Try outerwear, wool, cotton, or browse the
                full collection.
              </p>
            ) : (
              <div className={styles.grid}>
                {results.slice(0, 4).map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className={styles.card}
                  >
                    <div
                      className={styles.cardMedia}
                      style={{ backgroundColor: product.backdropColor }}
                    >
                      <img src={product.image} alt={product.name} className={styles.cardImg} />
                    </div>
                    <p className={styles.cardTitle}>{product.name}</p>
                    <p className={styles.cardPrice}>{formatInr(product.priceInr)}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
