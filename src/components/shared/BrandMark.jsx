import { BRAND } from '../../data/ujastourData';

export function BrandLogo({ darkText = false, compact = false }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#DAB96A] via-[#C39A45] to-[#986534] p-[2px] shadow-md">
        <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-[#080808]">
          <svg
            viewBox="0 0 36 36"
            className="h-6 w-6"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M18 4L29 10.5V25.5L18 32L7 25.5V10.5L18 4Z"
              stroke="#DAB96A"
              strokeWidth="1.6"
            />
            <path
              d="M13 12V20.5C13 23 15 24.5 18 24.5C21 24.5 23 23 23 20.5V12"
              stroke="#FFFFFF"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <circle cx="18" cy="10" r="1.5" fill="#DAB96A" />
          </svg>
        </div>
      </div>
      <div className="leading-tight">
        <div
          className={`text-base font-extrabold tracking-tight ${
            darkText ? 'text-[#141414]' : 'text-white'
          }`}
        >
          {BRAND.name}
        </div>
        {!compact && (
          <div
            className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
              darkText ? 'text-[#986534]' : 'text-[#DAB96A]'
            }`}
          >
            {BRAND.legalName}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Architectural Kaaba & Masjid Nabawi Vector Artwork
 * Ensures fast, high-DPI, zero-broken-link sacred architecture visuals.
 */
export function HaramainArtwork({ variant = 'kaaba', className = '' }) {
  if (variant === 'nabawi') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#141414] via-[#1C1710] to-[#3A2713] ${className}`}
      >
        <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#DAB96A]/15 blur-2xl" />
        <div className="absolute -left-10 bottom-0 h-44 w-44 rounded-full bg-[#986534]/25 blur-2xl" />
        <svg
          viewBox="0 0 400 280"
          className="h-full w-full object-cover opacity-95"
          fill="none"
          aria-hidden="true"
        >
          {/* Crescent Moon & Stars */}
          <path
            d="M326 42C316 45 310 55 313 65C316 74 326 79 335 76C325 83 311 80 304 70C297 60 300 46 310 39C315 36 321 37 326 42Z"
            fill="#DAB96A"
          />
          <circle cx="80" cy="54" r="2" fill="#DAB96A" fillOpacity="0.6" />
          <circle cx="145" cy="36" r="1.5" fill="#DAB96A" fillOpacity="0.5" />
          <circle cx="260" cy="48" r="2" fill="#DAB96A" fillOpacity="0.4" />
          {/* Minarets */}
          <rect x="64" y="88" width="14" height="145" rx="2" fill="#2A2116" stroke="#DAB96A" strokeOpacity="0.45" />
          <polygon points="71,62 63,88 79,88" fill="#DAB96A" />
          <rect x="322" y="96" width="14" height="137" rx="2" fill="#2A2116" stroke="#DAB96A" strokeOpacity="0.45" />
          <polygon points="329,70 321,96 337,96" fill="#DAB96A" />
          {/* Green/Gold Dome Inspired Silhouette */}
          <path
            d="M150 175C150 130 250 130 250 175Z"
            fill="url(#domeGrad)"
            stroke="#DAB96A"
            strokeWidth="1.5"
          />
          {/* Arches Arcade */}
          <rect x="40" y="175" width="320" height="70" fill="#17120C" stroke="#DAB96A" strokeOpacity="0.3" />
          {[65, 110, 155, 200, 245, 290].map((x) => (
            <path
              key={x}
              d={`M${x} 245V205C${x} 192 ${x + 26} 192 ${x + 26} 205V245`}
              stroke="#DAB96A"
              strokeOpacity="0.55"
              strokeWidth="1.4"
              fill="#0B0907"
            />
          ))}
          <defs>
            <linearGradient id="domeGrad" x1="200" y1="130" x2="200" y2="175" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DAB96A" />
              <stop offset="1" stopColor="#7A5226" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  if (variant === 'thaif') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#1C140C] via-[#4D3319] to-[#986534] ${className}`}
      >
        <div className="absolute right-6 top-6 h-28 w-28 rounded-full bg-[#DAB96A]/25 blur-xl" />
        <svg viewBox="0 0 400 280" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M0 210 Q100 155 210 195 T400 170 L400 280 L0 280 Z" fill="#120E0A" fillOpacity="0.55" />
          <path d="M0 235 Q130 190 260 220 T400 205 L400 280 L0 280 Z" fill="#080808" fillOpacity="0.8" />
          <circle cx="310" cy="72" r="28" fill="#DAB96A" fillOpacity="0.22" />
          <circle cx="310" cy="72" r="18" fill="#DAB96A" fillOpacity="0.4" />
          <path d="M90 192 L120 120 L150 192 Z" fill="#20160E" stroke="#DAB96A" strokeOpacity="0.4" />
          <path d="M138 192 L175 100 L212 192 Z" fill="#2A1C11" stroke="#DAB96A" strokeOpacity="0.5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#080808] via-[#17130D] to-[#3B2814] ${className}`}
    >
      <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-[#DAB96A]/20 blur-2xl" />
      <div className="absolute bottom-0 left-8 h-36 w-36 rounded-full bg-[#986534]/20 blur-2xl" />
      <svg viewBox="0 0 400 280" className="h-full w-full" fill="none" aria-hidden="true">
        {/* Sacred Geometric Halo */}
        <circle cx="200" cy="145" r="96" stroke="#DAB96A" strokeOpacity="0.18" strokeDasharray="4 6" />
        <circle cx="200" cy="145" r="72" stroke="#DAB96A" strokeOpacity="0.28" />
        {/* Kaaba Structure */}
        <polygon points="200,82 268,112 200,142 132,112" fill="#1E1E1E" stroke="#DAB96A" strokeOpacity="0.4" />
        <polygon points="132,112 200,142 200,224 132,194" fill="#0D0D0D" stroke="#DAB96A" strokeOpacity="0.45" />
        <polygon points="200,142 268,112 268,194 200,224" fill="#151515" stroke="#DAB96A" strokeOpacity="0.35" />
        {/* Kiswah Gold Band */}
        <polygon points="132,130 200,160 200,172 132,142" fill="#DAB96A" />
        <polygon points="200,160 268,130 268,142 200,172" fill="#B58E3D" />
        {/* Gold Door */}
        <polygon points="154,158 172,166 172,202 154,194" fill="#DAB96A" fillOpacity="0.88" />
        {/* Mataf Floor Rings */}
        <ellipse cx="200" cy="228" rx="145" ry="26" stroke="#DAB96A" strokeOpacity="0.22" />
        <ellipse cx="200" cy="228" rx="108" ry="18" stroke="#DAB96A" strokeOpacity="0.3" />
      </svg>
    </div>
  );
}
