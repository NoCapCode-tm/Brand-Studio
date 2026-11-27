import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND_INFO, FAQS } from '../data/catalog';
import { NewsletterSection } from '../components/NewsletterSection';
import { SeoHead } from '../seo/SeoHead';

export function FaqPage() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions & Garment Care — Brand Studio Agra"
        description="Answers on Brand Studio Agra flagship location, pan-India delivery, 320–480 GSM fabrics, Indian sizing, and 14-day return exchanges."
        keywords="Brand Studio Agra FAQ, Brand Studio shipping India, sizing guide, return policy"
        structuredData={{
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }}
      />

      <section className="bg-[#F7F5F2] border-b border-[#E5E5E3] py-14 sm:py-20">
        <div className="bs-container">
          <p data-gsap="hero-stagger" className="bs-eyebrow mb-3">
            ANSWER CENTER • CLIENT CARE
          </p>
          <h1 data-gsap="hero-stagger" className="bs-display-section text-[#0A0A0A]">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-[#52504C] mt-3 max-w-xl leading-relaxed">
            Clear specifications on our Sadar Bazar flagship, textile GSM weights, Indian fit
            blocks, and express courier logistics.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="bs-container max-w-4xl">
          <div className="divide-y divide-[#E5E5E3] border-y border-[#E5E5E3]">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <article key={faq.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <div>
                      <span className="text-[9.5px] tracking-[0.2em] uppercase text-[#9A968E] block mb-1">
                        {faq.category}
                      </span>
                      <h2 className="text-base sm:text-lg font-medium text-[#0A0A0A]">
                        {faq.question}
                      </h2>
                    </div>
                    <span className="text-xl shrink-0">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-[#3A3834] leading-relaxed">{faq.answer}</p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}

const SIZE_ROWS = [
  { size: 'XS', chestIn: '36 – 38"', shoulderIn: '18.5"', lengthIn: '25.5"', waistIn: '28 – 29"' },
  { size: 'S', chestIn: '38 – 40"', shoulderIn: '19.5"', lengthIn: '26.5"', waistIn: '30 – 31"' },
  { size: 'M', chestIn: '40 – 42"', shoulderIn: '20.5"', lengthIn: '27.5"', waistIn: '32 – 33"' },
  { size: 'L', chestIn: '42 – 44"', shoulderIn: '21.5"', lengthIn: '28.5"', waistIn: '34 – 35"' },
  { size: 'XL', chestIn: '44 – 46"', shoulderIn: '22.5"', lengthIn: '29.5"', waistIn: '36 – 38"' },
  { size: 'XXL', chestIn: '46 – 48"', shoulderIn: '23.5"', lengthIn: '30.5"', waistIn: '39 – 40"' },
];

export function SizeGuidePage() {
  return (
    <>
      <SeoHead
        title="Size & Fit Matrix — Brand Studio Agra"
        description="Official Brand Studio Agra garment measurement chart in inches across Outerwear, Oversized 320 GSM Tees, Knitwear, and Pleated Trousers."
        keywords="Brand Studio size guide, Indian menswear jacket measurement chart, oversized tee fit"
      />

      <section className="bg-[#F7F5F2] border-b border-[#E5E5E3] py-14 sm:py-20">
        <div className="bs-container">
          <p className="bs-eyebrow mb-3">FIT ARCHITECTURE</p>
          <h1 className="bs-display-section text-[#0A0A0A]">Size &amp; Fit Matrix</h1>
          <p className="text-xs sm:text-sm text-[#52504C] mt-3 max-w-2xl leading-relaxed">
            Brand Studio outerwear uses a clean boxy silhouette tailored for layering. Complimentary
            sleeve and trouser hemming is offered in-store at 14/28 Taj Road, Agra.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="bs-container max-w-4xl space-y-10">
          <div className="overflow-x-auto border border-[#E5E5E3]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0A0A0A] text-white text-[10.5px] tracking-[0.18em] uppercase">
                  <th className="py-4 px-5 font-medium">Size</th>
                  <th className="py-4 px-5 font-medium">Chest (Garment)</th>
                  <th className="py-4 px-5 font-medium">Shoulder Drop</th>
                  <th className="py-4 px-5 font-medium">Body Length</th>
                  <th className="py-4 px-5 font-medium">Trouser Waist</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E3]">
                {SIZE_ROWS.map((row) => (
                  <tr key={row.size} className="hover:bg-[#F7F5F2]">
                    <td className="py-3.5 px-5 font-medium text-[#0A0A0A]">{row.size}</td>
                    <td className="py-3.5 px-5 tabular-nums text-[#3A3834]">{row.chestIn}</td>
                    <td className="py-3.5 px-5 tabular-nums text-[#3A3834]">{row.shoulderIn}</td>
                    <td className="py-3.5 px-5 tabular-nums text-[#3A3834]">{row.lengthIn}</td>
                    <td className="py-3.5 px-5 tabular-nums text-[#3A3834]">{row.waistIn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-6 bg-[#F7F5F2] border border-[#E5E5E3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-medium text-[#0A0A0A]">Unsure between two sizes?</h2>
              <p className="text-xs text-[#52504C] mt-1">
                Message our Agra stylist desk with your height and weight for an exact fit
                recommendation.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 bg-[#0A0A0A] text-white text-[10.5px] tracking-[0.2em] uppercase font-medium shrink-0 text-center"
            >
              ASK A STYLIST
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function PolicyPage({
  mode,
}: {
  mode: 'shipping' | 'privacy' | 'terms';
}) {
  const meta = {
    shipping: {
      title: 'Shipping & 14-Day Returns — Brand Studio Agra',
      eyebrow: 'LOGISTICS & EXCHANGES',
      heading: 'Shipping & Returns',
      desc: 'Complimentary pan-India insured delivery above ₹4,999, same-day Agra dispatch, and 14-day hassle-free exchanges.',
      sections: [
        {
          h: 'Pan-India Express Dispatch',
          p: 'All in-stock orders placed before 2:00 PM IST ship the same business day from our Agra flagship via insured air courier (Blue Dart / Delhivery Express). Delivery takes 1–2 days across Delhi NCR & Uttar Pradesh, and 2–5 days across Metro and Tier-1/2 cities.',
        },
        {
          h: 'Complimentary Shipping Threshold',
          p: `Orders totaling ${BRAND_INFO.freeShippingThresholdInr ? '₹4,999' : ''} and above qualify automatically for complimentary insured shipping. Orders below ₹4,999 carry a flat ₹199 express fee.`,
        },
        {
          h: '14-Day Size Exchange & Returns',
          p: 'Unworn garments with intact woven neck tags and Brand Studio packaging are eligible for complimentary first-time size exchange or refund within 14 days of delivery.',
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy — Brand Studio Agra',
      eyebrow: 'CLIENT TRUST',
      heading: 'Privacy Policy',
      desc: 'How Brand Studio Agra protects client order records, private appointment bookings, and communication preferences.',
      sections: [
        {
          h: 'Information We Collect',
          p: 'We collect only the contact, shipping, and sizing details voluntarily submitted during checkout, private Agra fitting reservations, or newsletter signups.',
        },
        {
          h: 'Local Storage & Security',
          p: 'Shopping bag and wishlist items remain stored cleanly in your browser for convenience. We never sell or lease client profiles to third-party brokers.',
        },
        {
          h: 'Concierge Contact',
          p: `For data inquiries or deletion requests, write to ${BRAND_INFO.email}.`,
        },
      ],
    },
    terms: {
      title: 'Terms & Conditions — Brand Studio Agra',
      eyebrow: 'LEGAL & ATELIER TERMS',
      heading: 'Terms & Conditions',
      desc: 'Terms governing purchases, bespoke alterations, and intellectual property at Brand Studio Agra.',
      sections: [
        {
          h: 'Pricing & GST Transparency',
          p: 'All listed prices in Indian Rupees (INR / ₹) are inclusive of applicable GST. Limited seasonal archive drops remain subject to real-time boutique stock.',
        },
        {
          h: 'Bespoke Alterations',
          p: 'Garments custom-hemmed or altered upon request at our Sadar Bazar flagship are final sale and remain covered under craftsmanship warranty.',
        },
        {
          h: 'Jurisdiction',
          p: 'All transactions with Brand Studio Agra are governed under the laws of India with jurisdiction in Agra, Uttar Pradesh.',
        },
      ],
    },
  }[mode];

  return (
    <>
      <SeoHead title={meta.title} description={meta.desc} />
      <section className="bg-[#F7F5F2] border-b border-[#E5E5E3] py-14 sm:py-20">
        <div className="bs-container">
          <p className="bs-eyebrow mb-3">{meta.eyebrow}</p>
          <h1 className="bs-display-section text-[#0A0A0A]">{meta.heading}</h1>
          <p className="text-xs sm:text-sm text-[#52504C] mt-3 max-w-xl leading-relaxed">
            {meta.desc}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="bs-container max-w-3xl space-y-10">
          {meta.sections.map((sec) => (
            <article key={sec.h} className="space-y-2 pb-8 border-b border-[#E5E5E3] last:border-none">
              <h2 className="text-xl font-normal text-[#0A0A0A]">{sec.h}</h2>
              <p className="text-sm text-[#3A3834] leading-relaxed">{sec.p}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
