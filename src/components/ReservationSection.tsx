import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { SafeImage } from './OrnamentalMotifs';
import { RevealOnScroll } from './RevealOnScroll';

interface ReservationResponse {
  confirmationCode: string;
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  specialRequests: string;
  status: 'confirmed';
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

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function ReservationSection({
  preselectedDish,
}: {
  preselectedDish?: string | null;
}) {
  const [mode, setMode] = useState<'book' | 'lookup'>('book');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState('4');
  const [date, setDate] = useState(getTodayIsoDate);
  const [time, setTime] = useState(TIME_SLOTS[1]);
  const [specialRequests, setSpecialRequests] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedReservation, setConfirmedReservation] =
    useState<ReservationResponse | null>(null);

  const [lookupCode, setLookupCode] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [lookupResult, setLookupResult] = useState<ReservationResponse | null>(null);

  useEffect(() => {
    if (!preselectedDish) return;
    setMode('book');
    setConfirmedReservation(null);
    setSpecialRequests((prev) => {
      const note = preselectedDish.startsWith('Home Function')
        ? preselectedDish
        : `Pre-ordered dish: ${preselectedDish}`;
      if (!prev.trim()) return note;
      if (prev.includes(preselectedDish)) return prev;
      return `${prev.trim()} · ${preselectedDish}`;
    });
  }, [preselectedDish]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) {
      errors.name = 'Please enter your full name (minimum 2 characters).';
    }
    const phoneDigits = phone.replace(/[\s\-()+]/g, '');
    if (!/^\d{10,15}$/.test(phoneDigits)) {
      errors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    const guestCount = Number(guests);
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 20) {
      errors.guests = 'Portions must be between 1 and 20 servings.';
    }
    if (!date || date < getTodayIsoDate()) {
      errors.date = 'Please select today or a future date.';
    }
    if (!time) {
      errors.time = 'Please choose a dispatch time slot.';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          guests: Number(guests),
          date,
          time,
          specialRequests: specialRequests.trim(),
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        if (payload?.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setSubmitError(payload?.error || 'Could not confirm your pre-order. Please try again.');
        return;
      }

      setConfirmedReservation(payload.reservation);
      setFieldErrors({});
    } catch {
      setSubmitError(
        'Unable to reach our cloud kitchen desk right now. Please try again or call us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    setLookupResult(null);
    const clean = lookupCode.trim().toUpperCase();
    if (!clean) {
      setLookupError('Enter your pre-order reference code (e.g. PV-2026-A1B2).');
      return;
    }

    setLookupLoading(true);
    try {
      const res = await fetch(`/api/reservations/${encodeURIComponent(clean)}`);
      const payload = await res.json();
      if (!res.ok) {
        setLookupError(payload?.error || 'Pre-order not found.');
        return;
      }
      setLookupResult(payload.reservation);
    } catch {
      setLookupError('Unable to verify pre-order right now. Please try again.');
    } finally {
      setLookupLoading(false);
    }
  };

  const resetForNewBooking = () => {
    setConfirmedReservation(null);
    setName('');
    setPhone('');
    setEmail('');
    setGuests('4');
    setDate(getTodayIsoDate());
    setTime(TIME_SLOTS[1]);
    setSpecialRequests('');
    setFieldErrors({});
    setSubmitError(null);
  };

  return (
    <section
      id="reservation"
      className="py-16 sm:py-24 bg-transparent border-b border-[#386641]/25"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Heading */}
        <RevealOnScroll className="max-w-xl mx-auto text-center">
          <p className="text-xs font-semibold text-[#386641] tracking-widest uppercase">
            Cloud Kitchen · Pre-Order Only · <span className="font-tamil">முன்பதிவு மட்டும்</span>
          </p>
          <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#18361E] tracking-tight">
            Pre-Order Your Feast
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#18361E]/75 leading-relaxed">
            Schedule your lunch or dinner batch in advance — cooked fresh to order in our cloud
            kitchen and delivered hot with fresh banana leaves.
          </p>
        </RevealOnScroll>

        {/* Split Card: Food Photography Left + Deep Green Form Panel Right */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 shadow-[0_24px_60px_-20px_rgba(24,54,30,0.32)] overflow-hidden bg-[#1B3B24]">
          {/* Left Side: Full-Bleed Indian Feast Photo */}
          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[360px] lg:min-h-[540px] bg-[#142D19]">
            <SafeImage
              src={IMAGES.heroFeast}
              alt="Grand South Indian non-vegetarian banana leaf feast prepared fresh for delivery"
              title="Pasi Virundhu Cloud Kitchen Feast"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Right Side: Deep Forest Green Form Panel */}
          <div className="lg:col-span-7 bg-[#1A3923] text-[#FDF7DE] px-6 py-8 sm:px-10 sm:py-11 flex flex-col justify-center">
            {/* Header & Mode Switch */}
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-7">
              <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#FDF7DE]">
                {mode === 'book' ? 'Schedule Your Pre-Order' : 'Verify Pre-Order'}
              </h3>

              <button
                type="button"
                onClick={() => setMode((m) => (m === 'book' ? 'lookup' : 'book'))}
                className="text-xs font-medium text-[#D4A017] hover:text-[#FDF7DE] underline underline-offset-4 transition-colors cursor-pointer"
              >
                {mode === 'book' ? 'Already pre-ordered? Verify code →' : '← Back to pre-order'}
              </button>
            </div>

            {mode === 'book' ? (
              confirmedReservation ? (
                <div className="py-2" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-7 h-7 text-[#D4A017] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#D4A017] tracking-wide uppercase">
                        Pre-Order Confirmed
                      </p>
                      <h4 className="font-serif-display text-2xl font-bold text-[#FDF7DE] mt-0.5">
                        We are preparing your feast, {confirmedReservation.name}
                      </h4>
                    </div>
                  </div>

                  <div className="mt-6 p-5 border border-[#D4A017]/40 bg-[#132A19]">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#FDF7DE]/15">
                      <span className="text-xs text-[#FDF7DE]/70">
                        Pre-Order Reference Code
                      </span>
                      <span className="font-mono text-base font-bold text-[#D4A017] tracking-wider tabular-nums">
                        {confirmedReservation.confirmationCode}
                      </span>
                    </div>

                    <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <dt className="text-xs text-[#FDF7DE]/60">Date</dt>
                        <dd className="font-semibold text-[#FDF7DE] tabular-nums mt-0.5">
                          {confirmedReservation.date}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#FDF7DE]/60">Dispatch Slot</dt>
                        <dd className="font-semibold text-[#FDF7DE] tabular-nums mt-0.5">
                          {confirmedReservation.time}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#FDF7DE]/60">Servings</dt>
                        <dd className="font-semibold text-[#FDF7DE] tabular-nums mt-0.5">
                          {confirmedReservation.guests}{' '}
                          {confirmedReservation.guests === 1 ? 'Serving' : 'Servings'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#FDF7DE]/60">Contact</dt>
                        <dd className="font-semibold text-[#FDF7DE] tabular-nums mt-0.5">
                          {confirmedReservation.phone}
                        </dd>
                      </div>
                      {confirmedReservation.specialRequests && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-[#FDF7DE]/60">Delivery &amp; Kitchen Notes</dt>
                          <dd className="text-[#FDF7DE]/90 mt-0.5">
                            {confirmedReservation.specialRequests}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={resetForNewBooking}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#8E702E] hover:bg-[#A68336] text-[#FDF7DE] transition-colors cursor-pointer"
                    >
                      <span>New Pre-Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLookupCode(confirmedReservation.confirmationCode);
                        setLookupResult(confirmedReservation);
                        setMode('lookup');
                      }}
                      className="text-xs font-medium text-[#D4A017] underline underline-offset-4 hover:text-[#FDF7DE] cursor-pointer"
                    >
                      Verify Reference Code
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 border border-[#D4A017]/60 bg-[#132A19] text-sm text-[#FDF7DE]"
                    >
                      {submitError}
                    </div>
                  )}

                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs font-medium text-[#FDF7DE]/85 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aravind Natarajan"
                      className="w-full pb-2.5 bg-transparent border-b border-[#FDF7DE]/30 text-[#FDF7DE] placeholder:text-[#FDF7DE]/35 text-sm focus:outline-none focus:border-[#D4A017] transition-colors"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1.5 text-xs text-[#F7C948]">{fieldErrors.name}</p>
                    )}
                  </div>

                  {/* Email & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="res-email"
                        className="block text-xs font-medium text-[#FDF7DE]/85 mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="guest@example.com"
                        className="w-full pb-2.5 bg-transparent border-b border-[#FDF7DE]/30 text-[#FDF7DE] placeholder:text-[#FDF7DE]/35 text-sm focus:outline-none focus:border-[#D4A017] transition-colors"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1.5 text-xs text-[#F7C948]">{fieldErrors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-xs font-medium text-[#FDF7DE]/85 mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98400 12345"
                        className="w-full pb-2.5 bg-transparent border-b border-[#FDF7DE]/30 text-[#FDF7DE] placeholder:text-[#FDF7DE]/35 text-sm tabular-nums focus:outline-none focus:border-[#D4A017] transition-colors"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1.5 text-xs text-[#F7C948]">{fieldErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Select Date, Time Session & Guests */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-xs font-medium text-[#FDF7DE]/85 mb-1.5"
                      >
                        Delivery / Pickup Date *
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        min={getTodayIsoDate()}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        style={{ colorScheme: 'dark' }}
                        className="w-full pb-2.5 bg-transparent border-b border-[#FDF7DE]/30 text-[#FDF7DE] text-sm tabular-nums focus:outline-none focus:border-[#D4A017] transition-colors"
                      />
                      {fieldErrors.date && (
                        <p className="mt-1.5 text-xs text-[#F7C948]">{fieldErrors.date}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-xs font-medium text-[#FDF7DE]/85 mb-1.5"
                      >
                        Dispatch Slot *
                      </label>
                      <select
                        id="res-time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full pb-2.5 bg-transparent border-b border-[#FDF7DE]/30 text-[#FDF7DE] text-sm tabular-nums focus:outline-none focus:border-[#D4A017] transition-colors cursor-pointer"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot} className="bg-[#1A3923] text-[#FDF7DE]">
                            {slot}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.time && (
                        <p className="mt-1.5 text-xs text-[#F7C948]">{fieldErrors.time}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block text-xs font-medium text-[#FDF7DE]/85 mb-1.5"
                      >
                        Servings *
                      </label>
                      <select
                        id="res-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full pb-2.5 bg-transparent border-b border-[#FDF7DE]/30 text-[#FDF7DE] text-sm tabular-nums focus:outline-none focus:border-[#D4A017] transition-colors cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20].map((num) => (
                          <option
                            key={num}
                            value={String(num)}
                            className="bg-[#1A3923] text-[#FDF7DE]"
                          >
                            {num} {num === 1 ? 'Serving' : 'Servings'}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.guests && (
                        <p className="mt-1.5 text-xs text-[#F7C948]">{fieldErrors.guests}</p>
                      )}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label
                      htmlFor="res-requests"
                      className="block text-xs font-medium text-[#FDF7DE]/85 mb-1.5"
                    >
                      Delivery Address &amp; Kitchen Notes
                    </label>
                    <textarea
                      id="res-requests"
                      rows={2}
                      maxLength={500}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Delivery address or pickup, mild spice for elders, or pre-ordered dishes..."
                      className="w-full pb-2 bg-transparent border-b border-[#FDF7DE]/30 text-[#FDF7DE] placeholder:text-[#FDF7DE]/35 text-sm resize-none focus:outline-none focus:border-[#D4A017] transition-colors"
                    />
                  </div>

                  {/* Submit Button Row */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3 text-sm font-semibold bg-[#8E702E] hover:bg-[#A68336] text-[#FDF7DE] disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{submitting ? 'Confirming...' : 'Confirm Pre-Order'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <p className="text-[11px] text-[#FDF7DE]/60 tabular-nums">
                      Lunch {RESTAURANT_INFO.lunchHours} · Dinner {RESTAURANT_INFO.dinnerHours}
                    </p>
                  </div>
                </form>
              )
            ) : (
              <div className="space-y-6">
                <p className="text-sm text-[#FDF7DE]/75">
                  Enter your pre-order reference code to check your cloud kitchen dispatch slot.
                </p>
                <form onSubmit={handleLookup} className="flex flex-col sm:flex-row items-stretch sm:items-end gap-4">
                  <div className="flex-1">
                    <label
                      htmlFor="lookup-code"
                      className="block text-xs font-medium text-[#FDF7DE]/85 mb-1.5"
                    >
                      Reference Code *
                    </label>
                    <input
                      id="lookup-code"
                      type="text"
                      value={lookupCode}
                      onChange={(e) => setLookupCode(e.target.value)}
                      placeholder="e.g. PV-2026-4F2A"
                      className="w-full pb-2.5 bg-transparent border-b border-[#FDF7DE]/30 text-[#FDF7DE] placeholder:text-[#FDF7DE]/35 text-sm font-mono uppercase focus:outline-none focus:border-[#D4A017]"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={lookupLoading}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-[#8E702E] hover:bg-[#A68336] text-[#FDF7DE] disabled:opacity-60 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Search className="w-4 h-4" aria-hidden="true" />
                    <span>{lookupLoading ? 'Checking...' : 'Check Order'}</span>
                  </button>
                </form>

                {lookupError && (
                  <p role="alert" className="text-sm text-[#F7C948]">
                    {lookupError}
                  </p>
                )}

                {lookupResult && (
                  <div className="p-5 border border-[#D4A017]/40 bg-[#132A19]">
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#FDF7DE]/15">
                      <span className="font-mono text-sm font-bold text-[#D4A017]">
                        {lookupResult.confirmationCode}
                      </span>
                      <span className="text-xs font-semibold text-[#D4A017]">Confirmed</span>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-[#FDF7DE]">
                      {lookupResult.name} · {lookupResult.guests}{' '}
                      {lookupResult.guests === 1 ? 'Serving' : 'Servings'}
                    </p>
                    <p className="mt-1 text-sm text-[#FDF7DE]/80 tabular-nums">
                      {lookupResult.date} at {lookupResult.time}
                    </p>
                    {lookupResult.specialRequests && (
                      <p className="mt-2 text-xs text-[#FDF7DE]/70">
                        Notes: {lookupResult.specialRequests}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
