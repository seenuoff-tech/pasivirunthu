import { RevealOnScroll } from './RevealOnScroll';
import parchment from '../assets/images/parchment_texture.png';
import gopuram from '../assets/images/icon_gopuram.png';
import vanakkam from '../assets/images/icon_vanakkam.png';
import leaf from '../assets/images/icon_banana_leaf.png';
import plant from '../assets/images/icon_plant_bowl.png';

const PILLARS = [
  {
    title: ['Rooted in', 'Chennai'],
    text: "From Mylapore's temple streets, a humble cloud kitchen kindled a legacy that feeds homes across the city.",
    icon: gopuram,
    alt: 'Line drawing of a Chennai temple gopuram',
  },
  {
    title: ['Hospitality', 'in Every Parcel'],
    text: 'Warmth, hygiene and care are packed into every batch we cook to order.',
    icon: vanakkam,
    alt: 'Hands joined in vanakkam',
  },
  {
    title: ['Ritualistic Banana', 'Leaf Packing'],
    text: 'Every fresh leaf tucked with respect. Every dish portioned in order. Every time.',
    icon: leaf,
    alt: 'Banana leaf with serving ladle',
  },
  {
    title: ['Sustainable', 'by Choice'],
    text: 'Eco-friendly, food-grade packaging and responsible practices in every meal we deliver.',
    icon: plant,
    alt: 'Curry leaf plant in a brass bowl',
  },
];

export function ChennaiStandardSection() {
  return (
    <section
      id="chennai-standard"
      aria-labelledby="chennai-standard-heading"
      className="relative bg-[#2A1F17] py-6 sm:py-8"
    >
      {/* Terracotta side frame */}
      <div className="relative mx-2 sm:mx-6 bg-[#7A2E1E] p-3 sm:p-4 shadow-[inset_0_0_40px_rgba(0,0,0,.5)]">
        {/* Torn parchment card */}
        <div
          className="relative bg-[#E9D3AE] bg-cover bg-center shadow-[0_0_0_1px_rgba(90,50,20,.25),inset_0_0_60px_rgba(120,70,25,.35)]"
          style={{
            backgroundImage: `url(${parchment})`,
            clipPath:
              'polygon(0 1.5%,4% 0,9% 1.2%,15% .3%,22% 1.4%,30% .2%,38% 1.1%,46% 0,55% 1.3%,63% .4%,71% 1.2%,79% 0,87% 1.4%,94% .3%,100% 1.2%,99.4% 20%,100% 42%,99.3% 65%,100% 85%,99.5% 100%,92% 98.8%,84% 100%,76% 98.6%,68% 99.8%,60% 98.7%,51% 100%,43% 98.8%,35% 99.9%,27% 98.6%,19% 99.8%,11% 98.7%,4% 100%,0 98.6%,.6% 78%,0 55%,.7% 32%)',
          }}
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-10 py-12 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-stretch">
            {/* Heading */}
            <RevealOnScroll className="lg:col-span-3 lg:pr-8 flex flex-col justify-center">
              <h2
                id="chennai-standard-heading"
                className="font-ritual uppercase leading-[1.02] text-[#2B1A10]"
              >
                <span className="block text-3xl">The</span>
                <span className="block text-5xl sm:text-6xl">Chennai</span>
                <span className="block text-5xl sm:text-6xl">Standard</span>
              </h2>
              <p className="mt-6 font-ritual uppercase text-sm tracking-wide text-[#2B1A10]">
                A system built on tradition. A promise delivered on every leaf.
              </p>
              <p className="mt-2 font-tamil text-xs text-[#7A2E1E]">சென்னையின் சுவை · நம் பாரம்பரியம்</p>
              <svg viewBox="0 0 120 10" className="mt-8 w-28 h-3 text-[#C8901A]" aria-hidden="true">
                <path d="M0 5 Q5 0 10 5 T20 5 T30 5 T40 5 T50 5 T60 5 T70 5 T80 5 T90 5 T100 5 T110 5 T120 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </RevealOnScroll>

            {/* Pillars */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map((p, i) => (
                <RevealOnScroll
                  key={p.title.join(' ')}
                  delayMs={i * 90}
                  className="group px-5 py-6 lg:py-0 text-center border-t sm:border-t-0 lg:border-l border-dotted border-[#2B1A10]/60 border-t-[#2B1A10]/30 first:border-t-0"
                >
                  <div className="h-32 flex items-end justify-center">
                    <img
                      src={p.icon}
                      alt={p.alt}
                      loading="lazy"
                      className="max-h-32 w-auto drop-shadow-[0_1px_0_rgba(255,240,210,.25)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-ritual uppercase text-lg leading-tight text-[#2B1A10]">
                    {p.title[0]}
                    <br />
                    {p.title[1]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3A2617]/90">{p.text}</p>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
