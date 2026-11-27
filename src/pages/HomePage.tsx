import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, CATEGORIES, LOOKBOOK_FRAMES, PRODUCTS, assetUrl } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { ValuePillars } from '../components/ValuePillars';
import { NewsletterSection } from '../components/NewsletterSection';
import { SeoHead } from '../seo/SeoHead';

export function HomePage() {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);

  return (
    <>
      <SeoHead
        title="BRAND STUDIO AGRA — Quiet Confidence. Bold Presence."
        description="Brand Studio Agra is a contemporary luxury fashion and streetwear boutique in Agra, India. Shop heavyweight outerwear, merino knitwear, oversized 320 GSM tees, and relaxed trousers."
        keywords="Brand Studio Agra, luxury fashion boutique Agra, quiet luxury streetwear India, Camel Suede Jacket, Brand Studio Sadar Bazar"
        image={assetUrl('images/hero-bag.jpg')}
        structuredData={[
          {
            '@type': 'WebPage',
            '@id': `${BRAND_INFO.siteUrl}/#webpage`,
            url: `${BRAND_INFO.siteUrl}/`,
            name: 'Brand Studio Agra — Contemporary Luxury Fashion Atelier',
            isPartOf: { '@id': `${BRAND_INFO.siteUrl}/#website` },
            about: { '@id': `${BRAND_INFO.siteUrl}/#organization` },
            description:
              'Explore seasonal outerwear, knitwear, oversized tees, and lookbooks curated at Brand Studio Agra, 14/28 Taj Road, Sadar Bazar.',
          },
          {
            '@type': 'ItemList',
            name: 'Brand Studio Best Sellers',
            numberOfItems: bestSellers.length,
            itemListElement: bestSellers.map((prod, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              url: `${BRAND_INFO.siteUrl}/product/${prod.slug}`,
              name: prod.name,
            })),
          },
        ]}
      />

      {/* 1. HERO — Full-Bleed Architectural Campaign (Matches Image 2 Hero) */}
      <section
        aria-label="Hero Campaign"
        className="relative w-full h-[78vh] min-h-[540px] max-h-[960px] 3xl:max-h-[1120px] 4k:max-h-[1380px] overflow-hidden bg-[#D9CEBE]"
      >
        <img
          src={assetUrl('images/hero-bag.jpg')}
          alt="Brand Studio Agra luxury shopping bag on travertine stone in warm sunlight"
          fetchPriority="high"
          data-gsap="hero-media"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Subtle editorial scrim for crisp contrast on all screen sizes */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />

        <div className="relative z-10 h-full bs-container flex flex-col justify-end pb-14 sm:pb-20 lg:pb-24 3xl:pb-32">
          <div className="max-w-xl 3xl:max-w-3xl text-white">
            <p data-gsap="hero-stagger" className="bs-eyebrow !text-white/85 mb-3 sm:mb-4">
              AUTUMN / WINTER COLLECTION • AGRA FLAGSHIP
            </p>
            <h1 data-gsap="hero-stagger" className="bs-display-hero text-white">
              Quiet confidence.
              <br />
              Bold presence.
            </h1>
            <div data-gsap="hero-stagger" className="mt-7 sm:mt-9 flex flex-wrap items-center gap-6">
              <Link
                to="/shop"
                className="px-7 sm:px-9 py-3.5 sm:py-4 bg-[#0A0A0A] text-white text-[10.5px] sm:text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-white hover:text-[#0A0A0A] transition-colors"
              >
                EXPLORE COLLECTION
              </Link>
              <Link to="/about" className="bs-link-hairline text-white">
                OUR STORY <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND HERITAGE & AGRA STOREFRONT SPLIT (Matches Image 2 Section 2) */}
      <section aria-labelledby="heritage-heading" className="bg-white py-16 sm:py-24 lg:py-28 3xl:py-36">
        <div className="bs-container">
          <div data-gsap="reveal" className="max-w-4xl 3xl:max-w-5xl">
            <p className="bs-eyebrow mb-3 sm:mb-4">THE ATELIER</p>
            <h2 id="heritage-heading" className="bs-display-section text-[#0A0A0A]">
              Fashion is personal.
              <br />
              We make it unforgettable.
            </h2>
          </div>

          <div className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-6 overflow-hidden bg-[#ECEAE6]" data-gsap="curtain">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={assetUrl('images/storefront-agra.png')}
                  alt="Brand Studio Flagship Boutique Entrance in Agra, Uttar Pradesh"
                  loading="lazy"
                  data-gsap="parallax"
                  data-speed="0.8"
                  className="w-full h-[112%] -mt-[6%] object-cover"
                />
              </div>
              <div className="px-4 py-2.5 bg-[#F7F5F2] border-t border-[#E5E5E3] flex items-center justify-between">
                <span className="text-[9.5px] tracking-[0.2em] uppercase text-[#6E6B66]">
                  AGRA FLAGSHIP • 14/28 TAJ ROAD
                </span>
                <span className="text-[9.5px] tracking-[0.2em] uppercase text-[#0A0A0A]">
                  OPEN DAILY
                </span>
              </div>
            </div>

            <div data-gsap="reveal" className="lg:col-span-5 lg:col-start-8 space-y-6">
              <p className="text-sm sm:text-[15px] 3xl:text-lg text-[#3A3834] leading-relaxed">
                {BRAND_INFO.heritageBody}
              </p>
              <p className="text-xs sm:text-sm text-[#6E6B66] leading-relaxed">
                From heavyweight 480 GSM brushed suede outerwear to breathable Australian merino
                cricket knits, every capsule balances architectural tailoring with effortless daily
                wearability across North India and beyond.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-7">
                <Link to="/about" className="bs-link-hairline text-[#0A0A0A]">
                  READ OUR STORY <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link to="/contact" className="bs-link-hairline text-[#6E6B66] hover:text-[#0A0A0A]">
                  BOOK AGRA FITTING <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. NUMBERED VALUE PILLARS (01–04) */}
      <ValuePillars />

      {/* 4. CATEGORY SHOWCASE — "The new essentials." (Matches Image 2 Section 4) */}
      <section aria-labelledby="essentials-heading" className="bg-white py-16 sm:py-24 lg:py-28 3xl:py-36">
        <div className="bs-container">
          <div
            data-gsap="reveal"
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-14"
          >
            <div>
              <p className="bs-eyebrow">CATEGORIES</p>
              <Link
                to="/shop"
                className="bs-link-hairline text-[#0A0A0A] mt-3 hidden sm:inline-flex"
              >
                SHOP BY CATEGORY <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <h2
              id="essentials-heading"
              className="bs-display-section text-[#0A0A0A] sm:text-right"
            >
              The new
              <br />
              essentials.
            </h2>
          </div>

          <div
            data-gsap="stagger-grid"
            className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 3xl:gap-6"
          >
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/collections/${cat.slug}`}
                data-gsap-item
                className="group relative aspect-[3/4] overflow-hidden bg-[#E8E4DE] block"
              >
                <img
                  src={cat.image}
                  alt={`${cat.title} collection at Brand Studio Agra`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                <div className="absolute top-3.5 left-3.5">
                  <span className="text-[9.5px] tracking-[0.2em] uppercase text-white/85 font-medium">
                    {cat.eyebrow}
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 text-white">
                  <div>
                    <h3 className="text-xs sm:text-[13px] 3xl:text-sm tracking-[0.16em] uppercase font-medium">
                      {cat.title}
                    </h3>
                    <p className="text-[10.5px] text-white/80 mt-0.5">{cat.count} Styles</p>
                  </div>
                  <span className="w-8 h-8 rounded-full border border-white/60 flex items-center justify-center group-hover:bg-white group-hover:text-[#0A0A0A] transition-colors shrink-0">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BEST SELLERS PRODUCT GRID — 2 Rows × 4 Columns (Matches Image 2 Section 5) */}
      <section aria-labelledby="bestsellers-heading" className="bg-white pb-16 sm:pb-24 lg:pb-28 3xl:pb-36">
        <div className="bs-container">
          <div
            data-gsap="reveal"
            className="flex items-end justify-between gap-4 pb-6 border-b border-[#E5E5E3] mb-8 sm:mb-10"
          >
            <div>
              <p className="bs-eyebrow mb-2">CURATED EDIT</p>
              <h2 id="bestsellers-heading" className="bs-display-sub text-[#0A0A0A]">
                Best sellers
              </h2>
            </div>

            <Link to="/shop" className="bs-link-hairline text-[#0A0A0A]">
              VIEW ALL <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div
            data-gsap="stagger-grid"
            className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 3xl:gap-x-8"
          >
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. "From Agra, with style." EDITORIAL LOOKBOOK STRIP (Matches Image 2 Section 6) */}
      <section aria-labelledby="agra-style-heading" className="bg-[#0A0A0A] text-white overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-4">
          {/* Left Dark Editorial Block */}
          <div
            data-gsap="reveal"
            className="p-8 sm:p-12 lg:p-10 xl:p-14 3xl:p-20 flex flex-col justify-between min-h-[300px] lg:min-h-[520px] 3xl:min-h-[680px]"
          >
            <p className="bs-eyebrow !text-[#9A968E]">CAMPAIGN FILM &amp; STILLS</p>

            <div className="my-8">
              <h2 id="agra-style-heading" className="bs-display-section text-white">
                From
                <br />
                Agra,
                <br />
                with style.
              </h2>
              <p className="text-xs sm:text-[13px] text-[#B5B2AA] mt-5 leading-relaxed max-w-xs">
                Photographed across Sadar Bazar and Taj East architectural courtyards. Monochrome
                tailoring built for global city streets.
              </p>
            </div>

            <div>
              <Link to="/lookbook" className="bs-link-hairline text-white">
                DISCOVER LOOKBOOK <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* 3 Lookbook Portrait Panels */}
          {LOOKBOOK_FRAMES.map((frame) => (
            <Link
              key={frame.id}
              to="/lookbook"
              className="group relative aspect-[3/4] lg:aspect-auto lg:h-full overflow-hidden bg-[#1D1D1D] border-t lg:border-t-0 lg:border-l border-[#222222]"
            >
              <img
                src={frame.image}
                alt={`${frame.title} — ${frame.caption}`}
                loading="lazy"
                data-gsap="parallax"
                data-speed="0.7"
                className="w-full h-[112%] -mt-[6%] object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <p className="text-[9.5px] tracking-[0.2em] uppercase text-[#C2A886]">
                  {frame.season}
                </p>
                <p className="text-sm text-white font-medium mt-1">{frame.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. NEWSLETTER — "First look. Always." */}
      <NewsletterSection />
    </>
  );
}
