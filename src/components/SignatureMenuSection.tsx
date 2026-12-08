import {
  SIGNATURE_DISHES,
  type SignatureDish,
} from '../data/restaurantData';
import { SafeImage } from './OrnamentalMotifs';
import { RevealOnScroll } from './RevealOnScroll';

export function SignatureMenuSection({
  onSelectDishForReservation,
}: {
  onSelectDishForReservation?: (dishName: string) => void;
}) {
  const handleBookWithDish = (dish: SignatureDish) => {
    if (onSelectDishForReservation) {
      onSelectDishForReservation(dish.name);
    }
    const el = document.getElementById('reservation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="menu"
      className="py-16 sm:py-24 bg-transparent border-b border-[#386641]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading matching reference layout */}
        <RevealOnScroll className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#18361E] tracking-tight">
            Most Ordered{' '}
            <span className="text-[#D48806]">Food Menu</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#18361E]/75">
            Top Picks from Our Kitchen &amp; Guests · சிறப்பு உணவு வகைகள்
          </p>
        </RevealOnScroll>

        {/* 4-Column Product Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {SIGNATURE_DISHES.map((dish, idx) => (
            <RevealOnScroll key={dish.id} delayMs={(idx % 4) * 55} className="h-full">
              <article className="group h-full flex flex-col justify-between bg-[#FFFDF7] border border-[#386641]/15 rounded-xl p-4 shadow-[0_6px_20px_-10px_rgba(24,54,30,0.18)] hover:shadow-[0_14px_28px_-10px_rgba(24,54,30,0.28)] hover:-translate-y-1 transition-all duration-200">
                {/* Product Image */}
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#18361E]/5">
                    <SafeImage
                      src={dish.image}
                      alt={dish.imageAlt}
                      title={dish.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Product Title & Subtitle */}
                  <div className="mt-4 text-center">
                    <h3 className="font-serif-display text-base sm:text-[17px] font-bold text-[#18361E] leading-snug">
                      {dish.name}
                    </h3>
                    <p className="font-tamil text-xs text-[#18361E]/65 mt-0.5 truncate">
                      {dish.tamilName}
                    </p>

                    {/* Price & Portion/Spice Line */}
                    <div className="mt-2.5 flex items-baseline justify-center gap-2">
                      <span className="font-serif-display text-lg font-bold text-[#D97706] tabular-nums">
                        ₹{dish.priceInr}
                      </span>
                      <span className="text-xs text-[#18361E]/55">
                        · {dish.spiceLevel} Spice
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Pill Button */}
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => handleBookWithDish(dish)}
                    className="w-full py-2.5 px-4 rounded-full bg-[#F59E0B] hover:bg-[#D97706] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-sm transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#386641]"
                  >
                    Pre-Book Now
                  </button>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
