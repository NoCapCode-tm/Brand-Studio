import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Heart, Ruler, ShieldCheck, Truck } from 'lucide-react';
import { BRAND_INFO, PRODUCTS, formatInr } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { SeoHead } from '../seo/SeoHead';
import type { SizeOption } from '../types';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedSize, setSelectedSize] = useState<SizeOption>(
    product.sizes[Math.min(1, product.sizes.length - 1)] ?? 'M'
  );
  const [activeImage, setActiveImage] = useState(product.image);
  const [openAccordion, setOpenAccordion] = useState<'fabric' | 'care' | 'shipping'>('fabric');

  useEffect(() => {
    setSelectedSize(product.sizes[Math.min(1, product.sizes.length - 1)] ?? 'M');
    setActiveImage(product.image);
  }, [product]);

  const saved = isWishlisted(product.id);
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <>
      <SeoHead
        title={`${product.name} — ${product.subtitle} | Brand Studio Agra`}
        description={`${product.description} Crafted in ${product.fabric}. Priced at ${formatInr(product.priceInr)} with pan-India insured delivery from Brand Studio Agra.`}
        keywords={`${product.name}, Brand Studio Agra, ${product.categoryLabel}, ${product.gsmWeight}, luxury ${product.category}`}
        image={product.image}
        type="product"
        structuredData={[
          {
            '@type': 'Product',
            name: product.name,
            image: [
              `${BRAND_INFO.siteUrl}/${product.image.replace(/^\.\//, '')}`,
              `${BRAND_INFO.siteUrl}/${product.secondaryImage.replace(/^\.\//, '')}`,
            ],
            description: product.description,
            sku: product.id.toUpperCase(),
            material: product.fabric,
            brand: { '@type': 'Brand', name: 'Brand Studio Agra' },
            offers: {
              '@type': 'Offer',
              url: `${BRAND_INFO.siteUrl}/product/${product.slug}`,
              priceCurrency: 'INR',
              price: product.priceInr,
              availability: product.inStock
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
              itemCondition: 'https://schema.org/NewCondition',
              seller: { '@id': `${BRAND_INFO.siteUrl}/#organization` },
            },
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: product.rating,
              reviewCount: product.reviewCount,
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${BRAND_INFO.siteUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Shop', item: `${BRAND_INFO.siteUrl}/shop` },
              {
                '@type': 'ListItem',
                position: 3,
                name: product.name,
                item: `${BRAND_INFO.siteUrl}/product/${product.slug}`,
              },
            ],
          },
        ]}
      />

      {/* Breadcrumb Bar */}
      <div className="border-b border-[#E5E5E3] bg-white">
        <div className="bs-container py-3.5 text-[10px] tracking-[0.2em] uppercase text-[#6E6B66]">
          <Link to="/" className="hover:text-[#0A0A0A]">
            HOME
          </Link>{' '}
          /{' '}
          <Link to="/shop" className="hover:text-[#0A0A0A]">
            SHOP
          </Link>{' '}
          /{' '}
          <Link to={`/collections/${product.category}`} className="hover:text-[#0A0A0A]">
            {product.categoryLabel}
          </Link>{' '}
          / <span className="text-[#0A0A0A]">{product.name}</span>
        </div>
      </div>

      {/* Main Split PDP */}
      <section className="bg-white py-8 sm:py-12 lg:py-16">
        <div className="bs-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 3xl:gap-20">
          {/* Left Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div
              data-gsap="curtain"
              className="aspect-[3/4] w-full overflow-hidden"
              style={{ backgroundColor: product.backdropColor }}
            >
              <img
                src={activeImage}
                alt={`${product.name} editorial studio view`}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[product.image, product.secondaryImage].map((imgSrc, idx) => (
                <button
                  key={`${imgSrc}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(imgSrc)}
                  className={`aspect-[3/4] overflow-hidden border transition-colors ${
                    activeImage === imgSrc ? 'border-[#0A0A0A]' : 'border-[#E5E5E3] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={`${product.name} alternate angle ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Sticky Atelier Spec & Add-To-Bag Panel */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 space-y-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="bs-eyebrow">{product.categoryLabel}</p>
                  {product.badge && (
                    <span className="px-2.5 py-1 bg-[#F7F5F2] border border-[#E5E5E3] text-[9.5px] tracking-[0.18em] uppercase font-medium">
                      {product.badge}
                    </span>
                  )}
                </div>

                <h1 data-gsap="hero-stagger" className="text-3xl sm:text-4xl 3xl:text-5xl font-normal tracking-[-0.025em] text-[#0A0A0A] mt-2">
                  {product.name}
                </h1>
                <p className="text-xs sm:text-sm text-[#6E6B66] mt-1">{product.subtitle}</p>

                <div className="mt-5 flex items-baseline gap-3">
                  <span className="text-2xl font-medium text-[#0A0A0A] tabular-nums">
                    {formatInr(product.priceInr)}
                  </span>
                  {product.compareAtInr && (
                    <span className="text-sm text-[#9A968E] line-through tabular-nums">
                      {formatInr(product.compareAtInr)}
                    </span>
                  )}
                  <span className="text-[11px] text-[#6E6B66]">Incl. all taxes (GST)</span>
                </div>
              </div>

              <p className="text-xs sm:text-[14px] text-[#3A3834] leading-relaxed border-t border-[#E5E5E3] pt-5">
                {product.description}
              </p>

              {/* Color Swatch */}
              <div className="flex items-center gap-3 text-xs">
                <span
                  className="w-4 h-4 border border-[#0A0A0A]/30"
                  style={{ backgroundColor: product.colorHex }}
                />
                <span className="text-[#6E6B66]">Colour:</span>
                <span className="font-medium text-[#0A0A0A]">{product.colorName}</span>
              </div>

              {/* Size Selector */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[10.5px] tracking-[0.18em] uppercase font-medium">
                    SELECT SIZE — {selectedSize}
                  </span>
                  <Link
                    to="/size-guide"
                    className="inline-flex items-center gap-1.5 text-[11px] text-[#6E6B66] hover:text-[#0A0A0A] underline underline-offset-4"
                  >
                    <Ruler className="w-3.5 h-3.5" /> Size &amp; Fit Matrix
                  </Link>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-xs tracking-[0.12em] uppercase border transition-colors ${
                        selectedSize === size
                          ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] font-medium'
                          : 'bg-white text-[#0A0A0A] border-[#E5E5E3] hover:border-[#0A0A0A]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => addToCart(product, selectedSize, 1)}
                  className="flex-1 py-4 bg-[#0A0A0A] text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#242424] transition-colors"
                >
                  ADD TO BAG — {formatInr(product.priceInr)}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle Wishlist"
                  className="w-14 border border-[#E5E5E3] flex items-center justify-center hover:border-[#0A0A0A] transition-colors"
                >
                  <Heart
                    className={`w-4 h-4 ${saved ? 'fill-[#0A0A0A] text-[#0A0A0A]' : 'text-[#0A0A0A]'}`}
                  />
                </button>
              </div>

              {/* Service Guarantees */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-[#F7F5F2] border border-[#ECEAE6] text-xs">
                <div className="flex items-start gap-2.5">
                  <Truck className="w-4 h-4 shrink-0 mt-0.5 text-[#0A0A0A]" />
                  <span>Free express India shipping above ₹4,999</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#0A0A0A]" />
                  <span>14-day effortless exchange &amp; Agra fitting</span>
                </div>
              </div>

              {/* Technical Craft Accordions */}
              <div className="divide-y divide-[#E5E5E3] border-y border-[#E5E5E3]">
                <div>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(openAccordion === 'fabric' ? 'care' : 'fabric')}
                    className="w-full py-4 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase font-medium text-left"
                  >
                    <span>CONSTRUCTION &amp; GSM SPECIFICATIONS</span>
                    <span>{openAccordion === 'fabric' ? '−' : '+'}</span>
                  </button>
                  {openAccordion === 'fabric' && (
                    <div className="pb-4 space-y-2 text-xs text-[#3A3834]">
                      <p>
                        <strong>Material:</strong> {product.fabric} ({product.gsmWeight})
                      </p>
                      <p>
                        <strong>Silhouette:</strong> {product.fit}
                      </p>
                      <ul className="space-y-1 pt-1">
                        {product.details.map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 mt-0.5 text-[#C2A886] shrink-0" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(openAccordion === 'care' ? 'shipping' : 'care')}
                    className="w-full py-4 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase font-medium text-left"
                  >
                    <span>GARMENT CARE &amp; PROVENANCE</span>
                    <span>{openAccordion === 'care' ? '−' : '+'}</span>
                  </button>
                  {openAccordion === 'care' && (
                    <div className="pb-4 space-y-2 text-xs text-[#3A3834]">
                      <p>{product.origin}</p>
                      <ul className="list-disc pl-4 space-y-1">
                        {product.care.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion('shipping')}
                    className="w-full py-4 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase font-medium text-left"
                  >
                    <span>DELIVERY &amp; AGRA STUDIO ALTERATIONS</span>
                    <span>{openAccordion === 'shipping' ? '−' : '+'}</span>
                  </button>
                  {openAccordion === 'shipping' && (
                    <div className="pb-4 space-y-2 text-xs text-[#3A3834] leading-relaxed">
                      <p>
                        Dispatched within 24 hours from our Taj Road, Sadar Bazar flagship. Same-day
                        hand courier available in Agra; 2–5 days insured air transit across India.
                      </p>
                      <p>
                        Complimentary sleeve &amp; hem tailoring included when visiting Brand Studio
                        Agra.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete The Look */}
      <section className="bg-white py-16 sm:py-24 border-t border-[#E5E5E3]">
        <div className="bs-container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="bs-eyebrow">COMPLETE THE LOOK</p>
              <h2 className="bs-display-sub text-[#0A0A0A] mt-2">Paired at the Studio</h2>
            </div>
            <Link to="/shop" className="bs-link-hairline">
              VIEW ALL <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div
            data-gsap="stagger-grid"
            className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
