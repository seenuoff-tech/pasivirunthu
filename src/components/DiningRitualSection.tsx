import { RevealOnScroll } from './RevealOnScroll';
import welcomeImg from '../assets/images/step_welcome.png';
import leafImg from '../assets/images/step_leaf.png';
import clayPotCurryImg from '../assets/images/dish_chettinad_chicken_1795168067061.jpg';
import biryaniDoorImg from '../assets/images/dish_nattu_kozhi_biryani_1795168067026.jpg';
import breadHalwaImg from '../assets/images/dish_bread_halwa.jpg';

const STEPS = [
  { title: 'Pre-Order Your Batch', text: 'You book your slot. We roast fresh whole spices just for your order.', img: welcomeImg, tamil: 'முன்பதிவு' },
  { title: 'Fresh Leaf Packed', text: 'A freshly cut, washed banana leaf is folded into every parcel.', img: leafImg, tamil: 'வாழை இலை' },
  { title: 'Cooked In Clay Pots', text: 'Slow-simmered to order, sealed hot in spill-proof eco-containers.', img: clayPotCurryImg, tamil: 'சமையல்' },
  { title: 'Delivered To Your Door', text: 'Unpack warm biryani, chicken curry, and sides onto your leaf at home.', img: biryaniDoorImg, tamil: 'விநியோகம்' },
  { title: 'Savour With Family', text: 'Unhurried Chettinad flavour, finished with ghee-rich Bread Halwa.', img: breadHalwaImg, tamil: 'விருந்து' },
];

/** Kolam-style border strip used on the section edges */
function KolamBorder({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`w-4 sm:w-5 opacity-60 ${className}`}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='28' viewBox='0 0 20 28'%3E%3Cg fill='none' stroke='%23B5562F' stroke-width='1.2'%3E%3Cpath d='M10 2 L18 14 L10 26 L2 14 Z'/%3E%3Ccircle cx='10' cy='14' r='2.2' fill='%23B5562F'/%3E%3C/g%3E%3C/svg%3E\")",
        backgroundSize: '100% 28px',
      }}
    />
  );
}

export function DiningRitualSection() {
  return (
    <section
      id="experience-ritual"
      aria-labelledby="ritual-heading"
      className="relative overflow-hidden bg-[#2A1F17] text-[#F3E6CF]"
    >
      {/* Dark textured backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 30% 40%, rgba(90,60,35,.55), transparent 60%), radial-gradient(ellipse at 80% 70%, rgba(60,40,25,.6), transparent 55%)',
        }}
      />
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.12] mix-blend-overlay"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }}
      />
      <KolamBorder className="absolute left-0 inset-y-0" />
      <KolamBorder className="absolute right-0 inset-y-0" />

      <div className="relative max-w-7xl mx-auto px-8 sm:px-10 lg:px-12 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Intro */}
        <RevealOnScroll className="lg:col-span-3">
          <h2
            id="ritual-heading"
            className="font-ritual uppercase leading-[1.05] text-[#F7EBD3]"
          >
            <span className="block text-3xl">The</span>
            <span className="block text-4xl sm:text-5xl">Pasi Virundhu</span>
            <span className="block text-4xl sm:text-5xl">Experience</span>
          </h2>
          <svg viewBox="0 0 120 10" className="mt-4 w-28 h-3 text-[#D4A017]" aria-hidden="true">
            <path d="M0 5 Q5 0 10 5 T20 5 T30 5 T40 5 T50 5 T60 5 T70 5 T80 5 T90 5 T100 5 T110 5 T120 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <p className="mt-5 text-sm leading-relaxed text-[#F3E6CF]/85">
            From our cloud kitchen to your home.
            <br />
            Crafted fresh to order, packed with tradition.
          </p>
          <p className="mt-3 font-tamil text-xs text-[#D4A017]/80">இல்லம் தேடும் விருந்து — நம் மரபு</p>
        </RevealOnScroll>

        {/* Steps */}
        <ol className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {STEPS.map((step, i) => (
            <RevealOnScroll key={step.title} delayMs={i * 90}>
              <li className="group list-none">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm ring-1 ring-[#D4A017]/20 shadow-[0_18px_30px_-18px_rgba(0,0,0,.9)]">
                  <img
                    src={step.img}
                    alt={step.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute top-2 right-2 font-tamil text-[10px] px-1.5 py-0.5 bg-black/50 text-[#F3E6CF] rounded-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    {step.tamil}
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className="font-ritual text-3xl text-[#F7EBD3] group-hover:text-[#D4A017] transition-colors">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {i < STEPS.length - 1 ? (
                    <span className="flex-1 flex items-center text-[#F3E6CF]/60" aria-hidden="true">
                      <span className="flex-1 border-t-2 border-dotted border-current" />
                      <span className="text-xs -ml-1">›</span>
                    </span>
                  ) : (
                    <span className="flex-1 flex items-center text-[#F3E6CF]/60" aria-hidden="true">
                      <span className="flex-1 border-t-2 border-dotted border-current" />
                      <span className="text-xs -ml-1">›</span>
                    </span>
                  )}
                </div>
                <h3 className="mt-1 font-ritual uppercase text-base leading-tight text-[#F7EBD3]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#F3E6CF]/80">{step.text}</p>
              </li>
            </RevealOnScroll>
          ))}
        </ol>
      </div>
    </section>
  );
}
