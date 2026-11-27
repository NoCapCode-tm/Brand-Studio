import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, LOOKBOOK_FRAMES, PRODUCTS, assetUrl, formatInr } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { NewsletterSection } from '../components/NewsletterSection';
import { SeoHead } from '../seo/SeoHead';

export function LookbookPage() {
  const { addToCart } = useStore();

  return (
    <>
      <SeoHead
        title="AW26 Lookbook — From Agra, With Style | Brand Studio Agra"
        description="Explore Brand Studio Agra Autumn/Winter editorial lookbook photographed across Taj Road and Sadar Bazar. Shop featured outerwear, tailoring, and knitwear looks."
        keywords="Brand Studio Lookbook, From Agra with style, AW26 fashion campaign India, quiet luxury editorial"
        image={assetUrl('images/lookbook-2.jpg')}
        structuredData={{
          '@type': 'CollectionPage',
          name: 'Brand Studio AW26 Lookbook',
          url: `${BRAND_INFO.siteUrl}/lookbook`,
        }}
      />

      {/* Dark Opening Banner */}
      <section className="bg-[#0A0A0A] text-white py-16 sm:py-24">
        <div className="bs-container">
          <p data-gsap="hero-stagger" className="bs-eyebrow !text-[#C2A886] mb-4">
            AUTUMN / WINTER 2026 CAMPAIGN
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h1 data-gsap="hero-stagger" className="lg:col-span-7 bs-display-hero text-white">
              From Agra,
              <br />
              with style.
            </h1>
            <p
              data-gsap="hero-stagger"
              className="lg:col-span-5 text-xs sm:text-sm text-[#B5B2AA] leading-relaxed"
            >
              Shot on location across Sadar Bazar limestone corridors and studio floors. Architectural
              proportion meets quiet evening drama.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Scrubbed Horizontal Text Strip */}
      <div className="border-b border-[#E5E5E3] bg-[#F7F5F2] overflow-hidden py-4">
        <div
          data-gsap="scrub-x"
          data-dir="-1"
          className="whitespace-nowrap text-[11px] tracking-[0.36em] uppercase text-[#6E6B66]"
        >
          BRAND STUDIO AGRA • AW26 QUIET CONFIDENCE • BOLD PRESENCE • SADAR BAZAR FLAGSHIP •
          BRAND STUDIO AGRA • AW26 QUIET CONFIDENCE • BOLD PRESENCE
        </div>
      </div>

      {/* Lookbook Frames + Shop The Look */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="bs-container space-y-20 sm:space-y-28">
          {LOOKBOOK_FRAMES.map((frame, index) => {
            const linkedProducts = PRODUCTS.filter((p) =>
              frame.featuredProductSlugs.includes(p.slug)
            );
            const reverse = index % 2 === 1;

            return (
              <article
                key={frame.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-6 overflow-hidden bg-[#ECEAE6] ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                  data-gsap="curtain"
                >
                  <img
                    src={frame.image}
                    alt={`${frame.title} — ${frame.caption}`}
                    data-gsap="parallax"
                    data-speed="0.7"
                    className="w-full h-[112%] -mt-[6%] aspect-[3/4] object-cover object-top"
                  />
                </div>

                <div
                  data-gsap="reveal"
                  className={`lg:col-span-6 space-y-6 ${reverse ? 'lg:order-1' : ''}`}
                >
                  <div>
                    <p className="bs-eyebrow">
                      LOOK 0{index + 1} • {frame.season}
                    </p>
                    <h2 className="bs-display-sub text-[#0A0A0A] mt-2">{frame.title}</h2>
                    <p className="text-xs text-[#6E6B66] mt-1">{frame.location}</p>
                  </div>

                  <p className="text-sm text-[#3A3834] leading-relaxed">{frame.caption}</p>

                  {/* Shop The Look Cards */}
                  <div className="pt-2 space-y-3">
                    <p className="text-[10px] tracking-[0.2em] uppercase font-medium text-[#6E6B66]">
                      FEATURED IN THIS FRAME
                    </p>
                    <div className="divide-y divide-[#E5E5E3] border border-[#E5E5E3]">
                      {linkedProducts.map((prod) => (
                        <div
                          key={prod.id}
                          className="p-3.5 flex items-center justify-between gap-4 bg-white hover:bg-[#F7F5F2] transition-colors"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <Link
                              to={`/product/${prod.slug}`}
                              className="w-12 h-16 bg-[#ECEAE6] shrink-0 overflow-hidden"
                            >
                              <img
                                src={prod.image}
                                alt={prod.name}
                                className="w-full h-full object-cover"
                              />
                            </Link>
                            <div className="min-w-0">
                              <Link
                                to={`/product/${prod.slug}`}
                                className="text-xs sm:text-[13px] font-medium text-[#0A0A0A] hover:underline truncate block"
                              >
                                {prod.name}
                              </Link>
                              <p className="text-[11px] text-[#6E6B66] tabular-nums">
                                {formatInr(prod.priceInr)} • {prod.gsmWeight}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => addToCart(prod, prod.sizes[1] ?? 'M', 1)}
                            className="px-3.5 py-2 bg-[#0A0A0A] text-white text-[10px] tracking-[0.16em] uppercase hover:bg-[#2B2B2B] transition-colors shrink-0"
                          >
                            QUICK ADD
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link to="/shop" className="bs-link-hairline pt-2">
                    EXPLORE FULL COLLECTION <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
