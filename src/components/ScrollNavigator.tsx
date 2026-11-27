import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import gsap from 'gsap';

export function ScrollNavigator() {
  const [scrollState, setScrollState] = useState<'top' | 'middle' | 'bottom'>('top');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (y < 140) setScrollState('top');
      else if (max - y < 180) setScrollState('bottom');
      else setScrollState('middle');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToY = (targetY: number) => {
    const proxy = { y: window.scrollY };
    gsap.to(proxy, {
      y: targetY,
      duration: 1.05,
      ease: 'power3.inOut',
      onUpdate: () => window.scrollTo(0, proxy.y),
    });
  };

  return (
    <div
      className="fixed bottom-5 right-5 z-30 hidden sm:flex flex-col gap-1.5 bg-white/95 backdrop-blur-md border border-[#E5E5E3] p-1 shadow-sm"
      aria-label="Page Scroll Navigation"
    >
      <button
        type="button"
        onClick={() => scrollToY(0)}
        disabled={scrollState === 'top'}
        aria-label="Scroll smoothly to top"
        className="w-8 h-8 flex items-center justify-center text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white disabled:opacity-25 disabled:pointer-events-none transition-colors"
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={() => scrollToY(document.documentElement.scrollHeight - window.innerHeight)}
        disabled={scrollState === 'bottom'}
        aria-label="Scroll smoothly to bottom"
        className="w-8 h-8 flex items-center justify-center text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white disabled:opacity-25 disabled:pointer-events-none transition-colors"
      >
        <ArrowDown className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
