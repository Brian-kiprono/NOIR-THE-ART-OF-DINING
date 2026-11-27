import { CHEF_PROFILE } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export function ChefStory() {
  return (
    <section
      className="bg-[#F6F3EC] text-[#141413] py-24 lg:py-32 border-b border-[#141413]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Part 1: Head Chef Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-5 aspect-[3/4] lg:aspect-auto lg:min-h-[560px]">
            <ResilientImage
              src={CHEF_PROFILE.portrait}
              alt={CHEF_PROFILE.portraitAlt}
              fallbackTitle={CHEF_PROFILE.name}
              className="w-full h-full"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#7C6032] mb-4">
                04 · Culinary Direction
              </p>
              <h2 className="font-editorial text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.06] font-normal text-balance">
                {CHEF_PROFILE.name}
              </h2>
              <p className="mt-2 text-xs tracking-[0.16em] uppercase text-[#57534E]">
                {CHEF_PROFILE.role} · Fictional Concept Persona
              </p>

              <blockquote className="mt-10 py-7 border-y border-[#141413]/15 font-editorial italic text-2xl sm:text-3xl leading-snug text-[#141413]">
                “{CHEF_PROFILE.quote}”
              </blockquote>

              <p className="mt-8 text-base text-[#3E3A35] leading-relaxed max-w-prose">
                {CHEF_PROFILE.bio}
              </p>
            </div>

            {/* Part 2: Philosophy & Ingredients */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center pt-8 border-t border-[#141413]/12">
              <div className="sm:col-span-5 aspect-[4/3]">
                <ResilientImage
                  src={CHEF_PROFILE.ingredientsImage}
                  alt={CHEF_PROFILE.ingredientsAlt}
                  fallbackTitle="Seasonal Ingredients"
                  className="w-full h-full"
                />
              </div>
              <div className="sm:col-span-7 space-y-4">
                {CHEF_PROFILE.principles.map((item) => (
                  <div key={item.index} className="border-b border-[#141413]/10 pb-3 last:border-b-0 last:pb-0">
                    <h3 className="text-sm font-medium text-[#141413]">
                      <span className="tabular-figures text-[#7C6032] mr-2">
                        {item.index}
                      </span>
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
