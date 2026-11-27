import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatInr } from '../data/catalog';
import type { SizeOption } from '../types';

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isWishlisted } =
    useStore();
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes[Math.min(1, quickViewProduct.sizes.length - 1)] ?? 'M');
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const saved = isWishlisted(quickViewProduct.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.name}`}
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
        onClick={() => setQuickViewProduct(null)}
      />

      <div className="relative z-10 bg-white w-full max-w-4xl border border-[#E5E5E3] grid grid-cols-1 md:grid-cols-2 max-h-[92vh] overflow-y-auto shadow-2xl">
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-20 w-9 h-9 bg-white/95 flex items-center justify-center border border-[#E5E5E3] hover:bg-[#0A0A0A] hover:text-white transition-colors"
          aria-label="Close quick view"
        >
          <X className="w-4 h-4 stroke-[1.5]" />
        </button>

        {/* Image */}
        <div
          className="aspect-[3/4] md:aspect-auto md:h-full overflow-hidden"
          style={{ backgroundColor: quickViewProduct.backdropColor }}
        >
          <img
            src={quickViewProduct.image}
            alt={quickViewProduct.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div>
            <p className="bs-eyebrow">{quickViewProduct.categoryLabel}</p>
            <h2 className="text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-[#0A0A0A] mt-2">
              {quickViewProduct.name}
            </h2>
            <p className="text-xs text-[#6E6B66] mt-1">{quickViewProduct.subtitle}</p>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-xl font-medium text-[#0A0A0A] tabular-nums">
                {formatInr(quickViewProduct.priceInr)}
              </span>
              {quickViewProduct.compareAtInr && (
                <span className="text-sm text-[#9A968E] line-through tabular-nums">
                  {formatInr(quickViewProduct.compareAtInr)}
                </span>
              )}
            </div>

            <p className="mt-5 text-xs sm:text-[13px] text-[#3A3834] leading-relaxed">
              {quickViewProduct.description}
            </p>

            {/* Fabric & GSM Spec */}
            <div className="mt-5 p-3.5 bg-[#F7F5F2] border border-[#ECEAE6] space-y-1 text-xs">
              <p>
                <span className="text-[#6E6B66]">Fabric:</span>{' '}
                <span className="text-[#0A0A0A] font-medium">{quickViewProduct.fabric}</span>
              </p>
              <p>
                <span className="text-[#6E6B66]">Fit:</span>{' '}
                <span className="text-[#0A0A0A]">{quickViewProduct.fit}</span>
              </p>
            </div>

            {/* Size Picker */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10.5px] tracking-[0.18em] uppercase font-medium">
                  SELECT SIZE
                </span>
                <Link
                  to="/size-guide"
                  onClick={() => setQuickViewProduct(null)}
                  className="text-[11px] underline underline-offset-4 text-[#6E6B66] hover:text-[#0A0A0A]"
                >
                  Size Guide
                </Link>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {quickViewProduct.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 text-xs tracking-[0.12em] uppercase border transition-colors ${
                      selectedSize === size
                        ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                        : 'bg-white text-[#0A0A0A] border-[#E5E5E3] hover:border-[#0A0A0A]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct, selectedSize, 1);
                  setQuickViewProduct(null);
                }}
                className="flex-1 py-3.5 bg-[#0A0A0A] text-white text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#262626] transition-colors"
              >
                ADD TO BAG — {selectedSize}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id)}
                aria-label="Save to wishlist"
                className="w-12 border border-[#E5E5E3] flex items-center justify-center hover:border-[#0A0A0A] transition-colors"
              >
                <Heart
                  className={`w-4 h-4 ${saved ? 'fill-[#0A0A0A] text-[#0A0A0A]' : 'text-[#0A0A0A]'}`}
                />
              </button>
            </div>

            <Link
              to={`/product/${quickViewProduct.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className="w-full py-2.5 inline-flex items-center justify-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#0A0A0A] hover:opacity-65 transition-opacity"
            >
              VIEW FULL GARMENT DETAILS <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
