import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Bike,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  MapPin,
  Minus,
  Plus,
  Receipt,
  ShoppingBag,
  Sparkles,
  User,
} from 'lucide-react';
import { RESTAURANT_INFO, SIGNATURE_DISHES, type SignatureDish } from '../data/restaurantData';
import { DietaryMark } from './OrnamentalMotifs';

interface OrderItemSummary {
  id: string;
  name: string;
  priceInr: number;
  quantity: number;
  lineTotal: number;
}

interface OrderConfirmation {
  confirmationCode: string;
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  deliveryAddress?: string;
  items?: OrderItemSummary[];
  totalAmount?: number;
  specialRequests: string;
  status: string;
  createdAt: string;
}

const TIME_SLOTS = [
  '12:00 PM (Lunch)',
  '12:45 PM (Lunch)',
  '1:30 PM (Lunch)',
  '2:15 PM (Lunch)',
  '7:00 PM (Dinner)',
  '7:45 PM (Dinner)',
  '8:30 PM (Dinner)',
  '9:15 PM (Dinner)',
];

function formatIsoDate(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatReadableDay(iso: string): string {
  const today = formatIsoDate(0);
  const tomorrow = formatIsoDate(1);
  if (iso === today) return 'Today';
  if (iso === tomorrow) return 'Tomorrow';
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
}

export function ZomatoCartView({
  open,
  dishes = SIGNATURE_DISHES,
  cart = {},
  preselectedNote,
  onClose,
  onAddMoreItems,
  onUpdateCartQty,
  onClearCart,
}: {
  open: boolean;
  dishes?: SignatureDish[];
  cart?: Record<string, number>;
  preselectedNote?: string | null;
  onClose: () => void;
  onAddMoreItems: () => void;
  onUpdateCartQty: (dishId: string, qty: number) => void;
  onClearCart: () => void;
}) {
  const tomorrowIso = useMemo(() => formatIsoDate(1), []);
  const dayAfterIso = useMemo(() => formatIsoDate(2), []);
  const todayIso = useMemo(() => formatIsoDate(0), []);

  const [date, setDate] = useState(tomorrowIso);
  const [time, setTime] = useState(TIME_SLOTS[1]);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [showNotesInput, setShowNotesInput] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<OrderConfirmation | null>(null);
  const [waUrl, setWaUrl] = useState<string>('');

  useEffect(() => {
    if (preselectedNote) {
      setShowNotesInput(true);
      setNotes((prev) => {
        if (!prev.trim()) return preselectedNote;
        if (prev.includes(preselectedNote)) return prev;
        return `${prev.trim()} · ${preselectedNote}`;
      });
    }
  }, [preselectedNote]);

  // Restore saved contact/address for returning customer convenience
  useEffect(() => {
    try {
      const saved = localStorage.getItem('pv_customer_profile');
      if (saved) {
        const parsed = JSON.parse(saved) as {
          name?: string;
          phone?: string;
          email?: string;
          deliveryAddress?: string;
        };
        if (parsed.name && !name) setName(parsed.name);
        if (parsed.phone && !phone) setPhone(parsed.phone);
        if (parsed.email && !email) setEmail(parsed.email);
        if (parsed.deliveryAddress && !deliveryAddress) setDeliveryAddress(parsed.deliveryAddress);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const cartItems = useMemo(() => {
    const items: (SignatureDish & { quantity: number; lineTotal: number })[] = [];
    for (const dish of dishes) {
      const qty = cart[dish.id] || 0;
      if (qty > 0) {
        items.push({ ...dish, quantity: qty, lineTotal: dish.priceInr * qty });
      }
    }
    return items;
  }, [dishes, cart]);

  const totals = useMemo(() => {
    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const amount = cartItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const tax = Math.round(amount * 0.05);
    const deliveryFee = amount > 0 ? 40 : 0;
    const grandTotal = amount + tax + deliveryFee;
    return { count, amount, tax, deliveryFee, grandTotal };
  }, [cartItems]);

  if (!open) return null;

  const validate = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) {
      errors.name = 'Enter your name (min 2 chars)';
    }
    const digits = phone.replace(/[\s\-()+]/g, '');
    if (!/^\d{10,15}$/.test(digits)) {
      errors.phone = 'Enter a valid 10-digit mobile number';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Enter a valid email address';
    }
    if (cartItems.length > 0 && deliveryAddress.trim().length < 6) {
      errors.deliveryAddress = 'Enter your delivery address (door no, street, area)';
    }
    if (!date || date < todayIso) {
      errors.date = 'Choose today or a future date';
    }
    return errors;
  };

  const handlePlaceOrder = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    const waWindow = window.open('about:blank', '_blank');
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          guests: Math.max(1, totals.count),
          date,
          time,
          deliveryAddress: deliveryAddress.trim(),
          items: cartItems.map((i) => ({ id: i.id, quantity: i.quantity })),
          specialRequests: notes.trim(),
        }),
      });
      const payload = await res.json();
      if (!res.ok) {
        if (payload?.fieldErrors) setFieldErrors(payload.fieldErrors);
        setSubmitError(payload?.error || 'Could not place pre-order. Please try again.');
        return;
      }

      try {
        localStorage.setItem(
          'pv_customer_profile',
          JSON.stringify({
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            deliveryAddress: deliveryAddress.trim(),
          })
        );
      } catch {
        // Ignore
      }

      setConfirmed(payload.reservation);
      setFieldErrors({});

      const itemsSummary = cartItems
        .map((item) => `• ${item.name} × ${item.quantity} (₹${item.lineTotal})`)
        .join('\n');
      const waMessage = [
        `🌿 *New Order — ${RESTAURANT_INFO.brandName}*`,
        `Order ID: ${payload.reservation.confirmationCode}`,
        `Name: ${name.trim()}`,
        `Phone: ${phone.trim()}`,
        `Address: ${deliveryAddress.trim()}`,
        `Slot: ${date} · ${time}`,
        '',
        '*Items:*',
        itemsSummary,
        '',
        `Item Total: ₹${totals.amount}`,
        `Taxes & GST (5%): ₹${totals.tax}`,
        `Delivery Fee: ₹${totals.deliveryFee}`,
        `*Grand Total: ₹${totals.grandTotal}*`,
      ].join('\n');
      const nextWaUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;
      setWaUrl(nextWaUrl);
      if (waWindow && !waWindow.closed) {
        waWindow.location.href = nextWaUrl;
      } else {
        window.open(nextWaUrl, '_blank', 'noopener,noreferrer');
      }

      onClearCart();
    } catch {
      waWindow?.close();
      setSubmitError('Unable to reach server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#F3F4F6] text-[#1C1C1C] flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Your Cart"
    >
      {/* Zomato-style Sticky Top Bar */}
      <header className="sticky top-0 z-20 bg-white border-b border-gray-200 px-4 py-3.5 shadow-2xs">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                setConfirmed(null);
                onClose();
              }}
              aria-label="Back to menu"
              className="w-9 h-9 rounded-full hover:bg-gray-100 flex items-center justify-center text-[#1C1C1C] cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="font-serif-display text-lg font-bold text-[#18361E] truncate">
                {RESTAURANT_INFO.brandName}
              </h1>
              <p className="text-xs text-gray-500 truncate">
                Pre-Order Delivery · {formatReadableDay(date)} · {time}
              </p>
            </div>
          </div>

          {!confirmed && totals.count > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-[#E23744]/10 text-[#E23744] text-xs font-bold tabular-nums shrink-0">
              {totals.count} {totals.count === 1 ? 'item' : 'items'}
            </span>
          )}
        </div>
      </header>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-4 py-5 pb-32">
        <div className="max-w-2xl mx-auto space-y-4">
          {confirmed ? (
            /* Zomato-style Order Confirmed Screen */
            <div className="space-y-4">
              <div className="rounded-2xl bg-white p-6 shadow-sm border border-emerald-200 text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Pre-Order Confirmed
                </p>
                <h2 className="mt-1 font-serif-display text-2xl font-bold text-[#18361E]">
                  Thank you, {confirmed.name}!
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Your freshly cooked banana leaf parcel is scheduled for{' '}
                  <strong>{formatReadableDay(confirmed.date)}</strong> ({confirmed.time}).
                </p>

                <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#18361E] text-[#D4A017] font-mono text-sm font-bold tracking-wider">
                  <span>ORDER ID:</span>
                  <span>{confirmed.confirmationCode}</span>
                </div>
              </div>

              {confirmed.items && confirmed.items.length > 0 && (
                <div className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Order Summary
                  </h3>
                  <div className="space-y-2 text-sm">
                    {confirmed.items.map((item) => (
                      <div key={item.id} className="flex justify-between tabular-nums">
                        <span className="text-gray-800">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="font-semibold text-gray-900">₹{item.lineTotal}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-3 border-t border-dashed border-gray-200 flex justify-between font-bold text-base text-[#18361E] tabular-nums">
                    <span>Total Payable</span>
                    <span>₹{confirmed.totalAmount ?? 0}</span>
                  </div>
                </div>
              )}

              <div className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100 text-sm space-y-2">
                {confirmed.deliveryAddress && (
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Delivering to:</strong>{' '}
                    {confirmed.deliveryAddress}
                  </p>
                )}
                <p className="text-gray-700 tabular-nums">
                  <strong className="text-gray-900">Contact:</strong> {confirmed.phone} ·{' '}
                  {confirmed.email}
                </p>
                {confirmed.specialRequests && (
                  <p className="text-gray-700">
                    <strong className="text-gray-900">Cooking notes:</strong>{' '}
                    {confirmed.specialRequests}
                  </p>
                )}
              </div>

              {waUrl && (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  Send Order on WhatsApp
                </a>
              )}

              <button
                type="button"
                onClick={() => {
                  setConfirmed(null);
                  onClose();
                }}
                className="w-full py-3.5 rounded-xl bg-[#E23744] hover:bg-[#CB2431] text-white font-bold text-sm shadow cursor-pointer"
              >
                Back to Menu
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            /* Empty Cart State */
            <div className="rounded-2xl bg-white p-10 text-center shadow-sm border border-gray-100 mt-8">
              <div className="w-16 h-16 rounded-full bg-[#E23744]/10 text-[#E23744] flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h2 className="font-serif-display text-2xl font-bold text-[#18361E]">
                Your cart is empty
              </h2>
              <p className="mt-1.5 text-sm text-gray-500 max-w-sm mx-auto">
                Add Chicken Biryani, 65 Biryani, Coconut Milk Rice, or Bread Halwa from our menu
                to pre-order your doorstep delivery.
              </p>
              <button
                type="button"
                onClick={onAddMoreItems}
                className="mt-6 px-6 py-3 rounded-xl bg-[#E23744] hover:bg-[#CB2431] text-white text-sm font-bold shadow cursor-pointer"
              >
                Browse Menu &amp; Add Items
              </button>
            </div>
          ) : (
            <form id="zomato-checkout-form" onSubmit={handlePlaceOrder} noValidate className="space-y-4">
              {/* 1. Delivery Pre-Order Banner Card */}
              <div className="rounded-2xl bg-white p-4 shadow-sm border border-gray-100 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E23744]/10 text-[#E23744] flex items-center justify-center shrink-0">
                      <Bike className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-gray-900">Delivery</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#E23744]/10 text-[#E23744] text-[10px] font-bold uppercase tracking-wider">
                          PRE-ORDER
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        Cooked fresh to order · delivered with banana leaf
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Day Chips (Tomorrow / Day After / Pick Date) */}
                <div className="pt-2 border-t border-gray-100 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-700">
                    <CalendarDays className="w-3.5 h-3.5 text-[#E23744]" />
                    <span>Delivery Day</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { iso: tomorrowIso, label: 'Tomorrow' },
                      { iso: dayAfterIso, label: formatReadableDay(dayAfterIso) },
                    ].map((opt) => (
                      <button
                        key={opt.iso}
                        type="button"
                        onClick={() => setDate(opt.iso)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          date === opt.iso
                            ? 'bg-[#E23744] border-[#E23744] text-white'
                            : 'bg-gray-50 border-gray-200 text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                    <input
                      type="date"
                      min={todayIso}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      aria-label="Choose custom delivery date"
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-gray-200 bg-gray-50 text-gray-700 focus:outline-none focus:border-[#E23744]"
                    />
                  </div>
                  {fieldErrors.date && <p className="text-xs text-[#E23744]">{fieldErrors.date}</p>}

                  {/* Time Slot Pills */}
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 pt-1">
                    <Clock className="w-3.5 h-3.5 text-[#E23744]" />
                    <span>Pick a Time Slot</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer tabular-nums ${
                          time === slot
                            ? 'bg-[#18361E] border-[#18361E] text-[#FDF7DE]'
                            : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2. Items Added Card (Exact Zomato item list card) */}
              <div className="rounded-2xl bg-white p-4 sm:p-5 shadow-sm border border-gray-100">
                <div className="divide-y divide-gray-100">
                  {cartItems.map((item) => (
                    <div key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <DietaryMark type={item.dietary} />
                        </div>
                        <p className="mt-1 font-semibold text-sm sm:text-[15px] text-gray-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-gray-500 tabular-nums">₹{item.priceInr}</p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="inline-flex items-center gap-2 rounded-lg border border-[#E23744]/35 bg-[#E23744]/5 px-2 py-1 text-[#E23744]">
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty(item.id, item.quantity - 1)}
                            aria-label={`Remove one ${item.name}`}
                            className="p-0.5 hover:bg-[#E23744]/10 rounded cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold tabular-nums min-w-[14px] text-center text-gray-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateCartQty(item.id, item.quantity + 1)}
                            aria-label={`Add one ${item.name}`}
                            className="p-0.5 hover:bg-[#E23744]/10 rounded cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-bold text-sm text-gray-900 tabular-nums w-12 text-right">
                          ₹{item.lineTotal}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add more items + Cooking instructions */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={onAddMoreItems}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E23744] hover:underline cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add more items</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowNotesInput((s) => !s)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-gray-900 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>{showNotesInput ? 'Hide cooking notes' : 'Add cooking requests'}</span>
                  </button>
                </div>

                {showNotesInput && (
                  <div className="mt-3">
                    <input
                      type="text"
                      maxLength={300}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Less spicy for kids, extra raita, home function order..."
                      className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#E23744]"
                    />
                  </div>
                )}
              </div>

              {/* 3. Zomato-style Bill Summary Card */}
              <div className="rounded-2xl bg-white p-4 sm:p-5 shadow-sm border border-gray-100 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                  <Receipt className="w-4 h-4 text-[#18361E]" />
                  <span>Bill Details</span>
                </div>

                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-gray-600 tabular-nums">
                    <span>Item Total</span>
                    <span className="font-medium text-gray-900">₹{totals.amount}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 tabular-nums">
                    <span>Taxes &amp; GST (5%)</span>
                    <span className="font-medium text-gray-900">₹{totals.tax}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 tabular-nums">
                    <span>Delivery Fee</span>
                    <span className="font-medium text-gray-900">₹{totals.deliveryFee}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span className="inline-flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                      Eco-Friendly Packing
                    </span>
                    <span className="font-semibold text-emerald-700">FREE</span>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-dashed border-gray-200 flex justify-between items-center font-bold text-base text-gray-900 tabular-nums">
                  <span>Grand Total</span>
                  <span>₹{totals.grandTotal}</span>
                </div>
              </div>

              {/* 4. Compact Delivery Address & Contact Card */}
              <div className="rounded-2xl bg-white p-4 sm:p-5 shadow-sm border border-gray-100 space-y-3">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E23744] mt-1 shrink-0" />
                  <div className="flex-1">
                    <label
                      htmlFor="z-address"
                      className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1"
                    >
                      Delivering To *
                    </label>
                    <input
                      id="z-address"
                      type="text"
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Door No, Building, Street, Landmark, Chennai"
                      className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-900 focus:outline-none focus:border-[#E23744]"
                    />
                    {fieldErrors.deliveryAddress && (
                      <p className="mt-1 text-xs text-[#E23744]">{fieldErrors.deliveryAddress}</p>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-100 flex items-start gap-2.5">
                  <User className="w-4 h-4 text-[#18361E] mt-1 shrink-0" />
                  <div className="flex-1 space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      Receiver Contact
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name *"
                          aria-label="Your Name"
                          className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-[#E23744]"
                        />
                        {fieldErrors.name && (
                          <p className="mt-1 text-[11px] text-[#E23744]">{fieldErrors.name}</p>
                        )}
                      </div>
                      <div>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Mobile Number *"
                          aria-label="Mobile Number"
                          className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-900 tabular-nums focus:outline-none focus:border-[#E23744]"
                        />
                        {fieldErrors.phone && (
                          <p className="mt-1 text-[11px] text-[#E23744]">{fieldErrors.phone}</p>
                        )}
                      </div>
                      <div>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Email *"
                          aria-label="Email"
                          className="w-full px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-[#E23744]"
                        />
                        {fieldErrors.email && (
                          <p className="mt-1 text-[11px] text-[#E23744]">{fieldErrors.email}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700"
                >
                  {submitError}
                </div>
              )}
            </form>
          )}
        </div>
      </div>

      {/* Zomato-style Sticky Bottom Checkout Action Bar */}
      {!confirmed && cartItems.length > 0 && (
        <footer className="sticky bottom-0 z-20 bg-white border-t border-gray-200 px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
          <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
            <div>
              <p className="text-lg font-extrabold text-gray-900 tabular-nums leading-tight">
                ₹{totals.grandTotal}
              </p>
              <p className="text-[11px] font-semibold text-gray-500">
                {totals.count} {totals.count === 1 ? 'item' : 'items'} · Pay on delivery / UPI
              </p>
            </div>

            <button
              type="submit"
              form="zomato-checkout-form"
              disabled={submitting}
              className="flex-1 max-w-xs py-3.5 px-5 rounded-xl bg-[#E23744] hover:bg-[#CB2431] text-white font-bold text-sm shadow-lg flex items-center justify-between gap-2 disabled:opacity-60 transition-colors cursor-pointer"
            >
              <span>{submitting ? 'Confirming...' : 'Place Pre-Order'}</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}
