import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND_INFO, PRODUCTS } from '../data/catalog';
import type { CartItem, Product, SizeOption } from '../types';

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMobileNavOpen: boolean;
  quickViewProduct: Product | null;
  toastMessage: string | null;
  promoCode: string;
  setPromoCode: (code: string) => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMobileNavOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  addToCart: (product: Product, size?: SizeOption, quantity?: number) => void;
  removeFromCart: (productId: string, size: SizeOption) => void;
  updateCartQuantity: (productId: string, size: SizeOption, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  cartCount: number;
  subtotalInr: number;
  discountInr: number;
  shippingInr: number;
  totalInr: number;
  freeShippingProgress: number;
  amountToFreeShipping: number;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'brand_studio_agra_cart_v1';
const WISHLIST_STORAGE_KEY = 'brand_studio_agra_wishlist_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Array<{ id: string; size: SizeOption; quantity: number }>;
        return parsed
          .map((entry) => {
            const product = PRODUCTS.find((p) => p.id === entry.id);
            return product ? { product, size: entry.size, quantity: entry.quantity } : null;
          })
          .filter((item): item is CartItem => item !== null);
      }
    } catch {
      // Ignore malformed storage
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['bs-001', 'bs-003'];
    } catch {
      return ['bs-001'];
    }
  });

  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isMobileNavOpen, setMobileNavOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [promoCode, setPromoCode] = useState('');

  useEffect(() => {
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
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => setToastMessage(msg);

  const addToCart = (product: Product, size?: SizeOption, quantity = 1) => {
    const resolvedSize = size ?? product.sizes[Math.min(1, product.sizes.length - 1)] ?? 'M';
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.size === resolvedSize
      );
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: next[existingIdx].quantity + quantity,
        };
        return next;
      }
      return [...prev, { product, size: resolvedSize, quantity }];
    });
    setCartOpen(true);
    showToast(`Added ${product.name} (${resolvedSize}) to bag`);
  };

  const removeFromCart = (productId: string, size: SizeOption) => {
    setCart((prev) => prev.filter((item) => !(item.product.id === productId && item.size === size)));
  };

  const updateCartQuantity = (productId: string, size: SizeOption, quantity: number) => {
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

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from saved atelier list' : 'Saved to wishlist');
      return next;
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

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
