import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { IndianBananaLeafAccent } from './OrnamentalMotifs';
import { RevealOnScroll } from './RevealOnScroll';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmationMessage, setConfirmationMessage] = useState<string | null>(null);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setConfirmationMessage(null);

    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleaned }),
      });
      const payload = await res.json();
      if (!res.ok) {
        setError(payload?.error || 'Could not complete your signup. Please try again.');
        return;
      }

      setConfirmationMessage(
        payload?.message || 'Thank you — seasonal menu updates will be sent to your inbox.'
      );
      setEmail('');
    } catch {
      setError('Unable to connect right now. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-label="Seasonal menu newsletter signup"
      className="py-10 sm:py-12 bg-[#234B2B] text-[#FDF7DE] banana-leaf-texture-light border-t border-[#D4A017]/45"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border border-[#D4A017]/55 bg-[#18361E]/85 leaf-shape px-6 py-7 sm:px-9 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left: Subtle Editorial Seasonal Note */}
            <RevealOnScroll className="lg:col-span-6">
              <div className="flex items-center gap-2.5 mb-1.5">
                <IndianBananaLeafAccent className="w-12 h-5 shrink-0" />
                <p className="text-xs font-semibold text-[#D4A017] tracking-wide">
                  Seasonal Leaf Dispatch · <span className="font-tamil">பருவகால உணவு அறிவிப்பு</span>
                </p>
              </div>
              <h2 className="font-serif-display text-2xl sm:text-[1.75rem] font-bold text-[#FDF7DE] leading-snug">
                Notes on Seasonal Menu Changes
              </h2>
              <p className="mt-1.5 text-sm text-[#FDF7DE]/80 leading-relaxed max-w-xl">
                Receive quiet monthly notes when coastal catches, Aadi festival feasts, and
                monsoon country-chicken harvests arrive on our banana leaf menu.
              </p>
            </RevealOnScroll>

            {/* Right: Compact Email Form */}
            <div className="lg:col-span-6">
              {confirmationMessage ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-3 p-4 border border-[#D4A017]/60 bg-[#234B2B] leaf-shape-sm"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#D4A017] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-sm text-[#FDF7DE]">
                    <p className="font-medium">{confirmationMessage}</p>
                    <button
                      type="button"
                      onClick={() => setConfirmationMessage(null)}
                      className="mt-1.5 text-xs font-semibold text-[#D4A017] underline underline-offset-4 hover:text-[#FDF7DE] cursor-pointer"
                    >
                      Add another email
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address for seasonal menu updates
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="flex-1 px-4 py-2.5 bg-[#FDF7DE] border border-[#D4A017]/70 text-[#18361E] placeholder:text-[#18361E]/55 text-sm focus:outline-none focus:border-[#D4A017] min-h-[44px]"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-6 py-2.5 text-sm font-semibold text-[#18361E] bg-[#D4A017] hover:bg-[#e1b12c] border border-[#FDF7DE]/40 btn-leaf-shape disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                    >
                      {submitting ? 'Subscribing...' : 'Notify Me'}
                    </button>
                  </div>
                  {error && (
                    <p role="alert" className="mt-2 text-xs font-medium text-[#D4A017]">
                      {error}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
