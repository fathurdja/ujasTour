import { BRAND } from '../../data/ujastourData';
import ujasLogoImg from '../../../assets/Frame 1.png';

export function BrandLogo({ darkText = false, compact = false }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#F9B405]/60 bg-[#080808] shadow-md">
        <img
          src={ujasLogoImg}
          alt="Logo UJAS TOUR"
          className="h-full w-full object-cover"
        />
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
              darkText ? 'text-[#9C6F00]' : 'text-[#F9B405]'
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
 * Calibrated with Hex (1).pdf palette (#9C6F00, #C58F07, #DC9723, #F9B405).
 */
export function HaramainArtwork({ variant = 'kaaba', className = '' }) {
  if (variant === 'nabawi') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#141414] via-[#201805] to-[#4A3400] ${className}`}
      >
        <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#F9B405]/15 blur-2xl" />
        <div className="absolute -left-10 bottom-0 h-44 w-44 rounded-full bg-[#9C6F00]/25 blur-2xl" />
        <svg
          viewBox="0 0 400 280"
          className="h-full w-full object-cover opacity-95"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M326 42C316 45 310 55 313 65C316 74 326 79 335 76C325 83 311 80 304 70C297 60 300 46 310 39C315 36 321 37 326 42Z"
            fill="#F9B405"
          />
          <circle cx="80" cy="54" r="2" fill="#F9B405" fillOpacity="0.6" />
          <circle cx="145" cy="36" r="1.5" fill="#DC9723" fillOpacity="0.55" />
          <circle cx="260" cy="48" r="2" fill="#F9B405" fillOpacity="0.45" />
          <rect x="64" y="88" width="14" height="145" rx="2" fill="#2A2008" stroke="#DC9723" strokeOpacity="0.5" />
          <polygon points="71,62 63,88 79,88" fill="#F9B405" />
          <rect x="322" y="96" width="14" height="137" rx="2" fill="#2A2008" stroke="#DC9723" strokeOpacity="0.5" />
          <polygon points="329,70 321,96 337,96" fill="#F9B405" />
          <path
            d="M150 175C150 130 250 130 250 175Z"
            fill="url(#domeGrad)"
            stroke="#F9B405"
            strokeWidth="1.5"
          />
          <rect x="40" y="175" width="320" height="70" fill="#171206" stroke="#C58F07" strokeOpacity="0.35" />
          {[65, 110, 155, 200, 245, 290].map((x) => (
            <path
              key={x}
              d={`M${x} 245V205C${x} 192 ${x + 26} 192 ${x + 26} 205V245`}
              stroke="#DC9723"
              strokeOpacity="0.6"
              strokeWidth="1.4"
              fill="#0B0905"
            />
          ))}
          <defs>
            <linearGradient id="domeGrad" x1="200" y1="130" x2="200" y2="175" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F9B405" />
              <stop offset="1" stopColor="#9C6F00" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  if (variant === 'thaif') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#1C1404] via-[#593E00] to-[#9C6F00] ${className}`}
      >
        <div className="absolute right-6 top-6 h-28 w-28 rounded-full bg-[#F9B405]/25 blur-xl" />
        <svg viewBox="0 0 400 280" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M0 210 Q100 155 210 195 T400 170 L400 280 L0 280 Z" fill="#140F04" fillOpacity="0.55" />
          <path d="M0 235 Q130 190 260 220 T400 205 L400 280 L0 280 Z" fill="#080808" fillOpacity="0.82" />
          <circle cx="310" cy="72" r="28" fill="#F9B405" fillOpacity="0.22" />
          <circle cx="310" cy="72" r="18" fill="#F9B405" fillOpacity="0.45" />
          <path d="M90 192 L120 120 L150 192 Z" fill="#211805" stroke="#DC9723" strokeOpacity="0.45" />
          <path d="M138 192 L175 100 L212 192 Z" fill="#2E2004" stroke="#F9B405" strokeOpacity="0.55" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#080808] via-[#1B1405] to-[#4A3500] ${className}`}
    >
      <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full bg-[#F9B405]/20 blur-2xl" />
      <div className="absolute bottom-0 left-8 h-36 w-36 rounded-full bg-[#9C6F00]/25 blur-2xl" />
      <svg viewBox="0 0 400 280" className="h-full w-full" fill="none" aria-hidden="true">
        <circle cx="200" cy="145" r="96" stroke="#DC9723" strokeOpacity="0.22" strokeDasharray="4 6" />
        <circle cx="200" cy="145" r="72" stroke="#F9B405" strokeOpacity="0.32" />
        <polygon points="200,82 268,112 200,142 132,112" fill="#1E1E1E" stroke="#DC9723" strokeOpacity="0.45" />
        <polygon points="132,112 200,142 200,224 132,194" fill="#0D0D0D" stroke="#F9B405" strokeOpacity="0.5" />
        <polygon points="200,142 268,112 268,194 200,224" fill="#151515" stroke="#C58F07" strokeOpacity="0.4" />
        <polygon points="132,130 200,160 200,172 132,142" fill="#F9B405" />
        <polygon points="200,160 268,130 268,142 200,172" fill="#C58F07" />
        <polygon points="154,158 172,166 172,202 154,194" fill="#F9B405" fillOpacity="0.92" />
        <ellipse cx="200" cy="228" rx="145" ry="26" stroke="#DC9723" strokeOpacity="0.24" />
        <ellipse cx="200" cy="228" rx="108" ry="18" stroke="#F9B405" strokeOpacity="0.34" />
      </svg>
    </div>
  );
}
