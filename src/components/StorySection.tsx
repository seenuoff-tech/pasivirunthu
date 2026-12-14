import storyKitchenImg from '../assets/images/story_chettinad_kitchen_1795168066824.jpg';
import { RevealOnScroll } from './RevealOnScroll';

export function StorySection() {
  return (
    <section id="our-story" className="py-16 sm:py-24 bg-transparent border-b border-[#386641]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Static Artisanal Chettinad Kitchen Photography */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-[460px] aspect-[4/5] rounded-2xl overflow-hidden border-2 border-[#D4A017]/60 shadow-[0_24px_50px_-16px_rgba(24,54,30,0.38)] bg-[#18361E]">
              <img
                src={storyKitchenImg}
                alt="Hand-grinding whole Chettinad spices on granite stone beside simmering clay pots"
                className="w-full h-full object-cover select-none"
              />
            </div>
            <div className="mt-5 flex items-center justify-center gap-2 text-xs sm:text-sm text-[#18361E]/80">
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
