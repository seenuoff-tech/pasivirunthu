import { useState } from 'react';
import { Utensils } from 'lucide-react';
import type { DietaryType, WhyChooseItem } from '../data/restaurantData';

export function BrandEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Leaf-shaped traditional outer crest */}
      <path
        d="M4 26C4 12.5 14.5 4 42 4C42 31.5 33.5 42 18 42C10.5 42 4 35.5 4 26Z"
        fill="#18361E"
        stroke="#D4A017"
        strokeWidth="1.75"
      />
      {/* Inner banana leaf */}
      <path
        d="M9 28C10.5 17.5 19.5 10.5 36.5 9.5C35.5 24 27.5 33.5 16 34.5C12.5 34.8 9.8 32 9 28Z"
        fill="#386641"
        stroke="#D4A017"
        strokeWidth="1"
      />
      {/* Central midrib & lateral veins */}
      <path d="M11 31.5C18.5 24 26.5 16.5 35 10.5" stroke="#FDF7DE" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M17.5 25L16 19.2" stroke="#FDF7DE" strokeOpacity="0.8" strokeWidth="0.95" strokeLinecap="round" />
      <path d="M23.5 19.8L22 14.2" stroke="#FDF7DE" strokeOpacity="0.8" strokeWidth="0.95" strokeLinecap="round" />
      <path d="M20.5 22.8L26.5 24" stroke="#FDF7DE" strokeOpacity="0.8" strokeWidth="0.95" strokeLinecap="round" />
      <path d="M26 17.8L31.5 19" stroke="#FDF7DE" strokeOpacity="0.8" strokeWidth="0.95" strokeLinecap="round" />
    </svg>
  );
}

export function IndianBananaLeafAccent({
  className = 'w-32 h-12',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 180 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M6 34C18 33 30 33 42 32C66 14 114 8 172 30C122 54 70 52 42 34C30 34.5 18 35 6 34Z"
        fill="#386641"
        stroke="#D4A017"
        strokeWidth="1.2"
      />
      <path d="M8 34C56 32.5 114 31 168 30" stroke="#FDF7DE" strokeOpacity="0.85" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M56 32.5L70 19M56 32.5L68 45" stroke="#FDF7DE" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M78 32L93 16M78 32L91 46" stroke="#FDF7DE" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M100 31.5L115 16M100 31.5L113 45" stroke="#FDF7DE" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M122 31L136 18M122 31L135 43" stroke="#FDF7DE" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M144 30.5L155 22M144 30.5L154 39" stroke="#FDF7DE" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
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
      <svg width="92" height="26" viewBox="0 0 92 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Dual facing Indian banana leaves with central turmeric flower dot */}
        <path
          d="M42 13C34 5 18 4 4 13C18 22 34 21 42 13Z"
          fill={dark ? '#D4A017' : '#386641'}
          stroke={dark ? '#FDF7DE' : '#D4A017'}
          strokeWidth="1"
        />
        <path d="M7 13H39" stroke={dark ? '#18361E' : '#FDF7DE'} strokeOpacity="0.8" strokeWidth="1" strokeLinecap="round" />
        <circle cx="46" cy="13" r="3.2" fill="#D4A017" stroke={dark ? '#FDF7DE' : '#18361E'} strokeWidth="1" />
        <path
          d="M50 13C58 5 74 4 88 13C74 22 58 21 50 13Z"
          fill={dark ? '#D4A017' : '#386641'}
          stroke={dark ? '#FDF7DE' : '#D4A017'}
          strokeWidth="1"
        />
        <path d="M53 13H85" stroke={dark ? '#18361E' : '#FDF7DE'} strokeOpacity="0.8" strokeWidth="1" strokeLinecap="round" />
      </svg>
      <span className={`h-px w-12 sm:w-24 ${lineColor}`} />
    </div>
  );
}

export function DietaryMark({ type }: { type: DietaryType }) {
  const isNonVeg = type === 'non-veg';
  const isEgg = type === 'egg';
  const borderClass = isNonVeg
    ? 'border-[#18361E]'
    : isEgg
      ? 'border-[#D4A017]'
      : 'border-[#386641]';
  const dotClass = isNonVeg ? 'bg-[#18361E]' : isEgg ? 'bg-[#D4A017]' : 'bg-[#386641]';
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

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#18361E] via-[#386641] to-[#D4A017] text-[#FDF7DE] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-7 h-7 text-[#FDF7DE] mb-2" aria-hidden="true" />
        <span className="font-serif-display text-sm font-medium">{title || alt}</span>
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
