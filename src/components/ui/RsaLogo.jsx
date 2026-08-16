import React from 'react';

/**
 * RSA Pilot Wings Logo Mark — Compact Version (for Navbar, Sidebar, Cards)
 * Swoosh arcing up between S and A into two-tone paper airplane silhouette.
 */
export const RsaLogoMark = ({ className = '', height = 34, animated = true }) => {
  return (
    <div className={`inline-flex items-center group ${className}`} style={{ height: `${height}px` }}>
      <svg
        viewBox="0 0 160 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto overflow-visible"
      >
        {/* RSA Wordmark */}
        <text
          x="5"
          y="36"
          fill="#154C82"
          fontFamily="Sora, sans-serif"
          fontWeight="800"
          fontSize="34"
          letterSpacing="-0.02em"
        >
          RSA
        </text>

        {/* Flight-Path Swoosh arcing up from S/A gap */}
        <path
          id="rsa-swoosh"
          d="M 52 32 C 60 12, 85 8, 108 14"
          stroke="#F38B1C"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
          className="transition-all duration-300"
        />

        {/* Paper Plane Silhouette (Top fold + Underside fold) */}
        <g
          id="rsa-plane"
          className={`transform transition-transform duration-300 ease-out ${
            animated ? 'group-hover:translate-x-1.5 group-hover:-translate-y-1.5' : ''
          }`}
          style={{ transformOrigin: '112px 12px' }}
        >
          {/* Top Fold (Catching light) */}
          <path
            d="M 108 14 L 128 4 L 118 20 Z"
            fill="#F38B1C"
          />
          {/* Underside Fold (Depth shading) */}
          <path
            d="M 108 14 L 118 20 L 114 15 Z"
            fill="#D67412"
          />
        </g>
      </svg>
    </div>
  );
};

/**
 * Full RSA Pilot Wings Brand Lockup (Wordmark + Tagline + Orange Rule)
 */
export const RsaLogoFull = ({ className = '', height = 48 }) => {
  return (
    <div className={`inline-flex flex-col justify-center ${className}`}>
      <div className="flex items-center gap-2">
        <RsaLogoMark height={height} />
        <div className="flex flex-col justify-center border-l border-ink-900/10 dark:border-white/10 pl-3">
          <span className="font-display font-extrabold text-sm md:text-base leading-tight tracking-tight text-[#154C82] dark:text-white">
            RIGHT SOURCE AVIATION
          </span>
          <span className="font-mono text-[9px] md:text-[10px] font-bold tracking-[0.25em] text-[#F38B1C] uppercase">
            AIRLINE PILOT TRAINING ACADEMY
          </span>
        </div>
      </div>
      <div className="w-full h-[2px] bg-[#F38B1C] mt-1 rounded-full opacity-80" />
    </div>
  );
};

/**
 * Aerodynamic Paper Plane Micro-Spinner (Replaces generic circular spinner)
 */
export const RsaPlaneSpinner = ({ size = 20, className = '' }) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full animate-bob"
      >
        <path d="M 6 22 C 12 10, 20 8, 26 12" stroke="#F38B1C" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M 26 12 L 30 6 L 24 16 Z" fill="#F38B1C" />
        <path d="M 26 12 L 24 16 L 22 13 Z" fill="#D67412" />
      </svg>
      <style>{`
        @keyframes planeBob {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-3px) rotate(4deg); }
        }
        .animate-bob {
          animation: planeBob 1.6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

/**
 * Large Low-Opacity Watermark Crest for Credential Passes & Cards
 */
export const RsaWatermark = ({ className = '' }) => {
  return (
    <div className={`absolute pointer-events-none select-none opacity-6 dark:opacity-8 ${className}`}>
      <RsaLogoMark height={180} animated={false} />
    </div>
  );
};
