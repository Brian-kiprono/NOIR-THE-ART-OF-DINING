import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type DishItem,
  type MenuCategory,
} from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

type FilterOption = 'All' | MenuCategory;

export function SignatureMenu() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>('All');
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);

  const filterTabs: FilterOption[] = ['All', ...MENU_CATEGORIES];

  const filteredDishes = useMemo(() => {
    if (activeCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedDish) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDish(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedDish]);

  return (
    <section
      id="menu"
      className="bg-[#111110] text-[#F6F3EC] py-24 lg:py-32 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Heading & Category Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#C9AE7E] mb-3">
              02 · La Carte
            </p>
            <h2 className="font-editorial text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] font-normal text-balance">
              The Signature Menu
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {filterTabs.map((tab) => {
              const isActive = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab)}
                  className={`px-4 py-2 text-xs tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 min-h-[40px] border ${
                    isActive
                      ? 'bg-[#F6F3EC] text-[#111110] border-[#F6F3EC] font-medium'
                      : 'bg-transparent text-[#B8B2A6] border-white/15 hover:text-[#F6F3EC] hover:border-white/35'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Menu Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {filteredDishes.map((dish, index) => (
            <article
              key={dish.id}
              className="group border-b border-white/10 pb-8 flex flex-col justify-between"
            >
              <button
                type="button"
                onClick={() => setSelectedDish(dish)}
                className="text-left w-full focus-visible:outline-none group"
              >
                <div
                  className={`w-full overflow-hidden mb-5 ${
                    dish.aspect === '3/4' ? 'aspect-[4/3]' : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={dish.image}
                    alt={`${dish.name} — ${dish.shortDescription}`}
                    fallbackTitle={dish.name}
                    className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#B8B2A6]">
                    <span className="tabular-figures text-[#C9AE7E]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{dish.category}</span>
                  </div>
                  <span className="tabular-figures font-editorial text-xl text-[#C9AE7E]">
                    {dish.price}
                  </span>
                </div>

                <div className="mt-2 flex items-start justify-between gap-4">
                  <h3 className="font-editorial text-2xl lg:text-[1.75rem] leading-snug text-[#F6F3EC] group-hover:text-[#C9AE7E] transition-colors">
                    {dish.name}
                  </h3>
                  <ArrowUpRight
                    className="w-4 h-4 mt-2 text-[#B8B2A6] group-hover:text-[#C9AE7E] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-2 text-sm text-[#B8B2A6] leading-relaxed max-w-lg">
                  {dish.shortDescription}
                </p>
              </button>
            </article>
          ))}
        </div>

        <p className="mt-10 text-xs text-[#9C968A] tracking-wide">
          Sample tasting selections and prices are illustrative for this fictional restaurant concept. Select any course to inspect ingredients and dietary notes.
        </p>
      </div>

      {/* Interactive Dish Detail Modal */}
      {selectedDish && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0B0A]/85"
          onClick={() => setSelectedDish(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#181715] border border-white/15 text-[#F6F3EC] overflow-hidden max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDish(null)}
              aria-label="Close dish details"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-11 h-11 bg-[#111110]/90 border border-white/15 text-[#F6F3EC] hover:text-[#C9AE7E] hover:border-[#C9AE7E]/50 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-[440px]">
                <ResilientImage
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  fallbackTitle={selectedDish.name}
                  priority
                  className="w-full h-full"
                />
              </div>

              <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#C9AE7E]">
                    <span>{selectedDish.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-figures">{selectedDish.price}</span>
                  </div>

                  <h3
                    id="dish-modal-title"
                    className="mt-3 font-editorial text-3xl sm:text-4xl leading-tight text-[#F6F3EC]"
                  >
                    {selectedDish.name}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base text-[#D6D0C4] leading-relaxed">
                    {selectedDish.fullDescription}
                  </p>

                  <div className="mt-7 pt-6 border-t border-white/10">
                    <h4 className="text-xs tracking-[0.16em] uppercase text-[#9C968A] mb-3">
                      Key Ingredients
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[#E7E2D8]">
                      {selectedDish.ingredients.map((ingredient) => (
                        <li key={ingredient} className="flex items-baseline gap-2.5">
                          <span className="text-[#C9AE7E]" aria-hidden="true">
                            —
                          </span>
                          <span>{ingredient}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <dl className="mt-7 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <dt className="uppercase tracking-[0.14em] text-[#9C968A] mb-1">
                      Allergens
                    </dt>
                    <dd className="text-[#F6F3EC]">{selectedDish.allergens}</dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-[0.14em] text-[#9C968A] mb-1">
                      Dietary Profile
                    </dt>
                    <dd className="text-[#F6F3EC]">{selectedDish.dietaryNote}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
