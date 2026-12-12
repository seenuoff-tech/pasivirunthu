import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory } from '../data/restaurantData';
import { LeafDivider, SafeImage } from './OrnamentalMotifs';
import { RevealOnScroll } from './RevealOnScroll';

const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'chicken', label: 'Chicken Dishes' },
  { id: 'mutton', label: 'Mutton Specialities' },
  { id: 'biryani', label: 'Traditional Biryani' },
  { id: 'seafood', label: 'Fish & Seafood' },
  { id: 'banana-leaf', label: 'Banana Leaf Meals' },
  { id: 'ambience', label: 'Restaurant Ambience' },
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="py-16 sm:py-24 bg-[#FDF7DE] banana-leaf-texture border-b border-[#386641]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#386641] tracking-wide">
            Kitchen &amp; Courtyard · <span className="font-tamil">உணவுப் படத்தொகுப்பு</span>
          </p>
          <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl lg:text-[3rem] font-bold text-[#18361E]">
            The Virundhu Gallery
          </h2>
          <LeafDivider />
          <p className="mt-3 text-base text-[#18361E]/85 leading-relaxed">
            A closer look at our Indian banana leaf spreads, copper handi biryanis, coastal tawa
            roasts, and heritage dining hall.
          </p>
        </RevealOnScroll>

        {/* Leaf-Shaped Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter food gallery"
          className="mt-9 flex flex-wrap items-center justify-center gap-2"
        >
          {GALLERY_FILTERS.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setFilter(cat.id);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold border leaf-shape-sm transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#386641] ${
                  active
                    ? 'bg-[#386641] text-[#FDF7DE] border-[#386641]'
                    : 'bg-[#F7ECC2] text-[#18361E] border-[#D4A017]/60 hover:border-[#386641] hover:text-[#386641]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Varied Leaf-Shaped Mosaic Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {visibleItems.map((item, idx) => {
            const isWide = filter === 'all' && item.layoutSpan === 'wide';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden border-2 border-[#386641]/60 bg-[#18361E] text-left leaf-shape cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#386641] ${
                  isWide ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  title={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#18361E]/95 via-[#18361E]/50 to-transparent p-4 sm:p-5">
                  <p className="text-xs font-semibold text-[#D4A017]">{item.categoryLabel}</p>
                  <p className="font-serif-display text-xl font-semibold text-[#FDF7DE] mt-0.5">
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Dialog */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#18361E]/92 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#18361E] border border-[#D4A017]/75 leaf-shape p-3 sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#D4A017]/35">
              <div>
                <p className="text-xs font-semibold text-[#D4A017]">
                  {activeLightboxItem.categoryLabel}
                </p>
                <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#FDF7DE]">
                  {activeLightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="inline-flex items-center justify-center w-10 h-10 text-[#FDF7DE] hover:text-[#D4A017] border border-[#D4A017]/50 leaf-shape-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 relative aspect-[16/10] w-full overflow-hidden bg-[#234B2B] leaf-shape-sm">
              <SafeImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.imageAlt}
                title={activeLightboxItem.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm text-[#FDF7DE]/90">{activeLightboxItem.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#D4A017]/60 text-[#FDF7DE] hover:bg-[#386641] leaf-shape-sm cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-xs text-[#FDF7DE]/80 tabular-nums px-2">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                  aria-label="Next photo"
                  className="inline-flex items-center justify-center w-10 h-10 border border-[#D4A017]/60 text-[#FDF7DE] hover:bg-[#386641] leaf-shape-sm cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
