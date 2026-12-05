import { IMAGES } from '../data/restaurantData';
import {
  IndianBananaLeafAccent,
  KolamCorner,
  LeafDivider,
  SafeImage,
} from './OrnamentalMotifs';
import { RevealOnScroll } from './RevealOnScroll';

export function StorySection() {
  return (
    <section id="our-story" className="py-16 sm:py-24 bg-[#FDF7DE] border-b border-[#386641]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Asymmetrical Left Column: Leaf-Shaped Documentary Kitchen Portrait */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[380px] sm:min-h-[480px] border-2 border-[#386641]/60 p-3 bg-[#F7ECC2] leaf-shape-reverse">
              <KolamCorner className="w-9 h-9 absolute bottom-2 right-2 rotate-180 z-10 pointer-events-none" />
              <div className="relative w-full h-full overflow-hidden border border-[#D4A017]/80 leaf-shape-reverse">
                <SafeImage
                  src={IMAGES.storyKitchen}
                  alt="Hands grinding whole roasted Chettinad spices in a granite stone mortar beside earthen clay pots simmering over wood embers"
                  title="Granite Mortar & Wood-Ember Kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-3 pointer-events-none">
                <IndianBananaLeafAccent className="w-28 h-10" />
              </div>
            </div>
            <p className="mt-4 text-xs sm:text-sm text-[#18361E]/80 flex items-center justify-between gap-4">
              <span>Morning spice roasting on granite ammi stones</span>
              <span className="text-[#386641] font-semibold whitespace-nowrap">Karaikudi Tradition</span>
            </p>
          </div>

          {/* Right Column: Storytelling & Cultural Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <RevealOnScroll>
              <p className="text-sm font-semibold text-[#386641] tracking-wide">
                Our Heritage · எங்கள் பாரம்பரியம்
              </p>
              <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl lg:text-[3rem] font-bold leading-tight text-[#18361E]">
                A Tradition Served on Every Leaf
              </h2>

              <div className="mt-2 flex justify-start">
                <LeafDivider />
              </div>
            </RevealOnScroll>

            <div className="mt-4 space-y-5 text-base leading-[1.75] text-[#18361E]/90 max-w-2xl">
              <p>
                Across the heritage homes of Chettinad and Madurai, cooking has never been about
                haste. A memorable non-vegetarian feast begins long before the flame is lit — with
                golden Erode turmeric, sun-cured chillies, whole coriander, black stone flower (
                <em>kalpasi</em>), and star anise roasted individually until their oils awaken on
                damp granite stones.
              </p>

              <p>
                At Pasi Virundhu, we preserve the unhurried rhythm of family cooking. Because every
                meal is prepared fresh by advance pre-booking, country chickens and tender goat cuts
                are simmered slowly in seasoned earthenware pots with cold-pressed sesame oil and
                crushed shallots, allowing the spice paste to bind deeply.
              </p>

              <p>
                And when the meal is ready, it belongs on a freshly cut green Indian banana leaf.
                As warm seeraga samba rice and rich gravies rest upon the leaf, the natural warmth
                unlocks a subtle botanical fragrance — turning a midday lunch or Sunday family
                gathering into a true Tamil Nadu <em>virundhu</em>.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D4A017]/60 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="font-serif-display italic text-xl text-[#386641] leading-snug">
                  “We cook every pot as though elders and grandchildren are seated at the same
                  courtyard table.”
                </p>
                <p className="mt-2 text-xs text-[#18361E]/75">
                  Chef Muthukumar &amp; Family · Kitchen Custodians
                </p>
              </div>
              <div className="sm:border-l sm:border-[#386641]/30 sm:pl-6 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#386641]">Three Kitchen Pillars</p>
                <p className="mt-1 text-sm text-[#18361E]/85 leading-relaxed">
                  Morning-ground whole spices · Earthenware pot slow-simmering · Fresh daily
                  Indian banana leaf service
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
