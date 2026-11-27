import { useEffect, useState } from 'react';

const ANNOUNCEMENTS = [
  'COMPLIMENTARY INSURED DELIVERY ACROSS INDIA ABOVE ₹4,999',
  'BRAND STUDIO AGRA FLAGSHIP — 14/28 TAJ ROAD, SADAR BAZAR',
  'AUTUMN / WINTER ARCHIVE LIVE — USE CODE STUDIO10 FOR 10% OFF',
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
    <div className="bg-[#0A0A0A] text-white h-8 sm:h-9 flex items-center justify-center px-4 overflow-hidden">
      <p
        key={index}
        className="text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-center font-medium truncate transition-opacity duration-500"
      >
        {ANNOUNCEMENTS[index]}
      </p>
    </div>
  );
}
