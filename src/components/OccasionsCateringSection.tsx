import { ArrowRight, Phone } from 'lucide-react';
import celebratoryFeastImg from '../assets/images/celebratory_feast_catering.jpg';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { SafeImage } from './OrnamentalMotifs';
import { RevealOnScroll } from './RevealOnScroll';

const OCCASION_PILLS = [
  { tamil: 'திருமணம்', label: 'Weddings' },
  { tamil: 'காதுகுத்து', label: 'Kaathukuthu' },
  { tamil: 'பிறந்தநாள்', label: 'Birthdays' },
  { tamil: 'நிச்சயதார்த்தம்', label: 'Engagements' },
  { tamil: 'அனைத்து சுப நிகழ்ச்சிகள்', label: 'All Auspicious Events' },
];

export function OccasionsCateringSection({
  onSelectCateringInquiry,
}: {
  onSelectCateringInquiry?: (note: string) => void;
}) {
  const handleBookEvent = () => {
    if (onSelectCateringInquiry) {
      onSelectCateringInquiry('Home Function / Auspicious Event Custom Feast');
    }
    const el = document.getElementById('reservation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="occasions"
      aria-labelledby="occasions-heading"
      className="py-16 sm:py-24 bg-transparent border-b border-[#386641]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#FFFDF7]/95 border border-[#D4A017]/55 shadow-[0_24px_60px_-20px_rgba(24,54,30,0.22)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left: Celebratory Feast Image */}
            <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] bg-[#18361E]">
              <SafeImage
                src={celebratoryFeastImg}
                alt="Traditional Tamil Nadu celebratory banana leaf feast with brass kutthu vilakku lamps, biryani handis, and clay pots"
                title="Pasi Virundhu Home Function Feast"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#18361E]/55 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#18361E]/15"
              />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18361E]/90 border border-[#D4A017]/70 text-[#FDF7DE] font-tamil text-xs font-medium shadow-md">
                அறுசுவை விருந்து · பாரம்பரிய சமையல்
              </span>
            </div>

            {/* Right: Tamil Occasions Message & CTA */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <RevealOnScroll>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#386641]">
                  Custom Function Orders · <span className="font-tamil">சுப நிகழ்ச்சி விருந்து</span>
                </p>

                <h2
                  id="occasions-heading"
                  className="mt-3 font-tamil text-2xl sm:text-3xl lg:text-[2rem] font-bold leading-snug text-[#18361E]"
                >
                  உங்கள் வீட்டு விசேஷங்களுக்கு, உங்கள் விருப்பத்திற்கேற்ப சுவையாக சமைத்துத்
                  தரப்படும்!
                </h2>
                <p className="mt-2 font-serif-display text-lg sm:text-xl font-semibold text-[#386641]">
                  Deliciously cooked to your heart&apos;s desire for all your family celebrations!
                </p>

                <p className="mt-4 font-tamil text-base sm:text-lg leading-[1.85] text-[#18361E]/90 font-medium">
                  திருமணம், காதுகுத்து, பிறந்தநாள், நிச்சயதார்த்தம் மற்றும் அனைத்து சுப
                  நிகழ்ச்சிகளுக்கும் பாரம்பரிய முறைப்படி அறுசுவை விருந்துகள் தயார் செய்து
                  தரப்படும்.
                </p>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#18361E]/80">
                  Traditional six-taste feasts freshly prepared for weddings, ear-piercing
                  ceremonies, birthdays, engagements, and all auspicious occasions.
                </p>

                {/* Auspicious Occasion Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {OCCASION_PILLS.map((item) => (
                    <span
                      key={item.tamil}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FDF7DE] border border-[#D4A017]/55 text-xs font-medium text-[#18361E]"
                    >
                      <span className="font-tamil font-semibold text-[#386641]">{item.tamil}</span>
                      <span className="text-[#18361E]/50">·</span>
                      <span>{item.label}</span>
                    </span>
                  ))}
                </div>

                {/* Action Row */}
                <div className="mt-8 pt-6 border-t border-[#D4A017]/40 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleBookEvent}
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-sm bg-[#18361E] hover:bg-[#386641] text-[#FDF7DE] border border-[#D4A017]/70 text-xs sm:text-sm font-bold tracking-wider uppercase shadow-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#386641]"
                  >
                    <span>Pre-Order Function Feast</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold text-[#18361E] hover:text-[#9A2B1D] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#386641]" aria-hidden="true" />
                    <span>{RESTAURANT_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
