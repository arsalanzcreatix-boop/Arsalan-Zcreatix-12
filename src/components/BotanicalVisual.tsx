import { useState } from 'react';
import { Product } from '../data/catalog';

interface BotanicalVisualProps {
  product: Product;
  className?: string;
  priority?: boolean;
}

export function BotanicalVisual({ product, className = '', priority = false }: BotanicalVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.image && !imgFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#EFECE6] ${className}`}>
        <img
          src={product.image}
          alt={`${product.title} — ${product.vendor}`}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const { bottleShape, oilHue, labelTint, botanicalNote, volumeLabel } = product.visualTheme;

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-b from-[#F4F1EA] via-[#EDE9E0] to-[#E3DDD1] flex items-center justify-center p-6 ${className}`}
      role="img"
      aria-label={`${product.title} apothecary vessel illustration`}
    >
      {/* Subtle stone plinth horizon */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[26%] bg-gradient-to-b from-[#E0D9CA]/80 to-[#D6CEBC]/90 border-t border-[#CFC6B3]/50"
      />

      {/* Soft botanical silhouette behind bottle */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 180"
        className="relative z-10 w-full h-full max-w-[230px] max-h-[175px] drop-shadow-[0_12px_18px_rgba(36,28,16,0.12)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      >
        <defs>
          <linearGradient id={`glass-${product.id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5C3D1E" />
            <stop offset="28%" stopColor="#7C5226" />
            <stop offset="70%" stopColor="#4A2F13" />
            <stop offset="100%" stopColor="#2F1D0A" />
          </linearGradient>
          <linearGradient id={`oil-${product.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={oilHue} stopOpacity="0.88" />
            <stop offset="100%" stopColor={oilHue} stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Botanical sprig accent on left */}
        <g opacity="0.55" stroke="#1E4231" strokeWidth="1.3" fill="none" strokeLinecap="round">
          <path d="M52 142 C48 115, 42 88, 34 64" />
          <path d="M46 118 C36 112, 30 105, 28 97 C36 101, 42 108, 46 118 Z" fill="#1E4231" fillOpacity="0.18" />
          <path d="M41 96 C50 90, 56 83, 58 76 C49 80, 44 87, 41 96 Z" fill="#1E4231" fillOpacity="0.18" />
          <path d="M36 77 C28 73, 24 67, 23 61 C30 64, 34 70, 36 77 Z" fill="#1E4231" fillOpacity="0.18" />
        </g>

        {/* Vessel silhouette based on bottleShape */}
        {bottleShape === 'jar' ? (
          <g>
            {/* Wide wooden lid */}
            <rect x="85" y="42" width="70" height="16" rx="3" fill="#8B6843" />
            <rect x="85" y="55" width="70" height="3" fill="#6F5132" />
            {/* Glass jar body */}
            <rect
              x="76"
              y="58"
              width="88"
              height="90"
              rx="10"
              fill={`url(#oil-${product.id})`}
              stroke="#5A4D3C"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            <rect x="82" y="64" width="10" height="76" rx="5" fill="#FFFFFF" fillOpacity="0.22" />
            {/* Label */}
            <rect x="82" y="76" width="76" height="54" rx="2" fill={labelTint} stroke="#D5CCB8" strokeWidth="0.8" />
          </g>
        ) : (
          <g>
            {/* Cap / Dropper / Pump */}
            {bottleShape === 'dropper' && (
              <g>
                <path d="M113 18 C113 11, 127 11, 127 18 L128 32 L112 32 Z" fill="#1E1E1B" />
                <rect x="108" y="31" width="24" height="12" rx="2" fill="#2A2925" />
                <line x1="112" y1="34" x2="128" y2="34" stroke="#45433D" strokeWidth="1" />
              </g>
            )}
            {bottleShape === 'apothecary' && (
              <g>
                <rect x="109" y="24" width="22" height="18" rx="2" fill="#1F1E1B" />
                <rect x="106" y="40" width="28" height="4" rx="1" fill="#32302B" />
              </g>
            )}
            {bottleShape === 'pump' && (
              <g>
                <path d="M116 24 L138 24 L138 28 L124 28 L124 34 L116 34 Z" fill="#1E1E1B" />
                <rect x="108" y="33" width="24" height="11" rx="2" fill="#292824" />
              </g>
            )}

            {/* Neck & Shoulders */}
            <path
              d="M109 43 L131 43 L131 53 C143 58, 154 66, 154 80 L154 142 C154 147, 150 150, 145 150 L95 150 C90 150, 86 147, 86 142 L86 80 C86 66, 97 58, 109 53 Z"
              fill={`url(#glass-${product.id})`}
            />
            {/* Liquid oil tone sheen */}
            <path
              d="M90 83 L150 83 L150 140 C150 144, 147 146, 143 146 L97 146 C93 146, 90 144, 90 140 Z"
              fill={`url(#oil-${product.id})`}
              fillOpacity="0.45"
            />
            {/* Glass highlight */}
            <rect x="92" y="74" width="6" height="66" rx="3" fill="#FFFFFF" fillOpacity="0.18" />

            {/* Apothecary Cream Label */}
            <rect x="89" y="78" width="62" height="58" rx="1.5" fill={labelTint} stroke="#D5CCB8" strokeWidth="0.7" />
          </g>
        )}

        {/* Typography on label */}
        <text
          x="120"
          y="91"
          textAnchor="middle"
          fill="#5A5F58"
          fontSize="5.2"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="1.2"
        >
          THE NATURE&apos;S STORE
        </text>
        <line x1="99" y1="95" x2="141" y2="95" stroke="#C8C0AE" strokeWidth="0.6" />
        <text
          x="120"
          y="107"
          textAnchor="middle"
          fill="#181A17"
          fontSize="8"
          fontWeight="600"
          fontFamily="Cormorant Garamond, Georgia, serif"
        >
          {product.title.split(' - ')[0].slice(0, 18)}
        </text>
        <text
          x="120"
          y="117"
          textAnchor="middle"
          fill="#5A5F58"
          fontSize="5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {botanicalNote.slice(0, 24)}
        </text>
        <text
          x="120"
          y="129"
          textAnchor="middle"
          fill="#1E4231"
          fontSize="5.3"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="0.6"
        >
          {volumeLabel} · COLD PRESSED
        </text>
      </svg>
    </div>
  );
}
