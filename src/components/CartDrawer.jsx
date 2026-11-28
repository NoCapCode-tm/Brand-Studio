import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO, formatInr } from '../data/catalog';
import styles from './CartDrawer.module.css';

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

  const handleApplyPromo = (e) => {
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
    <div className={styles.root} role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div className={styles.backdrop} onClick={() => setCartOpen(false)} />

      <aside className={styles.panel}>
        <div className={styles.header}>
          <div>
            <p className="bs-eyebrow">YOUR SELECTION</p>
            <h2 className={styles.title}>
              Shopping Bag ({cart.reduce((a, b) => a + b.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className={styles.closeBtn}
            aria-label="Close shopping bag"
          >
            <X className="bs-icon-lg" strokeWidth={1.5} />
          </button>
        </div>

        <div className={styles.shippingBox}>
          <p className={styles.shippingText}>
            {amountToFreeShipping === 0
              ? 'Complimentary insured pan-India shipping unlocked.'
              : `Add ${formatInr(amountToFreeShipping)} more for complimentary pan-India shipping (above ${formatInr(BRAND_INFO.freeShippingThresholdInr)}).`}
          </p>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${freeShippingProgress}%` }} />
          </div>
        </div>

        <div className={styles.body}>
          {cart.length === 0 ? (
            <div className={styles.emptyState}>
              <ShoppingBag strokeWidth={1.2} className={`bs-icon-xl ${styles.emptyIcon}`} />
              <p className={styles.emptyTitle}>Your bag is currently empty.</p>
              <p className={styles.emptyDesc}>
                Explore shirts, oversized tees, denim jackets, cargos, and festive wear.
              </p>
              <Link to="/shop" onClick={() => setCartOpen(false)} className={styles.exploreBtn}>
                EXPLORE COLLECTION
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div key={`${item.product.id}-${item.size}`} className={styles.itemRow}>
                <Link
                  to={`/product/${item.product.slug}`}
                  onClick={() => setCartOpen(false)}
                  className={styles.thumbLink}
                >
                  <img src={item.product.image} alt={item.product.name} className={styles.thumb} />
                </Link>

                <div className={styles.itemInfo}>
                  <div>
                    <div className={styles.itemTop}>
                      <Link
                        to={`/product/${item.product.slug}`}
                        onClick={() => setCartOpen(false)}
                        className={styles.itemTitle}
                      >
                        {item.product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id, item.size)}
                        className={styles.removeBtn}
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 className="bs-icon-sm" />
                      </button>
                    </div>
                    <p className={styles.itemMeta}>
                      {item.product.colorName} • Size {item.size}
                    </p>
                  </div>

                  <div className={styles.itemBottom}>
                    <div className={styles.qtyBox}>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.product.id, item.size, item.quantity - 1)
                        }
                        className={styles.qtyBtn}
                        aria-label="Decrease quantity"
                      >
                        <Minus className="bs-icon-xs" />
                      </button>
                      <span className={styles.qtyVal}>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.product.id, item.size, item.quantity + 1)
                        }
                        className={styles.qtyBtn}
                        aria-label="Increase quantity"
                      >
                        <Plus className="bs-icon-xs" />
                      </button>
                    </div>

                    <span className={styles.itemPrice}>
                      {formatInr(item.product.priceInr * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className={styles.footer}>
            <form onSubmit={handleApplyPromo} className={styles.promoForm}>
              <div className={styles.promoInputWrap}>
                <Tag className={`bs-icon-xs ${styles.promoIcon}`} />
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="Promo code (e.g. STUDIO10)"
                  className={styles.promoInput}
                />
              </div>
              <button type="submit" className={styles.promoBtn}>
                APPLY
              </button>
            </form>

            <div className={styles.totals}>
              <div className={styles.totalRow}>
                <span>Subtotal</span>
                <span className={styles.totalVal}>{formatInr(subtotalInr)}</span>
              </div>
              {discountInr > 0 && (
                <div className={styles.discountRow}>
                  <span>Atelier Code ({promoCode.toUpperCase()})</span>
                  <span className={styles.totalVal}>−{formatInr(discountInr)}</span>
                </div>
              )}
              <div className={styles.totalRow}>
                <span>Express Insured Shipping</span>
                <span className={styles.totalVal}>
                  {shippingInr === 0 ? 'COMPLIMENTARY' : formatInr(shippingInr)}
                </span>
              </div>
              <div className={styles.grandRow}>
                <span>Total (Incl. GST)</span>
                <span className={styles.totalVal}>{formatInr(totalInr)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              onClick={() => setCartOpen(false)}
              className={styles.checkoutBtn}
            >
              PROCEED TO CHECKOUT
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
