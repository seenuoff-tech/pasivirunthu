import { useMemo, useState } from 'react';
import { Minus, Plus, Search, ShoppingBag } from 'lucide-react';
import { SIGNATURE_DISHES, type SignatureDish } from '../data/restaurantData';
import { DietaryMark, SafeImage } from './OrnamentalMotifs';
import { RevealOnScroll } from './RevealOnScroll';

type MenuCategoryPill = 'all' | 'non-veg' | 'biryani' | 'combos' | 'veg';

const CATEGORY_PILLS: { id: MenuCategoryPill; label: string }[] = [
  { id: 'all', label: 'Popular now' },
  { id: 'biryani', label: 'Meal & Biryani' },
  { id: 'combos', label: 'Combos & Starters' },
  { id: 'non-veg', label: 'Non-Veg' },
  { id: 'veg', label: 'Veg' },
];

export function SignatureMenuSection({
  dishes = SIGNATURE_DISHES,
  cart = {},
  onAddToCart,
  onUpdateCartQty,
  onProceedToCheckout,
}: {
  dishes?: SignatureDish[];
  cart?: Record<string, number>;
  onAddToCart?: (dishId: string) => void;
  onUpdateCartQty?: (dishId: string, qty: number) => void;
  onProceedToCheckout?: () => void;
}) {
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryPill, setCategoryPill] = useState<MenuCategoryPill>('all');

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dishes.filter((dish) => {
      if (vegOnly && dish.dietary !== 'veg') return false;

      if (categoryPill === 'veg' && dish.dietary !== 'veg') return false;
      if (categoryPill === 'non-veg' && dish.dietary === 'veg') return false;
      if (categoryPill === 'biryani' && dish.category !== 'biryani') return false;
      if (
        categoryPill === 'combos' &&
        dish.category !== 'combo' &&
        dish.category !== 'chicken'
      ) {
        return false;
      }

      if (!q) return true;
      return (
        dish.name.toLowerCase().includes(q) ||
        dish.tamilName.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q)
      );
    });
  }, [dishes, vegOnly, searchQuery, categoryPill]);

  const cartSummary = useMemo(() => {
    let totalItems = 0;
    let totalAmount = 0;
    for (const dish of dishes) {
      const qty = cart[dish.id] || 0;
      if (qty > 0) {
        totalItems += qty;
        totalAmount += dish.priceInr * qty;
      }
    }
    return { totalItems, totalAmount };
  }, [dishes, cart]);

  const handleCheckout = () => {
    if (onProceedToCheckout) {
      onProceedToCheckout();
    } else {
      document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="menu"
      className="py-16 sm:py-24 bg-transparent border-b border-[#386641]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <RevealOnScroll className="max-w-2xl mx-auto text-center">
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#18361E] tracking-tight">
            Veg &amp; Non-Veg{' '}
            <span className="text-[#D48806]">Food Menu</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#18361E]/75">
            Top Picks from Our Cloud Kitchen ·{' '}
            <span className="font-tamil">சைவம் &amp; அசைவ சிறப்பு உணவுகள்</span>
          </p>
        </RevealOnScroll>

        {/* Client-Style Controls: Veg Switch + Search Bar + Category Pills */}
        <div className="mt-8 space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Veg Toggle Switch */}
            <button
              type="button"
              role="switch"
              aria-checked={vegOnly}
              onClick={() => setVegOnly((v) => !v)}
              className={`inline-flex items-center justify-between sm:justify-start gap-3 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer shrink-0 ${
                vegOnly
                  ? 'bg-[#15803D]/10 border-[#15803D] text-[#15803D]'
                  : 'bg-[#FFFDF7] border-[#386641]/20 text-[#18361E]'
              }`}
            >
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                    vegOnly ? 'bg-[#15803D]' : 'bg-[#18361E]/25'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
                      vegOnly ? 'translate-x-[18px]' : 'translate-x-[3px]'
                    }`}
                  />
                </span>
                <span>Veg</span>
              </span>
            </button>

            {/* Search Input */}
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#18361E]/45 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search in menu (e.g. Biryani, Chicken 65, Bread Halwa)..."
                aria-label="Search in menu"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFDF7] border border-[#386641]/20 text-sm text-[#18361E] placeholder:text-[#18361E]/45 focus:outline-none focus:ring-2 focus:ring-[#386641]"
              />
            </div>
          </div>

          {/* Horizontal Category Pills */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
            role="tablist"
            aria-label="Menu categories"
          >
            {CATEGORY_PILLS.map((pill) => {
              const active = categoryPill === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategoryPill(pill.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#9A2B1D] border-[#9A2B1D] text-white shadow-sm'
                      : 'bg-[#FFFDF7] border-[#386641]/20 text-[#18361E]/85 hover:border-[#9A2B1D]/50 hover:text-[#9A2B1D]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Client-Style Food Cards with Overlapping Add / Stepper Button */}
        {filteredDishes.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-[#FFFDF7] border border-[#386641]/15 p-10 text-center">
            <p className="font-serif-display text-lg font-bold text-[#18361E]">
              No matching dishes found
            </p>
            <p className="mt-1 text-xs text-[#18361E]/70">
              Try clearing your search or switching off the Veg filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setVegOnly(false);
                setSearchQuery('');
                setCategoryPill('all');
              }}
              className="mt-4 px-4 py-2 rounded-full bg-[#18361E] text-[#FDF7DE] text-xs font-semibold cursor-pointer"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredDishes.map((dish) => {
              const qty = cart[dish.id] || 0;
              return (
                <article
                  key={dish.id}
                  className="bg-[#FFFDF7] border border-[#386641]/15 rounded-2xl p-4 sm:p-5 shadow-[0_6px_22px_-12px_rgba(24,54,30,0.2)] hover:shadow-[0_12px_28px_-12px_rgba(24,54,30,0.28)] transition-shadow flex items-stretch justify-between gap-4"
                >
                  {/* Left: Dietary mark, Title, Price & Description */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <DietaryMark type={dish.dietary} />
                        {dish.id === 'chicken-biryani' || dish.id === '65-biryani' ? (
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
                            ★ Bestseller
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-1.5 font-serif-display text-lg sm:text-xl font-bold text-[#18361E] leading-snug">
                        {dish.name}
                      </h3>
                      {dish.tamilName && (
                        <p className="font-tamil text-xs text-[#386641] font-medium mt-0.5">
                          {dish.tamilName}
                        </p>
                      )}

                      <p className="mt-2 font-serif-display text-lg font-bold text-[#18361E] tabular-nums">
                        ₹{dish.priceInr}
                      </p>

                      <p className="mt-1.5 text-xs sm:text-[13px] text-[#18361E]/75 leading-relaxed line-clamp-2">
                        {dish.description}
                      </p>
                    </div>

                    <p className="mt-3 text-[11px] font-medium text-[#386641]">
                      {dish.spiceLevel} Spice · {dish.pairing}
                    </p>
                  </div>

                  {/* Right: Image + Overlapping Add / Qty Stepper */}
                  <div className="w-[126px] sm:w-[144px] shrink-0 flex flex-col items-center">
                    <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#18361E]/5 border border-[#386641]/15">
                      <SafeImage
                        src={dish.image}
                        alt={dish.imageAlt}
                        title={dish.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="-mt-4 relative z-10 w-[104px] sm:w-[114px]">
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => onAddToCart?.(dish.id)}
                          className="w-full py-1.5 px-4 rounded-xl bg-white hover:bg-[#FDF7DE] text-[#9A2B1D] border border-[#9A2B1D]/30 font-bold text-sm shadow-md transition-colors cursor-pointer"
                        >
                          Add
                        </button>
                      ) : (
                        <div className="w-full py-1 px-2 rounded-xl bg-[#9A2B1D] text-white shadow-md flex items-center justify-between gap-1">
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty?.(dish.id, qty - 1)}
                            aria-label={`Remove one ${dish.name}`}
                            className="p-1 rounded-md hover:bg-white/15 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-sm font-bold tabular-nums">{qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty?.(dish.id, qty + 1)}
                            aria-label={`Add one more ${dish.name}`}
                            className="p-1 rounded-md hover:bg-white/15 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Inline Cart Summary Banner */}
        {cartSummary.totalItems > 0 && (
          <div className="mt-8 rounded-2xl bg-[#18361E] text-[#FDF7DE] border border-[#D4A017]/70 px-5 py-4 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#D4A017]/20 border border-[#D4A017]/60 flex items-center justify-center text-[#D4A017]">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold tabular-nums">
                  {cartSummary.totalItems} {cartSummary.totalItems === 1 ? 'item' : 'items'} added ·{' '}
                  <span className="text-[#D4A017]">₹{cartSummary.totalAmount}</span>
                </p>
                <p className="text-xs text-[#FDF7DE]/75">
                  Fresh banana leaf included · Proceed below to pick your delivery slot
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#9A2B1D] hover:bg-[#B83222] text-white text-sm font-bold tracking-wide shadow transition-colors cursor-pointer whitespace-nowrap"
            >
              Pre-order delivery →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
