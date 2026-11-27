import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const DESKTOP_LINKS = [
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const MOBILE_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#111110]/95 border-b border-white/10 py-3.5'
            : 'bg-gradient-to-b from-[#111110]/85 via-[#111110]/40 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="font-editorial text-2xl tracking-[0.22em] text-[#F6F3EC] whitespace-nowrap shrink-0 hover:text-[#C9AE7E] transition-colors"
          >
            NOIRÉ
          </a>

          {/* Zone 2: Clean Typography Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[13px] tracking-[0.12em] text-[#D6D0C4]"
          >
            {DESKTOP_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#F6F3EC] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#C9AE7E]/60"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#reservations"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#C9AE7E] text-[#111110] hover:bg-[#D8BF91] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              Reserve a Table
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F6F3EC] hover:text-[#C9AE7E] transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-[#111110] flex flex-col justify-between p-6"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="font-editorial text-2xl tracking-[0.22em] text-[#F6F3EC]">
              NOIRÉ
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 text-[#F6F3EC] hover:text-[#C9AE7E]"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile links" className="flex flex-col gap-5 my-auto">
            {MOBILE_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-editorial text-3xl text-[#F6F3EC] hover:text-[#C9AE7E] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-white/10 pt-5 flex items-center justify-between text-xs text-[#B8B2A6]">
            <span>Fictional Fine-Dining Concept</span>
            <a
              href="#reservations"
              onClick={() => setMobileOpen(false)}
              className="text-[#C9AE7E] font-medium"
            >
              Book Table
            </a>
          </div>
        </div>
      )}
    </>
  );
}
