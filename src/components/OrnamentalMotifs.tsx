import { useState } from 'react';
import bananaLeafAnimated from '../assets/images/bananaleafanimated.png';
import type { DietaryType, WhyChooseItem } from '../data/restaurantData';

export function BrandEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <img
      src="/assets/images/pasivirundhulogo.jpeg"
      alt="Pasi Virundhu Logo"
      className={`rounded-full object-cover select-none drop-shadow-sm ${className}`}
    />
  );
}

export function IndianBananaLeafAccent({
  className = 'w-24 h-14',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <img
      src={bananaLeafAnimated}
      alt=""
      aria-hidden="true"
      className={`object-contain select-none ${className} ${flip ? '-scale-x-100' : ''}`}
    />
  );
}

/* Traditional South Indian Mango & Banana Leaf Thoranam Garland */
export function TraditionalLeafToran({ dark = false }: { dark?: boolean }) {
  const cordColor = dark ? '#D4A017' : '#386641';
  const leafFill = dark ? '#386641' : '#386641';
  const leafStroke = '#D4A017';
  const veinStroke = '#FDF7DE';

  return (
    <div className="w-full overflow-hidden flex justify-center py-2" aria-hidden="true">
      <svg
        viewBox="0 0 720 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-3xl h-7 sm:h-8"
      >
        <path
          d="M10 6Q180 14 360 6Q540 14 710 6"
          stroke={cordColor}
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />
        {[60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660].map((cx, i) => (
          <g key={cx} transform={`translate(${cx}, ${i % 2 === 0 ? 8 : 9})`}>
            <path
              d="M0 0C-7 6 -8 16 0 23C8 16 7 6 0 0Z"
              fill={leafFill}
              stroke={leafStroke}
              strokeWidth="1"
            />
            <path d="M0 2V20" stroke={veinStroke} strokeOpacity="0.75" strokeWidth="0.8" strokeLinecap="round" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/* Traditional Tamil Kolam & Leaf Corner Ornament */
export function KolamCorner({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M4 4H36M4 4V36" stroke="#D4A017" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M10 10C18 10 24 16 24 24C16 24 10 18 10 10Z" fill="#386641" stroke="#D4A017" strokeWidth="1" />
      <circle cx="10" cy="30" r="2" fill="#D4A017" />
      <circle cx="30" cy="10" r="2" fill="#D4A017" />
      <circle cx="28" cy="28" r="1.5" fill="#386641" />
    </svg>
  );
}

export function LeafDivider({ dark = false }: { dark?: boolean }) {
  const lineColor = dark ? 'bg-[#D4A017]/50' : 'bg-[#386641]/35';

  return (
    <div className="flex items-center justify-center gap-3 my-3" aria-hidden="true">
      <span className={`h-px w-12 sm:w-24 ${lineColor}`} />
      <div className="flex items-center gap-1.5">
        <img
          src={bananaLeafAnimated}
          alt=""
          className="w-10 h-6 object-contain -scale-x-100 select-none"
        />
        <span
          className={`w-2 h-2 rounded-full bg-[#D4A017] ring-1 ${
            dark ? 'ring-[#FDF7DE]' : 'ring-[#18361E]'
          }`}
        />
        <img
          src={bananaLeafAnimated}
          alt=""
          className="w-10 h-6 object-contain select-none"
        />
      </div>
      <span className={`h-px w-12 sm:w-24 ${lineColor}`} />
    </div>
  );
}

export function DietaryMark({ type }: { type: DietaryType }) {
  const isNonVeg = type === 'non-veg';
  const isEgg = type === 'egg';
  const borderClass = isNonVeg
    ? 'border-[#9A2B1D]'
    : isEgg
      ? 'border-[#D4A017]'
      : 'border-[#15803D]';
  const dotClass = isNonVeg ? 'bg-[#9A2B1D]' : isEgg ? 'bg-[#D4A017]' : 'bg-[#15803D]';
  const label = isNonVeg ? 'Non-Vegetarian' : isEgg ? 'Contains Egg' : 'Vegetarian';

  return (
    <span
      className="inline-flex items-center gap-1.5 shrink-0"
      title={label}
      aria-label={label}
    >
      <span
        className={`inline-flex items-center justify-center w-3.5 h-3.5 border ${borderClass} bg-[#FDF7DE]`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
      </span>
      <span className="text-xs font-medium text-[#18361E]/85 whitespace-nowrap">
        {isNonVeg ? 'Non-Veg' : isEgg ? 'Egg' : 'Veg'}
      </span>
    </span>
  );
}

export function CustomCraftIcon({ iconKey }: { iconKey: WhyChooseItem['iconKey'] }) {
  switch (iconKey) {
    case 'recipe':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <path d="M8 7H24C26.2 7 28 8.8 28 11V29H10C8.9 29 8 28.1 8 27V7Z" stroke="#18361E" strokeWidth="1.5" />
          <path d="M13 13H23M13 18H23M13 23H19" stroke="#386641" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M6 10V27C6 28.6 7.4 30 9 30H26" stroke="#D4A017" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'fresh':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <path
            d="M7 18C7 24.5 11.8 29 18 29C24.2 29 29 24.5 29 18H7Z"
            stroke="#18361E"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M13 13C13 10.5 14.5 9.5 14.5 7.5" stroke="#386641" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M18 13C18 10 19.5 9 19.5 6.5" stroke="#D4A017" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M23 13C23 10.5 24.5 9.5 24.5 7.5" stroke="#386641" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'ingredients':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <path
            d="M8 27C8 17 15.5 9.5 27.5 9.5C27.5 21 20 28.5 10.5 28.5C9.5 28.5 8.5 28 8 27Z"
            fill="#386641"
            fillOpacity="0.15"
            stroke="#386641"
            strokeWidth="1.5"
          />
          <path d="M9.5 27C14.5 21.5 20.5 15.5 26.5 10.5" stroke="#D4A017" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M14 22.5L13 17.5M19 17.5L18 13" stroke="#18361E" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'spices':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <circle cx="18" cy="18" r="3" stroke="#386641" strokeWidth="1.5" />
          <path
            d="M18 6V12M18 24V30M6 18H12M24 18H30M9.5 9.5L13.8 13.8M22.2 22.2L26.5 26.5M26.5 9.5L22.2 13.8M13.8 22.2L9.5 26.5"
            stroke="#D4A017"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'family':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <path d="M5 19H31" stroke="#18361E" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M9 19V28M27 19V28" stroke="#18361E" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M11 15.5C11 13.8 12.5 12.5 18 12.5C23.5 12.5 25 13.8 25 15.5" stroke="#386641" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="13" cy="9.5" r="2" stroke="#D4A017" strokeWidth="1.4" />
          <circle cx="23" cy="9.5" r="2" stroke="#D4A017" strokeWidth="1.4" />
        </svg>
      );
    case 'hospitality':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <path d="M18 6C19.6 8 20 10.2 18 12C16 10.2 16.4 8 18 6Z" fill="#D4A017" stroke="#18361E" strokeWidth="1.2" />
          <path d="M11 16H25L22.5 19.5H13.5L11 16Z" stroke="#386641" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M18 19.5V27" stroke="#D4A017" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M12 29H24" stroke="#18361E" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function SafeImage({
  src,
  alt,
  className = '',
  title,
}: {
  src: string;
  alt: string;
  className?: string;
  title?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#18361E] via-[#234B2B] to-[#386641] text-[#FDF7DE] p-5 text-center border border-[#D4A017]/30 ${className}`}
        role="img"
        aria-label={alt}
      >
        <img
          src={bananaLeafAnimated}
          alt=""
          aria-hidden="true"
          className="w-12 h-8 object-contain mb-2 select-none"
        />
        <span className="font-serif-display text-sm font-semibold leading-snug text-[#FDF7DE]">
          {title || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
