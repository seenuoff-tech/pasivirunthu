import { WHY_CHOOSE_ITEMS } from '../data/restaurantData';
import { CustomCraftIcon, LeafDivider } from './OrnamentalMotifs';
import { RevealOnScroll } from './RevealOnScroll';

export function WhyChooseUsSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#FDF7DE] border-b border-[#386641]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#D4A017]/55">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#386641] tracking-wide">
              Our Promise · <span className="font-tamil">நம்பிக்கை மற்றும் தரம்</span>
            </p>
            <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#18361E]">
              Why Families Return to Pasi Virundhu
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#18361E]/85 max-w-md leading-relaxed">
            Six culinary commitments that guide every pre-booked meal we prepare — from the morning
            market basket to the final pour of filter coffee.
          </p>
        </RevealOnScroll>

        {/* Architectural 2x3 Hairline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-b border-[#D4A017]/45">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <div
              key={item.number}
              className={`py-8 sm:py-10 px-2 sm:px-6 border-t border-[#D4A017]/40 ${
                idx % 3 !== 2 ? 'lg:border-r lg:border-[#386641]/20' : ''
              } ${idx % 2 !== 1 ? 'md:border-r lg:border-r-0 md:border-[#386641]/20' : ''}`}
            >
              <div className="flex items-center justify-between gap-4 mb-5">
                <CustomCraftIcon iconKey={item.iconKey} />
                <span className="font-serif-display text-lg font-bold text-[#D4A017] tabular-nums">
                  {item.number}
                </span>
              </div>
              <h3 className="font-serif-display text-2xl font-bold text-[#18361E]">{item.title}</h3>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#18361E]/85">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <LeafDivider />
        </div>
      </div>
    </section>
  );
}
