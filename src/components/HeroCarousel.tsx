import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { SIGNATURE_DISHES, type SignatureDish } from '../data/restaurantData';
import { DietaryMark, SafeImage } from './OrnamentalMotifs';

type HeroFilterId = 'all' | 'biryani' | 'chicken' | 'mutton' | 'seafood';

const HERO_FILTERS: { id: HeroFilterId; label: string }[] = [
  { id: 'all', label: 'All Feast' },
  { id: 'biryani', label: 'Biryani' },
  { id: 'chicken', label: 'Chicken' },
  { id: 'mutton', label: 'Mutton' },
  { id: 'seafood', label: 'Seafood' },
];

function filterHeroDishes(filter: HeroFilterId): SignatureDish[] {
  switch (filter) {
    case 'biryani':
      return SIGNATURE_DISHES.filter((d) => d.category === 'biryani');
    case 'chicken':
      return SIGNATURE_DISHES.filter((d) => d.category === 'chicken');
    case 'mutton':
      return SIGNATURE_DISHES.filter(
        (d) => d.category === 'mutton' || d.id.includes('mutton')
      );
    case 'seafood':
      return SIGNATURE_DISHES.filter((d) => d.category === 'seafood');
    default:
      return SIGNATURE_DISHES;
  }
}

/* Faint Indian culinary doodle wallpaper matching the light hero backdrop */
const INDIAN_FOOD_DOODLE_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240' viewBox='0 0 240 240'%3E%3Cg fill='none' stroke='%2318361E' stroke-opacity='0.07' stroke-width='1.4' stroke-linecap='round' stroke-linejoin='round'%3E%3C!-- Clay Handi Pot --%3E%3Cpath d='M32 42c0-7 8-12 18-12s18 5 18 12c0 10-7 16-18 16s-18-6-18-16z'/%3E%3Cpath d='M36 33h28M44 24c0-3 2-5 2-7M52 24c0-3 2-5 2-7'/%3E%3C!-- Banana Leaf --%3E%3Cpath d='M135 45c14-14 38-16 56-4-14 16-38 18-56 4z'/%3E%3Cpath d='M138 44l49-3'/%3E%3C!-- Red Chilli --%3E%3Cpath d='M188 125c7 9 6 24-5 33-4-9-2-20 5-33z'/%3E%3Cpath d='M188 125c2-4 5-6 8-6'/%3E%3C!-- Star Anise / Spice --%3E%3Cpath d='M52 135v18M43 144h18M46 138l12 12M58 138l-12 12'/%3E%3C!-- Brass Tumbler & Bowl --%3E%3Cpath d='M95 190h22l-3 24H98l-3-24z'/%3E%3Cpath d='M92 186h28'/%3E%3C!-- Coastal Fish --%3E%3Cpath d='M165 202c12-10 26-10 38 0-12 10-26 10-38 0z'/%3E%3Cpath d='M203 202l9-7v14l-9-7z'/%3E%3Ccircle cx='174' cy='201' r='1.5'/%3E%3C!-- Shallot / Garlic --%3E%3Cpath d='M36 205c0-8 6-14 10-18 4 4 10 10 10 18a10 10 0 0 1-20 0z'/%3E%3C/g%3E%3C/svg%3E")`;

export function HeroCarousel({
  onSelectDishForReservation,
}: {
  onSelectDishForReservation?: (dishName: string) => void;
}) {
  const [activeFilter, setActiveFilter] = useState<HeroFilterId>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const dishes = useMemo(() => filterHeroDishes(activeFilter), [activeFilter]);
  const safeIndex = selectedIndex < dishes.length ? selectedIndex : 0;
  const activeDish = dishes[safeIndex] ?? SIGNATURE_DISHES[0];

  const handleFilterChange = (nextFilter: HeroFilterId) => {
    setActiveFilter(nextFilter);
    setSelectedIndex(0);
  };

  const nextDish = useCallback(() => {
    setSelectedIndex((prev) => (prev + 1) % dishes.length);
  }, [dishes.length]);

  useEffect(() => {
    if (paused || dishes.length <= 1) return;
    const timer = setInterval(nextDish, 5500);
    return () => clearInterval(timer);
  }, [paused, dishes.length, nextDish]);

  // Keep a sliding window of up to 4 cards so the active dish is always visible
  const visibleCards = useMemo(() => {
    if (dishes.length <= 4) {
      return dishes.map((dish, idx) => ({ dish, idx }));
    }
    const maxStart = dishes.length - 4;
    const start = Math.min(Math.max(0, safeIndex - 1), maxStart);
    return dishes.slice(start, start + 4).map((dish, offset) => ({
      dish,
      idx: start + offset,
    }));
  }, [dishes, safeIndex]);

  const handlePreBook = () => {
    if (onSelectDishForReservation) {
      onSelectDishForReservation(activeDish.name);
    }
    const el = document.getElementById('reservation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      aria-label="Featured Indian Dishes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-[#FDF9EC] border-b border-[#386641]/25 pb-10 sm:pb-14"
      style={{
        backgroundImage: INDIAN_FOOD_DOODLE_BG,
        backgroundSize: '240px 240px',
      }}
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-3 sm:gap-6 lg:gap-8">
          {/* Far-Left Vertical Category Sidebar (Desktop & Tablet) */}
          <aside
            aria-label="Filter featured Indian dishes"
            className="hidden md:flex flex-col items-center justify-center gap-7 pt-24 pb-24 w-9 shrink-0 select-none"
          >
            {HERO_FILTERS.map((item) => {
              const isActive = activeFilter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleFilterChange(item.id)}
                  className={`text-xs tracking-[0.14em] uppercase transition-colors cursor-pointer whitespace-nowrap py-1 focus-visible:outline-2 focus-visible:outline-[#386641] ${
                    isActive
                      ? 'font-bold text-[#9A2B1D]'
                      : 'font-medium text-[#18361E]/60 hover:text-[#18361E]'
                  }`}
                  style={{
                    writingMode: 'vertical-rl',
                    transform: 'rotate(180deg)',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </aside>

          {/* Main Hero Content Wrapper */}
          <div className="flex-1 min-w-0">
            {/* Top Split: Dark Architectural Panel + Overlapping Circular Dish Platter + Spotlight Info */}
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: Dark Backdrop Panel + Giant Circular Plate */}
              <div className="lg:col-span-6 relative pt-20 pb-4 flex justify-center lg:justify-start">
                {/* Dark Vertical Backdrop Panel extending from top edge behind the fixed header brand */}
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-[225px] sm:w-[290px] lg:w-[325px] h-[270px] sm:h-[330px] lg:h-[385px] bg-[#18361E] rounded-b-sm shadow-xl overflow-hidden"
                  aria-hidden="true"
                />

                {/* Circular Overhead Dish Platter overlapping right/bottom of dark block */}
                <div className="relative z-10 mt-2 sm:mt-4 lg:mt-10 lg:ml-10">
                  <div className="relative w-[245px] h-[245px] sm:w-[320px] sm:h-[320px] lg:w-[370px] lg:h-[370px] rounded-full p-1.5 bg-[#18361E] ring-2 ring-[#D4A017]/75 shadow-[0_28px_55px_-14px_rgba(24,54,30,0.48)]">
                    <div className="w-full h-full rounded-full overflow-hidden bg-[#18361E]">
                      <SafeImage
                        key={activeDish.id}
                        src={activeDish.image}
                        alt={activeDish.imageAlt}
                        title={activeDish.name}
                        className="w-full h-full object-cover object-[50%_62%] transition-transform duration-500 scale-[1.03]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Active Dish Headline, Description, Price & CTA */}
              <div className="lg:col-span-6 lg:pt-24 text-center lg:text-left">
                <div className="inline-flex lg:flex items-center justify-center lg:justify-start gap-2.5 text-xs font-semibold text-[#386641] tracking-wide mb-2">
                  <DietaryMark type={activeDish.dietary} />
                  <span aria-hidden="true">·</span>
                  <span className="font-tamil">{activeDish.tamilName}</span>
                </div>

                <h1 className="font-serif-display font-bold text-[#18361E] text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.06] tracking-tight">
                  {activeDish.name}
                </h1>

                <p className="mt-4 text-sm sm:text-base lg:text-[1.05rem] leading-relaxed text-[#18361E]/80 max-w-lg mx-auto lg:mx-0">
                  {activeDish.description}
                </p>

                <p className="mt-2.5 text-xs italic text-[#386641] font-medium">
                  {activeDish.pairing}
                </p>

                {/* Price + Order / Pre-Book Button Row */}
                <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8">
                  <div className="text-left">
                    <p className="font-serif-display text-3xl sm:text-4xl font-bold text-[#9A2B1D] tabular-nums leading-none">
                      ₹{activeDish.priceInr}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#18361E]/65">
                      Served on Banana Leaf
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handlePreBook}
                      className="px-7 py-3.5 text-xs sm:text-sm font-bold tracking-widest uppercase bg-[#18361E] hover:bg-[#386641] text-[#FDF7DE] border border-[#D4A017]/75 rounded-sm shadow-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#386641]"
                    >
                      Pre-Book Now
                    </button>

                    <a
                      href="#menu"
                      className="px-4 py-3 text-xs sm:text-sm font-semibold text-[#18361E] hover:text-[#9A2B1D] transition-colors whitespace-nowrap"
                    >
                      Full Menu →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Horizontal Filter Strip (above cards on small screens) */}
            <div
              className="flex md:hidden items-center justify-center gap-2 overflow-x-auto mt-10 pb-1 no-scrollbar"
              role="tablist"
              aria-label="Filter featured Indian dishes"
            >
              {HERO_FILTERS.map((item) => {
                const isActive = activeFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(item.id)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#18361E] text-[#FDF7DE] border border-[#D4A017]'
                        : 'bg-[#F7ECC2]/80 text-[#18361E] border border-[#386641]/25'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Bottom Row: 4 Dark Dish Cards with Overlapping Circular Thumbnails */}
            <div className="mt-10 md:mt-14 sm:mt-16 pt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              {visibleCards.map(({ dish, idx }) => {
                const isSelected = idx === safeIndex;
                const shortRegion = dish.regionNote.split('·')[0].trim();

                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-pressed={isSelected}
                    className={`group relative text-left rounded-2xl px-4 pt-3.5 pb-4 transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A017] ${
                      isSelected
                        ? 'bg-[#1D4224] ring-2 ring-[#D4A017] -translate-y-1.5 shadow-xl'
                        : 'bg-[#18361E] hover:bg-[#1D4224] hover:-translate-y-1 border border-[#386641]/40 shadow-md'
                    }`}
                  >
                    {/* Overlapping Circular Dish Thumbnail */}
                    <div
                      className={`absolute -top-7 left-3.5 w-[74px] h-[74px] rounded-full overflow-hidden border-[3px] shadow-lg bg-[#18361E] transition-transform duration-300 group-hover:scale-105 ${
                        isSelected ? 'border-[#D4A017]' : 'border-[#FDF9EC]'
                      }`}
                    >
                      <SafeImage
                        src={dish.image}
                        alt={dish.imageAlt}
                        title={dish.name}
                        className="w-full h-full object-cover object-[50%_60%]"
                      />
                    </div>

                    {/* Top-right Price inside card */}
                    <div className="pl-20 flex justify-end items-center min-h-[38px]">
                      <span
                        className={`font-serif-display text-lg font-bold tabular-nums ${
                          isSelected ? 'text-[#D4A017]' : 'text-[#FDF7DE]'
                        }`}
                      >
                        ₹{dish.priceInr}
                      </span>
                    </div>

                    {/* Dish Title & Subtitle */}
                    <div className="mt-3">
                      <h2 className="font-serif-display text-[15px] font-bold text-[#FDF7DE] leading-snug truncate">
                        {dish.name}
                      </h2>
                      <p className="text-[11px] text-[#FDF7DE]/65 mt-0.5 truncate">
                        {shortRegion}
                      </p>
                    </div>

                    {/* Bottom Card Meta + Arrow Indicator */}
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-[11px] font-medium text-[#D4A017]/90">
                        {dish.spiceLevel} Spice
                      </span>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'bg-[#D4A017] text-[#18361E]'
                            : 'bg-[#FDF7DE] text-[#18361E] group-hover:bg-[#D4A017]'
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Pagination Dots */}
            {dishes.length > 1 && (
              <div
                className="mt-8 flex items-center justify-center gap-2.5"
                role="tablist"
                aria-label="Dish slide indicators"
              >
                {dishes.map((dish, i) => {
                  const isCurrent = i === safeIndex;
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Show ${dish.name}`}
                      onClick={() => setSelectedIndex(i)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#386641] ${
                        isCurrent
                          ? 'w-6 bg-[#9A2B1D]'
                          : 'w-2 bg-[#18361E]/25 hover:bg-[#18361E]/50'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
