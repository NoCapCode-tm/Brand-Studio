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
import styles from './Layout.module.css';

export function Layout({ children }) {
  const { pathname, search } = useLocation();
  const mainRef = useRef(null);
  const { toastMessage } = useStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  useEffect(() => {
    const el = mainRef.current;
    if (el) {
      delete el.dataset.heroAnimated;
      delete el.dataset.heroMediaAnimated;
    }
    const cleanup = initBidirectionalMotion(el);
    return () => cleanup();
  }, [pathname, search]);

  return (
    <div className={styles.shell}>
      <a href="#main-content" className={styles.skipLink}>
        Skip to content
      </a>

      <Header />

      <main id="main-content" ref={mainRef} className={styles.main}>
        {children}
      </main>

      <Footer />

      <CartDrawer />
      <SearchOverlay />
      <QuickViewModal />
      <ScrollNavigator />

      {toastMessage && (
        <div role="status" aria-live="polite" className={styles.toast}>
          {toastMessage}
        </div>
      )}
    </div>
  );
}
