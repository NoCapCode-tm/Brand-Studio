import { Link } from 'react-router-dom';
import { SeoHead } from '../seo/SeoHead';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found — Brand Studio Agra"
        description="The requested Brand Studio Agra page could not be found."
        noIndex
      />
      <section className={styles.section}>
        <div className={`bs-container ${styles.inner}`}>
          <p className="bs-eyebrow">ERROR 404</p>
          <h1 className="bs-display-hero">Quietly misplaced.</h1>
          <p className={styles.copy}>
            The garment or editorial page you requested may have moved to a new seasonal archive.
          </p>
          <div className={styles.actions}>
            <Link to="/" className={styles.primaryBtn}>
              RETURN HOME
            </Link>
            <Link to="/shop" className={styles.secondaryBtn}>
              BROWSE COLLECTION
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
