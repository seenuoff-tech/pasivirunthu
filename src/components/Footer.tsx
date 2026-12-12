import footerBg from '../assets/images/footer_traditional_bg.jpg';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { BrandEmblem } from './OrnamentalMotifs';

export function Footer({ onOpenAdmin }: { onOpenAdmin?: () => void }) {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative overflow-hidden text-[#18361E] border-t-2 border-[#D4A017]/70 bg-cover bg-bottom"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      {/* Subtle light parchment wash for crisp text readability while keeping artwork visible */}
      <div className="absolute inset-0 bg-[#FDF7DE]/25 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#386641]/30">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandEmblem className="w-11 h-11 shrink-0" />
              <div>
                <p className="font-serif-display text-3xl font-bold text-[#18361E]">
                  {RESTAURANT_INFO.brandName}
                </p>
                <p className="font-tamil text-xs font-semibold text-[#386641]">
                  {RESTAURANT_INFO.tamilBrand}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#18361E]/90 font-medium max-w-md">
              An authentic Tamil Nadu &amp; Chettinad vegetarian and non-vegetarian cloud kitchen
              dedicated to stone-ground spices, slow-simmered earthenware curries, and pre-order
              banana leaf feasts delivered fresh to your home.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-serif-display text-lg font-bold text-[#18361E]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#18361E]/90">
              <li>
                <a href="#home" className="hover:text-[#9A2B1D] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#our-story" className="hover:text-[#9A2B1D] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#9A2B1D] transition-colors">
                  Signature Menu
                </a>
              </li>
              <li>
                <a href="#occasions" className="hover:text-[#9A2B1D] transition-colors">
                  Home Functions
                </a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-[#9A2B1D] transition-colors">
                  Pre-Order Only
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary Column */}
          <div className="md:col-span-4">
            <h3 className="font-serif-display text-lg font-bold text-[#18361E]">
              Cloud Kitchen &amp; Pre-Orders
            </h3>
            <div className="mt-4 space-y-2.5 text-sm font-medium text-[#18361E]/90">
              <p>
                {RESTAURANT_INFO.addressLine1}, {RESTAURANT_INFO.addressLine2}
              </p>
              <p className="tabular-nums">
                Phone:{' '}
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="hover:text-[#9A2B1D] underline underline-offset-4 decoration-[#386641]/60"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href={`mailto:${RESTAURANT_INFO.email}`}
                  className="hover:text-[#9A2B1D] underline underline-offset-4 decoration-[#386641]/60"
                >
                  {RESTAURANT_INFO.email}
                </a>
              </p>
              <p className="text-xs text-[#18361E]/80 pt-1 tabular-nums">
                Lunch {RESTAURANT_INFO.lunchHours} · Dinner {RESTAURANT_INFO.dinnerHours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-[#18361E]/80">
          <p>
            © {year} {RESTAURANT_INFO.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href={RESTAURANT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#9A2B1D] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#9A2B1D] transition-colors"
            >
              Facebook
            </a>
            <a href="#reservation" className="hover:text-[#9A2B1D] transition-colors">
              Pre-Order Feast
            </a>
            <a
              href="/admin"
              onClick={(e) => {
                if (onOpenAdmin) {
                  e.preventDefault();
                  onOpenAdmin();
                }
              }}
              className="hover:text-[#9A2B1D] transition-colors"
            >
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
