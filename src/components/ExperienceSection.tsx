import { EXPERIENCE_FRAMES } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export function ExperienceSection() {
  return (
    <section
      id="story"
      className="bg-[#F6F3EC] text-[#141413] py-24 lg:py-32 border-b border-[#141413]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-16">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.22em] uppercase text-[#7C6032] mb-4">
              01 · The Atmosphere
            </p>
            <h2 className="font-editorial text-[clamp(2.1rem,3.6vw,3.35rem)] leading-[1.08] font-normal text-balance">
              Every evening unfolds as a quiet dialogue between craft, light, and season.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm lg:text-base text-[#57534E] leading-relaxed max-w-md">
              From hand-thrown stoneware to the final touch of tweezers at the pass,
              NOIRÉ strips away theatrical excess to preserve pure flavor and calm hospitality.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {EXPERIENCE_FRAMES.map((frame) => (
            <figure key={frame.id} className="reveal-item group">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <ResilientImage
                  src={frame.image}
                  alt={frame.alt}
                  fallbackTitle={frame.title}
                  className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-t border-[#141413]/12 pt-4">
                <span className="font-editorial text-2xl text-[#141413]">
                  {frame.title}
                </span>
                <span className="text-xs text-[#57534E] max-w-xs">
                  {frame.subtitle}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
