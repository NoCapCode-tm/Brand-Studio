import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { SearchOverlay } from './SearchOverlay';
import { QuickViewModal } from './QuickViewModal';
import { ScrollNavigator } from './ScrollNavigator';
import { useStore } from '../context/StoreContext';
import { initBidirectionalMotion } from '../animations/gsapMotion';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname, search } = useLocation();
  const mainRef = useRef<HTMLDivElement>(null);
  const { toastMessage } = useStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  useEffect(() => {
    const cleanup = initBidirectionalMotion(mainRef.current);
    return () => cleanup();
  }, [pathname, search]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0A0A0A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0A0A0A] focus:text-white focus:text-xs"
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content" ref={mainRef} className="flex-1">
        {children}
      </main>

      <Footer />

      <CartDrawer />
      <SearchOverlay />
      <QuickViewModal />
      <ScrollNavigator />

      {/* Minimalist Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#0A0A0A] text-white px-5 py-3 text-[11px] tracking-[0.16em] uppercase font-medium shadow-lg border border-[#2B2B2B]"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
