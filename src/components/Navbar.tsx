import { useState } from 'react';
import { CalendarCheck, Menu, X } from 'lucide-react';
import { BrandEmblem } from './OrnamentalMotifs';
import { RESTAURANT_INFO } from '../data/restaurantData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#our-story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Contact Us', href: '#contact' },
];

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setDrawerOpen(false);
  };

  return (
    <header className="absolute top-0 inset-x-0 z-40 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between lg:justify-start gap-3 sm:gap-6 lg:gap-8 h-20">
          {/* Far-left Circular Hamburger Menu Button (aligned above left vertical rail) */}
          <div className="w-9 shrink-0 flex items-center justify-center">
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="nav-drawer"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#18361E]/55 text-[#18361E] bg-[#FDF9EC]/75 hover:bg-[#18361E] hover:text-[#FDF7DE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#386641]"
            >
              {drawerOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

          {/* Brand Wordmark sitting inside the dark top-left hero column */}
          <a
            href="#home"
            onClick={() => handleNavClick('#home')}
            className="lg:w-[325px] shrink-0 flex items-center justify-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A017]"
          >
            <span className="font-serif-display text-xl sm:text-2xl font-bold tracking-tight text-[#FDF7DE]">
              {RESTAURANT_INFO.brandName}
            </span>
          </a>

          {/* Right Zone: 4 Navigation Links + Compact Booking Icon & Brand Emblem */}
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
                    onClick={() => handleNavClick(link.href)}
                    className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#386641] ${
                      isActive
                        ? 'text-[#9A2B1D] font-semibold'
                        : 'text-[#18361E] hover:text-[#9A2B1D]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Far-right Booking Icon + Brand Crest */}
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#reservation"
                title="Pre-Book Your Table"
                aria-label="Pre-Book Your Table"
                className="relative inline-flex items-center justify-center w-9 h-9 rounded-full text-[#18361E] hover:bg-[#18361E]/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#386641]"
              >
                <CalendarCheck className="w-[18px] h-[18px]" />
                <span
                  className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#D4A017] ring-1 ring-[#FDF9EC]"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#reservation"
                title={RESTAURANT_INFO.brandName}
                aria-label="Go to table reservation"
                className="inline-flex items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#386641]"
              >
                <BrandEmblem className="w-8 h-8 sm:w-9 sm:h-9" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Navigation & Quick Info Drawer */}
      {drawerOpen && (
        <div
          id="nav-drawer"
          className="bg-[#FDF7DE]/98 backdrop-blur-md border-y border-[#D4A017]/55 shadow-lg px-4 sm:px-6 lg:px-8 pt-3 pb-6"
        >
          <div className="max-w-7xl mx-auto">
            <nav aria-label="Drawer navigation" className="flex flex-col divide-y divide-[#386641]/20">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`py-3.5 text-base font-medium transition-colors flex items-center justify-between min-h-[44px] ${
                    activeHref === link.href
                      ? 'text-[#9A2B1D] font-semibold'
                      : 'text-[#18361E] hover:text-[#386641]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-[#D4A017]" aria-hidden="true">→</span>
                </a>
              ))}
            </nav>
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#18361E]/75">
                {RESTAURANT_INFO.addressLine1}, {RESTAURANT_INFO.addressLine2} · {RESTAURANT_INFO.phoneDisplay}
              </p>
              <a
                href="#reservation"
                onClick={() => handleNavClick('#reservation')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FDF7DE] bg-[#18361E] hover:bg-[#386641] border border-[#D4A017]/80 rounded-full transition-colors min-h-[42px]"
              >
                <span>Pre-Booking Only →</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
