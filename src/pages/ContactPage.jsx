import { useState } from 'react';
import { ArrowUpRight, Check, Clock, CreditCard, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO, FAQS, assetUrl } from '../data/catalog';
import { LuxurySelect } from '../components/LuxurySelect';
import { SeoHead } from '../seo/SeoHead';
import styles from './ContactPage.module.css';

const INQUIRY_OPTIONS = [
  {
    value: 'Private Styling Appointment (Fatehabad Rd Flagship)',
    label: 'Private Styling Appointment (Fatehabad Rd Flagship)',
    meta: 'One-on-one session in Tajganj, Agra',
  },
  {
    value: 'Festive & Partywear Curation',
    label: 'Festive & Partywear Curation',
    meta: 'Wedding, cocktail & seasonal styling',
  },
  {
    value: 'Sizing & Garment Measurement Advice',
    label: 'Sizing & Garment Measurement Advice',
    meta: 'Shirts, oversized tees, denim & cargos',
  },
  {
    value: 'Order Status / WhatsApp Assisted Order',
    label: 'Order Status / WhatsApp Assisted Order',
    meta: 'Direct support on +91 84494 53335',
  },
  {
    value: 'Wholesale & IndiaMART Inquiry',
    label: 'Wholesale & IndiaMART Inquiry',
    meta: 'Verified business catalog requests',
  },
];

export function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    topic: INQUIRY_OPTIONS[0].value,
    preferredDate: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(FAQS[0].id);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title="Contact & Visit Brand Studio Agra — Fatehabad Rd, Tajganj"
        description="Visit Brand Studio Agra at 25/34 A/15, Fatehabad Rd, near Gopaldas, Tajganj, Agra 282001 (near Rominus Pizza, opposite Zudio & Lenskart). Open Monday–Sunday 11:30 AM – 9:30 PM. Call or WhatsApp 8449453335."
        keywords="Brand Studio Agra contact, Brand Studio Fatehabad Road Agra, Brand Studio Tajganj phone 8449453335, men's clothing Agra"
        image={assetUrl('images/storefront-agra.png')}
        structuredData={[
          {
            '@type': 'ContactPage',
            name: 'Contact Brand Studio Agra',
            url: `${BRAND_INFO.siteUrl}/contact`,
            mainEntity: { '@id': `${BRAND_INFO.siteUrl}/#organization` },
          },
          {
            '@type': 'FAQPage',
            mainEntity: FAQS.slice(0, 4).map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ]}
      />

      <section className={styles.heroBand}>
        <div className="bs-container">
          <p data-gsap="hero-stagger" className={`bs-eyebrow ${styles.eyebrowMb}`}>
            CLIENT CONCIERGE &amp; TAJGANJ FLAGSHIP
          </p>
          <h1 data-gsap="hero-stagger" className={`bs-display-section ${styles.heroTitle}`}>
            Visit Brand Studio on Fatehabad Rd, or reach us directly on WhatsApp.
          </h1>
          <p data-gsap="hero-stagger" className={styles.heroCopy}>
            Explore men’s shirts, oversized t-shirts, jeans, denim jackets, trousers/cargos, and
            festive/partywear in person at Tajganj, Agra, or message{' '}
            <strong>8449453335</strong> for instant styling and availability.
          </p>
        </div>
      </section>

      <section className={styles.mainSection}>
        <div className={`bs-container ${styles.splitGrid}`}>
          <div className={styles.leftCol}>
            <div className={styles.storeCard} data-gsap="curtain">
              <img
                src={assetUrl('images/storefront-agra.png')}
                alt="Brand Studio Flagship Store, 25/34 A/15, Fatehabad Rd, Tajganj, Agra"
                className={styles.storeImg}
              />
              <div className={styles.storeBody}>
                <div>
                  <p className="bs-eyebrow">FLAGSHIP BOUTIQUE</p>
                  <h2 className={styles.storeTitle}>Brand Studio — Fatehabad Rd, Agra</h2>
                </div>

                <div className={styles.metaStack}>
                  <p className={styles.metaRow}>
                    <MapPin className={`bs-icon-md ${styles.metaIcon}`} />
                    <span>
                      {BRAND_INFO.address.street}
                      <br />
                      {BRAND_INFO.address.city}, {BRAND_INFO.address.state}{' '}
                      {BRAND_INFO.address.postalCode}
                      <br />
                      <span className={styles.landmark}>{BRAND_INFO.address.landmark}</span>
                    </span>
                  </p>

                  <p className={styles.metaRow}>
                    <Clock className={`bs-icon-md ${styles.metaIcon}`} />
                    <span>{BRAND_INFO.hours}</span>
                  </p>

                  <p className={styles.metaRow}>
                    <Phone className={`bs-icon-md ${styles.metaIcon}`} />
                    <a href={`tel:${BRAND_INFO.phoneRaw}`} className={styles.metaLink}>
                      {BRAND_INFO.phone} (Call / DM)
                    </a>
                  </p>

                  <p className={styles.metaRow}>
                    <MessageCircle className={`bs-icon-md ${styles.metaIcon}`} />
                    <a
                      href={BRAND_INFO.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.metaLink}
                    >
                      WhatsApp Studio Desk: {BRAND_INFO.phoneRaw}
                    </a>
                  </p>

                  <p className={styles.metaRow}>
                    <CreditCard className={`bs-icon-md ${styles.metaIcon}`} />
                    <span>Payments: {BRAND_INFO.payments}</span>
                  </p>
                </div>

                <div className={styles.socialSection}>
                  <p className={`bs-eyebrow ${styles.socialEyebrow}`}>
                    OFFICIAL PROFILES &amp; LISTINGS
                  </p>
                  <div className={styles.socialPills}>
                    <a
                      href={BRAND_INFO.socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.socialPill}
                    >
                      Instagram <ArrowUpRight className="bs-icon-xs" />
                    </a>
                    <a
                      href={BRAND_INFO.socials.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.socialPill}
                    >
                      Facebook <ArrowUpRight className="bs-icon-xs" />
                    </a>
                    <a
                      href={BRAND_INFO.socials.indiamart}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.socialPill}
                    >
                      IndiaMART <ArrowUpRight className="bs-icon-xs" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div data-gsap="reveal" className={styles.directionsCard}>
              <p className="bs-eyebrow">LANDMARK &amp; DIRECTIONS</p>
              <p className={styles.directionsCopy}>
                Located at 25/34 A/15, Fatehabad Rd, near Gopaldas, Tajganj, Agra — right near
                Rominus Pizza and directly opposite Zudio &amp; Lenskart.
              </p>
              <div className={styles.directionsLinks}>
                <a
                  href={BRAND_INFO.socials.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bs-link-hairline"
                >
                  OPEN IN GOOGLE MAPS
                </a>
                <a
                  href={BRAND_INFO.socials.googleListing}
                  target="_blank"
                  rel="noreferrer"
                  className={`bs-link-hairline ${styles.mutedLink}`}
                >
                  GOOGLE PROFILE
                </a>
              </div>
            </div>
          </div>

          <div data-gsap="reveal">
            <div className={styles.formCard}>
              <p className="bs-eyebrow">DIRECT INQUIRY</p>
              <h2 className={`bs-display-sub ${styles.formHeading}`}>
                Message the Studio or Reserve a Visit
              </h2>

              {submitted ? (
                <div className={styles.successBox}>
                  <div className={styles.successIcon}>
                    <Check className="bs-icon-lg" />
                  </div>
                  <h3 className={styles.successTitle}>Request received by Brand Studio Agra</h3>
                  <p className={styles.successCopy}>
                    Thank you, {formState.name}. Our Fatehabad Rd, Tajganj team will connect via{' '}
                    <strong>{formState.email}</strong> or call/WhatsApp{' '}
                    <strong>{BRAND_INFO.phone}</strong> regarding &ldquo;{formState.topic}&rdquo;.
                  </p>
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState((s) => ({ ...s, message: '' }));
                      }}
                      className="bs-link-hairline"
                    >
                      SEND ANOTHER MESSAGE
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.fieldGrid}>
                    <div>
                      <label htmlFor="c-name" className={`bs-eyebrow ${styles.fieldLabel}`}>
                        FULL NAME *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Aarav Sharma"
                        className={styles.underlineInput}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className={`bs-eyebrow ${styles.fieldLabel}`}>
                        EMAIL ADDRESS *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="you@example.com"
                        className={styles.underlineInput}
                      />
                    </div>
                  </div>

                  <div className={styles.fieldGrid}>
                    <div>
                      <label htmlFor="c-phone" className={`bs-eyebrow ${styles.fieldLabel}`}>
                        PHONE / WHATSAPP
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="+91 84494 53335"
                        className={styles.underlineInput}
                      />
                    </div>
                    <div>
                      <span className={`bs-eyebrow ${styles.fieldLabel}`}>INQUIRY TYPE</span>
                      <LuxurySelect
                        id="c-topic"
                        label="Inquiry Type"
                        value={formState.topic}
                        options={INQUIRY_OPTIONS}
                        onChange={(val) => setFormState({ ...formState, topic: val })}
                        variant="underline"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-date" className={`bs-eyebrow ${styles.fieldLabel}`}>
                      PREFERRED VISIT DATE (OPTIONAL)
                    </label>
                    <input
                      id="c-date"
                      type="date"
                      value={formState.preferredDate}
                      onChange={(e) =>
                        setFormState({ ...formState, preferredDate: e.target.value })
                      }
                      className={styles.underlineInput}
                    />
                  </div>

                  <div>
                    <label htmlFor="c-msg" className={`bs-eyebrow ${styles.fieldLabel}`}>
                      MESSAGE *
                    </label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Ask about men's shirts, oversized tees, jeans, denim jackets, cargos, or festive/partywear at our Fatehabad Rd store..."
                      className={styles.textarea}
                    />
                  </div>

                  <div>
                    <button type="submit" className={styles.submitBtn}>
                      SUBMIT INQUIRY
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.faqBand}>
        <div className={`bs-container ${styles.faqInner}`}>
          <p className={`bs-eyebrow ${styles.eyebrowMb}`}>INSTANT ANSWERS</p>
          <h2 className={`bs-display-sub ${styles.faqTitle}`}>Frequently Asked Questions</h2>
          <div className={styles.faqList}>
            {FAQS.slice(0, 4).map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id} className={styles.faqItem}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                    className={styles.faqBtn}
                  >
                    <span>{faq.question}</span>
                    <span className={styles.faqPlus}>{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className={styles.faqAnswer}>{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
