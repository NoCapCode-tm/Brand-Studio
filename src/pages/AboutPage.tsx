import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_INFO, assetUrl } from '../data/catalog';
import { ValuePillars } from '../components/ValuePillars';
import { NewsletterSection } from '../components/NewsletterSection';
import { SeoHead } from '../seo/SeoHead';

const MILESTONES = [
  {
    step: '01',
    title: 'Architectural Restraint',
    text: 'Rather than chasing fleeting logo trends, Brand Studio builds capsules anchored in neutral mineral palettes—warm camel, chalk ivory, slate, and obsidian black.',
  },
  {
    step: '02',
    title: 'Heavyweight Textile Discipline',
    text: 'Every tee begins at 320 GSM combed Supima cotton; trousers hold structure at 440 GSM French terry; outerwear utilizes 450–480 GSM wool-suede and full-grain hide.',
  },
  {
    step: '03',
    title: 'Rooted in Sadar Bazar, Agra',
    text: 'Our Taj Road flagship pairs tactile in-person curation with bespoke tailoring alterations—bringing global editorial fashion culture straight to Uttar Pradesh.',
  },
];

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="Our Heritage & Agra Atelier — Brand Studio Agra"
        description="Discover the story of Brand Studio Agra: contemporary luxury apparel, heavyweight 320–480 GSM textiles, architectural silhouettes, and our Taj Road Sadar Bazar flagship store."
        keywords="About Brand Studio Agra, Agra luxury fashion store, Sadar Bazar clothing atelier, Brand Studio craftsmanship"
        image={assetUrl('images/storefront-agra.png')}
        structuredData={{
          '@type': 'AboutPage',
          name: 'About Brand Studio Agra',
          url: `${BRAND_INFO.siteUrl}/about`,
          mainEntity: { '@id': `${BRAND_INFO.siteUrl}/#organization` },
        }}
      />

      {/* Editorial Opening */}
      <section className="bg-white pt-14 sm:pt-20 lg:pt-24 pb-14">
        <div className="bs-container">
          <p data-gsap="hero-stagger" className="bs-eyebrow mb-4">
            THE ATELIER • AGRA, INDIA
          </p>
          <h1 data-gsap="hero-stagger" className="bs-display-hero text-[#0A0A0A] max-w-5xl">
            Fashion is personal.
            <br />
            We make it unforgettable.
          </h1>
          <p
            data-gsap="hero-stagger"
            className="text-sm sm:text-base 3xl:text-lg text-[#52504C] max-w-2xl mt-6 leading-relaxed"
          >
            {BRAND_INFO.heritageBody}
          </p>
        </div>
      </section>

      {/* Flagship Architecture Split */}
      <section className="bg-white pb-16 sm:pb-24">
        <div className="bs-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-7 overflow-hidden bg-[#ECEAE6]" data-gsap="curtain">
            <img
              src={assetUrl('images/atelier-interior.jpg')}
              alt="Brand Studio Agra Atelier Minimalist Gallery Interior"
              data-gsap="parallax"
              data-speed="0.8"
              className="w-full h-[112%] -mt-[6%] object-cover aspect-[16/10]"
            />
          </div>

          <div data-gsap="reveal" className="lg:col-span-5 space-y-6">
            <p className="bs-eyebrow">14/28 TAJ ROAD • SADAR BAZAR</p>
            <h2 className="bs-display-sub text-[#0A0A0A]">
              Designed as a calm gallery, not a crowded rack.
            </h2>
            <p className="text-xs sm:text-sm text-[#3A3834] leading-relaxed">
              Every detail inside Brand Studio Agra—from honed stone plinths and brushed steel
              rails to dappled gallery illumination—invites unhurried inspection of fabric hand-feel,
              stitching density, and proportion.
            </p>
            <div className="pt-2">
              <Link to="/contact" className="bs-link-hairline">
                VISIT THE AGRA FLAGSHIP <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ValuePillars />

      {/* Three Pillars Manifesto */}
      <section className="bg-[#F7F5F2] py-16 sm:py-24 border-b border-[#E5E5E3]">
        <div className="bs-container">
          <div data-gsap="reveal" className="max-w-2xl mb-12">
            <p className="bs-eyebrow">CRAFT STANDARDS</p>
            <h2 className="bs-display-sub text-[#0A0A0A] mt-2">
              Quiet luxury built on measurable specs.
            </h2>
          </div>

          <div data-gsap="stagger-grid" className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MILESTONES.map((item) => (
              <article
                key={item.step}
                data-gsap-item
                className="bg-white border border-[#E5E5E3] p-8 space-y-4"
              >
                <span className="text-xs tracking-[0.2em] text-[#9A968E] font-medium block">
                  {item.step}
                </span>
                <h3 className="text-lg font-medium text-[#0A0A0A]">{item.title}</h3>
                <p className="text-xs sm:text-[13px] text-[#52504C] leading-relaxed">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Banner */}
      <section className="bg-[#0A0A0A] text-white py-16 sm:py-24">
        <div className="bs-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div data-gsap="reveal" className="lg:col-span-6 space-y-5">
            <p className="bs-eyebrow !text-[#9A968E]">EXPERIENCE IN PERSON</p>
            <h2 className="bs-display-section text-white">
              Private appointments &amp; tailored hemming.
            </h2>
            <p className="text-xs sm:text-sm text-[#B5B2AA] leading-relaxed max-w-lg">
              Looking for seasonal event styling, groomswear tailoring alternatives, or complete
              capsule building? Schedule a dedicated session with our Agra stylists.
            </p>
            <div className="pt-3 flex flex-wrap gap-5">
              <Link
                to="/contact"
                className="px-7 py-3.5 bg-white text-[#0A0A0A] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[#C2A886] transition-colors"
              >
                BOOK APPOINTMENT
              </Link>
              <Link to="/shop" className="bs-link-hairline text-white">
                EXPLORE COLLECTION <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 overflow-hidden" data-gsap="curtain">
            <img
              src={assetUrl('images/hero-bag.jpg')}
              alt="Brand Studio Agra signature carry bag"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
