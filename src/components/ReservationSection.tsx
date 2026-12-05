import { useEffect, useState, type FormEvent } from 'react';
import { Calendar, CheckCircle2, Clock, Search, Users } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { IndianBananaLeafAccent, LeafDivider } from './OrnamentalMotifs';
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
      const note = `Pre-booking dish request: ${preselectedDish}`;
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
      errors.guests = 'Party size must be between 1 and 20 guests.';
    }
    if (!date || date < getTodayIsoDate()) {
      errors.date = 'Please select today or a future date.';
    }
    if (!time) {
      errors.time = 'Please choose a dining time slot.';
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
        setSubmitError(payload?.error || 'Could not confirm your pre-booking. Please try again.');
        return;
      }

      setConfirmedReservation(payload.reservation);
      setFieldErrors({});
    } catch {
      setSubmitError(
        'Unable to reach the pre-booking desk right now. Please try again or call us directly.'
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
      setLookupError('Enter your pre-booking reference code (e.g. PV-2026-A1B2).');
      return;
    }

    setLookupLoading(true);
    try {
      const res = await fetch(`/api/reservations/${encodeURIComponent(clean)}`);
      const payload = await res.json();
      if (!res.ok) {
        setLookupError(payload?.error || 'Pre-booking not found.');
        return;
      }
      setLookupResult(payload.reservation);
    } catch {
      setLookupError('Unable to verify pre-booking right now. Please try again.');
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
      className="py-16 sm:py-24 bg-[#FDF7DE] banana-leaf-texture border-b border-[#386641]/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Pre-Booking Only Guidance */}
          <div className="lg:col-span-5">
            <RevealOnScroll>
              <div className="flex items-center gap-3 mb-2">
                <IndianBananaLeafAccent className="w-16 h-6 shrink-0" />
                <p className="text-sm font-semibold text-[#386641] tracking-wide">
                  Advance Pre-Booking Only · முன்பதிவு மட்டும்
                </p>
              </div>
              <h2 className="mt-1 font-serif-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#18361E]">
                Reserve Your Banana Leaf Table
              </h2>
              <div className="mt-2 flex justify-start">
                <LeafDivider />
              </div>
            </RevealOnScroll>

            <p className="mt-3 text-base leading-relaxed text-[#18361E]/90">
              To keep our stone-ground masalas and clay-pot curries authentically fresh without
              batch shortcuts, <strong>Pasi Virundhu operates strictly by Pre-Booking Only</strong>.
              Reserve your session ahead so our kitchen can lay fresh Indian banana leaves for your
              family.
            </p>

            <div className="mt-8 border-t border-[#D4A017]/55 divide-y divide-[#386641]/20 text-sm">
              <div className="py-4 flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#386641] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#18361E]">Two Pre-Booked Sessions</p>
                  <p className="text-[#18361E]/80 mt-0.5 tabular-nums">
                    Lunch: {RESTAURANT_INFO.lunchHours} · Dinner: {RESTAURANT_INFO.dinnerHours}
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Users className="w-5 h-5 text-[#386641] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#18361E]">Family &amp; Group Seating</p>
                  <p className="text-[#18361E]/80 mt-0.5">
                    Pre-book tables for 1–20 guests online. For private courtyard feasts above 20
                    guests, call {RESTAURANT_INFO.phoneDisplay}.
                  </p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Calendar className="w-5 h-5 text-[#D4A017] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#18361E]">Nattu Kozhi &amp; Whole Fish Note</p>
                  <p className="text-[#18361E]/80 mt-0.5">
                    Mention Nattu Kozhi Biryani or special spice preferences in your request so our
                    cooks set aside fresh portions for your arrival.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Leaf-Shaped Pre-Booking Form & Lookup */}
          <div className="lg:col-span-7 bg-[#F7ECC2] border-2 border-[#386641]/55 leaf-shape p-6 sm:p-8 shadow-sm">
            {/* Mode Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#D4A017]/55">
              <div className="flex items-center gap-2" role="tablist" aria-label="Pre-booking options">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'book'}
                  onClick={() => setMode('book')}
                  className={`px-4 py-2 text-sm font-semibold btn-leaf-shape transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                    mode === 'book'
                      ? 'bg-[#386641] text-[#FDF7DE] border border-[#D4A017]'
                      : 'bg-[#FDF7DE] text-[#18361E] hover:text-[#386641] border border-[#386641]/35'
                  }`}
                >
                  Pre-Booking Only
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'lookup'}
                  onClick={() => setMode('lookup')}
                  className={`px-4 py-2 text-sm font-semibold btn-leaf-shape transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                    mode === 'lookup'
                      ? 'bg-[#386641] text-[#FDF7DE] border border-[#D4A017]'
                      : 'bg-[#FDF7DE] text-[#18361E] hover:text-[#386641] border border-[#386641]/35'
                  }`}
                >
                  Verify Pre-Booking
                </button>
              </div>
              <span className="text-xs font-semibold text-[#386641]">Advance booking required</span>
            </div>

            {mode === 'book' ? (
              confirmedReservation ? (
                <div className="py-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-7 h-7 text-[#386641] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#386641] tracking-wide">
                        Pre-Booking Confirmed
                      </p>
                      <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#18361E] mt-0.5">
                        We look forward to welcoming you, {confirmedReservation.name}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 p-5 border border-[#386641]/45 bg-[#FDF7DE] leaf-shape-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D4A017]/45">
                      <span className="text-xs font-medium text-[#18361E]/75">
                        Pre-Booking Reference Code
                      </span>
                      <span className="font-mono text-base font-bold text-[#386641] tracking-wider tabular-nums">
                        {confirmedReservation.confirmationCode}
                      </span>
                    </div>

                    <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <dt className="text-xs text-[#18361E]/65">Date</dt>
                        <dd className="font-semibold text-[#18361E] tabular-nums mt-0.5">
                          {confirmedReservation.date}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#18361E]/65">Time Session</dt>
                        <dd className="font-semibold text-[#18361E] tabular-nums mt-0.5">
                          {confirmedReservation.time}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#18361E]/65">Party Size</dt>
                        <dd className="font-semibold text-[#18361E] tabular-nums mt-0.5">
                          {confirmedReservation.guests}{' '}
                          {confirmedReservation.guests === 1 ? 'Guest' : 'Guests'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#18361E]/65">Contact</dt>
                        <dd className="font-semibold text-[#18361E] tabular-nums mt-0.5">
                          {confirmedReservation.phone}
                        </dd>
                      </div>
                      {confirmedReservation.specialRequests && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-[#18361E]/65">Special Requests</dt>
                          <dd className="text-[#18361E] mt-0.5">
                            {confirmedReservation.specialRequests}
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={resetForNewBooking}
                      className="px-5 py-2.5 text-sm font-semibold text-[#FDF7DE] bg-[#386641] hover:bg-[#18361E] leaf-shape-sm transition-colors cursor-pointer min-h-[44px]"
                    >
                      New Pre-Booking
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLookupCode(confirmedReservation.confirmationCode);
                        setLookupResult(confirmedReservation);
                        setMode('lookup');
                      }}
                      className="text-sm font-semibold text-[#386641] underline underline-offset-4 decoration-[#D4A017] hover:text-[#18361E] cursor-pointer"
                    >
                      Verify Reference Code
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 border border-[#18361E] bg-[#D4A017]/25 text-sm text-[#18361E] font-semibold leaf-shape-sm"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="res-name"
                        className="block text-sm font-semibold text-[#18361E] mb-1.5"
                      >
                        Customer Name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aravind Natarajan"
                        className="w-full px-3.5 py-2.5 bg-[#FDF7DE] border border-[#386641]/45 text-[#18361E] text-sm focus:outline-none focus:border-[#386641] min-h-[44px]"
                      />
                      {fieldErrors.name && (
                        <p className="mt-1 text-xs font-medium text-[#18361E] underline decoration-[#D4A017]">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-phone"
                        className="block text-sm font-semibold text-[#18361E] mb-1.5"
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
                        className="w-full px-3.5 py-2.5 bg-[#FDF7DE] border border-[#386641]/45 text-[#18361E] text-sm tabular-nums focus:outline-none focus:border-[#386641] min-h-[44px]"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1 text-xs font-medium text-[#18361E] underline decoration-[#D4A017]">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-email"
                        className="block text-sm font-semibold text-[#18361E] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="guest@example.com"
                        className="w-full px-3.5 py-2.5 bg-[#FDF7DE] border border-[#386641]/45 text-[#18361E] text-sm focus:outline-none focus:border-[#386641] min-h-[44px]"
                      />
                      {fieldErrors.email && (
                        <p className="mt-1 text-xs font-medium text-[#18361E] underline decoration-[#D4A017]">
                          {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-guests"
                        className="block text-sm font-semibold text-[#18361E] mb-1.5"
                      >
                        Number of Guests *
                      </label>
                      <select
                        id="res-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#FDF7DE] border border-[#386641]/45 text-[#18361E] text-sm tabular-nums focus:outline-none focus:border-[#386641] min-h-[44px]"
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20].map((num) => (
                          <option key={num} value={String(num)}>
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.guests && (
                        <p className="mt-1 text-xs font-medium text-[#18361E] underline decoration-[#D4A017]">
                          {fieldErrors.guests}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-date"
                        className="block text-sm font-semibold text-[#18361E] mb-1.5"
                      >
                        Reservation Date *
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        required
                        min={getTodayIsoDate()}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#FDF7DE] border border-[#386641]/45 text-[#18361E] text-sm tabular-nums focus:outline-none focus:border-[#386641] min-h-[44px]"
                      />
                      {fieldErrors.date && (
                        <p className="mt-1 text-xs font-medium text-[#18361E] underline decoration-[#D4A017]">
                          {fieldErrors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="res-time"
                        className="block text-sm font-semibold text-[#18361E] mb-1.5"
                      >
                        Reservation Time *
                      </label>
                      <select
                        id="res-time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#FDF7DE] border border-[#386641]/45 text-[#18361E] text-sm tabular-nums focus:outline-none focus:border-[#386641] min-h-[44px]"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {fieldErrors.time && (
                        <p className="mt-1 text-xs font-medium text-[#18361E] underline decoration-[#D4A017]">
                          {fieldErrors.time}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-requests"
                      className="block text-sm font-semibold text-[#18361E] mb-1.5"
                    >
                      Special Requests (Optional)
                    </label>
                    <textarea
                      id="res-requests"
                      rows={3}
                      maxLength={500}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Courtyard seating, high-chair, mild spice for elders, or dishes you would like us to reserve..."
                      className="w-full px-3.5 py-2.5 bg-[#FDF7DE] border border-[#386641]/45 text-[#18361E] text-sm focus:outline-none focus:border-[#386641]"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#18361E]/75">
                      Pre-booking only · Tables held for 15 minutes past session start.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FDF7DE] bg-[#386641] hover:bg-[#18361E] border-2 border-[#D4A017]/85 btn-leaf-shape disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                    >
                      {submitting ? 'Confirming Pre-Booking...' : 'Confirm Pre-Booking Only'}
                    </button>
                  </div>
                </form>
              )
            ) : (
              <div className="mt-6">
                <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="lookup-code" className="sr-only">
                    Pre-Booking Reference Code
                  </label>
                  <input
                    id="lookup-code"
                    type="text"
                    value={lookupCode}
                    onChange={(e) => setLookupCode(e.target.value)}
                    placeholder="Enter booking code (e.g. PV-2026-4F2A)"
                    className="flex-1 px-3.5 py-2.5 bg-[#FDF7DE] border border-[#386641]/45 text-[#18361E] text-sm font-mono uppercase focus:outline-none focus:border-[#386641] min-h-[44px]"
                  />
                  <button
                    type="submit"
                    disabled={lookupLoading}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FDF7DE] bg-[#386641] hover:bg-[#18361E] leaf-shape-sm disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                  >
                    <Search className="w-4 h-4" aria-hidden="true" />
                    <span>{lookupLoading ? 'Checking...' : 'Check Pre-Booking'}</span>
                  </button>
                </form>

                {lookupError && (
                  <p role="alert" className="mt-4 text-sm text-[#18361E] font-semibold">
                    {lookupError}
                  </p>
                )}

                {lookupResult && (
                  <div className="mt-6 p-5 border border-[#386641]/50 bg-[#FDF7DE] leaf-shape-sm">
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#D4A017]/45">
                      <span className="font-mono text-sm font-bold text-[#386641]">
                        {lookupResult.confirmationCode}
                      </span>
                      <span className="text-xs font-semibold text-[#386641]">Confirmed</span>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-[#18361E]">
                      {lookupResult.name} · {lookupResult.guests}{' '}
                      {lookupResult.guests === 1 ? 'Guest' : 'Guests'}
                    </p>
                    <p className="mt-1 text-sm text-[#18361E]/80 tabular-nums">
                      {lookupResult.date} at {lookupResult.time}
                    </p>
                    {lookupResult.specialRequests && (
                      <p className="mt-2 text-xs text-[#18361E]/75">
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
