import { RESTAURANT_INFO } from '../data/restaurantData';
import { BrandEmblem, IndianBananaLeafAccent, TraditionalLeafToran } from './OrnamentalMotifs';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="bg-[#18361E] text-[#FDF7DE] banana-leaf-texture-light border-t-2 border-[#D4A017]/70"
    >
      <div className="border-b border-[#D4A017]/25">
        <TraditionalLeafToran dark />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D4A017]/35">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandEmblem className="w-11 h-11 shrink-0" />
              <div>
                <p className="font-serif-display text-3xl font-bold text-[#FDF7DE]">
                  {RESTAURANT_INFO.brandName}
                </p>
                <p className="font-tamil text-xs text-[#D4A017]">{RESTAURANT_INFO.tamilBrand}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#FDF7DE]/85 max-w-md">
              An authentic Tamil Nadu &amp; Chettinad non-vegetarian family restaurant dedicated to
              stone-ground spices, slow-simmered earthenware curries, and pre-booking only Indian
              banana leaf hospitality.
            </p>
            <div className="mt-5">
              <IndianBananaLeafAccent className="w-28 h-10" />
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-serif-display text-lg font-semibold text-[#D4A017]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FDF7DE]/85">
              <li>
                <a href="#home" className="hover:text-[#D4A017] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#our-story" className="hover:text-[#D4A017] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#D4A017] transition-colors">
                  Signature Menu
                </a>
              </li>
              <li>
                <a href="#specialities" className="hover:text-[#D4A017] transition-colors">
                  Served the Traditional Way
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#D4A017] transition-colors">
                  Food Gallery
                </a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-[#D4A017] transition-colors">
                  Pre-Booking Only
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary Column */}
          <div className="md:col-span-4">
            <h3 className="font-serif-display text-lg font-semibold text-[#D4A017]">
              Courtyard &amp; Pre-Bookings
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#FDF7DE]/85">
              <p>
                {RESTAURANT_INFO.addressLine1}, {RESTAURANT_INFO.addressLine2}
              </p>
              <p className="tabular-nums">
                Phone:{' '}
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="hover:text-[#D4A017] underline underline-offset-4 decoration-[#D4A017]/60"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="hover:text-[#D4A017] underline underline-offset-4 decoration-[#D4A017]/60"
                >
                  {RESTAURANT_INFO.email}
                </a>
              </p>
              <p className="text-xs text-[#FDF7DE]/75 pt-1 tabular-nums">
                Lunch {RESTAURANT_INFO.lunchHours} · Dinner {RESTAURANT_INFO.dinnerHours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FDF7DE]/75">
          <p>
            © {year} {RESTAURANT_INFO.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D4A017] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D4A017] transition-colors"
            >
              Facebook
            </a>
            <a href="#contact" className="hover:text-[#D4A017] transition-colors">
              Directions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
