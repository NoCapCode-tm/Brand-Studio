import { VALUE_PILLARS } from '../data/catalog';
import styles from './ValuePillars.module.css';

export function ValuePillars() {
  return (
    <section aria-label="Brand Studio Craft Standards" className={styles.section}>
      <div data-gsap="stagger-grid" className={`bs-container ${styles.grid}`}>
        {VALUE_PILLARS.map((pillar) => (
          <div key={pillar.number} data-gsap-item className={styles.item}>
            <span className={styles.number}>{pillar.number}</span>
            <div>
              <h3 className={styles.title}>{pillar.title}</h3>
              <p className={styles.subtitle}>{pillar.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
