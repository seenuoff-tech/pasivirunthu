import southIndianThaliPlate from '../assets/images/south_indian_thali_plate.png';
import {
  IndianBananaLeafAccent,
  LeafDivider,
} from './OrnamentalMotifs';
import { RevealOnScroll } from './RevealOnScroll';

export function StorySection() {
  return (
    <section id="our-story" className="py-16 sm:py-24 bg-transparent border-b border-[#386641]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Asymmetrical Left Column: Centered Rotating South Indian Banana Leaf Thali */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-[330px] h-[330px] sm:w-[430px] sm:h-[430px] lg:w-full lg:max-w-[490px] lg:h-auto lg:aspect-square flex items-center justify-center drop-shadow-[0_18px_28px_rgba(24,54,30,0.28)]">
              <img
                src={southIndianThaliPlate}
                alt="Rotating South Indian banana leaf thali feast with traditional curries and rice"
                className="w-full h-full object-contain origin-center animate-[spin_20s_linear_infinite] select-none"
              />
            </div>
            <div className="mt-6 flex items-center justify-center gap-3 text-xs sm:text-sm text-[#18361E]/80">
              <IndianBananaLeafAccent className="w-16 h-10 shrink-0" />
              <span>Traditional Vazhai Ilai Virundhu</span>
              <span className="text-[#386641] font-semibold whitespace-nowrap">· Karaikudi Tradition</span>
            </div>
          </div>

          {/* Right Column: Storytelling & Cultural Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <RevealOnScroll>
              <p className="text-sm font-semibold text-[#386641] tracking-wide">
                Our Heritage · <span className="font-tamil">எங்கள் பாரம்பரியம்</span>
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
                haste. A memorable feast — whether vegetarian or non-vegetarian — begins long
                before the flame is lit: with golden Erode turmeric, sun-cured chillies, whole
                coriander, black stone flower (<em>kalpasi</em>), and star anise roasted
                individually until their oils awaken on damp granite stones.
              </p>

              <p>
                At Pasi Virundhu, our cloud kitchen preserves the unhurried rhythm of family
                cooking. Because every meal is prepared fresh by advance pre-order, garden
                vegetables, farm paneer, country chickens, and tender goat cuts are simmered slowly
                in seasoned earthenware pots with cold-pressed sesame oil and crushed shallots,
                allowing the spice paste to bind deeply.
              </p>

              <p>
                And when your order is packed, a freshly cut green Indian banana leaf travels
                alongside every meal. As warm seeraga samba rice and rich gravies rest upon the
                leaf at your home table, the natural warmth unlocks a subtle botanical fragrance —
                turning a midday lunch or Sunday family gathering into a true Tamil Nadu{' '}
                <em>virundhu</em>.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D4A017]/60 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="font-serif-display italic text-xl text-[#386641] leading-snug">
                  “We cook every pot as though elders and grandchildren are gathering around our
                  own family table at home.”
                </p>
                <p className="mt-2 text-xs text-[#18361E]/75">
                  Chef Muthukumar &amp; Family · Cloud Kitchen Custodians
                </p>
              </div>
              <div className="sm:border-l sm:border-[#386641]/30 sm:pl-6 flex flex-col justify-center">
                <p className="text-xs font-semibold text-[#386641]">Three Kitchen Pillars</p>
                <p className="mt-1 text-sm text-[#18361E]/85 leading-relaxed">
                  Morning-ground whole spices · Earthenware pot slow-simmering · Fresh banana leaf
                  packed with every order
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
