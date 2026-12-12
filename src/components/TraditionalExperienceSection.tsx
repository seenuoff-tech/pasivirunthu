import { useState } from 'react';
import { EXPERIENCE_PILLARS } from '../data/restaurantData';
import {
  IndianBananaLeafAccent,
  LeafDivider,
  SafeImage,
  TraditionalLeafToran,
} from './OrnamentalMotifs';
import { RevealOnScroll } from './RevealOnScroll';

export function TraditionalExperienceSection() {
  const [selectedId, setSelectedId] = useState(EXPERIENCE_PILLARS[0].id);
  const activePillar =
    EXPERIENCE_PILLARS.find((pillar) => pillar.id === selectedId) ?? EXPERIENCE_PILLARS[0];

  return (
    <section
      id="specialities"
      className="py-16 sm:py-24 bg-[#234B2B] text-[#FDF7DE] banana-leaf-texture-light border-b border-[#D4A017]/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TraditionalLeafToran dark />

        {/* Heading */}
        <RevealOnScroll className="max-w-3xl mx-auto text-center mt-4">
          <p className="text-sm font-semibold text-[#D4A017] tracking-wide">
            The Virundhu Ritual · <span className="font-tamil">விருந்து உபசரிப்பு</span>
          </p>
          <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl lg:text-[3rem] font-bold text-[#FDF7DE]">
            Served the Traditional Way
          </h2>
          <LeafDivider dark />
          <p className="mt-3 text-base text-[#FDF7DE]/90 leading-relaxed">
            True South Indian hospitality lives in the vessels, the warmth of the Indian banana
            leaf, and the patience of the hearth. Every detail at our table honours centuries-old
            Tamil dining customs.
          </p>
        </RevealOnScroll>

        {/* Interactive Split Showcase */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: 4 Selectable Traditional Pillars */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-[#D4A017]/30 border-y border-[#D4A017]/30">
            {EXPERIENCE_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedId(pillar.id)}
                  className={`text-left py-5 px-4 sm:px-5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4A017] ${
                    isSelected ? 'bg-[#18361E] leaf-shape-sm' : 'hover:bg-[#18361E]/55'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif-display text-xl sm:text-2xl font-semibold text-[#FDF7DE]">
                      <span className="text-[#D4A017] tabular-nums mr-2.5">{pillar.number}.</span>
                      {pillar.title}
                    </span>
                    <span className="font-tamil text-xs text-[#D4A017] shrink-0">
                      {pillar.tamilTitle}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#FDF7DE]/80 leading-relaxed">
                    {pillar.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Leaf-Shaped Feature Photography & Cultural Description */}
          <div className="lg:col-span-7 flex flex-col bg-[#18361E] border border-[#D4A017]/65 p-3.5 sm:p-5 relative leaf-shape">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D4A017]/50 leaf-shape">
              <SafeImage
                src={activePillar.image}
                alt={activePillar.imageAlt}
                title={activePillar.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 right-4 pointer-events-none opacity-95">
                <IndianBananaLeafAccent className="w-24 h-8" flip />
              </div>
            </div>

            <div className="pt-5 pb-2 px-2 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#FDF7DE]">
                    {activePillar.title}
                  </h3>
                  <span className="font-tamil text-sm text-[#D4A017]">
                    {activePillar.tamilTitle}
                  </span>
                </div>
                <p className="mt-3 text-base leading-relaxed text-[#FDF7DE]/90">
                  {activePillar.description}
                </p>
              </div>
              <p className="mt-4 pt-4 border-t border-[#D4A017]/35 text-sm text-[#D4A017]">
                {activePillar.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
