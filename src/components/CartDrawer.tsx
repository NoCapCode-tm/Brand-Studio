import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO, formatInr } from '../data/catalog';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    updateCartQuantity,
    removeFromCart,
    subtotalInr,
    discountInr,
    shippingInr,
    totalInr,
    freeShippingProgress,
    amountToFreeShipping,
    promoCode,
    setPromoCode,
    showToast,
  } = useStore();

  const [codeInput, setCodeInput] = useState(promoCode);

  if (!isCartOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase();
    setPromoCode(cleaned);
    if (cleaned === 'STUDIO10' || cleaned === 'AGRA10') {
      showToast('10% privilege discount applied');
    } else if (cleaned === '') {
      showToast('Promo code cleared');
    } else {
      showToast('Try STUDIO10 for 10% off');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={() => setCartOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-l border-[#E5E5E3] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E5E5E3] flex items-center justify-between">
          <div>
            <p className="bs-eyebrow">YOUR SELECTION</p>
            <h2 className="text-lg font-normal tracking-[-0.02em] text-[#0A0A0A]">
              Shopping Bag ({cart.reduce((a, b) => a + b.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="p-2 -mr-2 text-[#0A0A0A] hover:opacity-65 transition-opacity"
            aria-label="Close shopping bag"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Complimentary Shipping Progress */}
        <div className="px-6 py-3.5 bg-[#F7F5F2] border-b border-[#E5E5E3]">
          <p className="text-[11px] tracking-[0.06em] text-[#3A3834]">
            {amountToFreeShipping === 0
              ? 'Complimentary insured pan-India shipping unlocked.'
              : `Add ${formatInr(amountToFreeShipping)} more for complimentary pan-India shipping (above ${formatInr(BRAND_INFO.freeShippingThresholdInr)}).`}
          </p>
          <div className="mt-2 h-1 w-full bg-[#E3DFD7] overflow-hidden">
            <div
              className="h-full bg-[#0A0A0A] transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6 divide-y divide-[#ECEAE6]">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 stroke-[1.2] text-[#9A968E] mb-4" />
              <p className="text-base font-normal text-[#0A0A0A]">Your bag is currently empty.</p>
              <p className="text-xs text-[#6E6B66] mt-1 max-w-[240px]">
                Explore heavyweight outerwear, merino knits, and Agra studio exclusives.
              </p>
              <Link
                to="/shop"
                onClick={() => setCartOpen(false)}
                className="mt-6 px-7 py-3 bg-[#0A0A0A] text-white text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#242424] transition-colors"
              >
                EXPLORE COLLECTION
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="py-5 first:pt-0 flex gap-4"
              >
                <Link
                  to={`/product/${item.product.slug}`}
                  onClick={() => setCartOpen(false)}
                  className="w-20 aspect-[3/4] bg-[#ECEAE6] shrink-0 overflow-hidden"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${item.product.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="text-[13px] font-medium text-[#0A0A0A] hover:underline underline-offset-4 truncate"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id, item.size)}
                        className="text-[#8A8780] hover:text-[#0A0A0A] p-0.5"
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#6E6B66] mt-0.5">
                      {item.product.colorName} • Size {item.size}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#E5E5E3]">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.product.id, item.size, item.quantity - 1)
                        }
                        className="w-7 h-7 flex items-center justify-center text-[#0A0A0A] hover:bg-[#F5F4F1]"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs tabular-nums">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.product.id, item.size, item.quantity + 1)
                        }
                        className="w-7 h-7 flex items-center justify-center text-[#0A0A0A] hover:bg-[#F5F4F1]"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-[13px] font-medium text-[#0A0A0A] tabular-nums">
                      {formatInr(item.product.priceInr * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Checkout */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#E5E5E3] bg-white space-y-4">
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-[#8A8780] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="Promo code (e.g. STUDIO10)"
                  className="w-full pl-8 pr-3 py-2 text-xs border border-[#E5E5E3] focus:border-[#0A0A0A] outline-none uppercase tracking-wider"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 border border-[#0A0A0A] text-[10px] tracking-[0.18em] uppercase font-medium hover:bg-[#0A0A0A] hover:text-white transition-colors"
              >
                APPLY
              </button>
            </form>

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#6E6B66]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#0A0A0A]">{formatInr(subtotalInr)}</span>
              </div>
              {discountInr > 0 && (
                <div className="flex justify-between text-[#2D5A3D]">
                  <span>Atelier Code ({promoCode.toUpperCase()})</span>
                  <span className="tabular-nums">−{formatInr(discountInr)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6E6B66]">
                <span>Express Insured Shipping</span>
                <span className="tabular-nums text-[#0A0A0A]">
                  {shippingInr === 0 ? 'COMPLIMENTARY' : formatInr(shippingInr)}
                </span>
              </div>
              <div className="flex justify-between pt-2.5 border-t border-[#E5E5E3] text-sm font-medium text-[#0A0A0A]">
                <span>Total (Incl. GST)</span>
                <span className="tabular-nums">{formatInr(totalInr)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              onClick={() => setCartOpen(false)}
              className="block w-full py-3.5 bg-[#0A0A0A] text-white text-center text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#242424] transition-colors"
            >
              PROCEED TO CHECKOUT
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
