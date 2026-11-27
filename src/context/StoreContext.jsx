import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND_INFO, PRODUCTS } from '../data/catalog';

const StoreContext = createContext(undefined);

const CART_STORAGE_KEY = 'brand_studio_agra_cart_v2';
const WISHLIST_STORAGE_KEY = 'brand_studio_agra_wishlist_v2';
const DEFAULT_WISHLIST = ['bs-001', 'bs-003'];

export function StoreProvider({ children }) {
  // Initialize identically on server and first client render for clean React hydration
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState(DEFAULT_WISHLIST);
  const [hydrated, setHydrated] = useState(false);

  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isMobileNavOpen, setMobileNavOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const [promoCode, setPromoCode] = useState('');

  // Load persisted client bag & wishlist after hydration
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        const restored = parsed
          .map((entry) => {
            const product = PRODUCTS.find((p) => p.id === entry.id);
            return product ? { product, size: entry.size, quantity: entry.quantity } : null;
          })
          .filter(Boolean);
        setCart(restored);
      }

      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist));
      }
    } catch {
      // Ignore malformed storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const compact = cart.map((item) => ({
        id: item.product.id,
        size: item.size,
        quantity: item.quantity,
      }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg) => setToastMessage(msg);

  const addToCart = (product, size, quantity = 1) => {
    const resolvedSize = size ?? product.sizes[Math.min(1, product.sizes.length - 1)] ?? 'M';
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.product.id === product.id && item.size === resolvedSize
      );
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { product, size: resolvedSize, quantity }];
    });
    setCartOpen(true);
    showToast(`Added ${product.name} (${resolvedSize}) to bag`);
  };

  const removeFromCart = (productId, size) => {
    setCart((prev) => prev.filter((item) => !(item.product.id === productId && item.size === size)));
  };

  const updateCartQuantity = (productId, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.size === size ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return next;
    });
  };

  const isWishlisted = (productId) => wishlist.includes(productId);

  const metrics = useMemo(() => {
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    const subtotalInr = cart.reduce((acc, item) => acc + item.product.priceInr * item.quantity, 0);
    const normalizedCode = promoCode.trim().toUpperCase();
    const discountInr =
      normalizedCode === 'STUDIO10' || normalizedCode === 'AGRA10'
        ? Math.round(subtotalInr * 0.1)
        : 0;
    const afterDiscount = Math.max(0, subtotalInr - discountInr);
    const shippingInr =
      afterDiscount === 0 || afterDiscount >= BRAND_INFO.freeShippingThresholdInr ? 0 : 199;
    const totalInr = afterDiscount + shippingInr;
    const freeShippingProgress = Math.min(
      100,
      Math.round((afterDiscount / BRAND_INFO.freeShippingThresholdInr) * 100)
    );
    const amountToFreeShipping = Math.max(0, BRAND_INFO.freeShippingThresholdInr - afterDiscount);

    return {
      cartCount,
      subtotalInr,
      discountInr,
      shippingInr,
      totalInr,
      freeShippingProgress,
      amountToFreeShipping,
    };
  }, [cart, promoCode]);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        isSearchOpen,
        isMobileNavOpen,
        quickViewProduct,
        toastMessage,
        promoCode,
        setPromoCode,
        setCartOpen,
        setSearchOpen,
        setMobileNavOpen,
        setQuickViewProduct,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        ...metrics,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
