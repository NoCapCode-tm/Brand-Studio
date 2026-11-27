import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart } from 'lucide-react';
import { formatInr } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { Product, SizeOption } from '../types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const [sizePickerOpen, setSizePickerOpen] = useState(false);
  const saved = isWishlisted(product.id);

  const handleSizeAdd = (size: SizeOption) => {
    addToCart(product, size, 1);
    setSizePickerOpen(false);
  };

  return (
    <article
      data-gsap-item
      className="group flex flex-col"
      onMouseLeave={() => setSizePickerOpen(false)}
    >
      {/* Portrait Image Frame — Faithful to Image 1 Mockup */}
      <div
        className="relative aspect-[3/4] w-full overflow-hidden"
        style={{ backgroundColor: product.backdropColor }}
      >
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={`${product.name} — ${product.subtitle} by Brand Studio Agra`}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Top-Left Crisp Square Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-white text-[#0A0A0A] text-[9.5px] sm:text-[10px] tracking-[0.16em] font-medium px-2.5 py-1 uppercase pointer-events-none select-none">
            {product.badge}
          </span>
        )}

        {/* Top-Right Circular Wishlist Button + Subtle Quick View */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className="w-8 h-8 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-xs transition-transform duration-200 hover:scale-105"
          >
            <Heart
              className={`w-3.5 h-3.5 stroke-[1.6] transition-colors ${
                saved ? 'fill-[#0A0A0A] text-[#0A0A0A]' : 'text-[#0A0A0A]'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="w-8 h-8 rounded-full bg-white/95 hover:bg-white flex items-center justify-center shadow-xs opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-200 hover:scale-105"
          >
            <Eye className="w-3.5 h-3.5 stroke-[1.6] text-[#0A0A0A]" />
          </button>
        </div>

        {/* Bottom White QUICK ADD Strip — Interactive Size Selector */}
        <div
          className={`absolute inset-x-0 bottom-0 bg-white/95 backdrop-blur-xs border-t border-[#E5E5E3] transition-transform duration-300 ease-out ${
            sizePickerOpen
              ? 'translate-y-0'
              : 'translate-y-0 md:translate-y-full md:group-hover:translate-y-0 md:group-focus-within:translate-y-0'
          }`}
        >
          {!sizePickerOpen ? (
            <button
              type="button"
              onClick={() => setSizePickerOpen(true)}
              className="w-full py-3 sm:py-3.5 text-center text-[10.5px] sm:text-[11px] tracking-[0.2em] uppercase font-medium text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors"
            >
              QUICK ADD
            </button>
          ) : (
            <div className="px-3 py-2.5 flex items-center justify-between gap-1.5">
              <span className="text-[9.5px] tracking-[0.16em] uppercase text-[#6E6B66] shrink-0">
                SIZE:
              </span>
              <div className="flex items-center flex-wrap justify-end gap-1">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => handleSizeAdd(size)}
                    className="min-w-[28px] px-1.5 py-1 text-[10px] tracking-[0.1em] font-medium border border-[#D8D5CE] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Meta Footer */}
      <div className="pt-3 flex items-baseline justify-between gap-3">
        <div className="min-w-0">
          <Link
            to={`/product/${product.slug}`}
            className="block text-[12.5px] sm:text-[13px] 3xl:text-[14px] text-[#0A0A0A] font-normal truncate hover:underline underline-offset-4"
          >
            {product.name}
          </Link>
          <p className="text-[11px] text-[#6E6B66] truncate mt-0.5">{product.colorName}</p>
        </div>
        <div className="text-right shrink-0">
          <span className="text-[12.5px] sm:text-[13px] 3xl:text-[14px] font-medium text-[#0A0A0A] tabular-nums">
            {formatInr(product.priceInr)}
          </span>
          {product.compareAtInr && (
            <span className="block text-[10.5px] text-[#9A968E] line-through tabular-nums">
              {formatInr(product.compareAtInr)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
