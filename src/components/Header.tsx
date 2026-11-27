import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO } from '../data/catalog';
import { AnnouncementBar } from './AnnouncementBar';

const LEFT_NAV = [
  { label: 'NEW ARRIVALS', to: '/shop?filter=new' },
  { label: 'SHOP ALL', to: '/shop' },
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
  const location = useLocation();

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname, location.search, setMobileNavOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E5E5E3] transition-all duration-300">
        <AnnouncementBar />

        {/* Bidirectional GSAP Top Progress Hairline */}
        <div className="relative h-[2px] w-full bg-transparent overflow-hidden">
          <div
            data-gsap-global="progress"
            className="h-full w-full bg-[#0A0A0A] origin-left scale-x-0"
          />
        </div>

        <div
          className={`bs-container flex items-center justify-between transition-all duration-300 ${
            scrolled ? 'h-14 sm:h-16' : 'h-16 sm:h-[72px] 3xl:h-20'
          }`}
        >
          {/* Left Navigation (Desktop) / Menu Toggle (Mobile) */}
          <div className="flex items-center flex-1">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 text-[#0A0A0A] hover:opacity-70 transition-opacity"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-7 3xl:gap-10">
              {LEFT_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `text-[10.5px] 3xl:text-[12px] tracking-[0.18em] uppercase font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-[#0A0A0A] underline underline-offset-8 decoration-[1.5px]'
                        : 'text-[#52504C] hover:text-[#0A0A0A]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Center Editorial Wordmark */}
          <Link
            to="/"
            className="flex flex-col items-center justify-center text-center group shrink-0 px-2"
            aria-label="Brand Studio Agra Home"
          >
            <span className="font-serif text-[19px] sm:text-[22px] 3xl:text-[26px] tracking-[0.18em] font-medium text-[#0A0A0A] leading-none group-hover:opacity-80 transition-opacity">
              {BRAND_INFO.name}
            </span>
            <span className="text-[8px] sm:text-[9px] tracking-[0.46em] text-[#6E6B66] mt-1 font-medium uppercase">
              {BRAND_INFO.subName}
            </span>
          </Link>

          {/* Right Utility Actions */}
          <div className="flex items-center justify-end gap-3 sm:gap-5 3xl:gap-7 flex-1">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 text-[10.5px] 3xl:text-[12px] tracking-[0.18em] uppercase text-[#0A0A0A] hover:opacity-65 transition-opacity p-1.5"
              aria-label="Search catalog"
            >
              <Search className="w-4 h-4 3xl:w-[18px] 3xl:h-[18px] stroke-[1.5]" />
              <span className="hidden xl:inline font-medium">SEARCH</span>
            </button>

            <Link
              to="/wishlist"
              className="relative inline-flex items-center justify-center p-1.5 text-[#0A0A0A] hover:opacity-65 transition-opacity"
              aria-label={`Saved wishlist (${wishlist.length} items)`}
            >
              <Heart className="w-4 h-4 3xl:w-[18px] 3xl:h-[18px] stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[15px] h-[15px] px-1 bg-[#0A0A0A] text-white text-[9px] leading-[15px] text-center rounded-full font-medium">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-1.5 p-1.5 text-[#0A0A0A] hover:opacity-65 transition-opacity"
              aria-label={`Open shopping bag (${cartCount} items)`}
            >
              <ShoppingBag className="w-4 h-4 3xl:w-[18px] 3xl:h-[18px] stroke-[1.5]" />
              <span className="hidden sm:inline text-[10.5px] 3xl:text-[12px] tracking-[0.18em] uppercase font-medium">
                BAG ({cartCount})
              </span>
              <span className="sm:hidden absolute -top-0.5 -right-0.5 min-w-[15px] h-[15px] px-1 bg-[#0A0A0A] text-white text-[9px] leading-[15px] text-center rounded-full font-medium">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Editorial Navigation Drawer */}
      {isMobileNavOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setMobileNavOpen(false)}
          />
          <div className="relative z-10 w-[86vw] max-w-sm bg-white h-full flex flex-col justify-between p-6 overflow-y-auto border-r border-[#E5E5E3]">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#E5E5E3]">
                <div>
                  <span className="font-serif text-lg tracking-[0.18em] font-medium block">
                    {BRAND_INFO.name}
                  </span>
                  <span className="text-[8px] tracking-[0.4em] text-[#6E6B66] uppercase block mt-0.5">
                    {BRAND_INFO.subName} FLAGSHIP
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  className="p-2 -mr-2 text-[#0A0A0A]"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-5">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Shop All Collection', to: '/shop' },
                  { label: 'New Arrivals', to: '/shop?filter=new' },
                  { label: 'Outerwear', to: '/collections/outerwear' },
                  { label: 'Knitwear & Tees', to: '/collections/knitwear' },
                  { label: 'AW26 Lookbook', to: '/lookbook' },
                  { label: 'The Agra Atelier', to: '/about' },
                  { label: 'Contact & Visit Us', to: '/contact' },
                  { label: 'Size Guide & FAQ', to: '/faq' },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileNavOpen(false)}
                    className="text-lg tracking-[-0.01em] font-normal text-[#0A0A0A] hover:translate-x-1 transition-transform py-1 border-b border-[#F2F1EE]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="pt-8 border-t border-[#E5E5E3] mt-8 space-y-2">
              <p className="bs-eyebrow">AGRA FLAGSHIP</p>
              <p className="text-xs text-[#4A4843] leading-relaxed">
                {BRAND_INFO.address.street}, {BRAND_INFO.address.city} {BRAND_INFO.address.postalCode}
              </p>
              <p className="text-xs text-[#6E6B66]">{BRAND_INFO.hours}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
