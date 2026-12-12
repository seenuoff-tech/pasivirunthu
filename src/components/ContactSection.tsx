import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { LeafDivider } from './OrnamentalMotifs';
import { RevealOnScroll } from './RevealOnScroll';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const fullAddress = `${RESTAURANT_INFO.addressLine1}, ${RESTAURANT_INFO.addressLine2}`;
  const whatsappUrl = `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Vanakkam! I would like to pre-book a banana leaf table at Pasi Virundhu.'
  )}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#FDF7DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="max-w-3xl mx-auto text-center">
          <p className="text-sm font-semibold text-[#386641] tracking-wide">
            Visit &amp; Connect · <span className="font-tamil">தொடர்பு கொள்ள</span>
          </p>
          <h2 className="mt-2 font-serif-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#18361E]">
            Find Us in Historic Mylapore
          </h2>
          <LeafDivider />
          <p className="mt-3 text-xs sm:text-sm text-[#18361E]/75">
            Sample placeholder address and contact details below are ready to be updated with your
            final branch information.
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Contact Details & WhatsApp CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 border-2 border-[#386641]/45 bg-[#F7ECC2] leaf-shape-reverse">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#386641] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h3 className="font-serif-display text-xl font-bold text-[#18361E]">
                    Restaurant Address
                  </h3>
                  <p className="mt-1 text-sm sm:text-base text-[#18361E]">
                    {RESTAURANT_INFO.addressLine1}
                    <br />
                    {RESTAURANT_INFO.addressLine2}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#386641]">
                    {RESTAURANT_INFO.landmark}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#D4A017]/50 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#386641] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-serif-display text-xl font-bold text-[#18361E]">
                    Telephone
                  </h3>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="mt-1 inline-block text-sm sm:text-base font-medium text-[#18361E] hover:text-[#386641] tabular-nums underline underline-offset-4 decoration-[#D4A017]"
                  >
                    {RESTAURANT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-[#D4A017]/50 flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#386641] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-serif-display text-xl font-bold text-[#18361E]">Email</h3>
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="mt-1 inline-block text-sm sm:text-base font-medium text-[#18361E] hover:text-[#386641] underline underline-offset-4 decoration-[#D4A017]"
                  >
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-[#D4A017]/50 flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#386641] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-serif-display text-xl font-bold text-[#18361E]">
                    Opening Hours (Pre-Booking Only)
                  </h3>
                  <p className="mt-1 text-sm text-[#18361E] tabular-nums">
                    Lunch: {RESTAURANT_INFO.lunchHours}
                  </p>
                  <p className="text-sm text-[#18361E] tabular-nums">
                    Dinner: {RESTAURANT_INFO.dinnerHours}
                  </p>
                  <p className="mt-1 text-xs text-[#18361E]/75">{RESTAURANT_INFO.daysOpen}</p>
                </div>
              </div>
            </div>

            {/* WhatsApp & Social Links */}
            <div className="mt-8 pt-6 border-t border-[#D4A017]/50 space-y-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-sm font-semibold text-[#FDF7DE] bg-[#386641] hover:bg-[#18361E] leaf-shape-sm transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Pre-Booking Desk</span>
              </a>

              <div className="flex items-center justify-between text-xs text-[#18361E]/85 pt-1">
                <span>Follow our kitchen notes:</span>
                <div className="flex items-center gap-4 font-semibold">
                  <a
                    href={RESTAURANT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#386641] underline underline-offset-4 decoration-[#D4A017]"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#386641] underline underline-offset-4 decoration-[#D4A017]"
                  >
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Heritage Neighbourhood Directions */}
          <div className="lg:col-span-7 flex flex-col justify-between border border-[#D4A017]/65 bg-[#18361E] text-[#FDF7DE] leaf-shape p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#D4A017]/40">
                <div>
                  <p className="text-xs text-[#D4A017] font-semibold">Location &amp; Directions</p>
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#FDF7DE] mt-0.5">
                    Luz Church Road, Mylapore
                  </h3>
                </div>
                <span className="text-xs font-mono text-[#FDF7DE]/80 tabular-nums">
                  {RESTAURANT_INFO.coordinates}
                </span>
              </div>

              {/* Clean Leaf Green & Turmeric Yellow neighbourhood street orientation diagram */}
              <div className="mt-6 relative border border-[#D4A017]/50 bg-[#234B2B] p-6 sm:p-8 overflow-hidden leaf-shape-sm">
                <svg
                  viewBox="0 0 640 260"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Neighbourhood street guide showing Pasi Virundhu on Luz Church Road near Sri Kapaleeshwarar Temple and Luz Corner in Mylapore, Chennai"
                >
                  <defs>
                    <pattern id="mylaporeGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="#D4A017"
                        strokeOpacity="0.14"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="640" height="260" fill="url(#mylaporeGrid)" />

                  <path d="M 40 135 H 600" stroke="#D4A017" strokeOpacity="0.55" strokeWidth="10" />
                  <path d="M 190 25 V 235" stroke="#D4A017" strokeOpacity="0.35" strokeWidth="8" />
                  <path d="M 470 30 V 235" stroke="#D4A017" strokeOpacity="0.35" strokeWidth="8" />

                  <rect
                    x="72"
                    y="45"
                    width="88"
                    height="62"
                    fill="#18361E"
                    stroke="#D4A017"
                    strokeOpacity="0.7"
                  />
                  <text
                    x="116"
                    y="80"
                    textAnchor="middle"
                    fill="#FDF7DE"
                    fontSize="10"
                    fontFamily="Manrope, sans-serif"
                  >
                    Temple Tank
                  </text>

                  <text
                    x="330"
                    y="157"
                    textAnchor="middle"
                    fill="#D4A017"
                    fontSize="11"
                    fontFamily="Manrope, sans-serif"
                  >
                    Luz Church Road
                  </text>
                  <text
                    x="485"
                    y="52"
                    fill="#FDF7DE"
                    fillOpacity="0.8"
                    fontSize="10"
                    fontFamily="Manrope, sans-serif"
                  >
                    Luz Corner
                  </text>

                  <circle cx="330" cy="135" r="22" fill="#D4A017" fillOpacity="0.25" />
                  <circle cx="330" cy="135" r="9" fill="#D4A017" stroke="#18361E" strokeWidth="2" />
                  <rect
                    x="246"
                    y="78"
                    width="168"
                    height="34"
                    fill="#18361E"
                    stroke="#D4A017"
                    strokeWidth="1.2"
                  />
                  <text
                    x="330"
                    y="100"
                    textAnchor="middle"
                    fill="#FDF7DE"
                    fontSize="14"
                    fontWeight="700"
                    fontFamily="Fraunces, Georgia, serif"
                  >
                    Pasi Virundhu
                  </text>
                </svg>

                <p className="mt-4 text-xs text-[#FDF7DE]/80 leading-relaxed">
                  Valet parking is available at the courtyard gate on Luz Church Road. Accessible
                  ground-floor dining hall for senior family guests.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border border-[#D4A017]/65 text-[#FDF7DE] hover:bg-[#386641] leaf-shape-sm transition-colors min-h-[44px] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#D4A017]" aria-hidden="true" />
                    <span>Address Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#D4A017]" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>

              <a
                href={RESTAURANT_INFO.mapsExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#D4A017] text-[#18361E] hover:bg-[#e1b12c] leaf-shape-sm transition-colors min-h-[44px]"
              >
                <span>Open Directions in Google Maps</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
