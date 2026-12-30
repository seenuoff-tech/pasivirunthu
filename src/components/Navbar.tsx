import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { BrandEmblem, IndianBananaLeafAccent } from './OrnamentalMotifs';
import { RESTAURANT_INFO } from '../data/restaurantData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#our-story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Contact Us', href: '#contact' },
];

export function Navbar({
  cartCount = 0,
  onOpenCart,
}: {
  cartCount?: number;
  onOpenCart?: () => void;
}) {
  const [activeHref, setActiveHref] = useState('#home');

  return (
    <header className="absolute top-0 inset-x-0 z-40 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-end lg:justify-start gap-3 sm:gap-6 lg:gap-8 h-20">
          {/* Left spacer matching HeroCarousel vertical category rail width */}
          <div className="hidden md:block w-9 shrink-0" aria-hidden="true" />

          {/* Brand Wordmark sitting inside the dark top-left hero column */}
          <a
            href="#home"
            onClick={() => setActiveHref('#home')}
            className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 lg:w-[325px] shrink-0 flex items-center justify-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A017]"
          >
            <span className="font-serif-display text-xl sm:text-2xl font-bold tracking-tight text-[#FDF7DE]">
              {RESTAURANT_INFO.brandName}
            </span>
          </a>

          {/* Right Zone: 4 Navigation Links + Cart Button & Brand Emblem */}
          <div className="lg:flex-1 flex items-center justify-end lg:justify-between gap-4 lg:pl-6">
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-8 text-sm font-medium"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setActiveHref(link.href)}
                    className={`relative py-1 flex flex-col items-center gap-0.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#386641] ${
                      isActive
                        ? 'text-[#9A2B1D] font-semibold'
                        : 'text-[#18361E] hover:text-[#9A2B1D]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <IndianBananaLeafAccent className="w-5 h-3.5" />
                  </a>
                );
              })}
            </nav>

            {/* Far-right Cart Button + Brand Crest */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenCart}
                title="View Cart"
                aria-label={`View cart (${cartCount} items)`}
                className="relative inline-flex items-center justify-center w-9 h-9 rounded-full text-[#18361E] hover:bg-[#18361E]/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#386641]"
              >
                <ShoppingBag className="w-[18px] h-[18px]" />
                {cartCount > 0 ? (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E23744] text-white text-[10px] font-bold flex items-center justify-center tabular-nums ring-2 ring-[#FDF9EC]">
                    {cartCount}
                  </span>
                ) : (
                  <span
                    className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#D4A017] ring-1 ring-[#FDF9EC]"
                    aria-hidden="true"
                  />
                )}
              </button>

              <a
                href="#menu"
                title={RESTAURANT_INFO.brandName}
                aria-label="Explore Menu"
                className="inline-flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#386641]"
              >
                <IndianBananaLeafAccent className="w-8 h-8 sm:w-9 sm:h-9" />
              </a>
            </div>
          </div>
        </div>

        {/* Compact Mobile Navigation Links */}
        <nav
          aria-label="Mobile navigation"
          className="flex lg:hidden items-center justify-center pb-2"
        >
          <div className="inline-flex items-center gap-4 sm:gap-6 px-4 py-1 rounded-full bg-[#FDF7DE]/95 border border-[#D4A017]/50 shadow-sm text-xs font-medium">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  className={`py-1 flex flex-col items-center gap-0.5 whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-[#9A2B1D] font-semibold'
                      : 'text-[#18361E] hover:text-[#9A2B1D]'
                  }`}
                >
                  <span>{link.label}</span>
                  <IndianBananaLeafAccent className="w-4 h-3" />
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
