import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import bgImage from '../assets/images/carousel_dark_wood_bg.png';
import { SIGNATURE_DISHES, type SignatureDish } from '../data/restaurantData';
import { SafeImage } from './OrnamentalMotifs';

function useVisibleCount() {
  const get = () =>
    typeof window === 'undefined' ? 3 : window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  const [count, setCount] = useState(get);
  useEffect(() => {
    const onResize = () => setCount(get());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return count;
}

export function SignatureCarousel({ dishes = SIGNATURE_DISHES }: { dishes?: SignatureDish[] }) {
  const items = dishes.length > 0 ? dishes : SIGNATURE_DISHES;
  const total = items.length;
  const visible = useVisibleCount();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeIndex = index < total ? index : 0;
  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = () => setIndex((i) => (i - 1 + total) % total);

  useEffect(() => {
    if (paused || total <= 1) return;
    const t = setInterval(next, 3500);
    return () => clearInterval(t);
  }, [paused, next, total]);

  const scrollToMenu = () =>
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });

  // Duplicate list so sliding wraps seamlessly
  const loop = [...items, ...items];

  return (
    <section
      id="signature-carousel"
      aria-label="Our signature dishes"
      className="relative overflow-hidden py-16 sm:py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/60" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dots + counter */}
        <div className="flex items-center justify-end gap-4 mb-5">
          <div className="hidden sm:flex items-center gap-2.5">
            {items.map((d, i) => (
              <button
                key={d.id}
                type="button"
                aria-label={`Go to ${d.name}`}
                onClick={() => setIndex(i)}
                className={`rounded-full transition-all cursor-pointer ${
                  i === safeIndex
                    ? 'w-2.5 h-2.5 ring-1 ring-[#E8D5A8] ring-offset-2 ring-offset-transparent bg-[#E8D5A8]'
                    : 'w-1.5 h-1.5 bg-[#E8D5A8]/50 hover:bg-[#E8D5A8]'
                }`}
              />
            ))}
          </div>
          <p className="font-serif-display text-sm text-[#E8D5A8]/70 tabular-nums">
            <span className="text-[#F5E6C4] font-semibold">{safeIndex + 1}</span> / {total}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left heading */}
          <div className="lg:col-span-3">
            <p className="font-serif-display text-xl text-[#F5E6C4]">Our</p>
            <h2 className="font-serif-display text-4xl sm:text-5xl leading-tight text-[#C9A15A]">
              Signature
              <br />
              Dishes
            </h2>
            <div className="mt-8 flex items-center gap-1">
              <button
                type="button"
                onClick={scrollToMenu}
                className="px-6 py-2.5 rounded-full bg-[#6B0F0F] hover:bg-[#8A1616] text-[#F5E6C4] font-serif-display text-sm shadow-lg transition-colors cursor-pointer"
              >
                View Menu
              </button>
              <svg width="56" height="16" viewBox="0 0 56 16" className="text-[#C9A15A]" aria-hidden="true">
                <circle cx="3" cy="8" r="2" fill="none" stroke="currentColor" />
                <line x1="6" y1="8" x2="52" y2="8" stroke="currentColor" />
                <path d="M44 2 L54 8 L44 14" fill="none" stroke="currentColor" />
              </svg>
            </div>
            <div className="mt-6 flex gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous dish"
                className="w-10 h-10 grid place-items-center rounded-full border border-[#C9A15A]/60 text-[#E8D5A8] hover:bg-[#C9A15A]/20 transition-colors cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next dish"
                className="w-10 h-10 grid place-items-center rounded-full border border-[#C9A15A]/60 text-[#E8D5A8] hover:bg-[#C9A15A]/20 transition-colors cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Track */}
          <div className="lg:col-span-9 overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(.22,.8,.3,1)]"
              style={{ transform: `translateX(-${(safeIndex * 100) / visible}%)` }}
            >
              {loop.map((dish, i) => (
                <div
                  key={`${dish.id}-${i}`}
                  className="shrink-0 px-2.5"
                  style={{ width: `${100 / visible}%` }}
                >
                  <article className="group relative aspect-square rounded-md overflow-hidden shadow-2xl">
                    <SafeImage
                      src={dish.image}
                      alt={dish.imageAlt}
                      title={dish.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                    <div className="absolute inset-x-0 bottom-4 text-center">
                      <p className="text-[#F5E6C4] text-xs tracking-[0.3em]" aria-hidden="true">
                        ⟫⟫ ✦ ⟪⟪
                      </p>
                      <h3 className="mt-1 font-serif-display font-bold text-base text-[#E8C27A]">
                        {dish.name}
                      </h3>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
