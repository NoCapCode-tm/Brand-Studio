import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-white py-20 sm:py-28 lg:py-32 3xl:py-40 border-t border-[#E5E5E3]"
    >
      <div data-gsap="reveal" className="bs-container max-w-3xl text-center">
        <p className="bs-eyebrow">PRIVATE ACCESS</p>
        <h2 id="newsletter-heading" className="bs-display-section text-[#0A0A0A] mt-3">
          First look. Always.
        </h2>
        <p className="text-xs sm:text-sm 3xl:text-base text-[#6E6B66] mt-3 max-w-md mx-auto leading-relaxed">
          Receive early access to numbered Agra studio drops, lookbook previews, and private
          in-atelier trunk invitations.
        </p>

        {submitted ? (
          <div className="mt-10 inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#0A0A0A] text-xs tracking-[0.14em] uppercase text-[#0A0A0A]">
            <Check className="w-4 h-4" />
            <span>Welcome to Brand Studio Agra Private List</span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 sm:mt-12 max-w-lg mx-auto flex items-center border-b border-[#0A0A0A] pb-2.5 gap-3"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 bg-transparent text-xs sm:text-sm text-[#0A0A0A] placeholder:text-[#9A968E] outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] tracking-[0.2em] uppercase font-medium text-[#0A0A0A] hover:opacity-65 transition-opacity shrink-0"
            >
              SUBSCRIBE <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
