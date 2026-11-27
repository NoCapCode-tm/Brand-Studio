import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { SeoHead } from '../seo/SeoHead';

export function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <SeoHead
        title="Saved Wishlist — Brand Studio Agra"
        description="Your curated Brand Studio Agra wishlist of seasonal outerwear, knitwear, and essentials."
        noIndex
      />

      <section className="bg-[#F7F5F2] border-b border-[#E5E5E3] py-12 sm:py-16">
        <div className="bs-container">
          <p className="bs-eyebrow mb-3">PERSONAL ARCHIVE</p>
          <h1 className="bs-display-section text-[#0A0A0A]">Saved Wishlist ({savedProducts.length})</h1>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="bs-container">
          {savedProducts.length === 0 ? (
            <div className="py-20 text-center border border-[#E5E5E3] bg-[#F7F5F2]">
              <Heart className="w-8 h-8 stroke-[1.2] text-[#9A968E] mx-auto mb-4" />
              <p className="text-lg text-[#0A0A0A]">No saved garments yet.</p>
              <p className="text-xs text-[#6E6B66] mt-1">
                Tap the heart icon on any piece to curate your private Agra wardrobe list.
              </p>
              <Link
                to="/shop"
                className="inline-block mt-6 px-8 py-3.5 bg-[#0A0A0A] text-white text-[11px] tracking-[0.2em] uppercase"
              >
                EXPLORE COLLECTION
              </Link>
            </div>
          ) : (
            <div
              data-gsap="stagger-grid"
              className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12"
            >
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
