import { useEffect, useState } from 'react';
import styles from './AnnouncementBar.module.css';

const ANNOUNCEMENTS = [
  'COMPLIMENTARY INSURED DELIVERY ACROSS INDIA ABOVE ₹4,999',
  '25/34 A/15 FATEHABAD RD, TAJGANJ, AGRA • OPEN DAILY 11:30 AM – 9:30 PM',
  'MEN’S SHIRTS, OVERSIZED TEES, DENIM JACKETS, CARGOS & FESTIVE WEAR • +91 84494 53335',
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className={styles.bar}>
      <p key={index} className={styles.text}>
        {ANNOUNCEMENTS[index]}
      </p>
    </div>
  );
}
