import { useEffect, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { HERO_DATA } from '../data/restaurantData';

export function Hero() {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    const handlePointerMove = (e: PointerEvent) => {
      if (!imageRef.current || e.pointerType !== 'mouse') return;
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * 10;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (imageRef.current) {
          imageRef.current.style.transform = `scale(1.04) translate3d(${-x}px, ${-y}px, 0)`;
        }
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden bg-[#111110] flex items-end"
    >
      {/* Full-bleed photographic centerpiece with subtle interactive parallax */}
      <div
        ref={imageRef}
        className="absolute inset-0 transition-transform duration-700 ease-out will-change-transform scale-[1.03]"
      >
        <img
          src={HERO_DATA.image}
          alt={HERO_DATA.imageAlt}
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Measured contrast scrim for crisp WCAG AA legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111110] via-[#111110]/55 to-[#111110]/30"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-16 lg:pb-24">
        <div className="max-w-3xl">
          <p className="hero-stagger text-xs tracking-[0.24em] uppercase text-[#C9AE7E] mb-4">
            Contemporary Gastronomy · Evening Tasting Salon
          </p>

          <h1 className="hero-stagger font-editorial font-normal text-[#F6F3EC] text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[1.04] tracking-[0.02em] text-balance">
            {HERO_DATA.headline}
          </h1>

          <p className="hero-stagger mt-6 max-w-xl text-base lg:text-lg text-[#D6D0C4] leading-relaxed">
            {HERO_DATA.subheadline}
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#F6F3EC] text-[#111110] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#C9AE7E] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Explore the Menu</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#reservations"
              className="inline-flex items-center justify-center px-7 py-3.5 border border-[#F6F3EC]/35 text-[#F6F3EC] text-xs font-medium tracking-[0.16em] uppercase hover:border-[#C9AE7E] hover:text-[#C9AE7E] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              Reserve a Table
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
