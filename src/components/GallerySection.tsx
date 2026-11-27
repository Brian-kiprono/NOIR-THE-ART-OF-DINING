import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-[#111110] text-[#F6F3EC] py-24 lg:py-32 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9AE7E] mb-3">
              06 · Visual Archive
            </p>
            <h2 className="font-editorial text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-normal">
              Moments From the House
            </h2>
          </div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#9C968A]">
            Select any frame to expand
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {GALLERY_ITEMS.map((item, idx) => {
            const colClass =
              item.span === 'wide'
                ? 'md:col-span-7 aspect-[4/3]'
                : item.span === 'tall'
                  ? 'md:col-span-5 aspect-[4/3] md:aspect-auto'
                  : 'md:col-span-6 aspect-[4/3]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative overflow-hidden text-left border border-white/10 ${colClass}`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111110]/90 via-[#111110]/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#C9AE7E]">
                      {item.category}
                    </p>
                    <h3 className="font-editorial text-2xl text-[#F6F3EC] mt-1">
                      {item.title}
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-9 h-9 border border-white/25 text-[#F6F3EC] group-hover:border-[#C9AE7E] group-hover:text-[#C9AE7E] transition-colors shrink-0"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#0A0A09]/95 flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="flex items-center justify-between text-xs tracking-[0.16em] uppercase text-[#B8B2A6]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="tabular-figures">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(GALLERY_ITEMS.length).padStart(2, '0')} ·{' '}
              {activeItem.category}
            </span>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="inline-flex items-center justify-center w-11 h-11 border border-white/15 text-[#F6F3EC] hover:text-[#C9AE7E] hover:border-[#C9AE7E]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
                )
              }
              aria-label="Previous photograph"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 border border-white/15 bg-[#111110]/80 text-[#F6F3EC] hover:text-[#C9AE7E] mr-4 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="max-w-4xl max-h-[70vh] w-full h-full flex items-center justify-center">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[70vh] object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
              }
              aria-label="Next photograph"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 border border-white/15 bg-[#111110]/80 text-[#F6F3EC] hover:text-[#C9AE7E] ml-4 shrink-0"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-t border-white/10 pt-4 max-w-4xl mx-auto w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-editorial text-2xl text-[#F6F3EC]">
              {activeItem.title}
            </h3>
            <p className="text-sm text-[#B8B2A6]">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
