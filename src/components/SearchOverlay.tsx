import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { formatInr, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const TRENDING_TERMS = ['Camel Suede', 'Puffer', 'Leather', '320 GSM', 'Knit', 'Trouser'];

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
      className="fixed inset-0 z-50 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Search Brand Studio Catalog"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={() => setSearchOpen(false)}
      />

      <div className="relative z-10 w-full bg-white border-b border-[#E5E5E3] shadow-xl">
        <div className="bs-container py-6 sm:py-8">
          {/* Input Row */}
          <div className="flex items-center gap-4 border-b border-[#0A0A0A] pb-3">
            <Search className="w-5 h-5 text-[#0A0A0A] stroke-[1.5] shrink-0" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Camel Suede, 320 GSM Tees, Leather Bomber, Knitwear..."
              className="w-full text-base sm:text-xl bg-transparent outline-none placeholder:text-[#9A968E] text-[#0A0A0A]"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="p-1.5 text-[#0A0A0A] hover:opacity-65"
              aria-label="Close search"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* Quick Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="bs-eyebrow mr-2">POPULAR:</span>
            {TRENDING_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-3 py-1 border border-[#E5E5E3] text-[11px] tracking-[0.08em] text-[#3A3834] hover:border-[#0A0A0A] hover:text-[#0A0A0A] transition-colors"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Results Grid */}
          <div className="mt-7">
            <div className="flex items-center justify-between mb-4">
              <p className="bs-eyebrow">
                {query.trim() ? `${results.length} MATCHES FOUND` : 'CURATED HIGHLIGHTS'}
              </p>
              <Link
                to={query.trim() ? `/shop?q=${encodeURIComponent(query)}` : '/shop'}
                onClick={() => setSearchOpen(false)}
                className="bs-link-hairline"
              >
                VIEW ALL IN SHOP <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {results.length === 0 ? (
              <p className="py-8 text-sm text-[#6E6B66]">
                No pieces matched &ldquo;{query}&rdquo;. Try outerwear, wool, cotton, or browse the full collection.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-h-[55vh] overflow-y-auto pb-2">
                {results.slice(0, 4).map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="group block"
                  >
                    <div
                      className="aspect-[3/4] overflow-hidden mb-2"
                      style={{ backgroundColor: product.backdropColor }}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <p className="text-xs font-medium text-[#0A0A0A] truncate">{product.name}</p>
                    <p className="text-xs text-[#6E6B66] tabular-nums">{formatInr(product.priceInr)}</p>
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
