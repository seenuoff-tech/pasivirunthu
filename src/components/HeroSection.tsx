import { IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import {
  IndianBananaLeafAccent,
  KolamCorner,
  SafeImage,
  TraditionalLeafToran,
} from './OrnamentalMotifs';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative bg-[#FDF7DE] banana-leaf-texture border-b border-[#386641]/30 overflow-hidden"
    >
      {/* Traditional South Indian Leaf Thoranam Garland */}
      <div className="border-b border-[#D4A017]/35 bg-[#F7ECC2]/60">
        <TraditionalLeafToran />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-12 lg:pb-16">
        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Headline & Distinct Action Shapes */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <IndianBananaLeafAccent className="w-16 h-6 shrink-0" />
                <p className="font-tamil text-sm sm:text-base font-semibold text-[#386641] tracking-wide">
                  {RESTAURANT_INFO.tamilBrand} · Karaikudi Heritage
                </p>
              </div>

              <h1 className="font-serif-display text-[clamp(2.35rem,4.1vw,3.8rem)] font-bold leading-[1.06] tracking-tight text-[#18361E] mb-6">
                Authentic Taste. Traditional Soul.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#18361E]/85 max-w-xl mb-8">
                Experience the rich flavours of South Indian cuisine, crafted with traditional
                spices and served with love on fresh Indian banana leaves.
              </p>

              {/* Distinct Shapes: Leaf Shape for Pre-Booking Only vs Chamfered Temple Plaque for Explore Our Menu */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#reservation"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FDF7DE] bg-[#386641] hover:bg-[#18361E] border-2 border-[#D4A017] btn-leaf-shape shadow-sm transition-all whitespace-nowrap shrink-0 min-h-[46px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#386641]"
                >
                  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path
                      d="M3 14C3.5 7.5 8.5 3.5 17 3C16.5 11.5 12.5 16.5 6 16.5C4.5 16.5 3.4 15.6 3 14Z"
                      fill="#D4A017"
                      stroke="#FDF7DE"
                      strokeWidth="1"
                    />
                    <path d="M4.5 15.2L15.5 4.5" stroke="#18361E" strokeWidth="1.1" strokeLinecap="round" />
                  </svg>
                  <span>Pre-Booking Only</span>
                </a>

                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm sm:text-base font-bold text-[#18361E] bg-[#D4A017] hover:bg-[#e1b12c] btn-plaque-shape transition-all whitespace-nowrap shrink-0 min-h-[46px] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#386641]"
                >
                  <span>Explore Our Menu</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            {/* Subtle Traditional Dining Note */}
            <div className="mt-10 pt-6 border-t border-[#D4A017]/60">
              <p className="text-sm text-[#18361E]/85 leading-relaxed">
                Every banana leaf feast is freshly stone-ground and slow-cooked to guest count —
                advance pre-booking ensures unhurried Tamil hospitality.
              </p>
            </div>
          </div>

          {/* Right Column: Leaf-Shaped Grand Feast Frame */}
          <div className="lg:col-span-7 flex">
            <div className="relative w-full p-3 sm:p-4 border-2 border-[#386641]/75 bg-[#18361E] leaf-shape shadow-md">
              <KolamCorner className="w-11 h-11 absolute top-2 left-2 z-10 pointer-events-none" />
              <div className="relative w-full h-full min-h-[300px] sm:min-h-[420px] lg:min-h-[480px] overflow-hidden border-2 border-[#D4A017]/80 leaf-shape">
                <SafeImage
                  src={IMAGES.heroFeast}
                  alt="Authentic South Indian Chettinad non-vegetarian banana leaf meal with seeraga samba biryani, chicken curry, mutton chukka, and fried fish"
                  title="Pasi Virundhu Banana Leaf Feast"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute top-3 right-4 pointer-events-none opacity-95">
                  <IndianBananaLeafAccent className="w-24 sm:w-28 h-9" flip />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#18361E]/95 via-[#18361E]/60 to-transparent p-5 sm:p-7">
                  <p className="text-xs sm:text-sm font-semibold text-[#D4A017] tracking-wide">
                    Vazhai Ilai Virundhu · Advance Pre-Booking Dining
                  </p>
                  <p className="font-serif-display text-lg sm:text-xl font-semibold text-[#FDF7DE] mt-0.5">
                    Seeraga Samba Dum Biryani, Karaikudi Curries &amp; Coastal Tawa Roasts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Heritage Strip */}
        <div className="mt-10 pt-8 border-t border-[#D4A017]/60 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-xs font-semibold text-[#386641] tracking-wide">Pre-Booked Sessions</p>
            <p className="mt-1 font-serif-display text-xl font-bold text-[#18361E] tabular-nums">
              {RESTAURANT_INFO.lunchHours}
            </p>
            <p className="text-sm text-[#18361E]/75 tabular-nums">Dinner: {RESTAURANT_INFO.dinnerHours}</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#386641] tracking-wide">Spice Craft</p>
            <p className="mt-1 font-serif-display text-xl font-bold text-[#18361E]">
              Stone-Ground Daily
            </p>
            <p className="text-sm text-[#18361E]/75">Turmeric, kalpasi &amp; Tellicherry pepper</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#386641] tracking-wide">Leaf &amp; Hearth</p>
            <p className="mt-1 font-serif-display text-xl font-bold text-[#18361E]">
              Fresh Vazhai Ilai
            </p>
            <p className="text-sm text-[#18361E]/75">Harvested each morning for leaf meals</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-[#386641] tracking-wide">Mylapore Courtyard</p>
            <p className="mt-1 font-serif-display text-xl font-bold text-[#18361E]">
              Pre-Booking Only Hall
            </p>
            <p className="text-sm text-[#18361E]/75">Dedicated family leaf seating</p>
          </div>
        </div>
      </div>
    </section>
  );
}
