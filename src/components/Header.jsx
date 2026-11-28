import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO } from '../data/catalog';
import { AnnouncementBar } from './AnnouncementBar';
import styles from './Header.module.css';

const SHOP_DROPDOWN_ITEMS = [
  { label: 'All Men’s Collection', to: '/shop', meta: 'Shirts, Denim, Outerwear & Festive' },
  { label: 'New Arrivals', to: '/shop?filter=new', meta: 'Latest Tajganj Studio Drop' },
  { label: 'Outerwear & Denim Jackets', to: '/collections/outerwear', meta: 'Suede, Leather & Puffers' },
  { label: 'Oversized T-Shirts', to: '/collections/tees', meta: '320 GSM Combed Cotton' },
  { label: 'Trousers, Jeans & Cargos', to: '/collections/trousers', meta: 'Relaxed & Tailored Fits' },
  { label: 'Knitwear & Shirts', to: '/collections/knitwear', meta: 'Merino & Casual Shirts' },
  { label: 'Heritage Jerseys', to: '/collections/jerseys', meta: 'Limited Archive Drops' },
];

const LEFT_NAV = [
  { label: 'NEW ARRIVALS', to: '/shop?filter=new' },
  { label: 'LOOKBOOK', to: '/lookbook' },
  { label: 'ATELIER', to: '/about' },
  { label: 'CONTACT', to: '/contact' },
];

export function Header() {
  const {
    cartCount,
    wishlist,
    setCartOpen,
    setSearchOpen,
    isMobileNavOpen,
    setMobileNavOpen,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const shopMenuRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileNavOpen(false);
    setShopMenuOpen(false);
  }, [location.pathname, location.search, setMobileNavOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!shopMenuOpen) return;
    const handleOutside = (e) => {
      if (shopMenuRef.current && !shopMenuRef.current.contains(e.target)) {
        setShopMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setShopMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [shopMenuOpen]);

  return (
    <>
      <header className={styles.header}>
        <AnnouncementBar />

        <div className={styles.progressTrack}>
          <div data-gsap-global="progress" className={styles.progressFill} />
        </div>

        <div className={`bs-container ${styles.inner} ${scrolled ? styles.innerScrolled : ''}`}>
          {/* Left Navigation */}
          <div className={styles.leftSlot}>
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className={styles.menuButton}
              aria-label="Open navigation menu"
            >
              <Menu className="bs-icon-lg" strokeWidth={1.5} />
            </button>

            <nav aria-label="Primary navigation" className={styles.desktopNav}>
              <div
                ref={shopMenuRef}
                className={styles.dropdownWrap}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') setShopMenuOpen(true);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') setShopMenuOpen(false);
                }}
              >
                <button
                  type="button"
                  onClick={() => setShopMenuOpen((prev) => !prev)}
                  aria-expanded={shopMenuOpen}
                  aria-haspopup="menu"
                  className={styles.dropdownTrigger}
                >
                  <span>SHOP</span>
                  <ChevronDown
                    className={`bs-icon-xs ${styles.chevron} ${shopMenuOpen ? styles.chevronOpen : ''}`}
                  />
                </button>

                {shopMenuOpen && (
                  <div role="menu" className={styles.dropdownBridge}>
                    <div className={styles.dropdownMenu}>
                      {SHOP_DROPDOWN_ITEMS.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          role="menuitem"
                          onClick={() => setShopMenuOpen(false)}
                          className={styles.dropdownItem}
                        >
                          <span className={styles.dropdownTitle}>{item.label}</span>
                          <span className={styles.dropdownMeta}>{item.meta}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {LEFT_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Center Wordmark */}
          <Link to="/" className={styles.logo} aria-label="Brand Studio Agra Home">
            <span className={styles.logoMain}>{BRAND_INFO.name}</span>
            <span className={styles.logoSub}>{BRAND_INFO.subName}</span>
          </Link>

          {/* Right Utility Actions */}
          <div className={styles.rightSlot}>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className={styles.utilityButton}
              aria-label="Search catalog"
            >
              <Search className="bs-icon-md" strokeWidth={1.5} />
              <span className={styles.utilityLabelDesktop}>SEARCH</span>
            </button>

            <Link
              to="/wishlist"
              className={styles.utilityButton}
              aria-label={`Saved wishlist (${wishlist.length} items)`}
            >
              <Heart className="bs-icon-md" strokeWidth={1.5} />
              {wishlist.length > 0 && <span className={styles.badgeDot}>{wishlist.length}</span>}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className={styles.utilityButton}
              aria-label={`Open shopping bag (${cartCount} items)`}
            >
              <ShoppingBag className="bs-icon-md" strokeWidth={1.5} />
              <span className={styles.utilityLabelBag}>BAG ({cartCount})</span>
              <span className={`${styles.badgeDot} ${styles.badgeMobileOnly}`}>{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      {isMobileNavOpen && (
        <div
          className={styles.drawerRoot}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className={styles.drawerBackdrop} onClick={() => setMobileNavOpen(false)} />
          <div className={styles.drawerPanel}>
            <div>
              <div className={styles.drawerTop}>
                <div>
                  <span className={styles.drawerBrand}>{BRAND_INFO.name}</span>
                  <span className={styles.drawerSub}>{BRAND_INFO.subName} • FATEHABAD RD</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  className={styles.closeButton}
                  aria-label="Close navigation menu"
                >
                  <X className="bs-icon-lg" strokeWidth={1.5} />
                </button>
              </div>

              <nav className={styles.mobileLinks}>
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Shop All Collection', to: '/shop' },
                  { label: 'New Arrivals', to: '/shop?filter=new' },
                  { label: 'Outerwear & Denim Jackets', to: '/collections/outerwear' },
                  { label: 'Oversized T-Shirts', to: '/collections/tees' },
                  { label: 'Trousers, Jeans & Cargos', to: '/collections/trousers' },
                  { label: 'Knitwear & Shirts', to: '/collections/knitwear' },
                  { label: 'AW26 Lookbook', to: '/lookbook' },
                  { label: 'The Agra Atelier', to: '/about' },
                  { label: 'Contact & Visit Us', to: '/contact' },
                  { label: 'Size Guide & FAQ', to: '/faq' },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileNavOpen(false)}
                    className={styles.mobileLink}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className={styles.drawerFooter}>
              <p className="bs-eyebrow">AGRA FLAGSHIP</p>
              <p className={styles.drawerAddress}>
                {BRAND_INFO.address.street}, {BRAND_INFO.address.city}{' '}
                {BRAND_INFO.address.postalCode}
              </p>
              <p className={styles.drawerHours}>{BRAND_INFO.hours}</p>
              <p className={styles.drawerPhone}>Tel / WhatsApp: {BRAND_INFO.phone}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
