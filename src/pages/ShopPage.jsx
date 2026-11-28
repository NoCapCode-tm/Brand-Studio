import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowUpDown, SlidersHorizontal, X } from 'lucide-react';
import { BRAND_INFO, CATEGORIES, PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { LuxurySelect } from '../components/LuxurySelect';
import { SeoHead } from '../seo/SeoHead';
import styles from './ShopPage.module.css';

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const COLLECTION_META = {
  ...Object.fromEntries(CATEGORIES.map((c) => [c.slug, c])),
  outerwear: {
    slug: 'outerwear',
    title: 'OUTERWEAR & JACKETS',
    eyebrow: 'SEASONAL LAYERS',
    tagline:
      'Brushed moleskin zip blousons, grain leather bombers, matte winter puffers, and heavy wool overshirts from Tajganj, Agra.',
  },
};

const SORT_OPTIONS = [
  { value: 'featured', label: 'SORT: FEATURED' },
  { value: 'newest', label: 'SORT: NEWEST DROP' },
  { value: 'price-asc', label: 'PRICE: LOW TO HIGH' },
  { value: 'price-desc', label: 'PRICE: HIGH TO LOW' },
];

export function ShopPage() {
  const { category: paramCategory } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlCategory = paramCategory ?? searchParams.get('category') ?? 'all';
  const urlOnlyNew = searchParams.get('filter') === 'new';
  const urlQuery = searchParams.get('q') ?? '';

  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [selectedSize, setSelectedSize] = useState('ALL');
  const [onlyNew, setOnlyNew] = useState(urlOnlyNew);
  const [sortBy, setSortBy] = useState('featured');
  const [searchTerm, setSearchTerm] = useState(urlQuery);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync state when navigating between /shop, /shop?filter=new, and /collections/:category via Header dropdown
  useEffect(() => {
    setSelectedCategory(urlCategory);
    setOnlyNew(urlOnlyNew);
    setSearchTerm(urlQuery);
  }, [urlCategory, urlOnlyNew, urlQuery]);

  const activeCategoryMeta = COLLECTION_META[selectedCategory];

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (onlyNew) {
      list = list.filter((p) => p.isNewArrival);
    }
    if (selectedSize !== 'ALL') {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }
    if (searchTerm.trim()) {
      const q = searchTerm.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.priceInr - b.priceInr);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.priceInr - a.priceInr);
    } else if (sortBy === 'newest') {
      list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    }

    return list;
  }, [selectedCategory, selectedSize, onlyNew, sortBy, searchTerm]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'all') {
      searchParams.delete('category');
    }
    setSearchParams(searchParams, { replace: true });
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedSize('ALL');
    setOnlyNew(false);
    setSearchTerm('');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const pageTitle = activeCategoryMeta
    ? `${activeCategoryMeta.title} — Brand Studio Agra`
    : onlyNew
      ? 'New Arrivals — Brand Studio Agra'
      : 'Shop All Collection — Brand Studio Agra';

  return (
    <>
      <SeoHead
        title={pageTitle}
        description={
          activeCategoryMeta?.tagline ??
          'Browse Brand Studio Agra men’s clothing: shirts, oversized t-shirts, jeans, denim jackets, trousers/cargos, and festive partywear.'
        }
        structuredData={[
          {
            '@type': 'CollectionPage',
            name: pageTitle,
            url: `${BRAND_INFO.siteUrl}/shop`,
            numberOfItems: filteredProducts.length,
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${BRAND_INFO.siteUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Shop', item: `${BRAND_INFO.siteUrl}/shop` },
            ],
          },
        ]}
      />

      <section className={styles.headerBand}>
        <div className="bs-container">
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link to="/" className={styles.crumbLink}>
              HOME
            </Link>{' '}
            /{' '}
            <span className={styles.crumbActive}>
              {activeCategoryMeta
                ? activeCategoryMeta.title
                : onlyNew
                  ? 'NEW ARRIVALS'
                  : 'COLLECTION'}
            </span>
          </nav>

          <div className={styles.headerRow}>
            <div>
              <h1 data-gsap="hero-stagger" className="bs-display-section">
                {activeCategoryMeta
                  ? activeCategoryMeta.title
                  : onlyNew
                    ? 'New Arrivals.'
                    : 'The Collection.'}
              </h1>
              <p data-gsap="hero-stagger" className={styles.tagline}>
                {activeCategoryMeta?.tagline ??
                  'Curated men’s shirts, oversized t-shirts, jeans, denim jackets, trousers/cargos, and festive partywear from Brand Studio Tajganj, Agra.'}
              </p>
            </div>

            <div data-gsap="hero-stagger" className={styles.countLabel}>
              Showing <span className={styles.countStrong}>{filteredProducts.length}</span> Pieces
            </div>
          </div>
        </div>
      </section>

      <section className={styles.toolbar}>
        <div className={`bs-container ${styles.toolbarInner}`}>
          <div className={styles.categoryTabs}>
            {[
              { slug: 'all', label: 'ALL' },
              { slug: 'outerwear', label: 'OUTERWEAR' },
              { slug: 'knitwear', label: 'KNITWEAR' },
              { slug: 'tees', label: 'OVERSIZED TEES' },
              { slug: 'trousers', label: 'TROUSERS' },
              { slug: 'jerseys', label: 'JERSEYS' },
            ].map((tab) => (
              <button
                key={tab.slug}
                type="button"
                onClick={() => handleCategoryChange(tab.slug)}
                className={`${styles.tabBtn} ${
                  selectedCategory === tab.slug ? styles.tabBtnActive : ''
                }`}
              >
                {tab.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setOnlyNew((v) => !v)}
              className={`${styles.tabBtn} ${onlyNew ? styles.newOnlyBtnActive : ''}`}
            >
              NEW ONLY
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((o) => !o)}
            className={styles.mobileFilterBtn}
          >
            <SlidersHorizontal className="bs-icon-xs" />
            FILTERS
          </button>

          <div className={styles.rightControls}>
            <div className={styles.sizeFilterGroup}>
              <span className={styles.sizeHeading}>SIZE:</span>
              {['ALL', ...ALL_SIZES].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`${styles.sizeBtn} ${selectedSize === sz ? styles.sizeBtnActive : ''}`}
                >
                  {sz}
                </button>
              ))}
            </div>

            <LuxurySelect
              id="sort-select"
              label="Sort products"
              value={sortBy}
              options={SORT_OPTIONS}
              onChange={(val) => setSortBy(val)}
              variant="box"
              align="right"
              icon={<ArrowUpDown className="bs-icon-xs" />}
              className={styles.sortSelect}
            />
          </div>
        </div>

        {mobileFiltersOpen && (
          <div className={styles.mobileDrawer}>
            <div className={styles.mobilePillGroup}>
              {['all', 'outerwear', 'knitwear', 'tees', 'trousers', 'jerseys'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`${styles.mobileCatBtn} ${
                    selectedCategory === cat ? styles.mobileCatBtnActive : ''
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className={styles.mobilePillGroup}>
              <span className={styles.sizeHeading}>SIZE:</span>
              {['ALL', ...ALL_SIZES].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`${styles.mobileCatBtn} ${
                    selectedSize === sz ? styles.mobileCatBtnActive : ''
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className={styles.gridSection}>
        <div className="bs-container">
          {(selectedCategory !== 'all' || selectedSize !== 'ALL' || onlyNew || searchTerm) && (
            <div className={styles.activeBar}>
              <span className="bs-eyebrow">ACTIVE:</span>
              {searchTerm && (
                <span className={styles.searchChip}>
                  Search: &ldquo;{searchTerm}&rdquo;
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Clear search"
                  >
                    <X className="bs-icon-xs" />
                  </button>
                </span>
              )}
              <button type="button" onClick={resetFilters} className={styles.resetBtn}>
                RESET ALL FILTERS
              </button>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className={styles.emptyBox}>
              <p className={styles.emptyTitle}>No garments match your current filter selection.</p>
              <button type="button" onClick={resetFilters} className={styles.emptyResetBtn}>
                VIEW ALL COLLECTION
              </button>
            </div>
          ) : (
            <div data-gsap="stagger-grid" className={styles.productGrid}>
              {filteredProducts.map((product) => (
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
