import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowUpDown, SlidersHorizontal, X } from 'lucide-react';
import { BRAND_INFO, CATEGORIES, PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { SeoHead } from '../seo/SeoHead';
import type { CategorySlug, SizeOption } from '../types';

type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'newest';

const ALL_SIZES: SizeOption[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export function ShopPage() {
  const { category: paramCategory } = useParams<{ category?: CategorySlug }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = (paramCategory ?? (searchParams.get('category') as CategorySlug) ?? 'all') as CategorySlug;
  const initialFilter = searchParams.get('filter') ?? '';
  const initialQuery = searchParams.get('q') ?? '';

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>(initialCategory);
  const [selectedSize, setSelectedSize] = useState<SizeOption | 'ALL'>('ALL');
  const [onlyNew, setOnlyNew] = useState(initialFilter === 'new');
  const [sortBy, setSortBy] = useState<SortMode>('featured');
  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeCategoryMeta = CATEGORIES.find((c) => c.slug === selectedCategory);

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

  const handleCategoryChange = (cat: CategorySlug) => {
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
          'Browse Brand Studio Agra collection: camel suede jackets, ivory down puffers, full-grain leather bombers, 320 GSM oversized tees, and cable knitwear.'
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

      {/* Editorial Collection Header */}
      <section className="bg-[#F7F5F2] border-b border-[#E5E5E3] py-12 sm:py-16 lg:py-20">
        <div className="bs-container">
          <nav aria-label="Breadcrumb" className="text-[10px] tracking-[0.2em] uppercase text-[#6E6B66] mb-4">
            <Link to="/" className="hover:text-[#0A0A0A]">
              HOME
            </Link>{' '}
            /{' '}
            <span className="text-[#0A0A0A]">
              {activeCategoryMeta ? activeCategoryMeta.title : onlyNew ? 'NEW ARRIVALS' : 'COLLECTION'}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 data-gsap="hero-stagger" className="bs-display-section text-[#0A0A0A]">
                {activeCategoryMeta
                  ? activeCategoryMeta.title
                  : onlyNew
                    ? 'New Arrivals.'
                    : 'The Collection.'}
              </h1>
              <p data-gsap="hero-stagger" className="text-xs sm:text-sm text-[#52504C] mt-3 max-w-xl leading-relaxed">
                {activeCategoryMeta?.tagline ??
                  'Seasonal releases engineered with heavyweight natural textiles, structured tailoring, and quiet luxury restraint from Brand Studio Agra.'}
              </p>
            </div>

            <div data-gsap="hero-stagger" className="text-xs tracking-[0.14em] uppercase text-[#6E6B66]">
              Showing <span className="text-[#0A0A0A] font-medium">{filteredProducts.length}</span> Pieces
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Sort Toolbar */}
      <section className="sticky top-[92px] sm:top-[102px] z-20 bg-white/95 backdrop-blur-md border-b border-[#E5E5E3]">
        <div className="bs-container py-3.5 flex flex-wrap items-center justify-between gap-3">
          {/* Desktop Category Pills */}
          <div className="hidden md:flex items-center flex-wrap gap-2">
            {(
              [
                { slug: 'all', label: 'ALL' },
                { slug: 'outerwear', label: 'OUTERWEAR' },
                { slug: 'knitwear', label: 'KNITWEAR' },
                { slug: 'tees', label: 'OVERSIZED TEES' },
                { slug: 'trousers', label: 'TROUSERS' },
                { slug: 'jerseys', label: 'JERSEYS' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.slug}
                type="button"
                onClick={() => handleCategoryChange(tab.slug)}
                className={`px-3.5 py-1.5 text-[10.5px] tracking-[0.18em] uppercase border transition-colors ${
                  selectedCategory === tab.slug
                    ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                    : 'bg-white text-[#52504C] border-[#E5E5E3] hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                }`}
              >
                {tab.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setOnlyNew((v) => !v)}
              className={`px-3.5 py-1.5 text-[10.5px] tracking-[0.18em] uppercase border transition-colors ${
                onlyNew
                  ? 'bg-[#C2A886] text-[#0A0A0A] border-[#C2A886] font-medium'
                  : 'bg-white text-[#52504C] border-[#E5E5E3] hover:border-[#0A0A0A]'
              }`}
            >
              NEW ONLY
            </button>
          </div>

          {/* Mobile Filter Trigger */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((o) => !o)}
            className="md:hidden inline-flex items-center gap-2 px-3.5 py-2 border border-[#E5E5E3] text-[10.5px] tracking-[0.18em] uppercase"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            FILTERS
          </button>

          {/* Right Controls: Size Filter + Sort */}
          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden lg:flex items-center gap-1">
              <span className="text-[10px] tracking-[0.16em] uppercase text-[#6E6B66] mr-1">
                SIZE:
              </span>
              {(['ALL', ...ALL_SIZES] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`px-2 py-1 text-[10px] tracking-[0.12em] border transition-colors ${
                    selectedSize === sz
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                      : 'border-transparent text-[#6E6B66] hover:border-[#E5E5E3] hover:text-[#0A0A0A]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 border border-[#E5E5E3] px-3 py-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#6E6B66]" />
              <label htmlFor="sort-select" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
                className="text-[10.5px] tracking-[0.16em] uppercase bg-transparent outline-none text-[#0A0A0A] cursor-pointer"
              >
                <option value="featured">FEATURED</option>
                <option value="newest">NEWEST DROP</option>
                <option value="price-asc">PRICE: LOW TO HIGH</option>
                <option value="price-desc">PRICE: HIGH TO LOW</option>
              </select>
            </div>
          </div>
        </div>

        {/* Collapsible Mobile Filter Drawer */}
        {mobileFiltersOpen && (
          <div className="md:hidden border-t border-[#E5E5E3] bg-[#F7F5F2] px-4 py-4 space-y-4">
            <div className="flex flex-wrap gap-2">
              {(['all', 'outerwear', 'knitwear', 'tees', 'trousers', 'jerseys'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase border ${
                      selectedCategory === cat
                        ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                        : 'bg-white text-[#0A0A0A] border-[#E5E5E3]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] tracking-[0.16em] uppercase text-[#6E6B66] mr-1">
                SIZE:
              </span>
              {(['ALL', ...ALL_SIZES] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`px-2.5 py-1 text-[10px] border ${
                    selectedSize === sz
                      ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                      : 'bg-white border-[#E5E5E3]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Product Grid — Adaptive 1 -> 2 -> 3 -> 4 -> 5 cols up to 4K */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="bs-container">
          {(selectedCategory !== 'all' || selectedSize !== 'ALL' || onlyNew || searchTerm) && (
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <span className="bs-eyebrow mr-2">ACTIVE:</span>
              {searchTerm && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F7F5F2] text-xs">
                  Search: &ldquo;{searchTerm}&rdquo;
                  <button type="button" onClick={() => setSearchTerm('')} aria-label="Clear search">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="text-[11px] tracking-[0.16em] uppercase underline underline-offset-4 text-[#6E6B66] hover:text-[#0A0A0A]"
              >
                RESET ALL FILTERS
              </button>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center border border-[#E5E5E3] bg-[#F7F5F2]">
              <p className="text-lg text-[#0A0A0A]">No garments match your current filter selection.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 px-7 py-3 bg-[#0A0A0A] text-white text-[11px] tracking-[0.2em] uppercase"
              >
                VIEW ALL COLLECTION
              </button>
            </div>
          ) : (
            <div
              data-gsap="stagger-grid"
              className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 4k:grid-cols-5 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-14 3xl:gap-x-8"
            >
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
