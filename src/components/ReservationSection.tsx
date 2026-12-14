import { useMemo } from 'react';
import { ArrowRight, Bike, CalendarDays, ShoppingBag } from 'lucide-react';
import { RESTAURANT_INFO, SIGNATURE_DISHES, type SignatureDish } from '../data/restaurantData';
import { RevealOnScroll } from './RevealOnScroll';

export function ReservationSection({
  dishes = SIGNATURE_DISHES,
  cart = {},
  onOpenCart,
}: {
  dishes?: SignatureDish[];
  cart?: Record<string, number>;
  onOpenCart?: () => void;
}) {
  const cartTotals = useMemo(() => {
    let count = 0;
    let amount = 0;
    for (const dish of dishes) {
      const qty = cart[dish.id] || 0;
      if (qty > 0) {
        count += qty;
        amount += dish.priceInr * qty;
      }
    }
    return { count, amount };
  }, [dishes, cart]);

  return (
    <section
      id="reservation"
      className="py-16 sm:py-20 bg-transparent border-b border-[#386641]/25"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-xl mx-auto text-center">
          <p className="text-xs font-semibold text-[#386641] tracking-widest uppercase">
            Cloud Kitchen · Pre-Order Only · <span className="font-tamil">முன்பதிவு மட்டும்</span>
          </p>
          <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl font-bold text-[#18361E] tracking-tight">
            How would you like your order?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#18361E]/75">
            Add dishes from the menu and check out seamlessly in our cart.
          </p>
        </RevealOnScroll>

        <div className="mt-8 rounded-2xl bg-[#FFFDF7] border border-[#D4A017]/55 shadow-[0_18px_45px_-20px_rgba(24,54,30,0.22)] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="rounded-2xl border-2 border-[#E23744] bg-[#FFFDF7] p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#E23744] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Bike className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif-display text-lg font-bold text-[#18361E]">
                      Delivery
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-[#E23744]/10 text-[#E23744] text-[10px] font-bold tracking-wider uppercase">
                      PRE-ORDER
                    </span>
                  </div>
                  <p className="text-sm text-[#18361E]/75 mt-0.5">Delivered to your doorstep</p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E23744]">
                    <CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Pre-order for tomorrow or later · pick a time at checkout</span>
                  </p>
                </div>
              </div>
              <span
                aria-hidden="true"
                className="w-5 h-5 rounded-full border-2 border-[#E23744] flex items-center justify-center shrink-0"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#E23744]" />
              </span>
            </div>

            <p className="text-xs text-[#18361E]/70 tabular-nums">
              Lunch batches: <strong>{RESTAURANT_INFO.lunchHours}</strong> · Dinner batches:{' '}
              <strong>{RESTAURANT_INFO.dinnerHours}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#386641]/15">
            {cartTotals.count > 0 ? (
              <>
                <div>
                  <p className="text-sm font-bold text-[#18361E] tabular-nums">
                    {cartTotals.count} {cartTotals.count === 1 ? 'item' : 'items'} in your cart ·{' '}
                    <span className="text-[#E23744]">₹{cartTotals.amount}</span>
                  </p>
                  <p className="text-xs text-[#18361E]/65">Ready for doorstep pre-order</p>
                </div>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E23744] hover:bg-[#CB2431] text-white text-sm font-bold shadow-md transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>View Cart &amp; Order</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <div>
                  <p className="text-sm font-bold text-[#18361E]">Your cart is empty</p>
                  <p className="text-xs text-[#18361E]/65">
                    Tap Add on your favourite dishes in the menu
                  </p>
                </div>
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#18361E] hover:bg-[#386641] text-[#FDF7DE] text-sm font-bold shadow-md transition-colors"
                >
                  <span>Browse Menu</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
