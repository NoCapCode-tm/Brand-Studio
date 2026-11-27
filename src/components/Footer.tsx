import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-[#1F1F1F]">
      <div className="bs-container py-16 sm:py-20 lg:py-24 3xl:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] font-medium block text-white">
                {BRAND_INFO.name}
              </span>
              <span className="text-[9px] tracking-[0.44em] text-[#9A968E] uppercase block mt-1">
                {BRAND_INFO.subName} • EST. ATELIER
              </span>
            </Link>

            <p className="text-xs sm:text-[13px] text-[#A5A29B] leading-relaxed max-w-sm">
              {BRAND_INFO.heritageBody}
            </p>

            <div className="pt-2 space-y-2 text-xs text-[#C7C3BB]">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#C2A886]" />
                <span>
                  {BRAND_INFO.address.street}, {BRAND_INFO.address.city}, {BRAND_INFO.address.state}{' '}
                  {BRAND_INFO.address.postalCode}
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 shrink-0 text-[#C2A886]" />
                <span>{BRAND_INFO.phone} • {BRAND_INFO.hours}</span>
              </p>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-4">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#8A8780] font-medium">
              SHOP
            </p>
            <ul className="space-y-2.5 text-[13px] text-[#D7D4CE]">
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  All Collection
                </Link>
              </li>
              <li>
                <Link to="/shop?filter=new" className="hover:text-white transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/collections/outerwear" className="hover:text-white transition-colors">
                  Outerwear
                </Link>
              </li>
              <li>
                <Link to="/collections/knitwear" className="hover:text-white transition-colors">
                  Knitwear
                </Link>
              </li>
              <li>
                <Link to="/collections/tees" className="hover:text-white transition-colors">
                  Oversized Tees
                </Link>
              </li>
              <li>
                <Link to="/collections/trousers" className="hover:text-white transition-colors">
                  Relaxed Trousers
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#8A8780] font-medium">
              STUDIO
            </p>
            <ul className="space-y-2.5 text-[13px] text-[#D7D4CE]">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Our Story &amp; Heritage
                </Link>
              </li>
              <li>
                <Link to="/lookbook" className="hover:text-white transition-colors">
                  AW26 Lookbook — From Agra
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Visit Agra Flagship &amp; Contact
                </Link>
              </li>
              <li>
                <Link to="/size-guide" className="hover:text-white transition-colors">
                  Size &amp; Fit Matrix
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  FAQ &amp; Care Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Care Links */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#8A8780] font-medium">
              CLIENT CARE
            </p>
            <ul className="space-y-2.5 text-[13px] text-[#D7D4CE]">
              <li>
                <Link to="/shipping-returns" className="hover:text-white transition-colors">
                  Shipping &amp; 14-Day Returns
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-white transition-colors">
                  Bag &amp; Checkout
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-16 pt-8 border-t border-[#222222] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10.5px] tracking-[0.16em] uppercase text-[#8A8780]">
          <p>© {new Date().getFullYear()} BRAND STUDIO AGRA. ALL RIGHTS RESERVED.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              INSTAGRAM <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              PINTEREST <ArrowUpRight className="w-3 h-3" />
            </a>
            <Link to="/contact" className="hover:text-white transition-colors">
              AGRA • INDIA
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
