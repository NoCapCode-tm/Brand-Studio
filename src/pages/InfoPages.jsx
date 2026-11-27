import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND_INFO, FAQS } from '../data/catalog';
import { NewsletterSection } from '../components/NewsletterSection';
import { SeoHead } from '../seo/SeoHead';
import styles from './InfoPages.module.css';

export function FaqPage() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions & Garment Care — Brand Studio Agra"
        description="Answers on Brand Studio Agra Fatehabad Rd location, pan-India delivery, 320–480 GSM fabrics, Indian sizing, and 14-day return exchanges."
        keywords="Brand Studio Agra FAQ, Brand Studio Fatehabad Rd Agra, sizing guide, return policy"
        structuredData={{
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }}
      />

      <section className={styles.headerBand}>
        <div className="bs-container">
          <p data-gsap="hero-stagger" className={`bs-eyebrow ${styles.eyebrowMb}`}>
            ANSWER CENTER • CLIENT CARE
          </p>
          <h1 data-gsap="hero-stagger" className="bs-display-section">
            Frequently Asked Questions
          </h1>
          <p className={styles.desc}>
            Clear specifications on our Fatehabad Rd, Tajganj flagship, fabric GSM weights, men’s
            wear categories, and accepted payment methods.
          </p>
        </div>
      </section>

      <section className={styles.bodySection}>
        <div className={`bs-container ${styles.narrowWrap}`}>
          <div className={styles.faqList}>
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <article key={faq.id} className={styles.faqItem}>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className={styles.faqBtn}
                  >
                    <div>
                      <span className={styles.faqCat}>{faq.category}</span>
                      <h2 className={styles.faqQ}>{faq.question}</h2>
                    </div>
                    <span className={styles.faqPlus}>{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className={styles.faqA}>{faq.answer}</p>}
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
        description="Official Brand Studio Agra garment measurement chart in inches across Outerwear, Oversized 320 GSM Tees, Knitwear, and Trousers."
        keywords="Brand Studio size guide, Indian menswear jacket measurement chart, oversized tee fit"
      />

      <section className={styles.headerBand}>
        <div className="bs-container">
          <p className={`bs-eyebrow ${styles.eyebrowMb}`}>FIT ARCHITECTURE</p>
          <h1 className="bs-display-section">Size &amp; Fit Matrix</h1>
          <p className={styles.desc}>
            Brand Studio outerwear uses a clean boxy silhouette tailored for layering. Complimentary
            fitting &amp; measurement guidance is offered daily at 25/34 A/15, Fatehabad Rd, Tajganj,
            Agra (11:30 AM – 9:30 PM).
          </p>
        </div>
      </section>

      <section className={styles.bodySection}>
        <div className={`bs-container ${styles.narrowWrap}`}>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr className={styles.theadRow}>
                  <th className={styles.th}>Size</th>
                  <th className={styles.th}>Chest (Garment)</th>
                  <th className={styles.th}>Shoulder Drop</th>
                  <th className={styles.th}>Body Length</th>
                  <th className={styles.th}>Trouser Waist</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_ROWS.map((row) => (
                  <tr key={row.size} className={styles.tbodyRow}>
                    <td className={styles.tdSize}>{row.size}</td>
                    <td className={styles.tdVal}>{row.chestIn}</td>
                    <td className={styles.tdVal}>{row.shoulderIn}</td>
                    <td className={styles.tdVal}>{row.lengthIn}</td>
                    <td className={styles.tdVal}>{row.waistIn}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.helpCard}>
            <div>
              <h2 className={styles.helpTitle}>Unsure between two sizes?</h2>
              <p className={styles.helpCopy}>
                Message our Tajganj stylist desk on {BRAND_INFO.phone} with your height and chest
                measurement for exact fit advice.
              </p>
            </div>
            <Link to="/contact" className={styles.helpBtn}>
              ASK A STYLIST
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function PolicyPage({ mode }) {
  const meta = {
    shipping: {
      title: 'Shipping & 14-Day Returns — Brand Studio Agra',
      eyebrow: 'LOGISTICS & EXCHANGES',
      heading: 'Shipping & Returns',
      desc: 'Complimentary pan-India insured delivery above ₹4,999, same-day Agra dispatch, and 14-day hassle-free exchanges.',
      sections: [
        {
          h: 'Pan-India Express Dispatch',
          p: 'All in-stock orders placed before 2:00 PM IST ship the same business day from our Fatehabad Rd, Tajganj flagship via insured air courier. Delivery takes 1–2 days across Delhi NCR & Uttar Pradesh, and 2–5 days across India.',
        },
        {
          h: 'Complimentary Shipping Threshold',
          p: 'Orders totaling ₹4,999 and above qualify automatically for complimentary insured shipping. Orders below ₹4,999 carry a flat ₹199 express fee.',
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
          p: 'We collect only the contact, shipping, and sizing details voluntarily submitted during checkout, private Agra visit reservations, or newsletter signups.',
        },
        {
          h: 'Local Storage & Security',
          p: 'Shopping bag and wishlist items remain stored cleanly in your browser for convenience. We never sell or lease client profiles to third-party brokers.',
        },
        {
          h: 'Concierge Contact',
          p: `For data inquiries, WhatsApp/DM orders, or privacy requests, call or message ${BRAND_INFO.phone}.`,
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
          h: 'Pricing & Accepted Payments',
          p: `All listed prices in Indian Rupees (INR / ₹) are inclusive of applicable GST. Accepted payments include ${BRAND_INFO.payments}.`,
        },
        {
          h: 'Bespoke Alterations',
          p: 'Garments custom-hemmed or altered upon request at our Fatehabad Rd, Tajganj flagship are final sale and remain covered under craftsmanship warranty.',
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
      <section className={styles.headerBand}>
        <div className="bs-container">
          <p className={`bs-eyebrow ${styles.eyebrowMb}`}>{meta.eyebrow}</p>
          <h1 className="bs-display-section">{meta.heading}</h1>
          <p className={styles.desc}>{meta.desc}</p>
        </div>
      </section>

      <section className={styles.bodySection}>
        <div className={`bs-container ${styles.policyWrap}`}>
          {meta.sections.map((sec) => (
            <article key={sec.h} className={styles.policyArticle}>
              <h2 className={styles.policyHeading}>{sec.h}</h2>
              <p className={styles.policyText}>{sec.p}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
