import { INTERIOR_SPACES } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export function InteriorShowcase() {
  const [mainHall, privateSalon] = INTERIOR_SPACES;

  return (
    <section className="bg-[#171614] text-[#F6F3EC] py-24 lg:py-32 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9AE7E] mb-3">
              05 · Architecture &amp; Space
            </p>
            <h2 className="font-editorial text-[clamp(2.1rem,3.8vw,3.35rem)] leading-[1.08] font-normal text-balance">
              Travertine, Smoked Oak, and Quiet Candlelight
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm text-[#B8B2A6] leading-relaxed max-w-md">
              Designed around natural acoustics and tactile warmth, the dining room seats twenty-eight guests with generous space between tables.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <article className="lg:col-span-7 flex flex-col">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <ResilientImage
                src={mainHall.image}
                alt={mainHall.alt}
                fallbackTitle={mainHall.name}
                className="w-full h-full"
              />
            </div>
            <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-t border-white/12 pt-4">
              <h3 className="font-editorial text-2xl text-[#F6F3EC]">
                {mainHall.name}
              </h3>
              <span className="text-xs tracking-[0.14em] uppercase text-[#C9AE7E] tabular-figures">
                {mainHall.capacity}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#B8B2A6] leading-relaxed max-w-xl">
              {mainHall.description}
            </p>
          </article>

          <article className="lg:col-span-5 flex flex-col">
            <div className="aspect-[4/3] lg:flex-1 w-full overflow-hidden">
              <ResilientImage
                src={privateSalon.image}
                alt={privateSalon.alt}
                fallbackTitle={privateSalon.name}
                className="w-full h-full"
              />
            </div>
            <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-t border-white/12 pt-4">
              <h3 className="font-editorial text-2xl text-[#F6F3EC]">
                {privateSalon.name}
              </h3>
              <span className="text-xs tracking-[0.14em] uppercase text-[#C9AE7E] tabular-figures">
                {privateSalon.capacity}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#B8B2A6] leading-relaxed">
              {privateSalon.description}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
