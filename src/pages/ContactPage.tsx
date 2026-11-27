import { useState } from 'react';
import { Check, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO, FAQS, assetUrl } from '../data/catalog';
import { SeoHead } from '../seo/SeoHead';

export function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Private Styling Appointment (Agra Flagship)',
    preferredDate: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<string>(FAQS[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title="Contact & Visit Agra Flagship — Brand Studio Agra"
        description="Visit Brand Studio Agra at 14/28 Taj Road, Sadar Bazar, Agra 282001. Book a private styling appointment, ask sizing questions, or contact client concierge."
        keywords="Brand Studio Agra contact, Brand Studio Agra address, Sadar Bazar clothing boutique Agra, styling appointment Agra"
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

      {/* Header */}
      <section className="bg-[#F7F5F2] border-b border-[#E5E5E3] py-14 sm:py-20">
        <div className="bs-container">
          <p data-gsap="hero-stagger" className="bs-eyebrow mb-3">
            CLIENT CONCIERGE &amp; FLAGSHIP
          </p>
          <h1 data-gsap="hero-stagger" className="bs-display-section text-[#0A0A0A] max-w-3xl">
            Visit Brand Studio in Agra, or write directly to our atelier.
          </h1>
          <p
            data-gsap="hero-stagger"
            className="text-xs sm:text-sm text-[#52504C] mt-4 max-w-xl leading-relaxed"
          >
            Whether you need exact garment measurements, bespoke alterations, pan-India delivery
            assistance, or a private styling session on Taj Road, our team responds within 2 hours.
          </p>
        </div>
      </section>

      {/* Main Split: Store Details & Concierge Form */}
      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <div className="bs-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Flagship Card */}
          <div className="lg:col-span-5 space-y-8">
            <div className="overflow-hidden border border-[#E5E5E3]" data-gsap="curtain">
              <img
                src={assetUrl('images/storefront-agra.jpg')}
                alt="Brand Studio Flagship Store, 14/28 Taj Road, Sadar Bazar, Agra"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-6 bg-white space-y-5">
                <div>
                  <p className="bs-eyebrow">FLAGSHIP BOUTIQUE</p>
                  <h2 className="text-xl font-normal text-[#0A0A0A] mt-1">
                    Brand Studio — Sadar Bazar, Agra
                  </h2>
                </div>

                <div className="space-y-3.5 text-xs sm:text-[13px] text-[#3A3834]">
                  <p className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#0A0A0A]" />
                    <span>
                      {BRAND_INFO.address.street}
                      <br />
                      {BRAND_INFO.address.city}, {BRAND_INFO.address.state}{' '}
                      {BRAND_INFO.address.postalCode}
                      <br />
                      <span className="text-[#6E6B66]">{BRAND_INFO.address.landmark}</span>
                    </span>
                  </p>

                  <p className="flex items-center gap-3">
                    <Clock className="w-4 h-4 shrink-0 text-[#0A0A0A]" />
                    <span>{BRAND_INFO.hours}</span>
                  </p>

                  <p className="flex items-center gap-3">
                    <Phone className="w-4 h-4 shrink-0 text-[#0A0A0A]" />
                    <a href={`tel:${BRAND_INFO.phone}`} className="hover:underline">
                      {BRAND_INFO.phone}
                    </a>
                  </p>

                  <p className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 shrink-0 text-[#0A0A0A]" />
                    <span>WhatsApp Stylist Desk: {BRAND_INFO.whatsapp}</span>
                  </p>

                  <p className="flex items-center gap-3">
                    <Mail className="w-4 h-4 shrink-0 text-[#0A0A0A]" />
                    <a href={`mailto:${BRAND_INFO.email}`} className="hover:underline">
                      {BRAND_INFO.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Concierge Map Coordinates Box */}
            <div data-gsap="reveal" className="p-6 bg-[#F7F5F2] border border-[#E5E5E3] space-y-2">
              <p className="bs-eyebrow">DIRECTIONS &amp; VALET</p>
              <p className="text-xs text-[#3A3834] leading-relaxed">
                10 minutes from Taj Mahal East Gate and 12 minutes from Agra Cantt Railway Station.
                Complimentary valet &amp; private fitting room access upon appointment.
              </p>
              <a
                href="https://maps.google.com/?q=Sadar+Bazar+Agra+Uttar+Pradesh+282001"
                target="_blank"
                rel="noreferrer"
                className="bs-link-hairline mt-2"
              >
                OPEN IN GOOGLE MAPS
              </a>
            </div>
          </div>

          {/* Right Appointment / Contact Form */}
          <div data-gsap="reveal" className="lg:col-span-7">
            <div className="border border-[#E5E5E3] p-6 sm:p-10 lg:p-12 bg-white">
              <p className="bs-eyebrow">DIRECT INQUIRY</p>
              <h2 className="bs-display-sub text-[#0A0A0A] mt-2">
                Message the Studio or Reserve a Fitting
              </h2>

              {submitted ? (
                <div className="mt-8 p-8 bg-[#F7F5F2] border border-[#0A0A0A] space-y-3">
                  <div className="w-10 h-10 bg-[#0A0A0A] text-white flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-medium text-[#0A0A0A]">
                    Request received by Brand Studio Agra
                  </h3>
                  <p className="text-xs sm:text-sm text-[#52504C] leading-relaxed">
                    Thank you, {formState.name}. Our Sadar Bazar concierge will respond to{' '}
                    <span className="text-[#0A0A0A] font-medium">{formState.email}</span> shortly
                    regarding &ldquo;{formState.topic}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormState((s) => ({ ...s, message: '' }));
                    }}
                    className="mt-2 bs-link-hairline"
                  >
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="c-name" className="bs-eyebrow block mb-2">
                        FULL NAME *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Aarav Sharma"
                        className="w-full border-b border-[#D8D5CE] focus:border-[#0A0A0A] py-2.5 text-sm outline-none bg-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="bs-eyebrow block mb-2">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full border-b border-[#D8D5CE] focus:border-[#0A0A0A] py-2.5 text-sm outline-none bg-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="c-phone" className="bs-eyebrow block mb-2">
                        PHONE / WHATSAPP
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full border-b border-[#D8D5CE] focus:border-[#0A0A0A] py-2.5 text-sm outline-none bg-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-topic" className="bs-eyebrow block mb-2">
                        INQUIRY TYPE
                      </label>
                      <select
                        id="c-topic"
                        value={formState.topic}
                        onChange={(e) => setFormState({ ...formState, topic: e.target.value })}
                        className="w-full border-b border-[#D8D5CE] focus:border-[#0A0A0A] py-2.5 text-sm outline-none bg-transparent"
                      >
                        <option>Private Styling Appointment (Agra Flagship)</option>
                        <option>Sizing &amp; Garment Measurement Advice</option>
                        <option>Order Status / Pan-India Shipping</option>
                        <option>Bespoke / Event Wardrobe Pull</option>
                        <option>Press &amp; Editorial Collaboration</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-date" className="bs-eyebrow block mb-2">
                      PREFERRED VISIT DATE (OPTIONAL)
                    </label>
                    <input
                      id="c-date"
                      type="date"
                      value={formState.preferredDate}
                      onChange={(e) => setFormState({ ...formState, preferredDate: e.target.value })}
                      className="w-full border-b border-[#D8D5CE] focus:border-[#0A0A0A] py-2.5 text-sm outline-none bg-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="c-msg" className="bs-eyebrow block mb-2">
                      MESSAGE *
                    </label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Share your preferred garments, size inquiry, or preferred time to visit our Sadar Bazar flagship..."
                      className="w-full border border-[#D8D5CE] focus:border-[#0A0A0A] p-3.5 text-sm outline-none bg-transparent resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-10 py-4 bg-[#0A0A0A] text-white text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-[#262626] transition-colors"
                  >
                    SUBMIT INQUIRY
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* AEO Concierge FAQ Strip */}
      <section className="bg-[#F7F5F2] border-t border-[#E5E5E3] py-16 sm:py-20">
        <div className="bs-container max-w-4xl">
          <p className="bs-eyebrow mb-2">INSTANT ANSWERS</p>
          <h2 className="bs-display-sub text-[#0A0A0A] mb-8">Frequently Asked Questions</h2>
          <div className="divide-y divide-[#D8D5CE] border-y border-[#D8D5CE]">
            {FAQS.slice(0, 4).map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                    className="w-full flex items-center justify-between gap-4 text-left text-sm sm:text-base font-medium text-[#0A0A0A]"
                  >
                    <span>{faq.question}</span>
                    <span className="text-lg shrink-0">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-xs sm:text-sm text-[#52504C] leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
