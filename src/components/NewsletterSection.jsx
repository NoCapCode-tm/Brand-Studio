import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import styles from './NewsletterSection.module.css';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section aria-labelledby="newsletter-heading" className={styles.section}>
      <div data-gsap="reveal" className={`bs-container ${styles.inner}`}>
        <p className="bs-eyebrow">PRIVATE ACCESS</p>
        <h2 id="newsletter-heading" className={`bs-display-section ${styles.heading}`}>
          First look. Always.
        </h2>
        <p className={styles.desc}>
          Receive early access to numbered Agra studio drops, lookbook previews, and seasonal
          festive edits.
        </p>

        {submitted ? (
          <div className={styles.confirmed}>
            <Check className="bs-icon-sm" />
            <span>Welcome to Brand Studio Agra Private List</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.form}>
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
              className={styles.input}
            />
            <button type="submit" className={styles.submitBtn}>
              SUBSCRIBE <ArrowRight className="bs-icon-xs" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
