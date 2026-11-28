import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, CreditCard, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`bs-container ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.wordmarkLink}>
              <span className={styles.wordmark}>{BRAND_INFO.name}</span>
              <span className={styles.submark}>{BRAND_INFO.subName} • TAJGANJ FLAGSHIP</span>
            </Link>

            <p className={styles.bio}>{BRAND_INFO.heritageBody}</p>

            <div className={styles.metaList}>
              <p className={styles.metaItem}>
                <MapPin className={`bs-icon-sm ${styles.metaIcon}`} />
                <span>
                  {BRAND_INFO.address.street}, {BRAND_INFO.address.city},{' '}
                  {BRAND_INFO.address.state} {BRAND_INFO.address.postalCode} (
                  {BRAND_INFO.address.landmark})
                </span>
              </p>
              <p className={styles.metaItem}>
                <Clock className={`bs-icon-sm ${styles.metaIcon}`} />
                <span>{BRAND_INFO.hours}</span>
              </p>
              <p className={styles.metaItem}>
                <Phone className={`bs-icon-sm ${styles.metaIcon}`} />
                <a href={`tel:${BRAND_INFO.phoneRaw}`} className={styles.metaLink}>
                  Phone / WhatsApp / DM: {BRAND_INFO.phone}
                </a>
              </p>
              <p className={styles.metaItem}>
                <CreditCard className={`bs-icon-sm ${styles.metaIcon}`} />
                <span>Accepted: {BRAND_INFO.payments}</span>
              </p>
            </div>
          </div>

          <div className={styles.linkCol}>
            <p className={styles.colHeading}>SHOP</p>
            <ul className={styles.linkList}>
              <li>
                <Link to="/shop" className={styles.footerLink}>
                  All Collection
                </Link>
              </li>
              <li>
                <Link to="/shop?filter=new" className={styles.footerLink}>
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/collections/outerwear" className={styles.footerLink}>
                  Outerwear &amp; Denim
                </Link>
              </li>
              <li>
                <Link to="/collections/knitwear" className={styles.footerLink}>
                  Knitwear &amp; Shirts
                </Link>
              </li>
              <li>
                <Link to="/collections/tees" className={styles.footerLink}>
                  Oversized T-Shirts
                </Link>
              </li>
              <li>
                <Link to="/collections/trousers" className={styles.footerLink}>
                  Trousers, Jeans &amp; Cargos
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.linkCol}>
            <p className={styles.colHeading}>STUDIO</p>
            <ul className={styles.linkList}>
              <li>
                <Link to="/about" className={styles.footerLink}>
                  Our Story &amp; Heritage
                </Link>
              </li>
              <li>
                <Link to="/lookbook" className={styles.footerLink}>
                  AW26 Lookbook — From Agra
                </Link>
              </li>
              <li>
                <Link to="/contact" className={styles.footerLink}>
                  Visit Tajganj Flagship &amp; Contact
                </Link>
              </li>
              <li>
                <Link to="/size-guide" className={styles.footerLink}>
                  Size &amp; Fit Matrix
                </Link>
              </li>
              <li>
                <Link to="/faq" className={styles.footerLink}>
                  FAQ &amp; Care Guide
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.linkCol}>
            <p className={styles.colHeading}>CLIENT CARE &amp; LISTINGS</p>
            <ul className={styles.linkList}>
              <li>
                <Link to="/shipping-returns" className={styles.footerLink}>
                  Shipping &amp; 14-Day Returns
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className={styles.footerLink}>
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/checkout" className={styles.footerLink}>
                  Bag &amp; Checkout
                </Link>
              </li>
              <li>
                <Link to="/privacy" className={styles.footerLink}>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className={styles.footerLink}>
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p>© 2026 BRAND STUDIO AGRA. ALL RIGHTS RESERVED.</p>
          <div className={styles.socialGroup}>
            <a
              href={BRAND_INFO.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
            >
              INSTAGRAM <ArrowUpRight className="bs-icon-xs" />
            </a>
            <a
              href={BRAND_INFO.socials.facebook}
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
            >
              FACEBOOK <ArrowUpRight className="bs-icon-xs" />
            </a>
            <a
              href={BRAND_INFO.socials.indiamart}
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
            >
              INDIAMART <ArrowUpRight className="bs-icon-xs" />
            </a>
            <a
              href={BRAND_INFO.socials.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.socialLink}
            >
              TAJGANJ • AGRA
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
